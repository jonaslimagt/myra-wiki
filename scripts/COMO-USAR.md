# Como publicar o vault na Wiki

O vault do Obsidian é a fonte. O `publicar.py` gera as pastas `docs/biblioteca`, `docs/literatura` e `docs/imagens` e também o menu do `mkdocs.yml`.

> **Não edite à mão** nada dentro de `docs/biblioteca`, `docs/literatura` ou `docs/imagens`. Esses arquivos são apagados e recriados a cada publicação. Edite sempre no Obsidian.
> `docs/index.md`, `docs/generator`, `docs/assets` e `docs/vendor` não são tocados pelo script.

## Publicar

No PowerShell, dentro de `C:\Users\jonas\Documents\Myra\myra-wiki-ptbr`:

```powershell
..\venv\Scripts\python.exe scripts\publicar.py --build
```

- `--build` roda `mkdocs build --strict` no fim. Se terminar sem erro, está pronto para commit e push.
- `--simular` só mostra o relatório e não grava nada.
- O relatório fica em `relatorio-publicacao.md`, com links quebrados, imagens que faltam e notas ocultas.

## Como escrever no Obsidian

- Links: pode usar `[[Nota]]`, `[[Nota|texto]]`, `[[Nota#Seção]]` ou links Markdown normais. O script entende todos.
- Imagens: `![[foto.png]]` ou `![[foto.png|350]]`, onde o número é a largura. Elas são copiadas para `docs/imagens` com nome limpo.
- Título: o nome do arquivo vira o título (`# Nome`), a menos que a nota já comece com um `#`.
- Nota de pasta (`Elfos/Elfos.md`) vira a "Introdução" da seção no menu. Uma nota com `tags: [MOC]` também conta como nota de pasta.
- Callouts (`> [!note]`) viram caixas do MkDocs.
- Linhas só com tags (`#Myra #Raças`) e o bloco do Zoottelkeeper não aparecem na Wiki.

## Esconder coisas da Wiki

- Nota inteira: coloque no frontmatter
  ```yaml
  ---
  wiki: false
  ---
  ```
- Trecho: escreva entre `%%` e `%%` (comentário do Obsidian).
- Pasta inteira: adicione na lista `OCULTAR`, no topo do `publicar.py`. Hoje ela esconde `Campanhas`, `Notas`, `Classes/T20`, `Magicpunk Fantasy Classes` e os `Capítulos` do livro.
- Um link para uma nota escondida vira texto normal, sem link. Assim nada vaza.

## Configuração

Tudo fica no topo do `publicar.py`: o caminho do vault, as seções publicadas, a lista `OCULTAR`, os rótulos do menu e `IMAGENS_EXTRAS`, que são as pastas fora do vault onde também se procuram imagens. Hoje ela inclui `Documents\Obsidian`, onde estão as bandeiras.

# Geradores

O código dos geradores fica em `docs/assets/geradores`. Não há etapa de build: são módulos JavaScript que o navegador carrega direto.

```
docs/assets/geradores/
  carregar.js      monta o gerador certo em cada página (único script no mkdocs.yml)
  geradores.css    todos os estilos dos geradores
  dados/           tabelas: espécies, classes, origens, complicações, arcontes, equipamentos
  nucleo/          peças comuns: sorteio, texto, histórico, exportação, links da Wiki
  aventureiros/    gerador.js (regras) e interface.js (tela)
  equipamentos/    gerador.js (regras) e interface.js (tela)
```

## Editar as tabelas

Quase tudo o que muda no dia a dia está em `dados/`:

- `especies.js`: espécies jogáveis e subtipos. Só entra o que já é jogável.
- `classes.js`: classes, arquétipos, atributos preferidos e padrão de equipamento de cada um.
- `personagem.js`: atributos, origens, complicações, arcontes e a chance de devoção.
- `equipamentos.js`: categorias de armas, recipientes, itens de inventário, dinheiro e os padrões de equipamento. As marcações dos padrões estão explicadas no próprio arquivo.

O campo `wiki` liga um item à nota da Wiki (caminho a partir de `docs/`, como `biblioteca/ancestralidades/anao.md`). A ficha do personagem usa esse link. O `publicar.py` confere esses caminhos e lista os quebrados no relatório.

Não mude o `id` de espécies e classes que já existem: o histórico salvo no navegador usa esses ids.

## Testes

Com o Node.js instalado, na pasta `myra-wiki-ptbr`:

```powershell
node --test
```
