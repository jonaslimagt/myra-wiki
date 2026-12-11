"""Gera os dados do Gerador de Aventuras a partir das tabelas do vault.

Lê as notas de Biblioteca/Tabelas/Aventuras (e as de Itens que elas usam) e grava
docs/assets/geradores/dados/aventuras.js. Rode de novo sempre que mudar essas tabelas:

    ..\\venv\\Scripts\\python.exe scripts\\gerar_dados_aventuras.py

Só o texto das tabelas vem do vault. Como cada enredo monta as suas peças fica
escrito à mão em docs/assets/geradores/dados/enredos.js.
"""

import argparse
import json
import os
import re
import sys
import unicodedata

VAULT = r"C:\Users\jonas\Documents\Obsidian\Jonas Vault\Myra"
TABELAS = os.path.join("Biblioteca", "Tabelas")
PATAMARES = ["Iniciante", "Veterano", "Campeão", "Lenda"]


def slug(texto):
    """Mesma regra dos títulos do MkDocs: 'Fiéis & Cultistas' -> 'fieis-cultistas'."""
    t = unicodedata.normalize("NFKD", texto)
    t = "".join(c for c in t if not unicodedata.combining(c)).lower()
    t = re.sub(r"[^\w\s-]", "", t).strip()
    return re.sub(r"[-\s]+", "-", t)


# ---------------------------------------------------------------- leitura das notas

class Nota:
    def __init__(self, caminho, paginas):
        with open(caminho, encoding="utf-8") as f:
            self.texto = f.read()
        self.paginas = paginas
        self.secoes = self._secoes()

    def _secoes(self):
        """[(título, nível, linhas)]; a primeira seção, sem título, é a introdução."""
        secoes, titulo, nivel, linhas = [], "", 0, []
        for linha in self.texto.splitlines():
            m = re.match(r"^(#{2,4})\s+(.*)$", linha)
            if m:
                secoes.append((titulo, nivel, linhas))
                titulo, nivel, linhas = m.group(2).strip(), len(m.group(1)), []
            else:
                linhas.append(linha)
        secoes.append((titulo, nivel, linhas))
        return secoes

    def secao(self, titulo):
        for t, _, linhas in self.secoes:
            if t == titulo:
                return linhas
        raise KeyError(titulo)


def tabelas(linhas):
    """Todas as tabelas de um trecho: [(cabeçalho, [linhas])]."""
    saida, atual = [], None
    for linha in linhas + [""]:
        if linha.strip().startswith("|"):
            celulas = [c.strip() for c in re.split(r"(?<!\\)\|", linha.strip())[1:-1]]
            if atual is None:
                atual = (celulas, [])
            elif all(re.fullmatch(r":?-{2,}:?", c) for c in celulas):
                continue
            else:
                atual[1].append(celulas)
        elif atual is not None:
            saida.append(atual)
            atual = None
    return saida


def paragrafos(linhas):
    """Parágrafos de texto corrido (sem tabelas nem listas)."""
    texto, bloco = [], []
    for linha in linhas + [""]:
        if linha.strip() and not linha.strip().startswith(("|", "- ", "* ")):
            bloco.append(linha.strip())
        elif bloco:
            texto.append(" ".join(bloco))
            bloco = []
    return texto


class Limpador:
    """Tira o Markdown das células e resolve os [[links]] para páginas da Wiki."""

    def __init__(self, paginas):
        self.paginas = paginas

    def link(self, nome):
        return self.paginas.get(nome)

    def __call__(self, celula, com_links=False):
        revisar = "\\*" in celula
        texto = celula.replace("\\*", "").replace("\\|", "|")
        links = []

        def troca(m):
            alvo, _, rotulo = m.group(1).partition("|")
            rotulo = rotulo or alvo
            caminho = self.link(alvo.split("#")[0].strip())
            if caminho:
                links.append({"texto": rotulo, "wiki": caminho})
            return rotulo

        texto = re.sub(r"\[\[([^\]]+)\]\]", troca, texto)
        texto = re.sub(r"\*\*(.+?)\*\*", r"\1", texto)
        texto = re.sub(r"(?<!\w)\*(.+?)\*(?!\w)", r"\1", texto)
        texto = re.sub(r"\s+", " ", texto).strip().rstrip(":").strip()
        if com_links:
            return texto, revisar, links
        return texto, revisar


