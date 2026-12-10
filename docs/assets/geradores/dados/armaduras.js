// Tabelas do Gerador de Armas e Armaduras.
// Espelham as notas de Biblioteca/Tabelas/Armaduras e Biblioteca/Tabelas/Armas do vault:
// se mudar uma tabela lá, mude aqui também. As listas de armas ficam em dados/equipamentos.js
// (WEAPON_CATEGORIES), as mesmas que o Gerador de Aventureiros usa.

// Grupos de armas: chave em WEAPON_CATEGORIES, nome da tabela e página na Wiki.
export const WEAPON_GROUPS = [
  { key: 'armas', nome: 'Tabela Geral de Armas', wiki: 'biblioteca/tabelas/armas/tabela-geral-de-armas.md' },
  { key: 'armas_leve', nome: 'Armas Leves', wiki: 'biblioteca/tabelas/armas/armas-leves.md' },
  { key: 'armas_melee', nome: 'Armas Corpo a Corpo', wiki: 'biblioteca/tabelas/armas/armas-corpo-a-corpo.md' },
  { key: 'armas_distancia', nome: 'Armas à Distância', wiki: 'biblioteca/tabelas/armas/armas-a-distancia.md' },
  { key: 'armas_fogo', nome: 'Armas de Fogo', wiki: 'biblioteca/tabelas/armas/armas-de-fogo.md' },
  { key: 'armas_haste', nome: 'Armas de Haste', wiki: 'biblioteca/tabelas/armas/armas-de-haste.md' },
  { key: 'armas_long_range', nome: 'Armas de Longo Alcance', wiki: 'biblioteca/tabelas/armas/armas-de-longo-alcance.md' },
  { key: 'armas_monge', nome: 'Armas de Monge', wiki: 'biblioteca/tabelas/armas/armas-de-monge.md' },
  { key: 'armas_exoticas', nome: 'Armas Exóticas', wiki: 'biblioteca/tabelas/armas/armas-exoticas.md' },
  { key: 'armas_pesadas', nome: 'Armas Pesadas', wiki: 'biblioteca/tabelas/armas/armas-pesadas.md' },
  { key: 'bestas', nome: 'Bestas', wiki: 'biblioteca/tabelas/armas/bestas.md' },
  { key: 'laminas', nome: 'Lâminas', wiki: 'biblioteca/tabelas/armas/laminas.md' },
  { key: 'pistolas', nome: 'Pistolas', wiki: 'biblioteca/tabelas/armas/pistolas.md' }
];

// Armas femininas ("uma Adaga"); as outras levam "um".
export const ARMAS_FEMININAS = new Set([
    "Adaga",
    "Adaga Oposta",
    "Adaga de Soco",
    "Alabarda",
    "Azagaia",
    "Baioneta",
    "Balestra",
    "Bazuca",
    "Besta Dupla",
    "Besta Leve",
    "Besta Pesada",
    "Besta de Repetição",
    "Boleadeira",
    "Cimitarra",
    "Cinquedea",
    "Clava",
    "Clava Cravejada",
    "Corrente de Espinhos",
    "Espada Bastarda",
    "Espada Canora",
    "Espada Curta",
    "Espada Longa",
    "Espada de Execução",
    "Foice",
    "Funda",
    "Garrucha",
    "Katana",
    "Katar",
    "Kopesh",
    "Lança",
    "Lança Montada",
    "Lança de Falange",
    "Machadinha",
    "Manopla",
    "Marreta",
    "Maça",
    "Maça de Guerra",
    "Maça-Estrela",
    "Montante",
    "Neko-te",
    "Picareta",
    "Pistola",
    "Pistola-Punhal",
    "Pistola-Tambor",
    "Rapieira",
    "Rede",
    "Shuriken",
    "Soqueira",
    "Tonfa",
    "Wakizashi",
    "Zarabatana"
  ]);

