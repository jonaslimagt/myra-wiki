#!/usr/bin/env python3
"""
publicar.py — publica as notas de Myra do Obsidian na Wiki (MkDocs).

Sentido único: vault  ->  myra-wiki-ptbr/docs
O vault é a fonte. As pastas geradas na Wiki são apagadas e recriadas a cada
execução, então NÃO edite à mão os arquivos dentro delas.

Uso (na pasta myra-wiki-ptbr, com o venv ativo):
    python scripts/publicar.py              # publica
    python scripts/publicar.py --simular    # só mostra o relatório, não grava nada
    python scripts/publicar.py --build      # publica e roda "mkdocs build --strict"

Regras de conteúdo oculto (não vai para a Wiki):
  * pastas/arquivos listados em OCULTAR (abaixo);
  * notas com  wiki: false  (ou  publicar: false) no frontmatter;
  * trechos entre %% ... %% (comentários do Obsidian);
  * links para notas ocultas viram texto simples (sem link).

Segredos (informação não revelada no mundo de Myra) somem por completo:
  * nota inteira:  segredo: true  no frontmatter. A nota some e o nome dela
    também: itens de infobox, linhas de lista e linhas de índice que apontam
    para ela são apagados. Se o nome ainda aparecer em qualquer página
    publicada, nos dados dos geradores ou no menu, a publicação PARA e mostra
    onde (o nome da nota, os aliases e os termos em  segredo-termos:).
  * seção:  ## Título #segredo   (some até o próximo título do mesmo nível);
  * bloco:  > [!segredo]  (callout; no Obsidian aparece como uma caixa);
  * trecho curto: parênteses que dizem "não revelado/a" ou "ainda não
    contado/a" somem; num campo de infobox com itens separados por ";",
    o item inteiro some (e o campo, se ficar vazio).

Grupos de 3 ou mais linhas que são só um link (lista, numerada ou solta,
com emoji e "– descrição" opcionais) viram cartões na Wiki, com um resumo
tirado do primeiro parágrafo da nota de destino. No Obsidian continuam listas.
"""

# ============================ CONFIGURAÇÃO ============================

# Pasta "Myra" dentro do vault do Obsidian.
VAULT = r"C:\Users\jonas\Documents\Obsidian\Jonas Vault\Myra"

# Pastas do vault que viram seções da Wiki  ->  pasta dentro de docs/
SECOES = {
    "Biblioteca": "biblioteca",
    "Literatura": "literatura",
}

# Pastas fora do vault onde também procurar imagens (só o primeiro nível, sem subpastas).
IMAGENS_EXTRAS = [
    r"C:\Users\jonas\Documents\Obsidian",
]

# Onde as imagens usadas pelas notas são copiadas (dentro de docs/).
PASTA_IMAGENS = "imagens"

# Caminhos (relativos à pasta Myra do vault) que nunca são publicados.
# Aceita curingas: * (qualquer nome) e ** (qualquer subpasta).
OCULTAR = [
    "Campanhas/**",
    "Notas/**",
    "Biblioteca/Classes/T20/**",
    "Biblioteca/Classes/Magicpunk Fantasy Classes.md",
    "Literatura/**/Capítulos/**",
    "**/Imagens/**",          # pastas que só guardam imagens (as imagens continuam sendo publicadas)
]

# Publicar notas vazias? (aparecem no menu só com o título)
PUBLICAR_VAZIAS = True

# Página da Biblioteca desenhada como estante: cada volume (cartão) ganha ícone
# (docs/assets/icones/<pasta>.svg/png, ligado no styles.css) e exemplos tirados
# das notas da própria pasta. A faixa "O tempo em Myra" usa ANO_CORRENTE.
ESTANTE_PAGINA = "biblioteca/biblioteca.md"
ESTANTE_EXEMPLOS = 4
ANO_CORRENTE = 436

# Telas de escolha (notas de pasta com cartões): padrão "sala".
# Com SALA_GRADE itens ou mais: grade com filtro e grupos (subpastas) primeiro;
# com menos: lista de cartões largos. Notas de pasta curtas, sem links para as
# próprias subpáginas, ganham os cartões automaticamente.
SALA_GRADE = 8
SALA_AUTO_LIMITE = 600
# Item em negrito na lista da nota de pasta = destaque (cartão largo no topo, "Comece por aqui").
# Rótulos das partes da sala, por volume (pasta de primeiro nível da Biblioteca).
SALA_ROTULOS = {"tabelas": ("Grupos de tabelas", "Tabelas avulsas", "Tabelas menores")}
SALA_ROTULOS_PADRAO = ("Grupos", "Verbetes", "Outras páginas")   # caracteres de texto (sem o título) para gerar cartões automáticos

# Rótulo da nota de pasta no menu (ex.: "Elfos/Elfos.md").
ROTULO_NOTA_DE_PASTA = "Introdução"
ROTULO_NOTA_DE_SECAO = "Visão Geral"

# Chaves do frontmatter do Obsidian que não vão para a Wiki.
FRONTMATTER_REMOVER = {"cssclasses", "cssclass", "banner", "banner_icon", "aliases", "wiki", "publicar", "cartoes", "cartões", "navbox", "segredo", "segredo-termos"}

# Grupos de links (linhas que são só um link) viram cartões na Wiki a partir de quantos itens?
# Para manter uma nota como lista simples, use  cartoes: false  no frontmatter.
# Emojis do vault que viram ícones na Wiki (docs/assets/icones/gi, game-icons.net, CC BY 3.0).
# No Obsidian o emoji continua; na Wiki entra o ícone desenhado, na cor do texto.
# Cartões de nota (ex.: arquétipos) usam primeiro o ícone com o nome da nota em gi/arquetipos.
EMOJI_ICONES = {
    "🎲": "dado", "📜": "pergaminho", "✨": "brilho", "💾": "salvar", "🗑": "lixeira", "⚠": "aviso",
    "🤫": "segredo", "🍺": "caneca", "🏆": "trofeu", "🎯": "alvo", "🪝": "gancho", "📈": "arco",
    "📋": "copiar", "🎭": "mascaras", "⚔": "espadas", "🗺": "mapa", "📦": "caixa", "⚡": "raio",
    "🔒": "cadeado", "🔓": "cadeado-aberto", "🧬": "dna", "🙏": "oracao", "📝": "pena", "✒": "pena",
    "🗡": "espada", "🎒": "mochila", "💰": "moedas", "🪙": "moedas", "📤": "exportar", "📄": "pagina",
    "🖼": "imagem", "⚙": "engrenagem", "🐾": "pata", "⭐": "estrela", "🌟": "estrela", "🏅": "medalha",
    "🎖": "medalha", "🕳": "caverna", "💡": "ideia", "🏘": "vila", "🛠": "ferramentas", "👤": "pessoa",
    "⏳": "ampulheta", "⌛": "ampulheta", "🏠": "casa", "🏷": "etiqueta", "🛡": "escudo", "🗣": "conversa",
    "📅": "calendario", "🗓": "calendario", "🧭": "bussola",
}
ICONES_GI = "assets/icones/gi"   # relativo a docs/
ICONES_NOTAS = set()             # slugs com ícone próprio em gi/arquetipos (preenchido em main)
ICONES_PASTAS = set()            # "pasta/nota" com ícone em gi/<pasta>/<nota>.svg, ex.: panteao/farol (vence o de arquétipo)

CARTOES_MINIMO = 3
CARTOES_RESUMO = 150   # tamanho máximo do resumo puxado da nota de destino

# Segredos: palavras que marcam um trecho entre parênteses como não revelado.
MARCA_SEGREDO = r"n[ãa]o\s+revelad[oa]s?|ainda\s+n[ãa]o\s+contad[oa]s?"   # compilado mais abaixo

# Infobox: o callout  > [!infobox] Título  vira uma caixa de resumo lateral, como nas wikis.
# Notas com infobox ganham no fim uma caixa de navegação com as notas vizinhas da mesma pasta.
# Para tirar essa caixa de uma nota:  navbox: false  no frontmatter.
VALOR_VAZIO = {"", "-", "–", "—", "?"}   # campos com esses valores não aparecem na infobox

# Tipos de callout do Obsidian -> admonition do MkDocs Material
CALLOUTS = {
    "note": "note", "info": "info", "tip": "tip", "hint": "tip", "important": "tip",
    "warning": "warning", "caution": "warning", "attention": "warning",
    "danger": "danger", "error": "danger", "bug": "bug", "example": "example",
    "quote": "quote", "cite": "quote", "abstract": "abstract", "summary": "abstract",
    "tldr": "abstract", "todo": "info", "question": "question", "faq": "question",
    "help": "question", "success": "success", "check": "success", "done": "success",
    "failure": "failure", "fail": "failure", "missing": "failure",
}

# =====================================================================

import argparse
import fnmatch
import os
import posixpath
import json
import re
import shutil
import subprocess
import sys
import unicodedata
from urllib.parse import unquote

EXT_IMAGEM = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp", ".avif"}


def slug(texto):
    """'Anão do Sol' -> 'anao-do-sol' (mesma regra dos títulos do MkDocs)."""
    t = unicodedata.normalize("NFKD", texto)
    t = "".join(c for c in t if not unicodedata.combining(c)).lower()
    t = re.sub(r"[^\w\s-]", "", t)
    t = re.sub(r"[\s_]+", "-", t)
    return re.sub(r"-+", "-", t).strip("-")


def chave(texto):
    """Comparação de nomes sem diferenciar maiúsculas (como o Obsidian)."""
    return unicodedata.normalize("NFC", texto).casefold()