# ---------------------------------------------------------------- conversões

def item(nome, resumo=None, revisar=False, links=None, **extra):
    d = {"nome": nome}
    if resumo:
        d["resumo"] = resumo
    if revisar:
        d["revisar"] = True
    if links:
        d["links"] = links
    d.update(extra)
    return d


def exemplos(linhas, limpar):
    for cab, rows in tabelas(linhas):
        if cab and cab[0] == "Patamar":
            return {limpar(r[0])[0]: limpar(r[1])[0] for r in rows}
    return {}


def principal(nota, limpar, colunas_dado):
    """A tabela da introdução: [{nome, resumo}] na ordem dos dados."""
    cab, rows = tabelas(nota.secoes[0][2])[0]
    saida = []
    for r in rows:
        nome, rev = limpar(r[colunas_dado])
        resumo = limpar(r[colunas_dado + 1])[0] if len(r) > colunas_dado + 1 else None
        saida.append(item(nome, resumo, rev))
    return saida


def descricao(linhas):
    p = paragrafos(linhas)
    return p[0] if p else ""


def converter_enredos(nota, limpar, base):
    enredos = principal(nota, limpar, 2)
    for i, e in enumerate(enredos, 1):
        titulo = f"{i}. {e['nome']}"
        linhas = nota.secao(titulo)
        e["n"] = i
        e["descricao"] = " ".join(paragrafos(linhas))
        for linha in linhas:
            m = re.match(r"^- \*\*(.+?):\*\*\s*(.*)$", linha.strip())
            if m:
                chave = {"Objetivo": "objetivo", "Peças": "pecas", "Arco": "arco", "Num julgamento": "julgamento"}.get(m.group(1))
                if chave:
                    e[chave] = re.sub(r"(?<!\w)\*(.+?)\*(?!\w)", r"\1", m.group(2)).strip()
        e["wiki"] = f"{base}enredos.md#{slug(titulo)}"
    return enredos


def converter_ganchos(nota, limpar, enredos):
    saida = {}
    for e in enredos:
        cab, rows = tabelas(nota.secao(f"{e['n']}. {e['nome']}"))[0]
        saida[e["n"]] = [item(limpar(r[1])[0], limpar(r[2])[0]) for r in rows]
    return saida


def converter_elenco(nota, limpar, base):
    papeis = principal(nota, limpar, 1)
    for i, p in enumerate(papeis, 1):
        titulo = f"{i}. {p['nome']}"
        linhas = nota.secao(titulo)
        p["descricao"] = descricao(linhas)
        p["exemplos"] = exemplos(linhas, limpar)
        cab, rows = [t for t in tabelas(linhas) if t[0][0] == "1d6"][0]
        p["aFavor"] = [limpar(r[1])[0] for r in rows]
        p["contra"] = [limpar(r[2])[0] for r in rows]
        p["wiki"] = f"{base}elenco.md#{slug(titulo)}"
    return papeis


def converter_categorias(nota, limpar, base, arquivo, colunas_dado, numeradas, tracos=None):
    """Ameaças, Eventos, Locais e Objetos: tabela principal + uma seção por categoria."""
    categorias = principal(nota, limpar, colunas_dado)
    for i, c in enumerate(categorias, 1):
        titulo = f"{i}. {c['nome']}" if numeradas else c["nome"]
        linhas = nota.secao(titulo)
        c["descricao"] = descricao(linhas)
        c["exemplos"] = exemplos(linhas, limpar)
        c["wiki"] = f"{base}{arquivo}#{slug(titulo)}"
        if tracos:
            for cab, rows in tabelas(linhas):
                if cab[0] in ("1d10", "1d20") and len(cab) >= 2 and cab[1] != "Patamar":
                    lista = []
                    for r in rows:
                        nome, rev, links = limpar(r[1], com_links=True)
                        d = item(nome, limpar(r[2])[0] if len(r) > 2 else None, rev, links)
                        lista.append(d)
                    c[tracos] = lista
                    c["colunaTraco"] = cab[1]
    return categorias


