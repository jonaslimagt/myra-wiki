"""Gera os ícones da Wiki a partir do pacote game-icons.net (CC BY 3.0).

Uso: python scripts/icones.py CAMINHO_DO_PACOTE_GAME_ICONS
(pasta que contém icons/000000/ffffff/1x1/<autor>/<nome>.svg, do zip de game-icons.net)

Para trocar ou adicionar um ícone, edite ARQ abaixo (nome no site -> nome no game-icons.net)
e rode de novo. Chaves "a-<slug>" são ícones de cartões de nota (ex.: arquétipos), usados
pelo publicar.py quando a nota tem esse slug. Saída: docs/assets/icones/gi/ (SVG, icones.css,
CREDITOS.txt) e docs/assets/geradores/nucleo/icones.js.
"""
# nome do ícone no site -> arquivo do game-icons.net
ARQ = {
 # interface dos geradores
 "dado":"perspective-dice-six-faces-random","pergaminho":"scroll-unfurled","brilho":"sparkles",
 "salvar":"save","lixeira":"trash-can","aviso":"hazard-sign","segredo":"silenced","caneca":"beer-stein",
 "trofeu":"trophy","alvo":"archery-target","gancho":"hook","arco":"mountain-road","copiar":"files",
 "mascaras":"drama-masks","espadas":"crossed-swords","mapa":"treasure-map","caixa":"wooden-crate","saco":"swap-bag",
 "raio":"lightning-trio","cadeado":"padlock","cadeado-aberto":"padlock-open","dna":"dna1",
 "oracao":"prayer","pena":"quill-ink","espada":"broadsword","mochila":"backpack","moedas":"two-coins",
 "exportar":"share","pagina":"folded-paper","imagem":"mona-lisa","dados-json":"papers","engrenagem":"cog",
 "pata":"paw-print","estrela":"star-formation","medalha":"rank-3","patamar":"rank-3","especie":"elf-ear","organizacao":"vertical-banner","monstros":"spiked-dragon-head","classes":"sword-in-stone","divindades":"holy-grail","organizacoes":"knight-banner","equipamentos":"knapsack","aventuras":"treasure-map","caverna":"cave-entrance","ideia":"light-bulb",
 "vila":"village","ferramentas":"hammer-nails","pessoa":"person","ampulheta":"hourglass","casa":"house",
 "etiqueta":"price-tag","escudo":"shield","conversa":"conversation","calendario":"calendar","bussola":"compass",
 # Arcontes (cartões do Panteão): "pasta/nota"
 "panteao/acesso":"double-face-mask", "panteao/arcanista":"star-swirl", "panteao/arrebol":"sun", "panteao/artifice":"anvil-impact", "panteao/coletora":"raven", "panteao/farol":"old-lantern", "panteao/flagelador":"scythe", "panteao/indomavel":"moon-claws", "panteao/jardineira":"tree-growth", "panteao/magistrada":"scales", "panteao/menestrel":"lyre", "panteao/navegante":"oyster-pearl", "panteao/negociador":"shaking-hands", "panteao/ocultista":"heptagram", "panteao/pastor":"shepherds-crook", "panteao/pelegrino":"wingfoot", "panteao/superiora":"sun-spear", "panteao/trapaceiro":"snake-tongue", "panteao/usurpador":"crowned-skull", "panteao/zelosa":"rose",
 # arquétipos
 "a-bruxo":"pointy-hat","a-feiticeiro":"fire-ray","a-invocador":"minions","a-mago":"spell-book","a-pactuado":"chained-heart",
 "a-alquimista":"potion-ball","a-canhoneiro":"cannon","a-engenheiro":"spanner","a-ferreiro-de-batalha":"anvil-impact","a-medico":"health-normal","a-piloto":"mecha-head",
 "a-bucaneiro":"pirate-flag","a-franco-atirador":"crosshair","a-magiatirador":"ray-gun","a-mosqueteiro":"musket","a-pistoleiro":"revolver",
 "a-abominacao":"dragon-head","a-berserker":"enrage","a-colosso":"giant","a-conquistador":"battle-axe","a-gladiador":"gladius","a-tempestuoso":"lightning-storm","a-totemico":"totem-head",
 "a-apostador":"rolling-dices","a-bailarino":"ballerina-shoes","a-bufao":"jester-hat","a-ilusionista":"top-hat","a-menestrel":"lyre","a-trovador":"quill-ink",
 "a-apostata":"broken-shield","a-campeao":"laurels-trophy","a-carrasco":"executioner-hood","a-ginete":"cavalry","a-paladino":"winged-sword","a-samurai":"katana","a-sentinela":"tower-flag",
 "a-capelao":"church","a-frade":"robe","a-inquisidor":"torch","a-martir":"bleeding-heart","a-oraculo":"all-seeing-eye",
 "a-animalista":"bear-face","a-elementalista":"wave-crest","a-fungimante":"mushroom-gills","a-herbalista":"herbs-bundle","a-xama":"wizard-staff",
 "a-arqueiro":"bowman","a-arsenal":"sword-array","a-duelista":"fencer","a-encouracado":"breastplate","a-homem-de-armas":"visored-helm","a-lanceiro":"spear-hook","a-virtuoso":"sword-spin",
 "a-assassino":"plain-dagger","a-detetive":"magnifying-glass","a-envenenador":"poison-bottle","a-espiao":"hood","a-ladrao":"robber-hand","a-partisano":"molotov","a-trapaceiro":"card-joker",
 "a-brigao":"wooden-chair","a-dobrador":"whirlwind","a-imobilizador":"grab","a-mestre-bebado":"jug","a-monge":"meditation","a-pugilista":"fist",
 "a-avatar":"aura","a-eco":"two-shadows","a-exconjurado":"cursed-star","a-mistico":"magic-swirl","a-psionico":"brain","a-runico":"rune-stone",
 "a-aristocrata":"crown","a-carteador":"chess-knight","a-comandante":"rank-3","a-mafioso":"fedora","a-mercador":"coins",
 "a-anatema":"bloody-sword","a-cacador":"hunting-horn","a-cacador-de-recompensas":"wanted-reward","a-falcoeiro":"falcon-moon","a-guardiao":"oak","a-treinador":"wolf-head",
}
import os, re, sys, json
GI = os.path.join(sys.argv[1], 'icons/000000/ffffff/1x1')
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
idx = {}
for autor in sorted(os.listdir(GI)):
    for f in os.listdir(os.path.join(GI, autor)):
        idx.setdefault(f[:-4], (autor, os.path.join(GI, autor, f)))