def ordem_alfabetica(texto):
    t = unicodedata.normalize("NFKD", texto)
    return "".join(c for c in t if not unicodedata.combining(c)).casefold()


def casa_padrao(rel, padrao):
    if fnmatch.fnmatch(rel, padrao):
        return True
    if padrao.endswith("/**") and (rel == padrao[:-3] or rel.startswith(padrao[:-2])):
        return True
    if "**/" in padrao:  # ** também casa com zero pastas
        return casa_padrao(rel, padrao.replace("**/", "", 1)) or fnmatch.fnmatch(rel, padrao.replace("**/", "*/"))
    return False


def oculto(rel):
    return any(casa_padrao(rel, p) for p in OCULTAR)


# ----------------------------- frontmatter -----------------------------

def separar_frontmatter(texto):
    m = re.match(r"---[ \t]*\n(.*?)\n---[ \t]*(\n|$)", texto, flags=re.S)
    if not m:
        return {}, [], texto
    linhas = m.group(1).split("\n")
    dados, chave_atual = {}, None
    for ln in linhas:
        mm = re.match(r"([A-Za-z0-9_\-]+):\s*(.*)$", ln)
        if mm:
            chave_atual = mm.group(1)
            dados[chave_atual] = mm.group(2).strip()
        elif chave_atual and ln.strip().startswith("- "):
            dados[chave_atual] = (dados[chave_atual] + " " + ln.strip()[2:]).strip()
    return dados, linhas, texto[m.end():]


def frontmatter_publicavel(linhas):
    saida, pular = [], False
    for ln in linhas:
        mm = re.match(r"([A-Za-z0-9_\-]+):", ln)
        if mm:
            pular = mm.group(1).lower() in FRONTMATTER_REMOVER
        if not pular:
            saida.append(ln)
    return saida


def falso(v):
    return str(v).strip().strip("'\"").lower() in {"false", "nao", "não", "no", "0"}


MARCA_SEGREDO = re.compile(MARCA_SEGREDO, re.I)


def verdadeiro(v):
    return str(v).strip().strip("'\"").lower() in {"true", "sim", "yes", "1"}


# ------------------------------ segredos ------------------------------

def _itens_topo(valor):
    """Divide 'a (x; y); b' em ['a (x; y)', ' b']: só nos ';' fora de parênteses/colchetes."""
    itens, nivel, atual = [], 0, ""
    for ch in valor:
        if ch in "([":
            nivel += 1
        elif ch in ")]" and nivel:
            nivel -= 1
        if ch == ";" and nivel == 0:
            itens.append(atual); atual = ""
        else:
            atual += ch
    itens.append(atual)
    return itens


def _parenteses_secretos(t):
    """Apaga ' (… não revelado …)' de uma linha, com o espaço antes."""
    saida, i = "", 0
    while i < len(t):
        if t[i] == "(":
            nivel, j = 0, i
            while j < len(t):
                nivel += t[j] == "("
                nivel -= t[j] == ")"
                if nivel == 0:
                    break
                j += 1
            if j < len(t) and MARCA_SEGREDO.search(t[i:j + 1]):
                saida = saida.rstrip(" \t")
                i = j + 1
                continue
        saida += t[i]; i += 1
    return saida


def remover_segredos(corpo, aponta_segredo):
    """Tira do texto de uma nota tudo o que é segredo (ver o topo do arquivo).
    aponta_segredo(texto) -> True se o texto tem link para uma nota secreta."""
    linhas, saida, i = corpo.split("\n"), [], 0
    while i < len(linhas):
        ln = linhas[i]
        # seção marcada:  ## Título #segredo
        h = re.match(r"^(#{1,6})\s+(.*)$", ln)
        if h and re.search(r"(^|\s)#segredo\b", h.group(2)):
            nivel = len(h.group(1)); i += 1
            while i < len(linhas):
                h2 = re.match(r"^(#{1,6})\s", linhas[i])
                if h2 and len(h2.group(1)) <= nivel:
                    break
                i += 1
            continue
        # callout  > [!segredo]  (inteiro, inclusive o que vier aninhado)
        c = re.match(r"^((?:>\s?)*)>\s*\[!segredo\]", ln, flags=re.I)
        if c:
            prof = ln[:c.end()].count(">")
            i += 1
            while i < len(linhas) and linhas[i].lstrip().startswith(">") and \
                    len(re.match(r"^[>\s]*", linhas[i]).group(0).replace(" ", "")) >= prof:
                i += 1
            continue
        # campo  - **Campo:** a; b; c   (também dentro de callouts)
        m = re.match(r"^(?P<pre>(?:>\s?)*\s*(?:[-*+]\s+)?\*\*[^*]+?:?\*\*:?[ \t]*)(?P<v>.*)$", ln)
        if m and (MARCA_SEGREDO.search(m.group("v")) or aponta_segredo(m.group("v"))):
            itens = [x for x in _itens_topo(m.group("v"))
                     if not MARCA_SEGREDO.search(x) and not aponta_segredo(x)]
            valor = ";".join(itens).strip()
            saida.append(m.group("pre") + (valor if valor else "-"))
            i += 1
            continue
        # linha que é só um link (lista, índice) para nota secreta
        if aponta_segredo(ln) and re.fullmatch(r"\s*(?:>\s*)*(?:[-*+]\s+|\d+[.)]\s+)?\S{0,3}\s*!?\[\[[^\]]+\]\][^\w\[]{0,3}\s*", ln):
            i += 1
            continue
        if "(" in ln:
            ln = _parenteses_secretos(ln)
        saida.append(ln)
        i += 1
    return "\n".join(saida)


def termos_secretos(notas):
    """Nomes que não podem aparecer no site: nome das notas secretas, aliases e segredo-termos."""
    termos = set()
    for n in notas:
        if n.segredo:
            termos.add(n.nome)
            for campo in ("aliases", "segredo-termos"):
                for t in re.split(r"[,\[\]]|\s-\s", " " + n.meta.get(campo, "")):
                    t = t.strip().strip("'\"").strip()
                    if t:
                        termos.add(t)
    return sorted(termos)


def vazamentos(termos, textos):
    """textos: {nome: conteúdo}. Devolve [(nome, linha, termo, trecho)]. Maiúsculas contam
    (o nome próprio é segredo; a mesma palavra em minúsculas, como adjetivo, não)."""
    achados = []
    for termo in termos:
        rx = re.compile(r"(?<![\wÀ-ÿ])" + re.escape(termo) + r"(?![\wÀ-ÿ])")
        for nome, texto in textos.items():
            for k, linha in enumerate(texto.split("\n"), 1):
                mm = rx.search(linha)
                if mm:
                    a = max(0, mm.start() - 60)
                    achados.append((nome, k, termo, linha[a:mm.end() + 60].strip()))
    return achados


# ------------------------------ o vault ------------------------------

class Nota:
    def __init__(self, rel, abs_):
        self.rel = rel                      # "Biblioteca/Ancestralidades/Anão.md"
        self.abs = abs_
        self.nome = posixpath.basename(rel)[:-3]
        self.texto = open(abs_, encoding="utf-8-sig").read()
        self.meta, self.fm_linhas, self.corpo = separar_frontmatter(self.texto)
        partes = rel.split("/")
        self.secao = partes[0]
        pastas = [SECOES[partes[0]]] + [slug(p) for p in partes[1:-1]] if partes[0] in SECOES else []
        self.saida = "/".join(pastas + [slug(self.nome) + ".md"]) if pastas else None
        self.publicar = (
            self.saida is not None
            and not oculto(rel)
            and not falso(self.meta.get("wiki", "true"))
            and not falso(self.meta.get("publicar", "true"))
            and (PUBLICAR_VAZIAS or self.corpo.strip())
        )
        self.segredo = verdadeiro(self.meta.get("segredo", "false"))
        if self.segredo:
            self.publicar = False
        pasta = partes[-2] if len(partes) > 1 else ""
        tags = self.meta.get("tags", "")
        self.nota_de_pasta = self.nome == pasta or "MOC" in tags