def converter_boatos(nota, limpar):
    tabs = tabelas(nota.secoes[0][2])
    sujeitos = [limpar(r[1])[0] for r in tabs[0][1]]
    formas = {}
    for cab, rows in tabs[1:3]:
        for j, coluna in enumerate(cab[1:], 1):
            formas[coluna] = [limpar(r[j])[0] for r in rows]
    tempo = []
    for r in tabs[3][1]:
        rotulo, _ = limpar(r[1].split(":**")[0] + "**")
        frase = r[1].split(":**")[1].strip().rstrip(".").strip()
        tempo.append({"nome": rotulo, "frase": frase})
    verbos = [limpar(r[1])[0] for r in tabs[4][1]]
    descritores = [limpar(r[2])[0] for r in tabs[4][1]]
    # sujeito -> coluna de formas ("Um grupo" -> "Grupo", "Alguém conhecido" -> "Alguém conhecido")
    colunas = list(formas)
    mapa = {}
    for s in sujeitos:
        chave = slug(re.sub(r"^(um|uma)\s+", "", s, flags=re.I))
        mapa[s] = next(c for c in colunas if slug(c) == chave)
    return {
        "sujeitos": [{"nome": s, "formas": formas[mapa[s]]} for s in sujeitos],
        "tempo": [tempo[0], tempo[0], tempo[1], tempo[1], tempo[2], tempo[2]],
        "verbos": [v for v in verbos for _ in (0, 1)],
        "descritores": [d for d in descritores for _ in (0, 1)],
    }


def converter_faccoes(nota, limpar):
    saida = {}
    for titulo, chave in [("O que é", "tipos"), ("Como é", "tracos"), ("De onde vem o poder", "poder"),
                          ("O problema de agora", "crise"), ("O que ela quer", "plano")]:
        cab, rows = tabelas(nota.secao(titulo))[0]
        saida[chave] = [item(limpar(r[1])[0], limpar(r[2])[0] if len(r) > 2 else None) for r in rows]
    return saida


def converter_recompensas(nota, limpar):
    tabs = tabelas(nota.secoes[0][2])
    return {
        "recompensas": [item(limpar(r[1])[0], limpar(r[2])[0]) for r in tabs[0][1]],
        "junto": [item(limpar(r[1])[0], limpar(r[2])[0]) for r in tabs[1][1]],
    }


def lista_simples(nota, limpar, coluna):
    """Tabelas de itens (Bugigangas, Suprimentos...). Pula as casas de "Escolha ou rerrole"."""
    saida = []
    for cab, rows in tabelas(nota.secoes[0][2]):
        for r in rows:
            nome, rev, links = limpar(r[coluna], com_links=True)
            if nome.lower().startswith("escolha"):
                continue
            saida.append(item(nome, None, rev, links))
    return saida


def converter_propriedades(nota, limpar):
    saida = []
    for cab, rows in tabelas(nota.secoes[0][2]):
        if cab[0] != "1d100":  # a tabela de 1d12 diz de onde vem o objeto
            continue
        for r in rows:
            bruto = r[1]
            m = re.match(r"\*\*(.+?):\*\*(\\\*|\\)?\s*(.*)$", bruto)
            if not m:
                raise ValueError(f"Propriedade fora do formato: {bruto}")
            saida.append(item(m.group(1).strip(), m.group(3).strip(), m.group(2) == "\\*"))
    return saida


def converter_consumiveis(nota, limpar):
    """Propriedades de Consumíveis: 1d3 | 1d10 | Propriedade | Ingerível | Não ingerível."""
    cab, rows = tabelas(nota.secoes[0][2])[0]
    return [{"nome": limpar(r[2])[0], "ingerivel": limpar(r[3])[0], "naoIngerivel": limpar(r[4])[0]} for r in rows]


