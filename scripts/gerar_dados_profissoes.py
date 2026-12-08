"""Gera os dados do Gerador de NPCs a partir das tabelas de Profissões do vault.

Lê as notas de Biblioteca/Tabelas/Profissões (e a tabela Quanto é verdade de Aventuras/Boatos) e grava docs/assets/geradores/dados/profissoes.js.
Rode de novo sempre que mudar essas tabelas:

    ..\\venv\\Scripts\\python.exe scripts\\gerar_dados_profissoes.py

Só o que está nas tabelas vem do vault. Os níveis do local, as famílias por nível e as
outras regras do gerador ficam escritos à mão em docs/assets/geradores/dados/npcs.js.
"""

import argparse
import json
import os
import re
import sys
import unicodedata

VAULT = r"C:\Users\jonas\Documents\Obsidian\Jonas Vault\Myra"
PASTA = os.path.join("Biblioteca", "Tabelas", "Profissões")
WIKI = "biblioteca/tabelas/profissoes/"
FAMILIAS = ["Miserável", "Pobre", "Modesta", "Confortável", "Rica", "Nobre"]
# Mesmos nomes de dados/caracteristicas.js (AGES), na ordem.
IDADES = [
    "Mal saído da adolescência",
    "Jovem adulto",
    "Adulto no auge",
    "Maduro, com os primeiros fios grisalhos",
    "Idoso, mas ainda ativo",
    "Ancião, carregado de histórias",
]


def slug(texto):
    t = unicodedata.normalize("NFKD", texto)
    t = "".join(c for c in t if not unicodedata.combining(c)).lower()
    t = re.sub(r"[^\w\s-]", "", t).strip()
    return re.sub(r"[-\s]+", "-", t)


def ler(pasta, nome):
    with open(os.path.join(pasta, nome + ".md"), encoding="utf-8") as f:
        return f.read()


def linhas_tabela(texto):
    """Linhas de todas as tabelas, sem cabeçalho nem separador, como listas de células."""
    out = []
    for linha in texto.splitlines():
        linha = linha.strip()
        if not linha.startswith("|"):
            continue
        celulas = [c.strip() for c in re.split(r"(?<!\\)\|", linha.strip("|"))]
        if all(re.fullmatch(r":?-+:?", c) for c in celulas if c):
            continue
        out.append(celulas)
    return out


def tabelas(texto):
    """Lista de tabelas (cada uma: cabeçalho + linhas), na ordem da nota."""
    blocos, atual = [], []
    for linha in texto.splitlines() + [""]:
        if linha.strip().startswith("|"):
            atual.append(linha)
        elif atual:
            rows = linhas_tabela("\n".join(atual))
            blocos.append((rows[0], rows[1:]))
            atual = []
    return blocos


def faixa(texto):
    """'01-18' -> 18; '00' -> 1; '7' -> 1."""
    texto = texto.replace("–", "-")
    if "-" in texto:
        a, b = texto.split("-")
        a, b = int(a), (100 if b == "00" else int(b))
        return b - a + 1
    return 1


def sem_marcas(texto):
    texto = re.sub(r"\*\*(.*?)\*\*", r"\1", texto)
    texto = re.sub(r"\*(.*?)\*", r"\1", texto)
    return re.sub(r"\[\[(?:[^\]|\\]*)(?:\\?\|([^\]]*))?\]\]", lambda m: m.group(1) or m.group(0)[2:-2], texto)


def nota_do_link(texto):
    m = re.search(r"\[\[([^\]|\\]+)", texto)
    return m.group(1) if m else None


def idades_de(texto):
    """'Maduro ou mais velho; ...' -> índices de IDADES."""
    t = texto.split(";")[0].lower()
    primeiro = next(i for i, nome in enumerate(IDADES) if t.startswith(nome.split(",")[0].lower()))
    if "ou mais velho" in t:
        return list(range(primeiro, len(IDADES)))
    seguintes = [i for i, nome in enumerate(IDADES) if i > primeiro and " ou " + nome.split(",")[0].lower() in t]
    return [primeiro] + seguintes


def opcoes(texto):
    texto = texto.strip()
    if texto in ("", "—", "-"):
        return []
    texto = texto.split(",")[0] if " se " in texto else texto
    return [p.strip() for p in re.split(r",| ou ", texto) if p.strip()]


