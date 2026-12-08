// GERADO por scripts/gerar_dados_profissoes.py a partir das tabelas de Profissões do vault.
// Não edite à mão: mude as notas no vault e rode o script de novo.

export const PROFESSION_WIKI = {
  "pasta": "biblioteca/tabelas/profissoes/profissoes.md",
  "geral": "biblioteca/tabelas/profissoes/tabela-geral-de-profissoes.md",
  "classe": "biblioteca/tabelas/profissoes/classe-social-e-profissao.md",
  "tempo": "biblioteca/tabelas/profissoes/tempo-de-oficio.md",
  "patamar": "biblioteca/tabelas/profissoes/patamar-do-npc.md"
};

// Ramos da Tabela Geral (weight = tamanho da faixa no d100) e as profissões de cada um.
export const BRANCHES = [
  {
    "id": "campo",
    "name": "Campo",
    "phrase": "Lavoura, criação e lenha: quem alimenta todo mundo",
    "where": [
      "Planícies",
      "Floresta & Pântano"
    ],
    "weight": 20,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-campo.md",
    "professions": [
      {
        "name": "Camponês",
        "phrase": "Planta, colhe e paga o tributo",
        "weight": 32
      },
      {
        "name": "Pastor",
        "phrase": "Ovelhas, cabras e muito tempo para pensar",
        "weight": 9
      },
      {
        "name": "Fazendeiro",
        "phrase": "Dono da terra que os outros trabalham",
        "weight": 7
      },
      {
        "name": "Lenhador",
        "phrase": "Machado, mata e lenha para o inverno",
        "weight": 6
      },
      {
        "name": "Vaqueiro",
        "phrase": "Toca o gado pelos campos",
        "weight": 5
      },
      {
        "name": "Cavalariço",
        "phrase": "Escova, alimenta e conhece cada cavalo",
        "weight": 5
      },
      {
        "name": "Criador de porcos",
        "phrase": "Ninguém liga para o cheiro, só para o toucinho",
        "weight": 4
      },
      {
        "name": "Leiteiro",
        "phrase": "Ordenha de madrugada e entrega antes do sol",
        "weight": 4
      },
      {
        "name": "Moleiro",
        "phrase": "A farinha de todos passa pelo seu moinho",
        "weight": 4
      },
      {
        "name": "Jardineiro",
        "phrase": "Cuida de jardins que não são seus",
        "weight": 4
      },
      {
        "name": "Rancheiro",
        "phrase": "Cria cavalos ou gado em terras grandes",
        "weight": 3
      },
      {
        "name": "Vinicultor",
        "phrase": "Cuida das vinhas e reza pelo tempo",
        "weight": 3
      },
      {
        "name": "Tratador",
        "phrase": "Cuida dos animais de alguém",
        "weight": 3
      },
      {
        "name": "Caça-ratos",
        "phrase": "Livra celeiros e porões das pragas",
        "weight": 3
      },
      {
        "name": "Apicultor",
        "phrase": "Mel, cera e picadas",
        "weight": 2
      },
      {
        "name": "Cotonicultor",
        "phrase": "Algodão para os tecelões da cidade",
        "weight": 2
      },
      {
        "name": "Madeireiro",
        "phrase": "Compra, corta e vende madeira em quantidade",
        "weight": 2
      },
      {
        "name": "Veterinário",
        "phrase": "Cura bichos, e às vezes gente",
        "weight": 2
      }
    ]
  },
  {
    "id": "mar",
    "name": "Mar e Rio",
    "phrase": "Barcos, portos e redes",
    "where": [
      "Mar & Costa"
    ],
    "weight": 6,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-mar.md",
    "professions": [
      {
        "name": "Pescador",
        "phrase": "Sai antes do sol e volta com o que o mar quiser",
        "weight": 26
      },
      {
        "name": "Estivador",
        "phrase": "Carrega e descarrega navios no cais",
        "weight": 13
      },
      {
        "name": "Barqueiro",
        "phrase": "Atravessa rios e canais por uma moeda",
        "weight": 11
      },
      {
        "name": "Galeote",
        "phrase": "Rema numa galé, por dívida, pena ou salário",
        "weight": 9
      },
      {
        "name": "Peixeiro",
        "phrase": "Vende o peixe do dia, e o de ontem também",
        "weight": 7
      },
      {
        "name": "Pirata",
        "phrase": "Vive do que toma no mar",
        "weight": 6
      },
      {
        "name": "Timoneiro",
        "phrase": "Segura o leme em qualquer tempo",
        "weight": 4
      },
      {
        "name": "Contramestre",
        "phrase": "Põe a tripulação para trabalhar",
        "weight": 4
      },
      {
        "name": "Mergulhador",
        "phrase": "Busca pérolas, naufrágios ou o que caiu do cais",
        "weight": 3
      },
      {
        "name": "Cordoeiro",
        "phrase": "Faz as cordas que seguram os navios",
        "weight": 3
      },
      {
        "name": "Navegador",
        "phrase": "Lê estrelas, mapas e correntes",
        "weight": 3
      },
      {
        "name": "Imediato",
        "phrase": "O braço direito do capitão",
        "weight": 3
      },
      {
        "name": "Capitão de navio",
        "phrase": "Manda no navio, e responde por ele",
        "weight": 3
      },
      {
        "name": "Corsário",
        "phrase": "Pirata com uma carta de um governo",
        "weight": 3
      },
      {
        "name": "Armador",
        "phrase": "Dono de navios, que raramente sobe a bordo",
        "weight": 2
      }
    ]
  },
  {
    "id": "estrada",
    "name": "Estrada e Ermos",
    "phrase": "Viagem, carga, caça e lugares sem mapa",
    "where": [
      "Estradas",
      "Fronteiras",
      "Floresta & Pântano",
      "Alturas",
      "Subterrâneo"
    ],
    "weight": 6,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-estrada.md",
    "professions": [
      {
        "name": "Caçador",
        "phrase": "Conhece as trilhas e os hábitos de cada bicho",
        "weight": 13
      },
      {
        "name": "Carreteiro",
        "phrase": "Leva carga de uma cidade a outra",
        "weight": 12
      },
      {
        "name": "Carregador",
        "phrase": "Leva nas costas o que não cabe na carroça",
        "weight": 11
      },
      {
        "name": "Ambulante",
        "phrase": "Vende de tudo um pouco, de porta em porta",
        "weight": 11
      },
      {
        "name": "Mensageiro",
        "phrase": "Leva cartas e recados, e nunca deve lê-los",
        "weight": 10
      },
      {
        "name": "Viajante",
        "phrase": "Está só de passagem, ou diz que está",
        "weight": 8
      },
      {
        "name": "Mineiro",
        "phrase": "Tira da terra o metal, a pedra e o cristal",
        "weight": 8
      },
      {
        "name": "Peregrino",
        "phrase": "A caminho de um lugar sagrado",
        "weight": 6
      },
      {
        "name": "Nômade",
        "phrase": "Leva a casa junto, e nunca fica muito",
        "weight": 5
      },
      {
        "name": "Armadilheiro",
        "phrase": "Arma laços e armadilhas para peles e caça",
        "weight": 4
      },
      {
        "name": "Explorador",
        "phrase": "Vai aonde os mapas acabam",
        "weight": 3
      },
      {
        "name": "Líder de caravana",
        "phrase": "Responde por gente, animais e carga",
        "weight": 3
      },
      {
        "name": "Cartógrafo",
        "phrase": "Desenha os mapas que os outros seguem",
        "weight": 2
      },
      {
        "name": "Falcoeiro",
        "phrase": "Caça com aves de rapina",
        "weight": 2
      },
      {
        "name": "Mestre de cães",
        "phrase": "Cria, treina e solta os cães",
        "weight": 2
      }
    ]
  },
  {
    "id": "mercado",
    "name": "Mercado",
    "phrase": "Lojas, bancas, dinheiro e negócios",
    "where": [
      "Urbano",
      "Festividade"
    ],
    "weight": 7,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-mercado.md",
    "professions": [
      {
        "name": "Comerciante",
        "phrase": "Tem uma loja, e conhece todo mundo da rua",
        "weight": 19
      },
      {
        "name": "Mercador",
        "phrase": "Compra barato num lugar e vende caro em outro",
        "weight": 13
      },
      {
        "name": "Merceeiro",
        "phrase": "Vende de tudo um pouco, a granel",
        "weight": 10
      },
      {
        "name": "Verdureiro",
        "phrase": "Frutas, verduras e as notícias do bairro",
        "weight": 10
      },
      {
        "name": "Balconista",
        "phrase": "Atende no balcão de alguém",
        "weight": 10
      },
      {
        "name": "Açougueiro",
        "phrase": "Corta a carne, e não tem medo de sangue",
        "weight": 8
      },
      {
        "name": "Vendedor de bebidas",
        "phrase": "Água, suco ou coisa mais forte, na rua",
        "weight": 6
      },
      {
        "name": "Senhorio",
        "phrase": "Aluga casas e quartos, e cobra em dia",
        "weight": 5
      },
      {
        "name": "Brecholeiro",
        "phrase": "Compra e vende o que já foi de alguém, sem perguntar de onde veio",
        "weight": 4
      },
      {
        "name": "Florista",
        "phrase": "Flores para festas, enterros e pedidos de desculpa",
        "weight": 4
      },
      {
        "name": "Pregoeiro",
        "phrase": "Anuncia leilões, ofertas e decretos na praça",
        "weight": 4
      },
      {
        "name": "Mercador de especiarias",
        "phrase": "Sal, pimenta e cheiros de longe",
        "weight": 3
      },
      {
        "name": "Banqueiro",
        "phrase": "Guarda o dinheiro dos outros, e empresta a juros",
        "weight": 2
      },
      {
        "name": "Mestre de guilda",
        "phrase": "Fala por todos os artesãos de um ofício",
        "weight": 2
      }
    ]
  },
  {
    "id": "taverna",
    "name": "Cozinha e Taverna",
    "phrase": "Comida, bebida e uma cama para quem chega",
    "where": [
      "Urbano",
      "Estradas"
    ],
    "weight": 6,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-taverna.md",
    "professions": [
      {
        "name": "Taverneiro",
        "phrase": "Serve bebida, ouve tudo e não esquece nada",
        "weight": 15
      },
      {
        "name": "Cozinheiro",
        "phrase": "Manda na cozinha, de uma casa ou de um quartel",
        "weight": 15
      },
      {
        "name": "Padeiro",
        "phrase": "Acorda antes de todos",
        "weight": 12
      },
      {
        "name": "Ajudante de cozinha",
        "phrase": "Descasca, lava e apanha",
        "weight": 12
      },
      {
        "name": "Garçom",
        "phrase": "Leva os pratos e os recados entre as mesas",
        "weight": 12
      },
      {
        "name": "Estalajadeiro",
        "phrase": "Cama, comida e um estábulo para quem chega",
        "weight": 8
      },
      {
        "name": "Cervejeiro",
        "phrase": "Faz a melhor cerveja da região, segundo ele",
        "weight": 7
      },
      {
        "name": "Confeiteiro",
        "phrase": "Bolos e doces para quem pode pagar",
        "weight": 5
      },
      {
        "name": "Queijeiro",
        "phrase": "Queijos que levam anos para ficar prontos",
        "weight": 5
      },
      {
        "name": "Licoreiro",
        "phrase": "Destila licores e aguardentes",
        "weight": 4
      },
      {
        "name": "Enólogo",
        "phrase": "Prova, escolhe e guarda vinhos",
        "weight": 3
      },
      {
        "name": "Provador",
        "phrase": "Prova a comida de alguém importante antes dele",
        "weight": 2
      }
    ]
  },
  {
    "id": "oficina",
    "name": "Forja, Madeira e Pedra",
    "phrase": "Metal, madeira, pedra e barro",
    "where": [
      "Urbano"
    ],
    "weight": 7,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-oficina.md",
    "professions": [
      {
        "name": "Ferreiro",
        "phrase": "Ferraduras, pregos, enxadas e às vezes espadas",
        "weight": 15
      },
      {
        "name": "Artesão",
        "phrase": "Faz um pouco de tudo com as mãos",
        "weight": 15
      },
      {
        "name": "Carpinteiro",
        "phrase": "Vigas, portas, móveis e carroças",
        "weight": 13
      },
      {
        "name": "Pedreiro",
        "phrase": "Corta e assenta pedra",
        "weight": 12
      },
      {
        "name": "Construtor",
        "phrase": "Ergue casas, pontes e muralhas",
        "weight": 6
      },
      {
        "name": "Oleiro",
        "phrase": "Potes, telhas e jarros de barro",
        "weight": 6
      },
      {
        "name": "Armeiro",
        "phrase": "Faz e conserta armas e armaduras",
        "weight": 4
      },
      {
        "name": "Telhador",
        "phrase": "Vive em cima dos telhados",
        "weight": 4
      },
      {
        "name": "Cuteleiro",
        "phrase": "Facas, tesouras e navalhas",
        "weight": 3
      },
      {
        "name": "Flecheiro",
        "phrase": "Flechas e virotes, aos milhares",
        "weight": 3
      },
      {
        "name": "Chaveiro",
        "phrase": "Faz fechaduras, e sabe abri-las",
        "weight": 3
      },
      {
        "name": "Entalhador",
        "phrase": "Esculpe a madeira nos mínimos detalhes",
        "weight": 3
      },
      {
        "name": "Tanoeiro",
        "phrase": "Barris para vinho, cerveja e pólvora",
        "weight": 3
      },
      {
        "name": "Gesseiro",
        "phrase": "Paredes lisas e tetos decorados",
        "weight": 3
      },
      {
        "name": "Vidraceiro",
        "phrase": "Sopra vidro para janelas, frascos e lentes",
        "weight": 3
      },
      {
        "name": "Relojoeiro",
        "phrase": "Engrenagens pequenas e paciência grande",
        "weight": 2
      },
      {
        "name": "Mestre",
        "phrase": "Tem oficina, aprendizes e o selo da guilda",
        "weight": 2
      }
    ]
  },
  {
    "id": "atelie",
    "name": "Tecido, Couro e Luxo",
    "phrase": "Roupa, couro, joias e miudezas",
    "where": [
      "Urbano"
    ],
    "weight": 5,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-atelie.md",
    "professions": [
      {
        "name": "Costureiro",
        "phrase": "Costura, remenda e ajusta",
        "weight": 16
      },
      {
        "name": "Alfaiate",
        "phrase": "Roupas sob medida",
        "weight": 14
      },
      {
        "name": "Tecelão",
        "phrase": "Fia e tece o pano",
        "weight": 12
      },
      {
        "name": "Sapateiro",
        "phrase": "Sapatos e botas, novos ou remendados",
        "weight": 12
      },
      {
        "name": "Coureiro",
        "phrase": "Cintos, alforjes e armaduras de couro",
        "weight": 7
      },
      {
        "name": "Tintureiro",
        "phrase": "Mãos sempre manchadas de cor",
        "weight": 6
      },
      {
        "name": "Curtidor",
        "phrase": "Transforma pele em couro, e o cheiro fica",
        "weight": 6
      },
      {
        "name": "Peleiro",
        "phrase": "Compra e trabalha peles e peliças",
        "weight": 4
      },
      {
        "name": "Seleiro",
        "phrase": "Selas, rédeas e arreios",
        "weight": 4
      },
      {
        "name": "Tapeceiro",
        "phrase": "Tapetes e tapeçarias que contam histórias",
        "weight": 3
      },
      {
        "name": "Chapeleiro",
        "phrase": "Chapéus, toucas e capuzes",
        "weight": 3
      },
      {
        "name": "Joalheiro",
        "phrase": "Lapida e engasta pedras preciosas",
        "weight": 3
      },
      {
        "name": "Ourives",
        "phrase": "Trabalha o ouro e a prata",
        "weight": 3
      },
      {
        "name": "Luvista",
        "phrase": "Luvas de trabalho e de festa",
        "weight": 1
      },
      {
        "name": "Bolseiro",
        "phrase": "Bolsas, algibeiras e carteiras",
        "weight": 1
      },
      {
        "name": "Bainheiro",
        "phrase": "Uma bainha sob medida para cada lâmina",
        "weight": 1
      },
      {
        "name": "Artesão de fivelas",
        "phrase": "Fivelas, broches e fechos",
        "weight": 1
      },
      {
        "name": "Perfumista",
        "phrase": "Cheiros raros em frascos pequenos",
        "weight": 1
      },
      {
        "name": "Brinquedista",
        "phrase": "Brinquedos de madeira, pano e corda",
        "weight": 1
      },
      {
        "name": "Artesão de jogos",
        "phrase": "Dados, cartas e tabuleiros",
        "weight": 1
      }
    ]
  },
  {
    "id": "casa",
    "name": "Casa e Serviço",
    "phrase": "Criados, serviçais e trabalho por dia",
    "where": [
      "Urbano",
      "Fortificação"
    ],
    "weight": 10,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-casa.md",
    "professions": [
      {
        "name": "Criado",
        "phrase": "Arruma, lava e serve, por salário",
        "weight": 24
      },
      {
        "name": "Servo",
        "phrase": "Preso à terra ou à casa de um senhor",
        "weight": 14
      },
      {
        "name": "Trabalhador",
        "phrase": "Pega o serviço que aparecer, por dia",
        "weight": 14
      },
      {
        "name": "Lacaio",
        "phrase": "Abre portas, carrega coisas e fica calado",
        "weight": 5
      },
      {
        "name": "Cocheiro",
        "phrase": "Leva o patrão aonde ele mandar",
        "weight": 5
      },
      {
        "name": "Gari",
        "phrase": "Varre as ruas, e acha o que os outros perdem",
        "weight": 5
      },
      {
        "name": "Governanta",
        "phrase": "Cuida da casa e das contas da cozinha",
        "weight": 4
      },
      {
        "name": "Pajem",
        "phrase": "Jovem a serviço de um nobre, aprendendo as maneiras",
        "weight": 4
      },
      {
        "name": "Paquete",
        "phrase": "Leva recados de uma casa ou de um escritório",
        "weight": 4
      },
      {
        "name": "Porteiro",
        "phrase": "Decide quem entra",
        "weight": 4
      },
      {
        "name": "Mordomo",
        "phrase": "Manda nos criados e guarda as chaves da casa",
        "weight": 3
      },
      {
        "name": "Valete",
        "phrase": "Veste o patrão e conhece os seus segredos",
        "weight": 3
      },
      {
        "name": "Aia",
        "phrase": "Cria e educa os filhos de uma casa nobre",
        "weight": 3
      },
      {
        "name": "Dama de companhia",
        "phrase": "Faz companhia a alguém importante, e ouve tudo",
        "weight": 3
      },
      {
        "name": "Acendedor de lampiões",
        "phrase": "Acende a cidade ao anoitecer",
        "weight": 3
      },
      {
        "name": "Esteticista",
        "phrase": "Cuida da pele, do cabelo e das unhas de quem pode pagar",
        "weight": 2
      }
    ]
  },
  {
    "id": "cura",
    "name": "Cura e Morte",
    "phrase": "Remédios, partos e enterros",
    "where": [
      "Urbano",
      "Sagrado"
    ],
    "weight": 4,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-cura.md",
    "professions": [
      {
        "name": "Curandeiro",
        "phrase": "Remédios caseiros, rezas e mãos firmes",
        "weight": 17
      },
      {
        "name": "Herbanário",
        "phrase": "Conhece cada erva, e para que ela serve",
        "weight": 12
      },
      {
        "name": "Barbeiro",
        "phrase": "Corta cabelo, faz barba, arranca dentes e sangra doentes",
        "weight": 11
      },
      {
        "name": "Parteira",
        "phrase": "Já trouxe metade da vila ao mundo",
        "weight": 10
      },
      {
        "name": "Médico",
        "phrase": "Estudou para curar, e cobra por isso",
        "weight": 6
      },
      {
        "name": "Enfermeiro",
        "phrase": "Cuida dos doentes noite e dia",
        "weight": 6
      },
      {
        "name": "Boticário",
        "phrase": "Prepara e vende remédios",
        "weight": 6
      },
      {
        "name": "Coveiro",
        "phrase": "Abre as covas, e às vezes as fecha com pressa",
        "weight": 6
      },
      {
        "name": "Pocionista",
        "phrase": "Poções de cura, de força e de outras coisas",
        "weight": 5
      },
      {
        "name": "Alquimista",
        "phrase": "Mistura reagentes, às vezes com resultados explosivos",
        "weight": 4
      },
      {
        "name": "Ama de leite",
        "phrase": "Amamenta e cria filhos alheios",
        "weight": 4
      },
      {
        "name": "Cirurgião",
        "phrase": "Corta, costura e amputa",
        "weight": 3
      },
      {
        "name": "Massagista",
        "phrase": "Desfaz nós de músculos e de nervos",
        "weight": 3
      },
      {
        "name": "Agente funerário",
        "phrase": "Prepara os mortos e organiza o enterro",
        "weight": 3
      },
      {
        "name": "Dentista",
        "phrase": "Arranca, conserta ou troca dentes por ouro",
        "weight": 2
      },
      {
        "name": "Carpideira",
        "phrase": "Chora nos enterros, por encomenda",
        "weight": 2
      }
    ]
  },
  {
    "id": "saber",
    "name": "Saber e Letras",
    "phrase": "Livros, estudo e papelada",
    "where": [
      "Acadêmico",
      "Arcano"
    ],
    "weight": 3,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-saber.md",
    "professions": [
      {
        "name": "Estudante",
        "phrase": "Ainda aprendendo, e devendo a mensalidade",
        "weight": 15
      },
      {
        "name": "Escriba",
        "phrase": "Escreve cartas e contratos para quem não sabe",
        "weight": 11
      },
      {
        "name": "Copista",
        "phrase": "Copia livros, letra por letra",
        "weight": 7
      },
      {
        "name": "Escrituário",
        "phrase": "Cuida dos livros de contas de alguém",
        "weight": 7
      },
      {
        "name": "Professor",
        "phrase": "Ensina numa escola ou academia",
        "weight": 7
      },
      {
        "name": "Escrivão",
        "phrase": "Registra leis, julgamentos e decisões oficiais",
        "weight": 6
      },
      {
        "name": "Estudioso",
        "phrase": "Dedica a vida a um assunto só",
        "weight": 6
      },
      {
        "name": "Tutor",
        "phrase": "Ensina um único aluno, em casa",
        "weight": 5
      },
      {
        "name": "Bibliotecário",
        "phrase": "Guarda os livros, e decide quem lê",
        "weight": 4
      },
      {
        "name": "Inventor",
        "phrase": "Cria engenhocas que nem sempre funcionam",
        "weight": 4
      },
      {
        "name": "Livreiro",
        "phrase": "Vende livros, alguns raros, alguns proibidos",
        "weight": 4
      },
      {
        "name": "Tradutor",
        "phrase": "Põe uma língua na outra, por escrito ou de viva voz",
        "weight": 4
      },
      {
        "name": "Arquivista",
        "phrase": "Sabe onde está cada papel, e o que ele diz",
        "weight": 3
      },
      {
        "name": "Astrólogo",
        "phrase": "Lê o destino nas estrelas",
        "weight": 3
      },
      {
        "name": "Encadernador",
        "phrase": "Costura páginas e capas",
        "weight": 3
      },
      {
        "name": "Escritor",
        "phrase": "Vive, ou tenta viver, das palavras",
        "weight": 3
      },
      {
        "name": "Filósofo",
        "phrase": "Faz as perguntas que ninguém quer responder",
        "weight": 2
      },
      {
        "name": "Historiador",
        "phrase": "Lembra o que todos esqueceram",
        "weight": 2
      },
      {
        "name": "Iluminador",
        "phrase": "Pinta as letras e figuras dos manuscritos",
        "weight": 2
      },
      {
        "name": "Linguista",
        "phrase": "Estuda línguas vivas e mortas",
        "weight": 2
      }
    ]
  },
  {
    "id": "palco",
    "name": "Arte e Espetáculo",
    "phrase": "Música, palco, circo e arena",
    "where": [
      "Festividade",
      "Arena",
      "Urbano"
    ],
    "weight": 3,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-palco.md",
    "professions": [
      {
        "name": "Músico",
        "phrase": "Toca em festas, tavernas e enterros",
        "weight": 17
      },
      {
        "name": "Ator",
        "phrase": "Faz papéis no palco, e às vezes fora dele",
        "weight": 11
      },
      {
        "name": "Artista",
        "phrase": "Vive da sua arte, seja qual for",
        "weight": 11
      },
      {
        "name": "Dançarino",
        "phrase": "Dança em festas, cortes ou praças",
        "weight": 10
      },
      {
        "name": "Contador de histórias",
        "phrase": "Prende uma roda inteira com uma lenda",
        "weight": 8
      },
      {
        "name": "Lutador",
        "phrase": "Luta por apostas, de punhos nus",
        "weight": 6
      },
      {
        "name": "Bardo",
        "phrase": "Canta histórias, e às vezes as inventa",
        "weight": 5
      },
      {
        "name": "Pintor",
        "phrase": "Retratos, murais e paisagens",
        "weight": 5
      },
      {
        "name": "Malabarista",
        "phrase": "Joga facas, tochas e bolas para o alto",
        "weight": 5
      },
      {
        "name": "Menestrel",
        "phrase": "Toca para um senhor, em troca de casa e comida",
        "weight": 4
      },
      {
        "name": "Gladiador",
        "phrase": "Luta na arena por glória, dinheiro ou liberdade",
        "weight": 4
      },
      {
        "name": "Escultor",
        "phrase": "Pedra, bronze ou madeira em forma de gente",
        "weight": 3
      },
      {
        "name": "Mestre de cerimônias",
        "phrase": "Apresenta, anuncia e conduz a festa",
        "weight": 3
      },
      {
        "name": "Mestre do picadeiro",
        "phrase": "Comanda o circo",
        "weight": 2
      },
      {
        "name": "Bobo da corte",
        "phrase": "Ri de todos e, por isso, diz a verdade",
        "weight": 2
      },
      {
        "name": "Domador",
        "phrase": "Faz feras obedecerem diante da plateia",
        "weight": 2
      },
      {
        "name": "Gueixa",
        "phrase": "Arte, conversa e companhia, segundo a tradição de Nijishima",
        "weight": 2
      }
    ]
  },
  {
    "id": "fe",
    "name": "Fé e Magia",
    "phrase": "Templos, cultos e quem mexe com o oculto",
    "where": [
      "Sagrado",
      "Arcano"
    ],
    "weight": 5,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-fe.md",
    "professions": [
      {
        "name": "Sacerdote",
        "phrase": "Cuida de um templo e dos seus fiéis",
        "weight": 18
      },
      {
        "name": "Frade",
        "phrase": "Vive em comunidade religiosa, de esmola e trabalho",
        "weight": 12
      },
      {
        "name": "Monge",
        "phrase": "Disciplina, silêncio e um mosteiro distante",
        "weight": 7
      },
      {
        "name": "Mago",
        "phrase": "Estudou magia por anos, em livros e torres",
        "weight": 7
      },
      {
        "name": "Clérigo",
        "phrase": "Serve a um Arconte com orações e milagres",
        "weight": 6
      },
      {
        "name": "Bruxo",
        "phrase": "Magia herdada, aprendida às escondidas ou fruto de um pacto",
        "weight": 6
      },
      {
        "name": "Capelão",
        "phrase": "Reza por soldados, marinheiros ou uma casa nobre",
        "weight": 5
      },
      {
        "name": "Cultista",
        "phrase": "Serve a uma fé que precisa se esconder",
        "weight": 5
      },
      {
        "name": "Adivinho",
        "phrase": "Lê sinais em ossos, entranhas ou fumaça",
        "weight": 5
      },
      {
        "name": "Cartomante",
        "phrase": "Lê o futuro nas cartas, a um preço",
        "weight": 5
      },
      {
        "name": "Feiticeiro",
        "phrase": "A magia está no sangue",
        "weight": 5
      },
      {
        "name": "Ermitão",
        "phrase": "Vive sozinho, longe de tudo, por escolha ou penitência",
        "weight": 4
      },
      {
        "name": "Xamã",
        "phrase": "Fala com os espíritos da terra e dos ancestrais",
        "weight": 4
      },
      {
        "name": "Profeta",
        "phrase": "Anuncia o que está por vir, e junta seguidores",
        "weight": 3
      },
      {
        "name": "Oráculo",
        "phrase": "Recebe visões, queira ou não",
        "weight": 2
      },
      {
        "name": "Caçador de bruxas",
        "phrase": "Persegue quem usa magia proibida",
        "weight": 2
      },
      {
        "name": "Paladino",
        "phrase": "Guerreiro jurado a uma fé",
        "weight": 2
      },
      {
        "name": "Necromante",
        "phrase": "Mexe com os mortos, e os vivos não gostam",
        "weight": 2
      }
    ]
  },
  {
    "id": "exercito",
    "name": "Exército",
    "phrase": "Tropa, patentes e quem guarda as muralhas",
    "where": [
      "Fortificação",
      "Campo de Batalha"
    ],
    "weight": 5,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-exercito.md",
    "professions": [
      {
        "name": "Soldado",
        "phrase": "Obedece, marcha e luta onde mandarem",
        "weight": 31
      },
      {
        "name": "Arqueiro",
        "phrase": "Fica atrás, e acerta de longe",
        "weight": 11
      },
      {
        "name": "Vigia",
        "phrase": "Passa a noite em cima da muralha",
        "weight": 8
      },
      {
        "name": "Besteiro",
        "phrase": "Uma besta pesada e um virote certeiro",
        "weight": 7
      },
      {
        "name": "Mosqueteiro",
        "phrase": "Pólvora, fumaça e disciplina",
        "weight": 6
      },
      {
        "name": "Cabo",
        "phrase": "Manda em poucos, obedece a muitos",
        "weight": 6
      },
      {
        "name": "Escudeiro",
        "phrase": "Carrega as armas de um cavaleiro, e um dia quer ser um",
        "weight": 5
      },
      {
        "name": "Batedor",
        "phrase": "Vai à frente e volta com notícias",
        "weight": 5
      },
      {
        "name": "Sargento",
        "phrase": "Grita, treina e mantém a tropa viva",
        "weight": 5
      },
      {
        "name": "Artilheiro",
        "phrase": "Cuida dos canhões e das catapultas",
        "weight": 4
      },
      {
        "name": "Capitão",
        "phrase": "Comanda uma companhia",
        "weight": 3
      },
      {
        "name": "Major",
        "phrase": "Organiza a tropa, as marchas e as provisões",
        "weight": 2
      },
      {
        "name": "Comandante",
        "phrase": "Comanda um forte, uma frota ou uma campanha",
        "weight": 2
      },
      {
        "name": "Cavaleiro",
        "phrase": "Jurou servir a um senhor, a cavalo e de armadura",
        "weight": 2
      },
      {
        "name": "Brigadeiro",
        "phrase": "Comanda uma brigada inteira",
        "weight": 1
      },
      {
        "name": "General",
        "phrase": "Comanda exércitos, e raramente vê a lama",
        "weight": 1
      },
      {
        "name": "Marechal",
        "phrase": "Acima dos generais, abaixo só do trono",
        "weight": 1
      }
    ]
  },
  {
    "id": "aventura",
    "name": "Aventura e Aluguel",
    "phrase": "Espadas de aluguel e gente que vive de risco",
    "where": [
      "Fronteiras",
      "Ruínas",
      "Covil",
      "Estradas"
    ],
    "weight": 3,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-aventura.md",
    "professions": [
      {
        "name": "Mercenário",
        "phrase": "Luta por quem pagar mais",
        "weight": 17
      },
      {
        "name": "Guarda-costas",
        "phrase": "Protege a vida de alguém, enquanto pagarem",
        "weight": 13
      },
      {
        "name": "Aventureiro",
        "phrase": "Vive de missões. Role a classe na Tabela Geral de Classes",
        "weight": 11
      },
      {
        "name": "Caçador de recompensas",
        "phrase": "Traz o alvo vivo, ou não",
        "weight": 10
      },
      {
        "name": "Guerreiro",
        "phrase": "Luta porque é o que sabe fazer",
        "weight": 8
      },
      {
        "name": "Homem-de-Armas",
        "phrase": "Treinado e equipado, a serviço de um senhor",
        "weight": 8
      },
      {
        "name": "Espadachim",
        "phrase": "Vive de duelos, aulas e reputação",
        "weight": 5
      },
      {
        "name": "Pistoleiro",
        "phrase": "Rápido no gatilho, e sabe disso",
        "weight": 5
      },
      {
        "name": "Caçador de monstros",
        "phrase": "Tem as cicatrizes e os troféus",
        "weight": 4
      },
      {
        "name": "Bárbaro",
        "phrase": "Vem de um povo que a cidade não entende",
        "weight": 4
      },
      {
        "name": "Patrulheiro",
        "phrase": "Guarda as fronteiras e as trilhas",
        "weight": 4
      },
      {
        "name": "Guardião",
        "phrase": "Protege um lugar, um objeto ou um segredo",
        "weight": 3
      },
      {
        "name": "Samurai",
        "phrase": "Serve a um senhor de Nijishima com honra e espada",
        "weight": 2
      },
      {
        "name": "Ronin",
        "phrase": "Um samurai de Nijishima sem senhor",
        "weight": 2
      },
      {
        "name": "Draconauta",
        "phrase": "Cavalga protodragões, dragonetes, serpes e outras criaturas dracônicas",
        "weight": 2
      },
      {
        "name": "Lorde da guerra",
        "phrase": "Manda num bando armado, e não responde a ninguém",
        "weight": 2
      }
    ]
  },
  {
    "id": "lei",
    "name": "Lei e Governo",
    "phrase": "Guardas, juízes e quem administra",
    "where": [
      "Urbano",
      "Fortificação"
    ],
    "weight": 4,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-lei.md",
    "professions": [
      {
        "name": "Guarda",
        "phrase": "Patrulha, prende e às vezes faz vista grossa",
        "weight": 32
      },
      {
        "name": "Ancião",
        "phrase": "Fala pelos mais velhos, e todos escutam",
        "weight": 9
      },
      {
        "name": "Advogado",
        "phrase": "Conhece as leis, e as brechas",
        "weight": 7
      },
      {
        "name": "Coletor de impostos",
        "phrase": "Ninguém fica feliz em vê-lo",
        "weight": 6
      },
      {
        "name": "Chefe",
        "phrase": "Lidera um clã, uma tribo ou um bando",
        "weight": 6
      },
      {
        "name": "Xerife",
        "phrase": "A lei de um condado ou de uma vila",
        "weight": 5
      },
      {
        "name": "Chefe da guarda",
        "phrase": "Manda nos guardas, e sabe de todos os crimes",
        "weight": 4
      },
      {
        "name": "Juiz",
        "phrase": "Decide quem é culpado",
        "weight": 4
      },
      {
        "name": "Comissário",
        "phrase": "Fiscaliza em nome de uma autoridade",
        "weight": 4
      },
      {
        "name": "Conselheiro",
        "phrase": "Sussurra no ouvido de quem manda",
        "weight": 4
      },
      {
        "name": "Prefeito",
        "phrase": "Administra uma cidade ou uma vila",
        "weight": 4
      },
      {
        "name": "Carrasco",
        "phrase": "Cumpre a sentença",
        "weight": 3
      },
      {
        "name": "Diplomata",
        "phrase": "Negocia entre povos, sorrindo",
        "weight": 3
      },
      {
        "name": "Torturador",
        "phrase": "Arranca confissões",
        "weight": 2
      },
      {
        "name": "Ministro",
        "phrase": "Cuida de um assunto do reino",
        "weight": 2
      },
      {
        "name": "Governante",
        "phrase": "Manda numa cidade, província ou ilha",
        "weight": 2
      },
      {
        "name": "Vizir",
        "phrase": "O braço direito do soberano, e às vezes a mão",
        "weight": 1
      },
      {
        "name": "Regente",
        "phrase": "Governa enquanto o herdeiro não pode",
        "weight": 1
      },
      {
        "name": "Ditador",
        "phrase": "Tomou o poder, e não pretende devolver",
        "weight": 1
      }
    ]
  },
  {
    "id": "corte",
    "name": "Nobreza e Corte",
    "phrase": "Títulos, cortes e quem vive em volta deles",
    "where": [
      "Fortificação",
      "Urbano"
    ],
    "weight": 2,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-da-corte.md",
    "professions": [
      {
        "name": "Aristocrata",
        "phrase": "Nasceu com nome, terras e privilégios",
        "weight": 22
      },
      {
        "name": "Cortesão",
        "phrase": "Vive na corte, de favores e intrigas",
        "weight": 16
      },
      {
        "name": "Lorde",
        "phrase": "Senhor de terras e de gente",
        "weight": 12
      },
      {
        "name": "Bajulador",
        "phrase": "Elogia quem manda, e espera a recompensa",
        "weight": 10
      },
      {
        "name": "Arauto",
        "phrase": "Leva as palavras e os brasões de um senhor",
        "weight": 6
      },
      {
        "name": "Baronete",
        "phrase": "O título mais baixo, e o mais orgulhoso",
        "weight": 6
      },
      {
        "name": "Castelão",
        "phrase": "Toma conta de um castelo em nome do dono",
        "weight": 5
      },
      {
        "name": "Barão",
        "phrase": "Senhor de um feudo",
        "weight": 5
      },
      {
        "name": "Conde",
        "phrase": "Senhor de um condado",
        "weight": 4
      },
      {
        "name": "Consorte",
        "phrase": "Favorito de alguém poderoso, sem título oficial",
        "weight": 3
      },
      {
        "name": "Marquês",
        "phrase": "Guarda uma marca, a terra de fronteira",
        "weight": 2
      },
      {
        "name": "Duque",
        "phrase": "Senhor de um ducado, quase um rei",
        "weight": 2
      },
      {
        "name": "Eunuco",
        "phrase": "Serve à corte, e conhece os seus segredos",
        "weight": 2
      },
      {
        "name": "Daimyo",
        "phrase": "Senhor feudal de Nijishima, com samurais a seu serviço",
        "weight": 1
      },
      {
        "name": "Infante",
        "phrase": "Filho de rei que não vai herdar o trono",
        "weight": 1
      },
      {
        "name": "Príncipe",
        "phrase": "Herdeiro, ou um deles",
        "weight": 1
      },
      {
        "name": "Rei",
        "phrase": "Usa a coroa, e sente o peso dela",
        "weight": 1
      },
      {
        "name": "Imperador",
        "phrase": "Reina sobre reis",
        "weight": 1
      }
    ]
  },
  {
    "id": "submundo",
    "name": "Submundo e Margem",
    "phrase": "Crime, golpes e quem ficou de fora",
    "where": [
      "Urbano",
      "Lar de Vilão",
      "Estradas"
    ],
    "weight": 4,
    "wiki": "biblioteca/tabelas/profissoes/profissoes-do-submundo.md",
    "professions": [
      {
        "name": "Ladrão",
        "phrase": "Bolsos, janelas e fechaduras",
        "weight": 13
      },
      {
        "name": "Pedinte",
        "phrase": "Vive de esmola, e vê tudo da calçada",
        "weight": 13
      },
      {
        "name": "Trapaceiro",
        "phrase": "Um golpe para cada otário",
        "weight": 8
      },
      {
        "name": "Catador",
        "phrase": "Vive do que os outros jogam fora",
        "weight": 8
      },
      {
        "name": "Criança de rua",
        "phrase": "Sem casa, sem pais e esperta como ninguém. Só adolescentes",
        "weight": 7
      },
      {
        "name": "Contrabandista",
        "phrase": "Passa o que não pode passar",
        "weight": 6
      },
      {
        "name": "Salteador",
        "phrase": "Ataca nas estradas",
        "weight": 6
      },
      {
        "name": "Apostador",
        "phrase": "Vive de dados, cartas e sorte, ou de trapaça",
        "weight": 6
      },
      {
        "name": "Prostituta",
        "phrase": "Vende companhia, e ouve segredos",
        "weight": 6
      },
      {
        "name": "Refugiado",
        "phrase": "Perdeu a casa para a guerra, a praga ou um Rasgo",
        "weight": 5
      },
      {
        "name": "Rebelde",
        "phrase": "Luta contra quem manda",
        "weight": 4
      },
      {
        "name": "Fugitivo",
        "phrase": "Alguém está atrás dele",
        "weight": 4
      },
      {
        "name": "Pária",
        "phrase": "Expulso do seu povo, com ou sem culpa",
        "weight": 3
      },
      {
        "name": "Prisioneiro",
        "phrase": "Preso agora, ou acabou de sair",
        "weight": 3
      },
      {
        "name": "Assassino",
        "phrase": "Mata por encomenda",
        "weight": 2
      },
      {
        "name": "Espião",
        "phrase": "Descobre segredos para quem pagar",
        "weight": 2
      },
      {
        "name": "Dono de bordel",
        "phrase": "Manda na casa, e sabe quem a frequenta",
        "weight": 2
      },
      {
        "name": "Sobrevivente",
        "phrase": "O único que voltou",
        "weight": 2
      }
    ]
  }
];