def converter_notaveis(nota, limpar):
    def coluna(titulo, j):
        cab, rows = tabelas(nota.secao(titulo))[0]
        saida = []
        for r in rows:
            nome, rev, links = limpar(r[j], com_links=True)
            nome, _, resumo = nome.partition(":")
            saida.append(item(nome.strip(), resumo.strip() or None, rev, links))
        return saida

    return {
        "feituraArma": coluna("Feitura", 1),
        "feituraArmadura": coluna("Feitura", 2),
        "feituraEscudo": coluna("Feitura", 3),
        "material": coluna("Material", 2),
        "encantoArma": coluna("Encanto de arma", 2),
        "encantoArmadura": coluna("Encanto de armadura", 2),
        "encantoEscudo": coluna("Encanto de escudo", 1),
        # Pares que não saem na mesma peça: [tipo de peça, resultado, resultado].
        "naoCombina": [
            [limpar(r[0], com_links=True)[0].lower(), limpar(r[1], com_links=True)[0], outro.strip()]
            for r in tabelas(nota.secao("O que não combina"))[0][1]
            for outro in limpar(r[2], com_links=True)[0].split(",")
        ],
    }


def converter_armas(nota, limpar):
    """Descrições da Tabela Geral de Armas: {"Açoite": "chicote curto..."}."""
    saida = {}
    for cab, rows in tabelas(nota.secoes[0][2]):
        for r in rows:
            nome = limpar(r[1], com_links=True)[0]
            # Uma linha pode valer por duas armas: "uma Adaga de Soco ou uma Katar".
            for arma in re.split(r" ou (?=uma? )", nome):
                saida[re.sub(r"^uma? ", "", arma)] = limpar(r[2], com_links=True)[0]
    return saida


# ---------------------------------------------------------------- páginas da Wiki