class Vault:
    def __init__(self, raiz):
        self.raiz = raiz
        self.notas, self.anexos = {}, {}
        self.por_nome = {}
        self.anexo_por_nome = {}
        for r, ds, fs in os.walk(raiz):
            ds[:] = [d for d in ds if not d.startswith(".")]
            for f in fs:
                abs_ = os.path.join(r, f)
                rel = os.path.relpath(abs_, raiz).replace(os.sep, "/")
                if f.endswith(".md"):
                    n = Nota(rel, abs_)
                    self.notas[rel] = n
                    self.por_nome.setdefault(chave(n.nome), []).append(n)
                else:
                    self.anexos[rel] = abs_
                    self.anexo_por_nome.setdefault(chave(f), []).append(rel)
        for extra in IMAGENS_EXTRAS:
            if os.path.isdir(extra):
                for f in sorted(os.listdir(extra)):
                    abs_ = os.path.join(extra, f)
                    if os.path.isfile(abs_) and os.path.splitext(f)[1].lower() in EXT_IMAGEM:
                        rel = "@extra/" + f
                        self.anexos[rel] = abs_
                        self.anexo_por_nome.setdefault(chave(f), []).append(rel)
        self.por_caminho = {tuple(chave(p) for p in rel[:-3].split("/")): n for rel, n in self.notas.items()}
        self.ambiguos = {}  # (nota de origem, alvo) -> [notas candidatas]
        # se a mesma saída aparecer duas vezes, avisa
        vistas = {}
        self.colisoes = []
        for n in self.notas.values():
            if n.publicar:
                if n.saida in vistas:
                    self.colisoes.append((vistas[n.saida].rel, n.rel))
                vistas[n.saida] = n

    def achar_nota(self, alvo, origem):
        """Resolve como o Obsidian: caminho completo, relativo, ou só o nome."""
        alvo = unquote(alvo).strip().replace("\\", "/")
        if alvo.endswith(".md"):
            alvo = alvo[:-3]
        for cand in (alvo, posixpath.normpath(posixpath.join(posixpath.dirname(origem.rel), alvo))):
            if cand + ".md" in self.notas:
                return self.notas[cand + ".md"]
        # caminho com prefixos antigos (ex.: "Jonas Vault/vault-control/Myra/...")
        if "/" in alvo:
            for i in range(1, alvo.count("/") + 1):
                sufixo = alvo.split("/", i)[-1] + ".md"
                if sufixo in self.notas:
                    return self.notas[sufixo]
            # caminho parcial, como o Obsidian (ex.: "Panteão/Artífice"): a nota cujo caminho termina assim
            partes = tuple(chave(p) for p in alvo.split("/") if p)
            achadas = [n for k, n in self.por_caminho.items() if k[-len(partes):] == partes]
            if len(achadas) == 1:
                return achadas[0]
            if len(achadas) > 1:
                self.ambiguos[(origem.rel, alvo)] = sorted(n.rel for n in achadas)
                return sorted(achadas, key=lambda n: self._dist(origem, n))[0]
        cands = self.por_nome.get(chave(posixpath.basename(alvo)), [])
        if not cands:
            return None
        if len(cands) == 1:
            return cands[0]
        # vários com o mesmo nome: o mais próximo da nota de origem
        return sorted(cands, key=lambda n: self._dist(origem, n))[0]

    @staticmethod
    def _dist(origem, n):
        """Distância entre duas notas na árvore de pastas."""
        a, b = origem.rel.split("/"), n.rel.split("/")
        comum = 0
        while comum < min(len(a), len(b)) and a[comum] == b[comum]:
            comum += 1
        return (len(a) - comum) + (len(b) - comum)

    def achar_anexo(self, alvo, origem):
        alvo = unquote(alvo).strip().replace("\\", "/")
        for cand in (alvo, posixpath.normpath(posixpath.join(posixpath.dirname(origem.rel), alvo))):
            if cand in self.anexos:
                return cand
        cands = self.anexo_por_nome.get(chave(posixpath.basename(alvo)), [])
        return cands[0] if cands else None


# ---------------------------- conversão ----------------------------

class Publicador:
    def __init__(self, vault, docs):
        self.v = vault
        self.docs = docs
        self.imagens = {}          # rel no vault -> nome no docs
        self.avisos = {}           # nota -> [avisos]

    def avisar(self, nota, msg):
        self.avisos.setdefault(nota.rel, []).append(msg)

    def link_rel(self, origem_saida, destino_saida):
        return posixpath.relpath(destino_saida, posixpath.dirname(origem_saida) or ".")

    def imagem(self, nota, rel_anexo):
        if rel_anexo not in self.imagens:
            base, ext = posixpath.splitext(posixpath.basename(rel_anexo))
            nome = slug(base) + ext.lower()
            usados = set(self.imagens.values())
            i = 2
            while nome in usados:
                nome = f"{slug(base)}-{i}{ext.lower()}"
                i += 1
            self.imagens[rel_anexo] = nome
        return self.link_rel(nota.saida, f"{PASTA_IMAGENS}/{self.imagens[rel_anexo]}")

    def wikilink(self, nota, alvo, rotulo, embed):
        alvo = alvo.rstrip("\\")  # em tabelas o Obsidian escreve [[Nota\\|texto]]
        alvo_nota, _, ancora = alvo.partition("#")
        ancora = re.sub(r"^\^.*", "", ancora)  # referências de bloco (^id) não existem no MkDocs
        ext = posixpath.splitext(alvo_nota)[1].lower()

        if not embed and ext in EXT_IMAGEM:  # [[foto.png]] sem "!": link para a imagem
            anexo = self.v.achar_anexo(alvo_nota, nota)
            if not anexo:
                self.avisar(nota, f"imagem não encontrada: `{alvo_nota}`")
                return rotulo or alvo_nota
            return f"[{rotulo or posixpath.basename(alvo_nota)}]({self.imagem(nota, anexo)})"

        if embed and ext in EXT_IMAGEM:
            anexo = self.v.achar_anexo(alvo_nota, nota)
            if not anexo:
                self.avisar(nota, f"imagem não encontrada: `{alvo_nota}`")
                return ""
            attrs, alt = "", ""
            if rotulo:
                m = re.fullmatch(r"(\d+)(?:x(\d+))?", rotulo.strip())
                if m:
                    attrs = f'{{ width="{m.group(1)}"' + (f' height="{m.group(2)}"' if m.group(2) else "") + " }"
                elif rotulo.strip().lower() == "banner":
                    # vai para o topo da página, antes do título (ver converter)
                    return f"\x00BANNER {self.imagem(nota, anexo)}\x00"
                else:
                    alt = rotulo.strip()
            return f"![{alt}]({self.imagem(nota, anexo)}){attrs}"

        if ext and ext != ".md":  # pdf, áudio etc.
            anexo = self.v.achar_anexo(alvo_nota, nota)
            if not anexo:
                self.avisar(nota, f"anexo não encontrado: `{alvo_nota}`")
                return rotulo or alvo_nota
            self.avisar(nota, f"anexo não-imagem ignorado: `{alvo_nota}`")
            return rotulo or posixpath.basename(alvo_nota)

        destino = self.v.achar_nota(alvo_nota, nota) if alvo_nota else nota
        texto = rotulo or (alvo_nota and posixpath.basename(alvo_nota)) or ""
        if ancora and not rotulo:
            texto = f"{texto} › {ancora}" if texto else ancora
        texto = texto.strip()
        if destino is None:
            self.avisar(nota, f"link quebrado: `[[{alvo}]]`")
            return texto
        if not destino.publicar:
            self.avisar(nota, f"link para nota oculta virou texto: `[[{alvo}]]`")
            return texto
        href = "" if destino is nota else self.link_rel(nota.saida, destino.saida)
        if ancora:
            href += "#" + slug(ancora)
        if embed:
            self.avisar(nota, f"nota incorporada virou link: `![[{alvo}]]`")
            return f"[{texto}]({href})"
        return f"[{texto}]({href})"

    def link_markdown(self, nota, m):
        embed, rotulo, href = m.group(1), m.group(2), m.group(3)
        if re.match(r"^[a-z][a-z0-9+.-]*:", href, flags=re.I) or href.startswith("#"):
            return m.group(0)
        caminho, _, ancora = href.partition("#")
        ext = posixpath.splitext(unquote(caminho))[1].lower()
        if ext in EXT_IMAGEM:
            anexo = self.v.achar_anexo(caminho, nota)
            if not anexo:
                self.avisar(nota, f"imagem não encontrada: `{caminho}`")
                return ""
            return f"{embed}[{rotulo}]({self.imagem(nota, anexo)})"
        destino = self.v.achar_nota(caminho, nota)
        if destino is None:
            self.avisar(nota, f"link quebrado: `{href}`")
            return rotulo
        if not destino.publicar:
            self.avisar(nota, f"link para nota oculta virou texto: `{href}`")
            return rotulo
        h = self.link_rel(nota.saida, destino.saida) + (("#" + slug(unquote(ancora))) if ancora else "")
        return f"[{rotulo}]({h})"

    def callouts(self, texto):
        linhas, saida, i = texto.split("\n"), [], 0
        while i < len(linhas):
            m = re.match(r"^>\s*\[!([\w-]+)\]([+-]?)\s*(.*)$", linhas[i])
            if not m:
                saida.append(linhas[i]); i += 1; continue
            tipo, titulo = m.group(1).lower(), m.group(3).strip()
            i += 1
            corpo = []
            while i < len(linhas) and linhas[i].startswith(">"):
                corpo.append(re.sub(r"^>\s?", "", linhas[i])); i += 1
            if tipo.startswith("banner"):
                if tipo == "banner-icon" and titulo:
                    saida.append(f"\x00ICONE {titulo}\x00")  # ícone sobre o banner (ver converter)
                continue
            if tipo == "infobox":
                saida.extend(infobox(titulo, corpo))
                continue
            adm = CALLOUTS.get(tipo, "note")
            saida.append(f'!!! {adm}' + (f' "{titulo}"' if titulo else ""))
            saida.extend(("    " + c) if c.strip() else "" for c in corpo)
            saida.append("")
        return "\n".join(saida)

    def aponta_segredo(self, nota, texto):
        for m in re.finditer(r"!?\[\[([^\]|#]*)[^\]]*\]\]|\[[^\]]*\]\(<?([^)>\s#]+)", texto):
            alvo = (m.group(1) or m.group(2) or "").rstrip("\\")
            if alvo and not posixpath.splitext(alvo)[1].lower() in EXT_IMAGEM:
                d = self.v.achar_nota(alvo, nota)
                if d is not None and d.segredo:
                    return True
        return False

    def converter(self, nota):
        corpo = nota.corpo.replace("\r\n", "\n")
        corpo = remover_segredos(corpo, lambda t: self.aponta_segredo(nota, t))
        # 1) Zoottelkeeper: some; se a nota for só o índice, vira lista numerada
        zk = re.search(r"%% Zoottelkeeper: Beginning.*?%%\n(.*?)%% Zoottelkeeper: End[^\n]*%%\n?", corpo, flags=re.S)
        if zk:
            corpo = corpo[:zk.start()] + corpo[zk.end():]
            resto = re.sub(r"(?m)^\s*(#[^\s#]\S*\s*)+$", "", re.sub(r"%%.*?%%", "", corpo, flags=re.S)).strip()
            if not resto:
                itens = [l.strip() for l in zk.group(1).split("\n") if l.strip()]
                corpo = "\n".join(f"{k}. {it}" for k, it in enumerate(itens, 1)) + "\n"
        # 2) separa blocos de código para não mexer neles
        partes = re.split(r"(```.*?```|`[^`\n]*`)", corpo, flags=re.S)
        for k in range(0, len(partes), 2):
            t = partes[k]
            t = re.sub(r"%%.*?%%", "", t, flags=re.S)                      # comentários
            t = re.sub(r"(?m)^[ \t]*(#[^\s#][^\s]*[ \t]*)+$", "", t)       # linhas só de tags
            t = self.callouts(t)
            t = re.sub(r"(!?)\[([^\]]*)\]\(<?([^)>\s]+)>?\)", lambda m: self.link_markdown(nota, m), t)
            t = re.sub(r"(!?)\[\[([^\]|]+)(?:\|([^\]]*))?\]\]",
                       lambda m: self.wikilink(nota, m.group(2), m.group(3), bool(m.group(1))), t)
            t = re.sub(r"(?m)\s+\^[A-Za-z0-9-]+$", "", t)                  # ids de bloco
            partes[k] = t
        corpo = "".join(partes)
        corpo = re.sub(r"\n{3,}", "\n\n", corpo).strip("\n")
        # 3) banner (imagem ![[x.jpg|banner]] do Obsidian) no topo, antes do título, como no Notion;
        #    com fade embaixo se a nota tiver a cssclass banner-fade
        banner = re.search(r"\x00BANNER (.*?)\x00", corpo)
        icone = re.search(r"\x00ICONE (.*?)\x00", corpo)
        corpo = re.sub(r"\x00(?:BANNER|ICONE) .*?\x00\n?", "", corpo)
        corpo = re.sub(r"\n{3,}", "\n\n", corpo).strip("\n")
        topo = ""
        if banner:
            fade = " myra-banner--fade" if "banner-fade" in "\n".join(nota.fm_linhas) else ""
            topo = (f'<div class="myra-banner{fade}" markdown>\n\n![]({banner.group(1)})\n\n'
                    + (f'<span class="myra-banner__icone">{icone.group(1)}</span>\n\n' if icone else "")
                    + "</div>\n\n")
        # 4) título
        if not re.match(r"#\s", corpo):
            corpo = f"# {nota.nome}\n\n{corpo}" if corpo else f"# {nota.nome}"
        corpo = topo + corpo
        fm = frontmatter_publicavel(nota.fm_linhas)
        cab = ("---\n" + "\n".join(fm) + "\n---\n") if any(l.strip() for l in fm) else ""
        return cab + corpo + "\n"

    def titulo(self, nota):
        m = re.search(r"(?m)^#\s+(.+)$", nota.corpo)
        return nota.nome

    # ------------------------------ menu ------------------------------
    def menu(self, secao_vault):
        arvore = {}
        for n in self.v.notas.values():
            if n.publicar and n.secao == secao_vault:
                no = arvore
                for p in n.rel.split("/")[1:-1]:
                    no = no.setdefault(p, {})
                no.setdefault("__notas__", []).append(n)

        def montar(no, nome_pasta, nivel):
            itens = []
            notas = no.get("__notas__", [])
            capa = [n for n in notas if n.nome == nome_pasta] or [n for n in notas if n.nota_de_pasta]
            capa = capa[0] if capa else None
            filhos = []
            for n in notas:
                if n is not capa:
                    filhos.append((ordem_alfabetica(n.nome), {n.nome: n.saida}))
            for pasta, sub in no.items():
                if pasta != "__notas__":
                    filhos.append((ordem_alfabetica(pasta), {pasta: montar(sub, pasta, nivel + 1)}))
            if capa:
                rot = ROTULO_NOTA_DE_SECAO if nivel == 0 else ROTULO_NOTA_DE_PASTA
                itens.append({rot: capa.saida})
            itens += [f for _, f in sorted(filhos, key=lambda x: x[0])]
            return itens

        return montar(arvore, secao_vault, 0)

    def yaml_menu(self, itens, recuo):
        linhas = []
        for it in itens:
            (rot, val), = it.items()
            r = rot if re.fullmatch(r"[\wÀ-ÿ ,.()'’-]+", rot) and ":" not in rot else '"' + rot.replace('"', '\\"') + '"'
            if isinstance(val, list):
                linhas.append(f"{' ' * recuo}- {r}:")
                linhas += self.yaml_menu(val, recuo + 4)
            else:
                linhas.append(f"{' ' * recuo}- {r}: {val}")
        return linhas