// Classe Social e Profissão: 1d8 por família (ids dos ramos).
export const BRANCHES_BY_FAMILY = {
  "Miserável": [
    "campo",
    "campo",
    "casa",
    "submundo",
    "submundo",
    "mar",
    "estrada",
    "exercito"
  ],
  "Pobre": [
    "campo",
    "campo",
    "casa",
    "mar",
    "estrada",
    "taverna",
    "oficina",
    "exercito"
  ],
  "Modesta": [
    "mercado",
    "taverna",
    "oficina",
    "atelie",
    "cura",
    "palco",
    "fe",
    "exercito"
  ],
  "Confortável": [
    "mercado",
    "mercado",
    "atelie",
    "cura",
    "saber",
    "fe",
    "lei",
    "aventura"
  ],
  "Rica": [
    "mercado",
    "mar",
    "saber",
    "fe",
    "lei",
    "lei",
    "aventura",
    "corte"
  ],
  "Nobre": [
    "corte",
    "corte",
    "corte",
    "lei",
    "exercito",
    "fe",
    "saber",
    "aventura"
  ]
};

// Tempo de Ofício: dado por idade, degraus (1 a 12) e profissões que dependem da idade.
export const CAREER_DICE = [
  {
    "age": "Mal saído da adolescência",
    "die": 4,
    "bonus": 0
  },
  {
    "age": "Jovem adulto",
    "die": 6,
    "bonus": 0
  },
  {
    "age": "Adulto no auge",
    "die": 6,
    "bonus": 2
  },
  {
    "age": "Maduro, com os primeiros fios grisalhos",
    "die": 6,
    "bonus": 4
  },
  {
    "age": "Idoso, mas ainda ativo",
    "die": 6,
    "bonus": 6
  },
  {
    "age": "Ancião, carregado de histórias",
    "die": 6,
    "bonus": 6
  }
];
export const CAREER_STAGES = [
  {
    "name": "Aprendiz",
    "phrase": "Ainda aprendendo, com alguém de olho"
  },
  {
    "name": "Ajudante",
    "phrase": "Faz o trabalho pesado de alguém"
  },
  {
    "name": "Novato",
    "phrase": "Acabou de começar por conta própria"
  },
  {
    "name": "Herdeiro",
    "phrase": "Assumiu o ofício da família, querendo ou não"
  },
  {
    "name": "Estabelecido",
    "phrase": "Tem clientes, nome e rotina"
  },
  {
    "name": "Recomeço",
    "phrase": "Largou outro ofício; role outra profissão para o que fazia antes"
  },
  {
    "name": "Experiente",
    "phrase": "Já viu de tudo no ofício"
  },
  {
    "name": "Mestre",
    "phrase": "Ensina e tem aprendizes"
  },
  {
    "name": "Renomado",
    "phrase": "Vêm de longe atrás dele"
  },
  {
    "name": "Em declínio",
    "phrase": "As mãos, ou os clientes, já não são os mesmos"
  },
  {
    "name": "Aposentado",
    "phrase": "Parou, mas ainda dá palpite"
  },
  {
    "name": "Passou adiante",
    "phrase": "Entregou o ofício a um filho ou aprendiz"
  }
];
export const AGE_RULES = {
  "Criança de rua": {
    "ages": [
      "Mal saído da adolescência"
    ],
    "older": [
      "Pedinte",
      "Ladrão",
      "Catador"
    ],
    "younger": []
  },
  "Pajem": {
    "ages": [
      "Mal saído da adolescência",
      "Jovem adulto"
    ],
    "older": [
      "Lacaio",
      "Escudeiro"
    ],
    "younger": []
  },
  "Paquete": {
    "ages": [
      "Mal saído da adolescência",
      "Jovem adulto"
    ],
    "older": [
      "Mensageiro"
    ],
    "younger": []
  },
  "Cavalariço": {
    "ages": [
      "Mal saído da adolescência",
      "Jovem adulto"
    ],
    "older": [
      "Tratador"
    ],
    "younger": []
  },
  "Ajudante de cozinha": {
    "ages": [
      "Mal saído da adolescência",
      "Jovem adulto"
    ],
    "older": [
      "Cozinheiro"
    ],
    "younger": []
  },
  "Escudeiro": {
    "ages": [
      "Mal saído da adolescência",
      "Jovem adulto"
    ],
    "older": [
      "Cavaleiro",
      "Homem-de-Armas"
    ],
    "younger": []
  },
  "Estudante": {
    "ages": [
      "Mal saído da adolescência",
      "Jovem adulto"
    ],
    "older": [
      "Estudioso",
      "Professor"
    ],
    "younger": []
  },
  "Mestre": {
    "ages": [
      "Jovem adulto",
      "Adulto no auge",
      "Maduro, com os primeiros fios grisalhos",
      "Idoso, mas ainda ativo",
      "Ancião, carregado de histórias"
    ],
    "older": [],
    "younger": [
      "Artesão"
    ]
  },
  "Mestre de guilda": {
    "ages": [
      "Jovem adulto",
      "Adulto no auge",
      "Maduro, com os primeiros fios grisalhos",
      "Idoso, mas ainda ativo",
      "Ancião, carregado de histórias"
    ],
    "older": [],
    "younger": [
      "Comerciante"
    ]
  },
  "General": {
    "ages": [
      "Maduro, com os primeiros fios grisalhos",
      "Idoso, mas ainda ativo",
      "Ancião, carregado de histórias"
    ],
    "older": [],
    "younger": [
      "Comandante"
    ]
  },
  "Marechal": {
    "ages": [
      "Maduro, com os primeiros fios grisalhos",
      "Idoso, mas ainda ativo",
      "Ancião, carregado de histórias"
    ],
    "older": [],
    "younger": [
      "General"
    ]
  },
  "Ancião": {
    "ages": [
      "Idoso, mas ainda ativo",
      "Ancião, carregado de histórias"
    ],
    "older": [],
    "younger": [
      "Chefe"
    ]
  }
};

