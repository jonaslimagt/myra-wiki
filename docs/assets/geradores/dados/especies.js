// Espécies jogáveis no Gerador de Aventureiros. Só entra aqui o que já é jogável.
// wiki: caminho da nota na Wiki (a partir de docs/). O publicar.py avisa se o caminho não existir.
// A chave e o id não devem mudar: o histórico salvo no navegador usa esses ids.
// article: 'Um' ou 'Uma', usado no início da descrição.
// traits: características adicionais sorteadas para a espécie (tabelas das notas da Wiki).
//   Cada uma tem name (opcional) e options. Cada opção tem value (texto completo da tabela, mostrado na ficha),
//   short (forma curta, usada no seletor), phrase (nas que têm nome: trecho da descrição completa,
//   ex.: 'pele turquesa') e weight (peso no sorteio, padrão 1).

export const SPECIES = {
  aberrante: {
    id: 'aberrante',
    name: 'Aberrante',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/aberrante.md',
    subtypes: [],
    lore: 'Uma criatura deformada pela corrupção de forças além da compreensão'
  },
  'anão': {
    id: 'anão',
    name: 'Anão',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/anao.md',
    subtypes: [],
    lore: 'Um resiliente habitante das montanhas e cavernas'
  },
  centauro: {
    id: 'centauro',
    name: 'Centauro',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/centauro.md',
    subtypes: [],
    lore: 'Um ser metade humano, metade cavalo das planícies'
  },
  dampiro: {
    id: 'dampiro',
    name: 'Dampiro',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/dampiro.md',
    subtypes: [],
    lore: 'Um meio-vampiro com sede de vida e sombras'
  },
  deva: {
    id: 'deva',
    name: 'Deva',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/deva.md',
    subtypes: [
      { name: 'Protetor' },
      { name: 'Caído' }
    ],
    lore: 'Um ser celestial com propósito divino',
    traits: [
      {
        options: [
          { value: 'Possui quatro olhos, ao invés de dois.', short: 'quatro olhos' },
          { value: 'Suas escleras são totalmente negras ou outro tom estranho para os outros.', short: 'escleras negras' },
          { value: 'Seu tom de pele é bem diferente do habitual: azul, vermelho, branco etc.', short: 'cor incomum' },
          { value: 'Inscritos em uma língua exótica, como Celestial ou Infernal, recobrem seu corpo.', short: 'inscrições pelo corpo' },
          { value: 'Possui chifres, quantos quiser.', short: 'chifres' },
          { value: 'Possui dois polegares em cada mão.', short: 'polidactilia' },
          { value: 'Seu porte físico é maior e mais largo que o normal.', short: 'porte avantajado' },
          { value: 'Quem encara suas pupilas pode ver as estrelas e as nebulosas do céu.', short: 'estrelas nas pupilas' },
          { value: 'Possui uma cauda proeminente.', short: 'cauda proeminente' },
          { value: 'Chamas incandescentes parecem queimar entre seus cabelos.', short: 'chamas nos cabelos' },
          { value: 'Possui asas vestigiais nas costas, ou cicatrizes profundas no lugar delas.', short: 'asas vestigiais' },
          { value: 'Uma leve auréola de luz ou escuridão sempre circunda sua cabeça.', short: 'auréola' }
        ]
      }
    ]
  },
  draconato: {
    id: 'draconato',
    name: 'Draconato',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/draconato.md',
    subtypes: [
      { name: 'Azul' },
      { name: 'de Cobre' },
      { name: 'Branco' },
      { name: 'de Prata' },
      { name: 'Negro' },
      { name: 'de Ouro' },
      { name: 'Verde' },
      { name: 'de Mercúrio' },
      { name: 'Vermelho' },
      { name: 'de Bronze' }
    ],
    lore: 'Um descendente dos dragões com orgulho ancestral'
  },
  gnomo: {
    id: 'gnomo',
    name: 'Gnomo',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/gnomo.md',
    subtypes: [],
    lore: 'Um pequeno inventor curioso e engenhoso'
  },
  golem: {
    id: 'golem',
    name: 'Golem',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/golem.md',
    subtypes: [
      { name: 'de Carne' },
      { name: 'de Cristal' },
      { name: 'de Gelo' },
      { name: 'de Madeira' },
      { name: 'de Metal' },
      { name: 'de Pedra' },
      { name: 'de Porcelana' },
      { name: 'de Sucata' }
    ],
    lore: 'Uma construção animada por magia ou ciência',
    traits: [
      {
        name: 'Núcleo',
        // 1d6: 1-2 alquímico, 3-4 elemental (elemento sorteado), 5-6 vapor
        options: [
          { value: 'Alquímico', short: 'Alquímico', phrase: 'núcleo alquímico', weight: 6 },
          { value: 'Elemental de água', short: 'Elemental de água', phrase: 'núcleo elemental de água', weight: 1 },
          { value: 'Elemental de fogo', short: 'Elemental de fogo', phrase: 'núcleo elemental de fogo', weight: 1 },
          { value: 'Elemental de terra', short: 'Elemental de terra', phrase: 'núcleo elemental de terra', weight: 1 },
          { value: 'Elemental de ar', short: 'Elemental de ar', phrase: 'núcleo elemental de ar', weight: 1 },
          { value: 'Elemental de luz', short: 'Elemental de luz', phrase: 'núcleo elemental de luz', weight: 1 },
          { value: 'Elemental de trevas', short: 'Elemental de trevas', phrase: 'núcleo elemental de trevas', weight: 1 },
          { value: 'Vapor', short: 'Vapor', phrase: 'núcleo a vapor', weight: 6 }
        ]
      },
      {
        name: 'Tamanho',
        // 1d6: 1 pequeno, 2-5 médio, 6 grande
        options: [
          { value: 'Pequeno', short: 'Pequeno', phrase: 'tamanho pequeno', weight: 1 },
          { value: 'Médio', short: 'Médio', phrase: 'tamanho médio', weight: 4 },
          { value: 'Grande', short: 'Grande', phrase: 'tamanho grande', weight: 1 }
        ]
      }
    ]
  },
  harpia: {
    id: 'harpia',
    name: 'Harpia',
    article: 'Uma',
    wiki: 'biblioteca/ancestralidades/harpia.md',
    subtypes: [],
    lore: 'Uma criatura alada com garras afiadas'
  },
  humano: {
    id: 'humano',
    name: 'Humano',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/humano.md',
    subtypes: [],
    lore: 'Um ser versátil e adaptável de Myra'
  },
  jotum: {
    id: 'jotum',
    name: 'Jotum',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/jotum.md',
    subtypes: [],
    lore: 'Um gigante das terras geladas'
  },
  kobold: {
    id: 'kobold',
    name: 'Kobold',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/kobold.md',
    subtypes: [
      { name: 'Azul' },
      { name: 'de Cobre' },
      { name: 'Branco' },
      { name: 'de Prata' },
      { name: 'Negro' },
      { name: 'de Ouro' },
      { name: 'Verde' },
      { name: 'de Mercúrio' },
      { name: 'Vermelho' },
      { name: 'de Bronze' }
    ],
    lore: 'Um pequeno reptiliano astuto e trabalhador'
  },
  miconideo: {
    id: 'miconideo',
    name: 'Miconídeo',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/miconideo.md',
    subtypes: [],
    lore: 'Um ser fúngico da floresta profunda'
  },
  mirmidone: {
    id: 'mirmidone',
    name: 'Mirmidone',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/mirmidone.md',
    subtypes: [],
    lore: 'Um guerreiro formiga com disciplina férrea'
  },
  oni: {
    id: 'oni',
    name: 'Oni',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/oni.md',
    subtypes: [],
    lore: 'Povo adotado pela Magistrada, guardião dos oásis e conhecimentos perdidos',
    traits: [
      {
        name: 'Cor',
        options: [
          { value: 'Vermelho', short: 'Vermelho', phrase: 'pele vermelha' },
          { value: 'Laranja', short: 'Laranja', phrase: 'pele laranja' },
          { value: 'Bronze', short: 'Bronze', phrase: 'pele bronze' },
          { value: 'Rosa', short: 'Rosa', phrase: 'pele rosa' },
          { value: 'Vinho', short: 'Vinho', phrase: 'pele vinho' },
          { value: 'Violeta', short: 'Violeta', phrase: 'pele violeta' },
          { value: 'Amarelo', short: 'Amarelo', phrase: 'pele amarela' },
          { value: 'Turquesa', short: 'Turquesa', phrase: 'pele turquesa' },
          { value: 'Índigo', short: 'Índigo', phrase: 'pele índigo' },
          { value: 'Branco', short: 'Branco', phrase: 'pele branca' },
          { value: 'Cinza', short: 'Cinza', phrase: 'pele cinza' },
          { value: 'Preto', short: 'Preto', phrase: 'pele preta' }
        ]
      },
      {
        name: 'Chifres',
        options: [
          { value: 'Chifres curtos frontais', short: 'Curtos frontais', phrase: 'chifres curtos frontais' },
          { value: 'Chifres finos e curvos laterais', short: 'Finos laterais', phrase: 'chifres finos e curvos laterais' },
          { value: 'Chifres caprinos', short: 'Caprinos', phrase: 'chifres caprinos' },
          { value: 'Chifre único curto na lateral da testa', short: 'Único na testa', phrase: 'chifre único curto na lateral da testa' },
          { value: 'Chifres longos frontais para cima', short: 'Longos para cima', phrase: 'chifres longos frontais para cima' },
          { value: 'Chifres de touro', short: 'De touro', phrase: 'chifres de touro' },
          { value: 'Chifres de búfalo', short: 'De búfalo', phrase: 'chifres de búfalo' },
          { value: 'Múltiplos pequenos chifres', short: 'Múltiplos pequenos', phrase: 'múltiplos pequenos chifres' },
          { value: 'Galhadas de cervo', short: 'Galhadas de cervo', phrase: 'galhadas de cervo' },
          { value: 'Chifres frontais curvados para trás', short: 'Curvados para trás', phrase: 'chifres frontais curvados para trás' },
          { value: 'Chifres longos laterais para baixo', short: 'Longos para baixo', phrase: 'chifres longos laterais para baixo' },
          { value: 'Chifres assimétricos', short: 'Assimétricos', phrase: 'chifres assimétricos' }
        ]
      }
    ]
  },
  orque: {
    id: 'orque',
    name: 'Orque',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/orque.md',
    subtypes: [],
    lore: 'Um guerreiro robusto das terras áridas'
  },
  paramorfo: {
    id: 'paramorfo',
    name: 'Paramorfo',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/paramorfo.md',
    subtypes: [],
    lore: 'Um ser que pode mudar de forma'
  },
  pequenino: {
    id: 'pequenino',
    name: 'Pequenino',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/pequenino.md',
    subtypes: [],
    lore: 'Um ser minúsculo com grande coragem'
  },
  plasmoide: {
    id: 'plasmoide',
    name: 'Plasmoide',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/plasmoide.md',
    subtypes: [],
    lore: 'Uma massa amorfa e gelatinosa que pode se moldar em várias formas'
  },
  revivido: {
    id: 'revivido',
    name: 'Revivido',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/revivido.md',
    subtypes: [],
    lore: 'Um ser que retornou da morte'
  },
  satiro: {
    id: 'satiro',
    name: 'Sátiro',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/satiro.md',
    subtypes: [],
    lore: 'Um festivo ser com pernas de cabra'
  },
  'sílfide': {
    id: 'sílfide',
    name: 'Sílfide',
    article: 'Uma',
    wiki: 'biblioteca/ancestralidades/silfide.md',
    subtypes: [],
    lore: 'Um ser pequeno e mágico das florestas'
  },
  tritao: {
    id: 'tritao',
    name: 'Tritão',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/tritao.md',
    subtypes: [],
    lore: 'Um habitante dos mares com afinidade aquática'
  },
  yokai: {
    id: 'yokai',
    name: 'Yokai',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/yokai.md',
    subtypes: [],
    lore: 'Um espírito ou criatura sobrenatural',
    traits: [
      {
        options: [
          { value: 'Suas orelhas possuem forma e pelugem animal.', short: 'orelhas animais' },
          { value: 'Suas escleras são totalmente negras ou outro tom estranho para os outros.', short: 'escleras negras' },
          { value: 'Seu tom de pele é bem diferente do habitual: azul, vermelho, branco etc.', short: 'cor incomum' },
          { value: 'Tatuagens e padrões estranhos cobrem todo o seu corpo.', short: 'tatuagens estranhas' },
          { value: 'Possui chifres, quantos quiser.', short: 'chifres' },
          { value: 'Suas unhas são longas e se parecem com garras.', short: 'garras' },
          { value: 'É mais alto e largo que o normal (mas ainda é considerado médio).', short: 'porte avantajado' },
          { value: 'Possui caninos proeminentes como presas de animais selvagens.', short: 'presas proeminentes' },
          { value: 'Possui uma ou mais caudas.', short: 'cauda' },
          { value: 'Seus cabelos e roupa estão sempre ao vento como se uma leve brisa os estivesse balançando.', short: 'cabelos ao vento' },
          { value: 'Sua temperatura corporal é mais baixa e sua pele é fria ao toque.', short: 'Sua temperatura corporal é mais baixa e sua pele é fria ao toque.', phrase: 'pele fria' },
          { value: 'Sua sombra projeta uma imagem diferente da sua forma aparente.', short: 'sombra viva' }
        ]
      }
    ]
  },
  animorfo: {
    id: 'animorfo',
    name: 'Animorfo',
    article: 'Um',
    wiki: 'biblioteca/tabelas/ancestralidades/animorfos.md',
    subtypes: [
      { name: 'Adaro [Tubarão]', wiki: 'biblioteca/ancestralidades/animorfos/adaro.md' },
      { name: 'Anatino [Pato]', wiki: 'biblioteca/ancestralidades/animorfos/anatino.md' },
      { name: 'Alarim [Canguru]', wiki: 'biblioteca/ancestralidades/animorfos/alarim.md' },
      { name: 'Anuro [Sapo]', wiki: 'biblioteca/ancestralidades/animorfos/anuro.md' },
      { name: 'Cerato [Rinoceronte]', wiki: 'biblioteca/ancestralidades/animorfos/cerato.md' },
      {
        name: 'Elefantino [Loxodonte]',
        wiki: 'biblioteca/ancestralidades/animorfos/elefantino.md'
      },
      { name: 'Felinato [Gato]', wiki: 'biblioteca/ancestralidades/animorfos/felinato.md' },
      { name: 'Gnoll [Hiena]', wiki: 'biblioteca/ancestralidades/animorfos/gnoll.md' },
      { name: 'Leporim [Coelho]', wiki: 'biblioteca/ancestralidades/animorfos/leporim.md' },
      { name: 'Lupino [Lobo]', wiki: 'biblioteca/ancestralidades/animorfos/lupino.md' },
      { name: 'Kaiman [Crocodilo]', wiki: 'biblioteca/ancestralidades/animorfos/kaiman.md' },
      { name: 'Kappa [Tartaruga]', wiki: 'biblioteca/ancestralidades/animorfos/kappa.md' },
      { name: 'Minotauro [Touro]', wiki: 'biblioteca/ancestralidades/animorfos/minotauro.md' },
      { name: 'Naga [Serpente]', wiki: 'biblioteca/ancestralidades/animorfos/naga.md' },
      { name: 'Panterino [Leão]', wiki: 'biblioteca/ancestralidades/animorfos/panterino.md' },
      { name: 'Rapinante [Coruja]', wiki: 'biblioteca/ancestralidades/animorfos/rapinante.md' },
      { name: 'Sauriano [Lagarto]', wiki: 'biblioteca/ancestralidades/animorfos/sauriano.md' },
      { name: 'Silurim [Peixe]', wiki: 'biblioteca/ancestralidades/animorfos/silurim.md' },
      { name: 'Topolino [Camundongo]', wiki: 'biblioteca/ancestralidades/animorfos/topolino.md' },
      { name: 'Ursino [Urso]', wiki: 'biblioteca/ancestralidades/animorfos/ursino.md' },
      { name: 'Vanara [Macaco]', wiki: 'biblioteca/ancestralidades/animorfos/vanara.md' },
      { name: 'Vulpino [Raposa]', wiki: 'biblioteca/ancestralidades/animorfos/vulpino.md' },
      { name: 'Viramelo [Misto]', wiki: 'biblioteca/ancestralidades/hibridos/viramelo.md' }
    ],
    lore: 'Um ser com características animais'
  },
  elfo: {
    id: 'elfo',
    name: 'Elfo',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/elfos/elfos.md',
    subtypes: [
      { name: 'da Lua', wiki: 'biblioteca/ancestralidades/elfos/elfo-da-lua.md' },
      { name: 'das Estrelas', wiki: 'biblioteca/ancestralidades/elfos/elfo-das-estrelas.md' },
      { name: 'do Eclipse', wiki: 'biblioteca/ancestralidades/elfos/elfo-do-eclipse.md' },
      { name: 'do Mar', wiki: 'biblioteca/ancestralidades/elfos/elfo-do-mar.md' },
      { name: 'do Sol', wiki: 'biblioteca/ancestralidades/elfos/elfo-do-sol.md' }
    ],
    lore: 'Um ser gracioso e longevo da natureza'
  },
  gobelim: {
    id: 'gobelim',
    name: 'Gobelim',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/goblinoides/gobelim.md',
    subtypes: [],
    lore: 'Um goblinoide grande e feroz'
  },
  hobelim: {
    id: 'hobelim',
    name: 'Hobelim',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/goblinoides/hobelim.md',
    subtypes: [],
    lore: 'Um goblinoide militarista e disciplinado'
  },
  'manjaléu': {
    id: 'manjaléu',
    name: 'Manjaléu',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/goblinoides/manjaleu.md',
    subtypes: [],
    lore: 'Um goblinoide grande e sorrateiro'
  },
  troll: {
    id: 'troll',
    name: 'Troll',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/goblinoides/troll.md',
    subtypes: [],
    lore: 'Um goblinoide grande com capacidade regenerativa'
  },
  'meio-elfo': {
    id: 'meio-elfo',
    name: 'Meio-Elfo',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/hibridos/meio-elfo.md',
    subtypes: [],
    lore: 'Um descendente de humano e elfo'
  },
  'meio-genio': {
    id: 'meio-genio',
    name: 'Meio-Gênio',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/hibridos/meio-genio.md',
    subtypes: [
      { name: 'da Água' },
      { name: 'do Ar' },
      { name: 'do Fogo' },
      { name: 'da Terra' }
    ],
    lore: 'Um descendente de humano e elemental'
  },
  'meio-orque': {
    id: 'meio-orque',
    name: 'Meio-Orque',
    article: 'Um',
    wiki: 'biblioteca/ancestralidades/hibridos/meio-orque.md',
    subtypes: [],
    lore: 'Um descendente de humano e orque'
  }
};