// Tipos de proteção. dado: faixa no 1d6 da Tabela Geral de Armaduras; lados: dado da tabela
// (quando passa do número de itens, é "Escolha ou rerrole": o gerador rola de novo).
// encanto: tabela de Encanto em Armas e Armaduras Notáveis (peças usam a de armadura).
export const PROTECOES = [
  { key: 'leve', nome: 'Armadura leve', dado: [1, 2], encanto: 'armadura', wiki: 'biblioteca/tabelas/armaduras/armaduras-leves.md', lados: 8, itens: [
    {
      "nome": "Armadura Acolchoada",
      "resumo": "camadas de tecido grosso costuradas; a mais barata de todas",
      "artigo": "uma"
    },
    {
      "nome": "Armadura de Couro",
      "resumo": "peitoral e ombreiras de couro endurecido",
      "artigo": "uma"
    },
    {
      "nome": "Armadura de Ossos",
      "resumo": "ossos e couro cru amarrados; assusta tanto quanto protege",
      "artigo": "uma"
    },
    {
      "nome": "Casaca de Búfalo",
      "resumo": "casaco grosso de couro de búfalo, o preferido de atiradores",
      "artigo": "uma"
    },
    {
      "nome": "Cota de Anéis",
      "resumo": "anéis de metal costurados num gibão de couro",
      "artigo": "uma"
    },
    {
      "nome": "Couraça",
      "resumo": "peitoral e costas de metal sobre um casaco de couro",
      "artigo": "uma"
    },
    {
      "nome": "Couro Batido",
      "resumo": "couro cravejado de rebites de metal",
      "artigo": "um"
    },
    {
      "nome": "Gibão de Peles",
      "resumo": "camadas de peles e couro; quente e pesado",
      "artigo": "um"
    }
  ] },
  { key: 'pesada', nome: 'Armadura pesada', dado: [3, 4], encanto: 'armadura', wiki: 'biblioteca/tabelas/armaduras/armaduras-pesadas.md', lados: 10, itens: [
    {
      "nome": "Armadura Completa",
      "resumo": "placas de aço do elmo às botas, feitas sob medida para um corpo só",
      "artigo": "uma"
    },
    {
      "nome": "Armadura de Hussardo Alado",
      "resumo": "armadura completa com asas de penas presas às costas",
      "artigo": "uma"
    },
    {
      "nome": "Armadura de Samurai",
      "resumo": "placas laqueadas amarradas com cordões coloridos, com ombreiras largas e máscara",
      "artigo": "uma"
    },
    {
      "nome": "Brigantina",
      "resumo": "casaco de tecido ou couro com placas de aço rebitadas por dentro",
      "artigo": "uma"
    },
    {
      "nome": "Brunea",
      "resumo": "couro coberto de plaquetas sobrepostas; a mais comum entre soldados",
      "artigo": "uma"
    },
    {
      "nome": "Cota de Malha",
      "resumo": "malha de anéis de ferro do pescoço aos joelhos",
      "artigo": "uma"
    },
    {
      "nome": "Cota de Talas",
      "resumo": "tiras verticais de aço rebitadas sobre tecido",
      "artigo": "uma"
    },
    {
      "nome": "Escafandro",
      "resumo": "traje fechado de metal, couro e vidro, com ar para respirar debaixo d'água, na fumaça ou no gás",
      "artigo": "um"
    },
    {
      "nome": "Meia Armadura",
      "resumo": "malha reforçada com placas no peito, nos ombros e nas coxas",
      "artigo": "uma"
    }
  ] },
  { key: 'escudo', nome: 'Escudo', dado: [5, 5], encanto: 'escudo', wiki: 'biblioteca/tabelas/armaduras/escudos.md', lados: 6, itens: [
    {
      "nome": "Broquel",
      "resumo": "pequeno escudo de punho, feito para aparar golpes",
      "artigo": "um"
    },
    {
      "nome": "Escudo de Couro",
      "resumo": "couro grosso esticado num aro de madeira; leve e silencioso",
      "artigo": "um"
    },
    {
      "nome": "Escudo Leve",
      "resumo": "madeira ou metal preso ao antebraço, deixando a mão livre",
      "artigo": "um"
    },
    {
      "nome": "Escudo Pesado",
      "resumo": "madeira reforçada com metal, segurado com a mão",
      "artigo": "um"
    },
    {
      "nome": "Escudo Prancha",
      "resumo": "prancha de madeira que serve de escudo e de prancha para deslizar nas ondas",
      "artigo": "um"
    },
    {
      "nome": "Escudo Torre",
      "resumo": "alto como uma pessoa; pode ser fincado no chão como uma parede",
      "artigo": "um"
    }
  ] },
  { key: 'peca', nome: 'Peça de armadura', dado: [6, 6], encanto: 'armadura', wiki: 'biblioteca/tabelas/armaduras/pecas-de-armadura.md', lados: 20, itens: [
    {"nome":"Antebraçais","resumo":"placas que protegem os antebraços"},
    {"nome":"Botas","resumo":"botas de couro grosso, reforçadas com placas na ponta e no cano"},
    {"nome":"Braçais","resumo":"placas que protegem a parte de cima dos braços"},
    {"nome":"Camal","resumo":"capuz de malha que cobre a cabeça e o pescoço","artigo":"um"},
    {"nome":"Chapéu de Ferro","resumo":"elmo de aba larga, como um chapéu de metal","artigo":"um"},
    {"nome":"Cinturão","resumo":"cinto largo de couro com fivela de metal, que segura armas e placas","artigo":"um"},
    {"nome":"Cotoveleiras","resumo":"placas em forma de concha que protegem os cotovelos"},
    {"nome":"Elmo de Barril","resumo":"elmo fechado e reto, com frestas para os olhos","artigo":"um"},
    {"nome":"Elmo Fechado","resumo":"cobre a cabeça toda, com uma viseira que se ergue","artigo":"um"},
    {"nome":"Escarpes","resumo":"sapatos de placas articuladas"},
    {"nome":"Esporas","resumo":"pontas de metal presas aos calcanhares, para guiar a montaria"},
    {"nome":"Gorjal","resumo":"placa que protege o pescoço","artigo":"um"},
    {"nome":"Grevas","resumo":"proteções para as canelas"},
    {"nome":"Joelheiras","resumo":"placas que protegem os joelhos"},
    {"nome":"Manoplas","resumo":"luvas de couro com placas articuladas"},
    {"nome":"Máscara de Guerra","resumo":"máscara de metal que esconde o rosto e assusta o inimigo","artigo":"uma"},
    {"nome":"Morrião","resumo":"elmo de aba curva e crista alta, dos piqueiros e mosqueteiros","artigo":"um"},
    {"nome":"Ombreiras","resumo":"placas que protegem os ombros"},
    {"nome":"Peitoral","resumo":"placa de metal que protege o peito","artigo":"um"},
    {"nome":"Viseira","resumo":"placa com frestas que se baixa sobre o rosto e se ergue para respirar","artigo":"uma"}
  ] }
];