def colocar_marcadores(texto, secao):
    """Na primeira execução, troca o bloco '  - Secao:' do nav pelos marcadores do script."""
    linhas = texto.split("\n")
    try:
        ini = next(i for i, l in enumerate(linhas) if re.match(rf"  - {re.escape(secao)}:\s*$", l))
    except StopIteration:
        return texto
    fim = ini + 1
    while fim < len(linhas) and (linhas[fim].startswith("    ") or not linhas[fim].strip()):
        fim += 1
    while fim > ini + 1 and not linhas[fim - 1].strip():
        fim -= 1
    novo = [f"  # >>> publicar.py: {secao}", f"  # <<< publicar.py: {secao}"]
    return "\n".join(linhas[:ini] + novo + linhas[fim:])


def atualizar_mkdocs(caminho, blocos):
    texto = open(caminho, encoding="utf-8").read()
    if re.search(r"(?m)^site_language:", texto):
        # chave inválida no MkDocs (o idioma já está em theme.language); quebra o build --strict
        texto = re.sub(r"(?m)^site_language:.*\n", "", texto)
        print("mkdocs.yml: removida a chave inválida 'site_language' (o idioma continua em theme.language).")
    for secao in blocos:
        if f"# >>> publicar.py: {secao}" not in texto:
            texto = colocar_marcadores(texto, secao)
    for secao, linhas in blocos.items():
        ini, fim = f"  # >>> publicar.py: {secao}", f"  # <<< publicar.py: {secao}"
        novo = ini + "\n" + "\n".join(linhas) + "\n" + fim
        padrao = re.compile(re.escape(ini) + r".*?" + re.escape(fim), flags=re.S)
        if padrao.search(texto):
            texto = padrao.sub(lambda _: novo, texto)
        else:
            print(f"AVISO: marcadores de '{secao}' não encontrados no mkdocs.yml; menu não atualizado.")
    open(caminho, "w", encoding="utf-8", newline="\n").write(texto)


def links_dos_geradores(docs, saidas):
    """Confere os campos wiki: '...' dos dados dos geradores (docs/assets/geradores/dados)."""
    pasta = os.path.join(docs, "assets", "geradores", "dados")
    quebrados = []
    if not os.path.isdir(pasta):
        return quebrados
    for nome in sorted(os.listdir(pasta)):
        if not nome.endswith(".js"):
            continue
        texto = open(os.path.join(pasta, nome), encoding="utf-8").read()
        for caminho in re.findall(r"wiki:\s*'([^']+)'", texto):
            arquivo = caminho.split("#")[0]
            if arquivo not in saidas and not os.path.exists(os.path.join(docs, *arquivo.split("/"))):
                quebrados.append((nome, caminho))
    return quebrados


# ------------------------------ infobox ------------------------------

CAMPO_INFOBOX = re.compile(r"^(?:[-*+][ \t]+)?\*\*(?P<c>[^*]+?):?\*\*:?[ \t]*(?P<v>.*)$")
IMAGEM_LINHA = re.compile(r"^(?:!\[\[[^\]]+\]\]|!\[[^\]]*\]\([^)]+\))(?:\{[^}]*\})?$")


def infobox(titulo, corpo):
    """Corpo do callout [!infobox] -> <aside class="myra-infobox">.
    Linhas aceitas (todas opcionais, nesta ordem ou misturadas):
      texto antes da 1ª imagem/campo  -> subtítulo (ex.: "Cidade livre da Liga")
      ![[imagem.png]]                 -> imagem (duas seguidas ficam lado a lado)
      texto logo depois da imagem     -> legenda
      ## Seção                        -> faixa de seção
      - **Campo:** valor              -> linha campo/valor (valor vazio ou "-" some)
      outro texto                     -> linha inteira"""
    out = ['<aside class="myra-infobox" markdown>', ""]
    if titulo:
        out.append(f'<div class="ib-titulo" markdown="span">{titulo}</div>')
    visto_algo, apos_imagem, imagens = False, False, []

    def fechar_imagens():
        if imagens:
            classe = "ib-imagens ib-imagens--duas" if len(imagens) > 1 else "ib-imagens"
            out.append(f'<div class="{classe}" markdown="span">{" ".join(imagens)}</div>')
            imagens.clear()

    for linha in corpo:
        l = linha.strip()
        if not l:
            continue
        if IMAGEM_LINHA.match(l):
            imagens.append(l); visto_algo = apos_imagem = True
            continue
        fechar_imagens()
        h = re.match(r"^#{1,6}\s+(.*)$", l)
        c = CAMPO_INFOBOX.match(l)
        if h:
            out.append(f'<div class="ib-secao" markdown="span">{h.group(1).strip()}</div>')
        elif c:
            valor = c.group("v").strip()
            if valor in VALOR_VAZIO:
                apos_imagem = False
                continue
            out.append('<div class="ib-linha" markdown="block">'
                       f'<div class="ib-campo" markdown="span">{c.group("c").strip()}</div>'
                       f'<div class="ib-valor" markdown="span">{valor}</div></div>')
        elif apos_imagem:
            out.append(f'<div class="ib-legenda" markdown="span">{l}</div>')
        elif not visto_algo:
            out.append(f'<div class="ib-sub" markdown="span">{l}</div>')
        else:
            out.append(f'<div class="ib-texto" markdown="span">{re.sub(r"^[-*+]\s+", "", l)}</div>')
        visto_algo, apos_imagem = True, False
    fechar_imagens()
    # seção sem nenhuma linha visível (ex.: todos os campos com "-") some
    out = [x for k, x in enumerate(out)
           if not (x.startswith('<div class="ib-secao"')
                   and (k + 1 == len(out) or out[k + 1].startswith('<div class="ib-secao"')))]
    return out + ["", "</aside>", ""]