saida = os.path.join(REPO, 'docs/assets/icones/gi')
os.makedirs(os.path.join(saida, 'arquetipos'), exist_ok=True)
js, creditos = {}, {}
for chave, nome in ARQ.items():
    autor, cam = idx[nome]
    t = open(cam, encoding='utf8').read()
    t = t.replace('<path fill="#fff" d="M0 0h512v512H0z"/>', '').replace('<path d="M0 0h512v512H0z"/>', '')
    corpo = re.search(r'<svg[^>]*>(.*)</svg>', t, re.S).group(1)
    corpo = re.sub(r'\sfill="#000"', '', corpo)
    assert '#fff' not in corpo, (nome, corpo[:200])
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{corpo}</svg>\n'
    if '/' in chave:
        os.makedirs(os.path.join(saida, os.path.dirname(chave)), exist_ok=True)
        open(os.path.join(saida, chave + '.svg'), 'w').write(svg)
    elif chave.startswith('a-'):
        open(os.path.join(saida, 'arquetipos', chave[2:] + '.svg'), 'w').write(svg)
    else:
        open(os.path.join(saida, chave + '.svg'), 'w').write(svg)
        js[chave] = corpo
    creditos.setdefault(autor, set()).add(nome)
linhas = ["// Ícones da interface dos geradores (game-icons.net, CC BY 3.0).",
          "// Gerado a partir de docs/assets/icones/gi; o SVG vai embutido para sair",
          "// também no PDF e na imagem exportada. Use ico('nome').",
          "const P = {"]
for k in sorted(js):
    linhas.append(f"  {json.dumps(k)}: {json.dumps(js[k], ensure_ascii=False)},")
linhas += ["};", "",
 "export function ico(nome, classe = '') {",
 "  const p = P[nome];",
 "  if (!p) return '';",
 "  return `<svg class=\"myra-ico${classe ? ' ' + classe : ''}\" viewBox=\"0 0 512 512\" width=\"1.15em\" height=\"1.15em\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\">${p}</svg>`;",
 "}", "",
 "// url() para CSS (máscaras em ::before), já embutida: funciona no PDF e na imagem exportada.",
 "export function icoUrl(nome) {",
 "  const p = P[nome] || '';",
 "  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'>${p.replaceAll('\"', \"'\")}</svg>`;",
 "  return `url(\"data:image/svg+xml,${encodeURIComponent(svg)}\")`;",
 "}", "",
 "// Rótulo com ícone: ico + texto, para títulos e botões.",
 "export const comIco = (nome, texto) => `${ico(nome)} ${texto}`;", ""]
open(os.path.join(REPO, 'docs/assets/geradores/nucleo/icones.js'), 'w').write('\n'.join(linhas))
with open(os.path.join(saida, 'CREDITOS.txt'), 'w') as f:
    f.write("Ícones de game-icons.net (https://game-icons.net), licença CC BY 3.0\n(https://creativecommons.org/licenses/by/3.0/). Cores removidas para uso como máscara.\n\n")
    for a in sorted(creditos): f.write(f"{a}: {', '.join(sorted(creditos[a]))}\n")
print(len(ARQ), 'ícones;', sorted(creditos))

# CSS das páginas: .myra-ico--<nome> e .myra-ico--a-<arquétipo> (máscara, herda a cor do texto)
css = ["/* Gerado: ícones game-icons.net (CC BY 3.0) como máscara. Cor = color do elemento. */",
       ".md-typeset span.myra-ico, span.myra-ico {",
       "  display: inline-block; flex: none; width: 1.15em; height: 1.15em; vertical-align: -.2em;",
       "  background-color: currentColor;",
       "  -webkit-mask: var(--ico) center / contain no-repeat; mask: var(--ico) center / contain no-repeat;",
       "}"]
for chave in sorted(ARQ):
    arq = chave if "/" in chave else ("arquetipos/" + chave[2:]) if chave.startswith("a-") else chave
    css.append(f'.myra-ico--{chave.replace("/", "-")} {{ --ico: url("{arq}.svg"); }}')
open(os.path.join(saida, 'icones.css'), 'w').write("\n".join(css) + "\n")