// Patamar do NPC e quem nunca é Comum.
export const NPC_TIERS = [
  {
    "name": "Comum",
    "phrase": "Sem classe: só a profissão",
    "weight": 75
  },
  {
    "name": "Iniciante",
    "phrase": "Tem classe, e pouca estrada",
    "weight": 15
  },
  {
    "name": "Veterano",
    "phrase": "Já sobreviveu a muita coisa",
    "weight": 7
  },
  {
    "name": "Campeão",
    "phrase": "Conhecido em toda a região",
    "weight": 2
  },
  {
    "name": "Lenda",
    "phrase": "Seu nome corre o mundo",
    "weight": 1
  }
];
export const ALWAYS_CLASSED = ["Cavaleiro", "Paladino", "Clérigo", "Bruxo", "Feiticeiro", "Mago", "Necromante", "Xamã"];
export const ALWAYS_CLASSED_BRANCHES = ["aventura"];

// Boatos: Quanto é verdade (1d6).
export const RUMOR_TRUTH = [
  "É verdade",
  "É verdade, e é pior do que dizem",
  "É exagero: aconteceu, mas bem menor",
  "É meia-verdade: a parte importante está errada",
  "É um mal-entendido: algo inocente que pareceu outra coisa",
  "É mentira, plantada por alguém que ganha com ela"
];