def navbox(nota, notas):
    """Caixa de navegação no fim da nota: as outras notas da mesma pasta (ou da pasta-mãe,
    se a nota for nota de pasta), com o índice no título. Só para notas com infobox."""
    pasta = posixpath.dirname(nota.rel)
    if nota.nota_de_pasta:
        pasta = posixpath.dirname(pasta)
    if not pasta:
        return ""
    nome_pasta = posixpath.basename(pasta)
    indice, membros = None, []
    for n in notas:
        d = posixpath.dirname(n.rel)
        if d == pasta and n.nome == nome_pasta:
            indice = n
        elif (d == pasta and not n.nota_de_pasta) or (posixpath.dirname(d) == pasta and n.nota_de_pasta):
            membros.append(n)
    if len(membros) < 2:
        return ""
    membros.sort(key=lambda n: ordem_alfabetica(n.nome))
    def link(n):
        return posixpath.relpath(n.saida, posixpath.dirname(nota.saida) or ".")
    cab = f"[{nome_pasta}]({link(indice)})" if indice else nome_pasta
    itens = []
    for n in membros:
        if n is nota:
            itens.append(f'- <strong class="nb-atual">{n.nome}</strong>')
        else:
            vazia = '{ .nb-vazia title="Em breve" }' if not n.corpo.strip() else ""
            itens.append(f"- [{n.nome}]({link(n)}){vazia}")
    return "\n".join(["", f'<nav class="myra-navbox" markdown>', "",
                      f'<div class="nb-titulo" markdown="span">{cab}</div>', ""] + itens + ["", "</nav>", ""])


def aplicar_navbox(notas, convertidas):
    resultado = dict(convertidas)
    for n in notas:
        texto = convertidas[n.saida]
        if 'class="myra-infobox"' not in texto or falso(n.meta.get("navbox", "true")):
            continue
        resultado[n.saida] = texto.rstrip("\n") + "\n" + navbox(n, notas)
    return resultado


# ------------------------------ cartões ------------------------------

ITEM_CARTAO = re.compile(
    r"^[ \t]{0,3}(?:(?:[-+]|\*(?=\s)|\d+[.)])[ \t]+)?"            # marcador opcional
    r"(?P<ico>[^\w\s\[*\\|#>!][^\[*|]*?)?[ \t]*"                  # emoji opcional
    r"(?P<b>\*\*)?\[(?P<t>[^\]]+)\]\((?P<h>[^)\s]+)\)(?P=b)?"     # [título](link), talvez em negrito
    r"(?:[ \t]+ou[ \t]+(?P<o>[^–—:\[\]()]+?))?"                    # outro nome opcional ("ou Moreau do Gato")
    r"(?:(?:[ \t]*[–—:]|[ \t]+-(?=[ \t]))[ \t]*(?P<d>\S.*?))?[ \t]*$")  # descrição; hífen só com espaços ("Povo-Lagarto" é nome)


def texto_simples(t):
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", t)
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"<[^>]+>", "", t)
    t = re.sub(r"[*_`]+", "", t).replace("\\#", "#")
    t = t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return re.sub(r"\s+", " ", t).strip()


def resumo_da_nota(md, limite=CARTOES_RESUMO):
    """Primeiro parágrafo de verdade da nota (sem título, citação, tags, listas, tabelas).
    None = nota vazia ("Em breve"); "" = tem conteúdo, mas nenhum parágrafo para resumir."""
    md = re.sub(r"^---\n.*?\n---\n", "", md, flags=re.S)
    titulo = re.search(r"(?m)^#\s+(.+)$", md)
    titulo = titulo.group(1).strip() if titulo else ""
    if not re.sub(r"(?m)^#\s+.*$", "", md, count=1).strip():
        return None
    for bloco in re.split(r"\n\s*\n", md):
        b = bloco.strip()
        if (not b or b == titulo or b.startswith(("#", ">", "|", "!!!", "???", "- ", "* ", "+ ", "<", "![", "```", "\\#"))
                or re.match(r"\d+[.)]\s", b) or re.fullmatch(r"(#\S+\s*)+", b)):
            continue
        t = texto_simples(b)
        if len(t) < 25:
            continue
        if len(t) > limite:
            t = t[:limite].rsplit(" ", 1)[0].rstrip(",;:.–—-") + "…"
        return t
    return ""


def cartoes(texto, resumo, minimo=CARTOES_MINIMO):
    """Troca grupos de linhas-link por <div class="myra-indice">. resumo(href) -> str | None."""
    linhas, saida, i, cerca = texto.split("\n"), [], 0, False
    while i < len(linhas):
        if linhas[i].lstrip().startswith("```"):
            cerca = not cerca
        if cerca:
            saida.append(linhas[i]); i += 1; continue
        grupo, j = [], i
        while j < len(linhas):
            m = ITEM_CARTAO.match(linhas[j])
            if m:
                grupo.append(m); j += 1
            elif not linhas[j].strip() and grupo and j + 1 < len(linhas) and ITEM_CARTAO.match(linhas[j + 1]):
                j += 1
            else:
                break
        if len(grupo) < minimo:
            saida.append(linhas[i]); i += 1; continue
        icones = any(m.group("ico") for m in grupo)
        classe = "myra-indice myra-indice--icones" if icones else "myra-indice"
        saida += ["", f'<div class="{classe}" markdown>', ""]
        for m in grupo:
            ico = (m.group("ico") or "").strip()
            r = (m.group("d") and texto_simples(m.group("d"))) or resumo(m.group("h"))
            ini = ""
            if icones:
                duplo = len(re.sub("\u200d.", "", ico).replace("\ufe0f", "")) > 1
                ini = f'<span class="myra-icone{" myra-icone--duplo" if duplo else ""}">{ico}</span>'
            fim = (f'<span class="myra-resumo">{r}</span>' if r
                   else '<span class="myra-vazio">Em breve</span>' if r is None else "")
            titulo = m.group('t').strip() + (f" ({m.group('o').strip()})" if m.group('o') else "")
            dest = '<span class="myra-destaque"></span>' if m.group("b") else ""
            saida.append(f"- {ini}[{titulo}]({m.group('h')}){dest}{fim}")
        saida += ["", "</div>", ""]
        i = j
    return re.sub(r"\n{3,}", "\n\n", "\n".join(saida))


def aplicar_cartoes(notas, convertidas):
    """Segunda passada: precisa de todas as notas já convertidas para tirar os resumos."""
    resultado = {}
    for n in notas:
        texto = convertidas[n.saida]
        if falso(n.meta.get("cartoes", n.meta.get("cartões", "true"))):
            resultado[n.saida] = texto
            continue
        def resumo(href, n=n):
            alvo = posixpath.normpath(posixpath.join(posixpath.dirname(n.saida), unquote(href.split("#")[0])))
            return resumo_da_nota(convertidas[alvo]) if alvo in convertidas else None
        resultado[n.saida] = cartoes(texto, resumo, 1 if n.nota_de_pasta else CARTOES_MINIMO)
    return resultado


ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"]
ITEM_INDICE = re.compile(r'^- (?:<span class="myra-icone[^"]*">(?P<ico>.*?)</span>)?\[(?P<t>[^\]]+)\]\((?P<h>[^)\s]+)\)'
                         r'(?P<dest><span class="myra-destaque"></span>)?'
                         r'(?:<span class="myra-resumo">(?P<r>.*?)</span>|<span class="myra-vazio">.*?</span>)?$')


def _titulo_md(md, padrao):
    m = re.search(r"(?m)^#\s+(.+)$", md)
    return m.group(1).strip() if m else padrao


def _url_pasta(pagina, alvo_md):
    """Endereço (use_directory_urls) de alvo_md visto a partir da página pagina."""
    def pasta(md):
        return md[:-len("index.md")] if md.endswith("index.md") else md[:-3] + "/"
    return posixpath.relpath(pasta(alvo_md), pasta(pagina)) + "/"


def _esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def _filhos(pasta_md, convertidas):
    """Subpáginas diretas de uma nota de pasta: (título, caminho)."""
    pasta = posixpath.dirname(pasta_md)
    out = []
    for k in convertidas:
        if k == pasta_md or not k.startswith(pasta + "/"):
            continue
        partes = posixpath.relpath(k, pasta).split("/")
        if len(partes) == 1 or (len(partes) == 2 and partes[1] == partes[0] + ".md"):
            out.append((_titulo_md(convertidas[k], partes[0][:-3]), k))
    return sorted(out, key=lambda x: chave(x[0]))