def paginas_da_wiki(mkdocs):
    """'Metais Aleatórios' -> 'biblioteca/tabelas/metais-aleatorios.md', lido do nav do mkdocs.yml."""
    paginas = {}
    with open(mkdocs, encoding="utf-8") as f:
        for linha in f:
            m = re.match(r"^\s*-\s+(.+?):\s+(\S+\.md)\s*$", linha)
            if m and m.group(1) != "Introdução":
                paginas.setdefault(m.group(1), m.group(2))
            elif m:
                # nota de pasta: o nome é o do arquivo
                nome = os.path.basename(m.group(2))[:-3]
                paginas.setdefault("__pasta__" + nome, m.group(2))
    return paginas


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--vault", default=VAULT)
    ap.add_argument("--wiki", default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    args = ap.parse_args()

    tabs = os.path.join(args.vault, TABELAS)
    paginas = paginas_da_wiki(os.path.join(args.wiki, "mkdocs.yml"))
    paginas.setdefault("Aventuras", "biblioteca/tabelas/aventuras/aventuras.md")
    limpar = Limpador(paginas)
    abrir = lambda *partes: Nota(os.path.join(tabs, *partes), paginas)
    base = "biblioteca/tabelas/aventuras/"

    enredos = converter_enredos(abrir("Aventuras", "Enredos.md"), limpar, base)
    dados = {
        "ENREDOS": enredos,
        "GANCHOS": converter_ganchos(abrir("Aventuras", "Ganchos.md"), limpar, enredos),
        "ELENCO": converter_elenco(abrir("Aventuras", "Elenco.md"), limpar, base),
        "AMEACAS": converter_categorias(abrir("Aventuras", "Ameaças.md"), limpar, base, "ameacas.md", 2, False),
        "EVENTOS": converter_categorias(abrir("Aventuras", "Eventos.md"), limpar, base, "eventos.md", 1, True),
        "LOCAIS": converter_categorias(abrir("Aventuras", "Locais.md"), limpar, base, "locais.md", 1, False, "tracos"),
        "OBJETOS": converter_categorias(abrir("Aventuras", "Objetos.md"), limpar, base, "objetos.md", 1, False, "itens"),
        "BOATOS": converter_boatos(abrir("Aventuras", "Boatos.md"), limpar),
        "FACCOES": converter_faccoes(abrir("Aventuras", "Facções.md"), limpar),
        "RECOMPENSAS": converter_recompensas(abrir("Aventuras", "Recompensas.md"), limpar),
        "BUGIGANGAS": lista_simples(abrir("Itens", "Bugigangas.md"), limpar, 2),
        "ITENS_DE_AVENTURA": lista_simples(abrir("Itens", "Itens de Aventura.md"), limpar, 2),
        "VESTUARIO": lista_simples(abrir("Itens", "Vestuário.md"), limpar, 2),
        "BOLSAS": lista_simples(abrir("Itens", "Bolsas e afins.md"), limpar, 2),
        "COMPONENTES": lista_simples(abrir("Itens", "Componentes Mágicos.md"), limpar, 2),
        "SUPRIMENTOS": lista_simples(abrir("Itens", "Suprimentos.md"), limpar, 2),
        "ALQUIMICOS": lista_simples(abrir("Itens", "Itens Alquímicos.md"), limpar, 1),
        "CULINARIOS": lista_simples(abrir("Itens", "Itens Culinários.md"), limpar, 2),
        "BEBIDAS": lista_simples(abrir("Itens", "Bebidas Comuns.md"), limpar, 1),
        "METAIS": [m["nome"] for m in lista_simples(abrir("Metais Aleatórios.md"), limpar, 1)],
        "ELEMENTOS": [x["nome"] for x in lista_simples(abrir("Elementos.md"), limpar, 1)],
        "TIPOS_DE_DANO": [x["nome"] for x in lista_simples(abrir("Tipos de Dano.md"), limpar, 1)],
        "PROPRIEDADES_CONSUMIVEIS": converter_consumiveis(abrir("Itens", "Propriedades de Consumíveis.md"), limpar),
        "PROPRIEDADES": converter_propriedades(abrir("Itens", "Quinquilharias.md"), limpar),
        "ARMAS_DESCRICAO": converter_armas(abrir("Armas", "Tabela Geral de Armas.md"), limpar),
        "NOTAVEIS": converter_notaveis(abrir("Itens", "Armas e Armaduras Notáveis.md"), limpar),
    }

    # conferências: o tamanho de cada tabela tem que bater com o dado
    esperado = {"ENREDOS": 16, "ELENCO": 12, "AMEACAS": 16, "EVENTOS": 12, "LOCAIS": 20, "OBJETOS": 12,
                "BUGIGANGAS": 80, "ITENS_DE_AVENTURA": 80, "VESTUARIO": 60, "BOLSAS": 21, "COMPONENTES": 40,
                "SUPRIMENTOS": 30, "ALQUIMICOS": 20, "CULINARIOS": 24, "BEBIDAS": 8, "METAIS": 12, "ELEMENTOS": 6, "TIPOS_DE_DANO": 9, "ARMAS_DESCRICAO": 101,
                "PROPRIEDADES_CONSUMIVEIS": 30, "PROPRIEDADES": 100}
    erros = [f"{k}: {len(dados[k])} linhas, esperado {n}" for k, n in esperado.items() if len(dados[k]) != n]
    erros += [f"GANCHOS {k}: {len(v)}" for k, v in dados["GANCHOS"].items() if len(v) != 8]
    erros += [f"LOCAIS {l['nome']}: {len(l.get('tracos', []))} traços" for l in dados["LOCAIS"] if len(l.get("tracos", [])) != 10]
    erros += [f"{c['nome']}: sem exemplos de patamar" for k in ("ELENCO", "AMEACAS", "EVENTOS", "LOCAIS", "OBJETOS")
              for c in dados[k] if list(c["exemplos"]) != PATAMARES]
    if erros:
        sys.exit("Tabelas fora do formato esperado:\n  " + "\n  ".join(erros))

    destino = os.path.join(args.wiki, "docs", "assets", "geradores", "dados", "aventuras.js")
    with open(destino, "w", encoding="utf-8", newline="\n") as f:
        f.write("// Tabelas do Gerador de Aventuras.\n")
        f.write("// ARQUIVO GERADO: não edite à mão. Mude as tabelas no vault e rode\n")
        f.write("// scripts/gerar_dados_aventuras.py. Fonte: Biblioteca/Tabelas/Aventuras e Itens.\n\n")
        f.write(f"export const PATAMARES = {json.dumps(PATAMARES, ensure_ascii=False)};\n\n")
        for nome, valor in dados.items():
            f.write(f"export const {nome} = {json.dumps(valor, ensure_ascii=False, indent=1)};\n\n")
    print(f"Gravado: {destino}")
    for nome, valor in dados.items():
        print(f"  {nome}: {len(valor)}")


if __name__ == "__main__":
    main()