def gerar(vault):
    pasta = os.path.join(vault, PASTA)
    ramos = []
    geral = tabelas(ler(pasta, "Tabela Geral de Profissões"))[0][1]
    for faixa_, ramo, frase, onde in geral:
        nota = nota_do_link(ramo)
        profissoes = []
        for f, nome, frase_p in tabelas(ler(pasta, nota))[0][1]:
            profissoes.append({"name": sem_marcas(nome), "phrase": sem_marcas(frase_p), "weight": faixa(f)})
        assert sum(p["weight"] for p in profissoes) == 100, nota
        ramos.append({
            "id": slug(nota.replace("Profissões ", "").split(" ", 1)[1]),
            "name": sem_marcas(ramo),
            "phrase": sem_marcas(frase),
            "where": [w.strip() for w in onde.split(",")],
            "weight": faixa(faixa_),
            "wiki": WIKI + slug(nota) + ".md",
            "professions": profissoes,
        })
    assert sum(r["weight"] for r in ramos) == 100
    por_nota = {r["wiki"]: r["id"] for r in ramos}

    # Classe Social e Profissão: uma seção por família, 1d8 ramos.
    texto = ler(pasta, "Classe Social e Profissão")
    classe = {}
    for familia in FAMILIAS:
        trecho = texto.split(f"### {familia}\n", 1)[1].split("###", 1)[0]
        ids = [por_nota[WIKI + slug(nota_do_link(r[1])) + ".md"] for r in tabelas(trecho)[0][1]]
        assert len(ids) == 8, familia
        classe[familia] = ids

    # Tempo de Ofício: dado por idade, degraus e profissões com idade.
    blocos = tabelas(ler(pasta, "Tempo de Ofício"))
    dados = []
    for nome, dado in blocos[0][1]:
        m = re.fullmatch(r"1d(\d+)(?:\+(\d+))?", dado)
        dados.append({"age": IDADES[idades_de(nome)[0]], "die": int(m.group(1)), "bonus": int(m.group(2) or 0)})
    degraus = [{"name": sem_marcas(n), "phrase": sem_marcas(f)} for _, n, f in blocos[1][1]]
    regras = {}
    for nome, quem, velho, novo in blocos[2][1]:
        regras[sem_marcas(nome)] = {"ages": [IDADES[i] for i in idades_de(quem)], "older": opcoes(velho), "younger": opcoes(novo)}

    # Patamar do NPC
    texto = ler(pasta, "Patamar do NPC")
    patamares = [{"name": sem_marcas(n), "phrase": sem_marcas(f), "weight": faixa(d)} for d, n, f in tabelas(texto)[0][1]]
    assert sum(p["weight"] for p in patamares) == 100
    paragrafo = next(l for l in texto.splitlines() if l.startswith("**Quem já começa com classe.**"))
    minimo = [n for n in re.findall(r"\*\*([^*]+)\*\*", paragrafo) if not n.endswith(".")]
    minimo_ramos = [por_nota[WIKI + slug(n) + ".md"] for n in re.findall(r"\[\[([^\]|\\]+)", paragrafo) if n.startswith("Profissões")]

    nomes = {p["name"] for r in ramos for p in r["professions"]}
    for nome, regra in regras.items():
        assert nome in nomes, nome
        for outro in regra["older"] + regra["younger"]:
            assert outro in nomes, (nome, outro)
    for nome in minimo:
        assert nome in nomes, nome

    # Quanto é verdade (1d6), da nota Boatos: o Gerador de NPCs rola um para cada boato.
    boatos = os.path.join(vault, "Biblioteca", "Tabelas", "Aventuras", "Boatos.md")
    with open(boatos, encoding="utf-8") as f:
        verdade = next(rows for head, rows in tabelas(f.read()) if head[-1] == "Quanto é verdade")
    verdade = [sem_marcas(r[1]) for r in verdade]

    js = [
        "// GERADO por scripts/gerar_dados_profissoes.py a partir das tabelas de Profissões do vault.",
        "// Não edite à mão: mude as notas no vault e rode o script de novo.",
        "",
        f"export const PROFESSION_WIKI = {json.dumps({'pasta': WIKI + 'profissoes.md', 'geral': WIKI + 'tabela-geral-de-profissoes.md', 'classe': WIKI + 'classe-social-e-profissao.md', 'tempo': WIKI + 'tempo-de-oficio.md', 'patamar': WIKI + 'patamar-do-npc.md'}, ensure_ascii=False, indent=2)};",
        "",
        "// Ramos da Tabela Geral (weight = tamanho da faixa no d100) e as profissões de cada um.",
        f"export const BRANCHES = {json.dumps(ramos, ensure_ascii=False, indent=2)};",
        "",
        "// Classe Social e Profissão: 1d8 por família (ids dos ramos).",
        f"export const BRANCHES_BY_FAMILY = {json.dumps(classe, ensure_ascii=False, indent=2)};",
        "",
        "// Tempo de Ofício: dado por idade, degraus (1 a 12) e profissões que dependem da idade.",
        f"export const CAREER_DICE = {json.dumps(dados, ensure_ascii=False, indent=2)};",
        f"export const CAREER_STAGES = {json.dumps(degraus, ensure_ascii=False, indent=2)};",
        f"export const AGE_RULES = {json.dumps(regras, ensure_ascii=False, indent=2)};",
        "",
        "// Patamar do NPC e quem nunca é Comum.",
        f"export const NPC_TIERS = {json.dumps(patamares, ensure_ascii=False, indent=2)};",
        f"export const ALWAYS_CLASSED = {json.dumps(minimo, ensure_ascii=False)};",
        f"export const ALWAYS_CLASSED_BRANCHES = {json.dumps(minimo_ramos, ensure_ascii=False)};",
        "",
        "// Boatos: Quanto é verdade (1d6).",
        f"export const RUMOR_TRUTH = {json.dumps(verdade, ensure_ascii=False, indent=2)};",
        "",
    ]
    return "\n".join(js)


def main():
    p = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    p.add_argument("--vault", default=VAULT)
    p.add_argument("--saida", default=os.path.join(os.path.dirname(__file__), "..", "docs", "assets", "geradores", "dados", "profissoes.js"))
    args = p.parse_args()
    js = gerar(args.vault)
    with open(args.saida, "w", encoding="utf-8", newline="\n") as f:
        f.write(js)
    print("Gravado:", os.path.normpath(args.saida))


if __name__ == "__main__":
    sys.exit(main())