def _eh_pasta(md):
    return posixpath.basename(md)[:-3] == posixpath.basename(posixpath.dirname(md))


def _imagem_da_nota(md, convertidas):
    """Primeira imagem da nota (bandeira tem preferência), relativa a docs/."""
    imgs = [posixpath.normpath(posixpath.join(posixpath.dirname(md), h))
            for h in re.findall(r"!\[[^\]]*\]\(([^)\s]+)\)", convertidas.get(md, ""))]
    imgs = [i for i in imgs if not i.startswith("..")]
    if not imgs:
        return None
    return next((i for i in imgs if re.search(r"flag|bandeira", i, re.I)), imgs[0])


def _volume(md):
    partes = md.split("/")
    return partes[1] if partes[0] == "biblioteca" and len(partes) > 2 else partes[0]


NOMES = {}   # saida -> nome da nota no vault (preenchido em aplicar_salas)


def _trilha(md, convertidas):
    partes = md.split("/")[:-1]
    if _eh_pasta(md):
        partes = partes[:-1]
    itens = []
    for i in range(1, len(partes) + 1):
        pasta = "/".join(partes[:i])
        nota = pasta + "/" + partes[i - 1] + ".md"
        if nota in convertidas:
            itens.append(f'<a href="{_url_pasta(md, nota)}">{_esc(NOMES.get(nota) or _titulo_md(convertidas[nota], partes[i - 1]))}</a>')
    return '<p class="ms-trilha">' + ' <span aria-hidden="true">›</span> '.join(itens) + "</p>" if itens else ""


def _cartao(md, v, convertidas, grade):
    url = _url_pasta(md, v["alvo"])
    img = _imagem_da_nota(v["alvo"], convertidas)
    if img:
        dir_pag = md[:-3] if not md.endswith("index.md") else posixpath.dirname(md)
        selo = f'<span class="ms-selo ms-selo--imagem"><img src="{posixpath.relpath(img, dir_pag)}" alt="" loading="lazy"></span>'
    elif _icone_da_nota(v["alvo"]) or _icone_do_emoji(v["ico"]):
        ico = _icone_da_nota(v["alvo"]) or _icone_do_emoji(v["ico"])
        selo = f'<span class="ms-selo ms-selo--ico"><span class="myra-ico myra-ico--{ico}"></span></span>'
    elif v["ico"]:
        selo = f'<span class="ms-selo ms-selo--emoji">{v["ico"]}</span>'
    else:
        selo = f'<span class="ms-selo">{_esc(v["titulo"][:1])}</span>'
    status = ""
    if v.get("destaque"):
        status = '<span class="ms-card__status ms-card__status--destaque">Comece por aqui</span>'
    elif v["vazio"]:
        status = '<span class="ms-card__status">Em breve</span>'
    elif v["filhos"]:
        n = len(v["filhos"])
        status = f'<span class="ms-card__status ms-card__status--pasta">{n} {"página" if n == 1 else "páginas"}</span>'
    resumo = v["resumo"] or ("Esta página ainda está sendo escrita." if v["vazio"] else "")
    return (f'<a class="ms-card{" ms-card--vazio" if v["vazio"] else ""}{" ms-card--destaque" if v.get("destaque") else ""}" href="{url}" data-nome="{_esc(v["titulo"].lower())}">'
            f'{selo}<span class="ms-card__texto"><span class="ms-card__nome">{_esc(v["titulo"])}</span>'
            + (f'<span class="ms-card__resumo">{resumo}</span>' if resumo else "") + status + '</span></a>')


DESTAQUES = set()   # caminhos marcados em negrito em alguma nota de pasta


def _gaveta(md, v, limite=4):
    filhos = sorted(v["filhos"], key=lambda f: f[1] not in DESTAQUES)
    amostra = "".join(f'<span{" class=\"ms-gaveta__destaque\"" if k in DESTAQUES else ""}>{_esc(t)}</span>'
                      for t, k in filhos[:limite])
    mais = len(filhos) - limite
    return (f'<a class="ms-gaveta" href="{_url_pasta(md, v["alvo"])}" data-nome="{_esc(v["titulo"].lower())}">'
            f'<span class="ms-gaveta__topo"><span class="ms-gaveta__nome">{_esc(v["titulo"])}</span>'
            f'<span class="ms-gaveta__n">{len(v["filhos"])} páginas</span></span>'
            + (f'<span class="ms-card__resumo">{v["resumo"]}</span>' if v["resumo"] else "")
            + f'<span class="ms-gaveta__amostra">{amostra}'
            + (f'<span class="ms-gaveta__mais">+ {mais} outras</span>' if mais > 0 else "") + '</span></a>')


def _sala(md, linhas_bloco, convertidas):
    base = posixpath.dirname(md)
    vols = []
    for linha in linhas_bloco:
        m = ITEM_INDICE.match(linha.strip())
        if not m:
            continue
        alvo = posixpath.normpath(posixpath.join(base, unquote(m.group("h").split("#")[0])))
        filhos = _filhos(alvo, convertidas) if _eh_pasta(alvo) and alvo != md else []
        vazio = m.group("r") is None and 'myra-vazio' in linha
        vols.append(dict(titulo=m.group("t"), alvo=alvo, ico=(m.group("ico") or "").strip(),
                         resumo=m.group("r") or "", vazio=vazio, filhos=filhos, destaque=bool(m.group("dest"))))
    if not vols:
        return None, None
    grade = len(vols) >= SALA_GRADE
    r_grupos, r_soltos, r_resto = SALA_ROTULOS.get(_volume(md), SALA_ROTULOS_PADRAO)
    h = [f'<div class="myra-sala myra-sala--{"grade" if grade else "lista"}">']
    destaques = [v for v in vols if v["destaque"]]
    if len(destaques) == len(vols):   # tudo em negrito = só estilo, sem destaque
        for v in vols:
            v["destaque"] = False
        destaques = []
    if destaques:
        vols = [v for v in vols if not v["destaque"]]
        h.append('<div class="ms-cards ms-cards--destaque">' + "".join(_cartao(md, v, convertidas, False) for v in destaques) + '</div>')
        if vols:
            h.append(f'<p class="ms-rotulo">{r_resto}</p>')
    lista_grupos = [v for v in vols if len(v["filhos"]) >= 2]
    hibrido = not grade and len(vols) >= 3 and bool(lista_grupos) and len(lista_grupos) < len(vols)
    if grade:
        grupos = [v for v in vols if len(v["filhos"]) >= 3]
        soltos = [v for v in vols if len(v["filhos"]) < 3]
        soltos = [v for v in soltos if not v["vazio"]] + [v for v in soltos if v["vazio"]]
        if grupos:
            h.append(f'<p class="ms-rotulo">{r_grupos}</p>')
            h.append('<div class="ms-gavetas">' + "".join(_gaveta(md, v) for v in grupos) + '</div>')
            h.append(f'<p class="ms-rotulo">{r_soltos}</p>')
        h.append('<div class="ms-cards">' + "".join(_cartao(md, v, convertidas, True) for v in soltos) + '</div>')
        h.append('<p class="ms-nada" hidden>Nada encontrado com esse nome.</p>')
    elif hibrido:
        # híbrido: grupos como gavetas largas (com as tabelas de dentro), depois as páginas avulsas
        soltos = [v for v in vols if v not in lista_grupos]
        h.append(f'<p class="ms-rotulo">{r_grupos}</p>')
        h.append('<div class="ms-gavetas ms-gavetas--lista">' + "".join(_gaveta(md, v, 8) for v in lista_grupos) + '</div>')
        h.append(f'<p class="ms-rotulo">{r_soltos}</p>')
        h.append('<div class="ms-cards">' + "".join(_cartao(md, v, convertidas, False) for v in soltos) + '</div>')
    elif vols:
        h.append('<div class="ms-cards">' + "".join(_cartao(md, v, convertidas, False) for v in vols) + '</div>')
    h.append("</div>")
    n_grupos = sum(1 for v in vols if len(v["filhos"]) >= (3 if grade else 2))
    vols = destaques + vols
    n_breve = sum(1 for v in vols if v["vazio"])
    cont = [f"<span><b>{len(vols)}</b> {'página' if len(vols) == 1 else 'páginas'}</span>"]
    if n_grupos and (grade or hibrido):
        cont.append(f"<span><b>{n_grupos}</b> {'grupo' if n_grupos == 1 else 'grupos'}</span>")
    if n_breve:
        cont.append(f'<span class="ms-contagem__breve"><b>{n_breve}</b> em breve</span>')
    if grade:
        cont.append('<label class="ms-filtro"><span class="mi-icone mi-icone--busca" aria-hidden="true"></span>'
                    '<input type="search" placeholder="Filtrar esta seção…" aria-label="Filtrar esta seção"></label>')
    return "\n".join(h), '<p class="ms-contagem">' + "".join(cont) + "</p>"


FICHA = re.compile(r"^[-*+][ \t]+\*\*(?P<c>[^*]+?):?\*\*:?[ \t]*(?P<v>.+)$")


