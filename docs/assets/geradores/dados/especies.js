// Espécies jogáveis no Gerador de Aventureiros. Só entra aqui o que já é jogável.
// wiki: caminho da nota na Wiki (a partir de docs/). O publicar.py avisa se o caminho não existir.
// A chave e o id não devem mudar: o histórico salvo no navegador usa esses ids.
// article: 'Um' ou 'Uma', usado no início da descrição.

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
    lore: 'Um ser celestial com propósito divino'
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
    subtypes: [],
    lore: 'Uma construção animada por magia ou ciência'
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
    lore: 'Povo adotado pela Magistrada, guardião dos oásis e conhecimentos perdidos'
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
    lore: 'Um espírito ou criatura sobrenatural'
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
      { name: 'Moreau [Misto]', wiki: 'biblioteca/ancestralidades/animorfos/moreau.md' }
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