export const WIKI = {
  armaduras: 'biblioteca/tabelas/armaduras/tabela-geral-de-armaduras.md',
  notaveis: 'biblioteca/tabelas/itens/armas-e-armaduras-notaveis.md',
  quinquilharias: 'biblioteca/tabelas/itens/quinquilharias.md',
  bugigangas: 'biblioteca/tabelas/itens/bugigangas.md',
  itensDeAventura: 'biblioteca/tabelas/itens/itens-de-aventura.md',
  vestuario: 'biblioteca/tabelas/itens/vestuario.md',
  bolsas: 'biblioteca/tabelas/itens/bolsas-e-afins.md',
  focos: 'biblioteca/tabelas/itens/focos-arcanos.md',
  instrumentos: 'biblioteca/tabelas/itens/instrumentos-musicais-aleatorios.md',
  jogos: 'biblioteca/tabelas/itens/kit-de-jogos.md',
  componentes: 'biblioteca/tabelas/itens/componentes-magicos.md',
  suprimentos: 'biblioteca/tabelas/itens/suprimentos.md',
  alquimicos: 'biblioteca/tabelas/itens/itens-alquimicos.md',
  culinarios: 'biblioteca/tabelas/itens/itens-culinarios.md',
  bebidas: 'biblioteca/tabelas/itens/bebidas-comuns.md',
  propriedadesConsumiveis: 'biblioteca/tabelas/itens/propriedades-de-consumiveis.md'
};