def _rosto(md, texto, contagem, convertidas):
    """Envolve título + primeiro parágrafo (+ ficha) numa folha de rosto."""
    m = re.search(r"(?m)^# .+\n", texto)
    if not m:
        return texto
    resto = texto[m.end():]
    blocos = re.split(r"\n\s*\n", resto.lstrip("\n"), maxsplit=0)
    intro, ficha, usados = [], [], 0
    for b in blocos:
        bs = b.strip()
        if not intro and bs and not bs.startswith(("#", "<", "|", "!", ">", "-", "*", "+", "`")) and not re.match(r"\d+[.)]\s", bs):
            intro.append(bs); usados += 1; continue
        linhas = bs.splitlines()
        if intro and not ficha and linhas and all(FICHA.match(l.strip()) for l in linhas):
            ficha = [FICHA.match(l.strip()) for l in linhas]; usados += 1; continue
        break
    vol = _volume(md)
    partes = [_trilha(md, convertidas), "",
              f'<div class="ms-rosto ms-vol--{vol} mi-icone--{vol}" markdown>', "", m.group(0).rstrip("\n"), ""]
    partes += intro + [""] if intro else []
    if ficha:
        partes += ['<p class="ms-ficha">' + "".join(f"<span><b>{_esc(f.group('c').strip())}</b> {f.group('v').strip()}</span>" for f in ficha) + "</p>", ""]
    partes += [contagem, "", "</div>", ""]
    restante = "\n\n".join(blocos[usados:])
    return texto[:m.start()] + "\n".join(partes) + "\n" + restante


def aplicar_salas(notas, convertidas):
    """Notas de pasta com cartões viram telas de escolha no padrão da Biblioteca."""
    convertidas = dict(convertidas)
    NOMES.update({n.saida: n.nome for n in notas})
    for n in notas:
        if n.nota_de_pasta and n.saida in convertidas:
            itens = [m for m in map(ITEM_INDICE.match, map(str.strip, convertidas[n.saida].splitlines())) if m]
            if all(m.group("dest") for m in itens):
                continue
            for m in itens:
                if m.group("dest"):
                    DESTAQUES.add(posixpath.normpath(posixpath.join(posixpath.dirname(n.saida), unquote(m.group("h").split("#")[0]))))
    for n in notas:
        md = n.saida
        if not n.nota_de_pasta or md == ESTANTE_PAGINA or md not in convertidas:
            continue
        texto = convertidas[md]
        bloco = re.search(r'<div class="myra-indice[^"]*" markdown>\n(.*?)\n</div>', texto, re.S)
        if not bloco:
            # nota de pasta curta e sem links para as subpáginas: cartões automáticos
            filhos = _filhos(md, convertidas)
            corpo = re.sub(r"(?m)^# .*$", "", re.sub(r"^---\n.*?\n---\n", "", texto, flags=re.S))
            if (len(filhos) < 2 or len(texto_simples(corpo)) > SALA_AUTO_LIMITE
                    or any(posixpath.basename(k)[:-3] in texto for _, k in filhos)):
                continue
            linhas = []
            for t, k in filhos:
                r = resumo_da_nota(convertidas[k])
                linhas.append(f"- [{t}]({posixpath.relpath(k, posixpath.dirname(md))})"
                              + (f'<span class="myra-resumo">{r}</span>' if r else '<span class="myra-vazio">Em breve</span>' if r is None else ""))
            texto = texto.rstrip("\n") + '\n\n<div class="myra-indice" markdown>\n' + "\n".join(linhas) + "\n</div>\n"
            bloco = re.search(r'<div class="myra-indice[^"]*" markdown>\n(.*?)\n</div>', texto, re.S)
        sala, contagem = _sala(md, bloco.group(1).splitlines(), convertidas)
        if not sala:
            continue
        texto = texto[:bloco.start()] + sala + texto[bloco.end():]
        texto = _rosto(md, texto, contagem, convertidas)
        convertidas[md] = texto
    return convertidas


def aplicar_titulos(notas, convertidas):
    """Notas de pasta aparecem no menu como "Introdução"/"Visão Geral"; o cabeçalho e a aba
    do navegador usam o nome da nota (frontmatter title). Nomes repetidos ganham o da pasta
    de cima ("Tabelas · Alilio"), exceto o mais raso deles."""
    capas = [n for n in notas if n.nota_de_pasta and n.saida in convertidas]
    profundidade = {}
    for n in notas:
        d = n.rel.count("/")
        profundidade[n.nome] = min(profundidade.get(n.nome, d), d)
    repetidos = {nome for nome in profundidade if sum(1 for n in notas if n.nome == nome) > 1}
    for n in capas:
        titulo = n.nome
        partes = n.rel.split("/")
        if titulo in repetidos and n.rel.count("/") > profundidade[titulo] and len(partes) >= 3:
            titulo += " · " + partes[-3]
        texto = convertidas[n.saida]
        linha = "title: " + json.dumps(titulo, ensure_ascii=False) + "\n"
        if texto.startswith("---\n"):
            if not re.match(r"---\n(?:.*\n)*?title:", texto.split("\n---", 1)[0] + "\n"):
                texto = "---\n" + linha + texto[4:]
        else:
            texto = "---\n" + linha + "---\n\n" + texto
        convertidas[n.saida] = texto
    return convertidas


def aplicar_estante(convertidas):
    """Redesenha a Visão Geral da Biblioteca como estante (lombadas + cartões com ícone)."""
    pag = ESTANTE_PAGINA
    if pag not in convertidas:
        return convertidas
    texto = convertidas[pag]
    bloco = re.search(r'<div class="myra-indice[^"]*" markdown>\n(.*?)\n</div>', texto, re.S)
    if not bloco:
        return convertidas
    base = posixpath.dirname(pag)
    volumes = []
    for linha in bloco.group(1).splitlines():
        m = ITEM_INDICE.match(linha.strip())
        if not m:
            continue
        alvo = posixpath.normpath(posixpath.join(base, unquote(m.group("h").split("#")[0])))
        pasta = posixpath.dirname(alvo)
        chave_ico = posixpath.basename(pasta) if pasta != base else posixpath.basename(alvo)[:-3]
        exemplos = []
        if pasta != base:
            for k in sorted(convertidas, key=lambda k: chave(k)):
                rel = posixpath.relpath(k, pasta)
                partes = rel.split("/")
                if k == alvo or rel.startswith(".."):
                    continue
                if len(partes) == 1 or (len(partes) == 2 and partes[1] == partes[0] + ".md"):
                    exemplos.append((_titulo_md(convertidas[k], partes[0][:-3]), k))
        volumes.append(dict(titulo=m.group("t"), alvo=alvo, ico=chave_ico, resumo=m.group("r") or "",
                            exemplos=exemplos[:ESTANTE_EXEMPLOS]))
    if not volumes:
        return convertidas
    esc = lambda t: t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")
    alturas = [12.5, 11, 13.1, 11.9, 10, 12.8, 11.5, 10.7]
    h = ['<div class="myra-biblioteca">',
         '<label class="mb-busca" for="__search"><span class="mi-icone mi-icone--busca" aria-hidden="true"></span>'
         'Buscar na Biblioteca…</label>',
         '<nav class="mb-estante" aria-label="Volumes da Biblioteca">']
    for i, v in enumerate(volumes):
        h.append(f'<a class="mb-lombada mb-lombada--{i % 8}" style="--mb-altura:{alturas[i % len(alturas)]}rem" '
                 f'href="{_url_pasta(pag, v["alvo"])}" title="{esc(v["titulo"])}">'
                 f'<span class="mb-lombada__n">{ROMANOS[i] if i < len(ROMANOS) else i + 1}</span>'
                 f'<span class="mb-lombada__nome">{esc(v["titulo"])}</span>'
                 f'<span class="mi-icone mi-icone--{v["ico"]}" aria-hidden="true"></span></a>')
    h.append(f'<p class="mb-estante__dica">{len(volumes)} volumes na estante. Puxe um para abrir.</p></nav>')
    h.append('<div class="mb-volumes">')
    for i, v in enumerate(volumes):
        ex = "".join(f'<a href="{_url_pasta(pag, k)}">{esc(t)}</a>' for t, k in v["exemplos"])
        h.append(f'<article class="mb-volume mb-volume--{i % 8}"><span class="mb-volume__fita"></span><div class="mb-volume__corpo">'
                 f'<a class="mb-volume__titulo" href="{_url_pasta(pag, v["alvo"])}">'
                 f'<span class="mi-icone mi-icone--{v["ico"]}" aria-hidden="true"></span>{esc(v["titulo"])}</a>'
                 + (f'<p>{v["resumo"]}</p>' if v["resumo"] else "")
                 + (f'<div class="mb-exemplos">{ex}</div>' if ex else "") + '</div></article>')
    h.append('</div>')
    cal = next((v for v in volumes if v["ico"] == "calendario"), None)
    if cal:
        h.append('<section class="mb-tempo"><div class="mb-tempo__texto"><p class="mb-tempo__titulo">O tempo em Myra</p>'
                 f'<p>Um calendário de treze meses, em honra aos treze guardiões do Zodíaco. '
                 f'<a href="{_url_pasta(pag, cal["alvo"])}">Ver o Calendário ›</a></p></div><div class="mb-tempo__numeros">'
                 '<div><b>13</b>meses</div><div><b>28</b>dias por mês</div><div><b>364</b>dias no ano</div>'
                 f'<div class="mb-tempo__ano"><b>{ANO_CORRENTE}</b>ano corrente</div></div></section>')
    h.append('</div>')
    novo = texto[:bloco.start()] + "\n".join(h) + texto[bloco.end():]
    if not novo.startswith("---\n"):
        novo = "---\nhide:\n  - navigation\n  - toc\n---\n\n" + novo
    convertidas = dict(convertidas)
    convertidas[pag] = novo
    return convertidas


# ------------------------------ ícones ------------------------------

EMOJI_RE = re.compile("(" + "|".join(sorted(map(re.escape, EMOJI_ICONES), key=len, reverse=True)) + ")\ufe0f?")


def _icone_da_nota(md):
    s = posixpath.splitext(posixpath.basename(md or ""))[0]
    pai = posixpath.basename(posixpath.dirname(md or ""))
    if f"{pai}/{s}" in ICONES_PASTAS:
        return f"{pai}-{s}"
    return f"a-{s}" if s in ICONES_NOTAS else ""


def _icone_do_emoji(ico):
    m = EMOJI_RE.fullmatch((ico or "").strip().replace("\u200d", ""))
    return EMOJI_ICONES[m.group(1)] if m else ""


def _span_icone(m):
    return f'<span class="myra-ico myra-ico--{EMOJI_ICONES[m.group(1)]}" aria-hidden="true"></span>'


def aplicar_icones(convertidas):
    """Última passada: emojis conhecidos viram ícones (fora de blocos de código e de atributos HTML)."""
    resultado = {}
    for md, texto in convertidas.items():
        linhas, cerca = texto.split("\n"), False
        fim_fm = linhas.index("---", 1) if linhas and linhas[0] == "---" and "---" in linhas[1:] else -1
        for i, l in enumerate(linhas):
            if i <= fim_fm:
                continue   # frontmatter (título, descrição) fica como está
            if l.lstrip().startswith("```"):
                cerca = not cerca
            if cerca or not EMOJI_RE.search(l):
                continue
            # só no texto: separa as tags HTML e o código inline e troca o resto
            partes = re.split(r"(<[^>]*>|`[^`]*`)", l)
            linhas[i] = "".join(p if k % 2 else EMOJI_RE.sub(_span_icone, p) for k, p in enumerate(partes))
        resultado[md] = "\n".join(linhas)
    return resultado


def main():
    ap = argparse.ArgumentParser(description="Publica o vault de Myra na Wiki.")
    ap.add_argument("--vault", default=VAULT)
    ap.add_argument("--wiki", default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    ap.add_argument("--imagens-extras", action="append", help="outra pasta com imagens (pode repetir)")
    ap.add_argument("--simular", action="store_true", help="não grava nada, só mostra o relatório")
    ap.add_argument("--build", action="store_true", help="roda mkdocs build --strict no fim")
    a = ap.parse_args()

    if a.imagens_extras:
        IMAGENS_EXTRAS[:] = a.imagens_extras
    docs = os.path.join(a.wiki, "docs")
    if not os.path.isdir(a.vault):
        sys.exit(f"Vault não encontrado: {a.vault}")
    pasta_ico = os.path.join(docs, *ICONES_GI.split("/"), "arquetipos")
    if os.path.isdir(pasta_ico):
        ICONES_NOTAS.update(f[:-4] for f in os.listdir(pasta_ico) if f.endswith(".svg"))
    raiz_ico = os.path.dirname(pasta_ico)
    for d in (os.listdir(raiz_ico) if os.path.isdir(raiz_ico) else []):
        if d != "arquetipos" and os.path.isdir(os.path.join(raiz_ico, d)):
            ICONES_PASTAS.update(f"{d}/{f[:-4]}" for f in os.listdir(os.path.join(raiz_ico, d)) if f.endswith(".svg"))
    v = Vault(a.vault)
    pub = Publicador(v, docs)
    publicadas = sorted((n for n in v.notas.values() if n.publicar), key=lambda n: n.rel)
    convertidas = {n.saida: pub.converter(n) for n in publicadas}
    convertidas = aplicar_cartoes(publicadas, convertidas)
    convertidas = aplicar_navbox(publicadas, convertidas)
    convertidas = aplicar_salas(publicadas, convertidas)
    convertidas = aplicar_estante(convertidas)
    convertidas = aplicar_titulos(publicadas, convertidas)
    convertidas = aplicar_icones(convertidas)

    blocos = {}
    for secao_vault, secao_docs in SECOES.items():
        blocos[secao_vault] = pub.yaml_menu([{secao_vault: pub.menu(secao_vault)}], 2)

    ocultas = [n.rel for n in v.notas.values() if not n.publicar and not n.segredo and n.secao in SECOES]
    secretas = [n for n in v.notas.values() if n.segredo]

    # trava contra vazamento: o nome de uma nota secreta não pode sair em lugar nenhum
    termos = termos_secretos(v.notas.values())
    if termos:
        textos = {f"docs/{k}": t for k, t in convertidas.items()}
        textos["mkdocs.yml (menu)"] = "\n".join("\n".join(b) for b in blocos.values())
        pasta_ger = os.path.join(docs, "assets", "geradores")
        for r, _, fs in os.walk(pasta_ger):
            for f in fs:
                if f.endswith((".js", ".json", ".md", ".html", ".txt")):
                    c = os.path.join(r, f)
                    textos[os.path.relpath(c, a.wiki).replace(os.sep, "/")] = open(c, encoding="utf-8", errors="replace").read()
        achados = vazamentos(termos, textos)
        if achados:
            print("\nPUBLICAÇÃO CANCELADA: segredo à mostra. Nada foi gravado.\n"
                  "Marque estes trechos no vault (## Título #segredo, > [!segredo], ou reescreva):\n")
            for nome, k, termo, trecho in achados:
                print(f"  {nome}:{k}  [{termo}]  …{trecho}…")
            sys.exit(2)

    if not a.simular:
        for pasta in list(SECOES.values()) + [PASTA_IMAGENS]:
            shutil.rmtree(os.path.join(docs, pasta), ignore_errors=True)
        for saida, texto in convertidas.items():
            destino = os.path.join(docs, *saida.split("/"))
            os.makedirs(os.path.dirname(destino), exist_ok=True)
            open(destino, "w", encoding="utf-8", newline="\n").write(texto)
        os.makedirs(os.path.join(docs, PASTA_IMAGENS), exist_ok=True)
        for rel, nome in pub.imagens.items():
            shutil.copy2(v.anexos[rel], os.path.join(docs, PASTA_IMAGENS, nome))
        atualizar_mkdocs(os.path.join(a.wiki, "mkdocs.yml"), blocos)

    geradores = links_dos_geradores(docs, set(convertidas))

    # relatório
    rel = [f"# Relatório de publicação\n",
           f"- Notas publicadas: **{len(publicadas)}**",
           f"- Notas ocultas: **{len(ocultas)}**",
           f"- Notas secretas (nomes não listados): **{len(secretas)}**",
           f"- Imagens copiadas: **{len(pub.imagens)}**",
           f"- Notas com avisos: **{len(pub.avisos)}**\n"]
    if v.colisoes:
        rel.append("## Notas com o mesmo endereço na Wiki (renomeie uma delas)\n")
        rel += [f"- `{x}` e `{y}`" for x, y in v.colisoes] + [""]
    if pub.avisos:
        rel.append("## Avisos por nota\n")
        for nota, msgs in sorted(pub.avisos.items()):
            rel.append(f"### {nota}\n")
            rel += [f"- {m}" for m in msgs] + [""]
    if v.ambiguos:
        rel.append("## Links ambíguos (o caminho serve para mais de uma nota; foi usada a mais próxima)\n")
        rel += [f"- `{origem}`: `[[{alvo}]]` → " + ", ".join(f"`{c}`" for c in cands)
                for (origem, alvo), cands in sorted(v.ambiguos.items())] + [""]
    if geradores:
        rel.append("## Links quebrados nos dados dos geradores\n")
        rel += [f"- `{arq}`: `{cam}`" for arq, cam in geradores] + [""]
    rel.append("## Notas ocultas (não publicadas)\n")
    rel += [f"- `{x}`" for x in sorted(ocultas)]
    texto_rel = "\n".join(rel) + "\n"
    caminho_rel = os.path.join(a.wiki, "relatorio-publicacao.md")
    if not a.simular:
        open(caminho_rel, "w", encoding="utf-8").write(texto_rel)
    print(f"{len(publicadas)} notas publicadas, {len(ocultas)} ocultas, {len(pub.imagens)} imagens, "
          f"{sum(len(x) for x in pub.avisos.values())} avisos.")
    if v.ambiguos:
        print(f"Atenção: {len(v.ambiguos)} link(s) ambíguo(s) (veja o relatório).")
    if geradores:
        print(f"Atenção: {len(geradores)} link(s) quebrado(s) nos dados dos geradores (veja o relatório).")
    print(("Relatório: " + caminho_rel) if not a.simular else texto_rel)

    if a.build and not a.simular:
        r = subprocess.run([sys.executable, "-m", "mkdocs", "build", "--strict"], cwd=a.wiki)
        if r.returncode == 0 and termos:
            # confere o site pronto também (índice de busca, sitemap, páginas)
            site = os.path.join(a.wiki, "site")
            textos = {}
            for raiz, ds, fs in os.walk(site):
                ds[:] = [d for d in ds if d != ".git"]
                for f in fs:
                    if f.endswith((".html", ".json", ".xml", ".js", ".txt", ".md")):
                        c = os.path.join(raiz, f)
                        textos[os.path.relpath(c, a.wiki).replace(os.sep, "/")] = open(c, encoding="utf-8", errors="replace").read()
            achados = vazamentos(termos, textos)
            if achados:
                print("\nATENÇÃO: segredo encontrado no site gerado. NÃO publique o site.\n")
                for nome, k, termo, trecho in achados[:50]:
                    print(f"  {nome}:{k}  [{termo}]  …{trecho[:160]}…")
                sys.exit(3)
            print("Site conferido: nenhum segredo encontrado.")
        sys.exit(r.returncode)


if __name__ == "__main__":
    main()
