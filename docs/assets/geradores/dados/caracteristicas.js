// Tabelas de Características (Biblioteca/Tabelas/Características no vault), usadas nos
// Detalhes do Aventureiro. Cada entrada: { name, phrase?, weight? }. weight = tamanho da faixa
// no dado (ex.: 06-35 num d100 vale 30). Sem weight, vale 1.
// Ao mudar uma tabela no vault, mude aqui também.

const NOTES = 'biblioteca/tabelas/caracteristicas/';
export const DETAIL_WIKI = {
  idade: `${NOTES}idade.md`,
  porte: `${NOTES}porte.md`,
  rosto: `${NOTES}rosto.md`,
  marca: `${NOTES}marca-distintiva.md`,
  vestimenta: `${NOTES}vestimenta.md`,
  origem: `${NOTES}origem.md`,
  eventos: `${NOTES}eventos-de-vida.md`,
  personalidade: `${NOTES}personalidade.md`,
  manias: `${NOTES}manias.md`,
  peculiaridades: `${NOTES}peculiaridades.md`,
  complicacoes: `${NOTES}complicacoes.md`,
  descritores: `${NOTES}descritores.md`,
  objetivos: `${NOTES}objetivos.md`,
  missao: `${NOTES}missao.md`,
  fe: `${NOTES}fe.md`
};

// ---------------------------------------------------------------- Idade (d100)
// events: quantos Eventos de Vida (número fixo ou dado); maritalDie: dado do Estado civil.
export const AGES = [
  { name: 'Mal saído da adolescência', weight: 5, events: 1, maritalDie: 4 },
  { name: 'Jovem adulto', weight: 30, events: 3, maritalDie: 6 },
  { name: 'Adulto no auge', weight: 30, events: 4, maritalDie: 8 },
  { name: 'Maduro, com os primeiros fios grisalhos', weight: 20, events: 6, maritalDie: 10 },
  { name: 'Idoso, mas ainda ativo', weight: 11, events: 8, maritalDie: 12 },
  { name: 'Ancião, carregado de histórias', weight: 4, events: 8, maritalDie: 12 }
];
// O primeiro degrau tem sempre 1 evento; os outros rolam 1dN.
export const FIXED_EVENTS_AGE = 'Mal saído da adolescência';

// ---------------------------------------------------------------- Porte (d100 + d100)
export const HEIGHTS = [
  { name: 'Muito baixo', weight: 5 },
  { name: 'Baixo', weight: 20 },
  { name: 'Mediano', weight: 50 },
  { name: 'Alto', weight: 20 },
  { name: 'Muito alto', weight: 5 }
];
export const BUILDS = [
  { name: 'Esguio, quase frágil', weight: 8 },
  { name: 'Magro e nervoso', weight: 14 },
  { name: 'Mediano', weight: 30 },
  { name: 'Atlético', weight: 15 },
  { name: 'Musculoso, de ombros largos', weight: 10 },
  { name: 'Robusto e pesado', weight: 10 },
  { name: 'Barrigudo', weight: 7 },
  { name: 'Desengonçado, de membros compridos', weight: 6 }
];

// ---------------------------------------------------------------- Rosto (3 x 1d10)
export const GAZES = [
  { name: 'Sonolento', phrase: 'Parece que acabou de acordar' },
  { name: 'Inquieto', phrase: 'Nunca para num ponto' },
  { name: 'Curioso', phrase: 'Brilha com tudo que é novo' },
  { name: 'Frio', phrase: 'Avalia antes de confiar' },
  { name: 'Sorridente', phrase: 'Os olhos riem antes da boca' },
  { name: 'Distante', phrase: 'Como quem lembra de outro lugar' },
  { name: 'Intenso', phrase: 'Difícil de sustentar' },
  { name: 'Triste', phrase: 'Mesmo quando está feliz' },
  { name: 'Heterocromático', phrase: 'Um olho de cada cor' },
  { name: 'Desconfiado', phrase: 'Sempre de canto, sempre de lado' }
];
export const HAIR = [
  { name: 'Raspado', phrase: 'Ou ralo, ou nenhum' },
  { name: 'Curto', phrase: 'Prático, sem enfeite' },
  { name: 'Longo', phrase: 'Bem cuidado, motivo de orgulho' },
  { name: 'Trançado', phrase: 'Com contas ou anéis de [metal]' },
  { name: 'Desgrenhado', phrase: 'Nunca viu um pente' },
  { name: 'Preso', phrase: 'De qualquer jeito, com o que estava à mão' },
  { name: 'Grisalho', phrase: 'Antes do tempo' },
  { name: 'Tingido', phrase: 'Uma cor que chama atenção' },
  { name: 'Escondido', phrase: 'Sempre sob um chapéu, um capuz ou um lenço' },
  { name: 'Mecha estranha', phrase: 'Uma cor que não devia estar ali, desde que nasceu' }
];
export const FACE_DETAILS = [
  { name: 'Maçãs marcadas', phrase: 'Ossos fortes no rosto' },
  { name: 'Sardas', phrase: 'Muitas, por toda parte' },
  { name: 'Pinta', phrase: 'No lugar certo, ou no errado' },
  { name: 'Nariz torto', phrase: 'De uma briga antiga' },
  { name: 'Dentes', phrase: 'Tortos, faltando ou de [metal]' },
  { name: 'Queixo', phrase: 'Largo e quadrado' },
  { name: 'Covinhas', phrase: 'Aparecem quando sorri' },
  { name: 'Curtido', phrase: 'Pele marcada pelo sol, pelo frio ou pelo sal' },
  { name: 'Barba', phrase: 'Ou bigode, ou costeletas, com cuidado de sobra' },
  { name: 'Sem idade', phrase: 'Ninguém acerta quantos anos tem' }
];

// ---------------------------------------------------------------- Marca Distintiva (1d20)
// sub: rola na subtabela; twice: "Duas marcas" (role de novo duas vezes).
export const MARKS = [
  { name: 'Cicatriz', sub: 'scar' },
  { name: 'Tatuagem', sub: 'tattoo' },
  { name: 'Furos', phrase: 'Brincos, argolas e piercings demais' },
  { name: 'Marca de nascença', phrase: 'Com um formato curioso' },
  { name: 'Sotaque', phrase: 'Carregado, de outra terra' },
  { name: 'Queimadura de mana', phrase: 'Nas mãos, de tanto lidar com cristais' },
  { name: 'Cheiro', phrase: 'Pólvora, incenso, maresia, óleo' },
  { name: 'Voz', phrase: 'Rouca, grave ou bonita demais' },
  { name: 'Andar', phrase: 'Um jeito que todos reconhecem de longe' },
  { name: 'Adereço', phrase: 'Um chapéu, uma luva ou um cachecol que nunca tira' },
  { name: 'Bicho', phrase: 'Um animal sempre por perto' },
  { name: 'Insígnia', phrase: 'De uma guilda, ordem ou regimento' },
  { name: 'Ferramentas', phrase: 'Penduradas no cinto, sempre à mão' },
  { name: 'Arma vistosa', phrase: 'Chama atenção antes do dono' },
  { name: 'Cores berrantes', phrase: 'Ninguém se veste assim por aqui' },
  { name: 'Joia de família', phrase: 'Vale mais do que tudo o que veste' },
  { name: 'Herança', phrase: 'Um traço de outra ancestralidade: olhos, orelhas, pele' },
  { name: 'Pintura', phrase: 'No rosto ou no corpo: maquiagem, guerra ou luto' },
  { name: 'Mãos de ofício', phrase: 'Calos, manchas de tinta, dedos queimados' },
  { name: 'Duas marcas', twice: true }
];
export const SCARS = [
  { name: 'Corte', phrase: 'Fino, atravessando o rosto' },
  { name: 'Mordida', phrase: 'De fera, nos braços' },
  { name: 'Garras', phrase: 'Três riscos paralelos nas costas' },
  { name: 'Queimadura', phrase: 'De fogo, cobre parte do pescoço' },
  { name: 'Tiro', phrase: 'Um furo de bala no ombro' },
  { name: 'Ferrete', phrase: 'Uma marca a ferro em brasa, de prisioneiro ou de dono' },
  { name: 'Costura', phrase: 'Pontos malfeitos, de um curandeiro com pressa' },
  { name: 'Ziguezagueante', phrase: 'Ramos de um raio, gravados na pele' },
  { name: 'Raiada', phrase: 'Linhas que partem de um mesmo centro' },
  { name: 'Geladura', phrase: 'Pele pálida e dura, de um frio que queimou' },
  { name: 'Ácido', phrase: 'Pele lisa e repuxada, onde algo corroeu' },
  { name: 'Radiante', phrase: 'Clara e quente, de uma luz forte demais' },
  { name: 'Obscura', phrase: 'Escura e fria, de onde as trevas tocaram' },
  { name: 'Rasgo', phrase: 'Linhas finas e luminosas, marca do Abismo' },
  { name: 'Cristalizada', phrase: 'Lascas de mana presas sob a pele' },
  { name: 'Petrificada', phrase: 'Um trecho de pele que virou pedra' },
  { name: 'Florida', phrase: 'Veias verdes, como raízes, ao redor de um espinho' },
  { name: 'Necrótica', phrase: 'Pele cinzenta e morta, que nunca sarou' },
  { name: 'Rúnica', phrase: 'Runas gravadas na pele, por alguém ou por algo' },
  { name: 'Peçonha', phrase: 'Veias escuras em volta de uma picada' }
];
export const TATTOOS = [
  { name: 'Âncora', phrase: 'De quem já foi do mar' },
  { name: 'Engrenagem', phrase: 'De quem trabalha com máquinas' },
  { name: 'Rosa', phrase: 'Por amor, ou por um amor perdido' },
  { name: 'Serpente', phrase: 'Enrolada no braço ou no pescoço' },
  { name: 'Caveira', phrase: 'Uma promessa, ou uma ameaça' },
  { name: 'Dragão', phrase: 'Grande demais para esconder' },
  { name: 'Nome riscado', phrase: 'Alguém que não é mais lembrado com carinho' },
  { name: 'Runas', phrase: 'Que nem a própria pessoa sabe ler' },
  { name: 'Arconte', phrase: 'O símbolo de um Arconte' },
  { name: 'Mapa', phrase: 'Incompleto' },
  { name: 'Contagem', phrase: 'Riscos que contam anos, mortes ou viagens' },
  { name: 'Frase', phrase: 'Numa língua antiga ou estrangeira' },
  { name: 'Arcana', phrase: 'Um círculo mágico que ainda funciona' },
  { name: 'Viva', phrase: 'Se move pela pele quando ninguém olha' },
  { name: 'Tribal', phrase: 'Os traços de um povo, de um clã ou de uma ilha' },
  { name: 'Totem animal', phrase: 'O bicho que protege, ou que a pessoa jura ser' },
  { name: 'Mapa astral', phrase: 'As estrelas do dia em que nasceu' },
  { name: 'Emblema militar', phrase: 'De um regimento, de uma guerra ou de uma derrota' },
  { name: 'Prisional', phrase: 'Feita na cela, com tinta de fuligem' },
  { name: 'Elemental', phrase: 'A marca de um elemento, e ela age como ele: quente, fria, úmida, faiscante' }
];
// Complicações visíveis: se o personagem tem uma delas, ela é a marca (não rola).
export const VISIBLE_COMPLICATIONS = ['Caolho', 'Mutilado', 'Vagaroso', 'Míope', 'Baixinho', 'Anômalo', 'Combalido'];

// ---------------------------------------------------------------- Vestimenta (1d10)
export const CLOTHING = [
  { name: 'Nova', phrase: 'Ainda com vincos de alfaiate' },
  { name: 'Na moda', phrase: 'Como se usa nas grandes cidades' },
  { name: 'Antiquada', phrase: 'De outra geração' },
  { name: 'Cara demais', phrase: 'Fina demais para o lugar' },
  { name: 'Desbotada', phrase: 'Mas bem cuidada' },
  { name: 'Remendada', phrase: 'Em vários lugares' },
  { name: 'Em farrapos', phrase: 'Rasgada e sem botões' },
  { name: 'Uniforme', phrase: 'De trabalho, de guarda ou de criado' },
  { name: 'Emprestada', phrase: 'Não serve direito, e se nota' },
  { name: 'Estrangeira', phrase: 'Feita do jeito de outra terra' }
];

// ---------------------------------------------------------------- Origem
export const RAISED_BY = [
  { name: 'Pai e mãe', phrase: 'Os dois, juntos' },
  { name: 'Só um', phrase: 'O pai ou a mãe, sozinho' },
  { name: 'Avós', phrase: 'Gente de outro tempo' },
  { name: 'Parentes', phrase: 'Tios, primos, um irmão mais velho' },
  { name: 'Adotivos', phrase: 'Talvez de outra ancestralidade' },
  { name: 'Instituição', phrase: 'Um orfanato, um templo, uma ordem' },
  { name: 'Estranhos', phrase: 'Uma tripulação, uma caravana, uma trupe' },
  { name: 'Ninguém', phrase: 'Se virou sozinho' }
];
export const FAMILY = [
  { name: 'Miserável', phrase: 'Faltava tudo' },
  { name: 'Pobre', phrase: 'Faltava quase tudo' },
  { name: 'Modesta', phrase: 'Dava para viver' },
  { name: 'Confortável', phrase: 'Sobrava um pouco' },
  { name: 'Rica', phrase: 'Sobrava muito' },
  { name: 'Nobre', phrase: 'Um nome que abre portas' }
];
export const SIBLINGS = [
  { name: 'Nenhum', phrase: 'Filho único' },
  { name: 'Um', phrase: 'Mais velho ou mais novo' },
  { name: 'Alguns', phrase: 'Dois ou três' },
  { name: 'Muitos', phrase: 'Uma casa cheia' },
  { name: 'Gêmeo', phrase: 'Alguém com o mesmo rosto, ou quase' },
  { name: 'Perdido', phrase: 'Um irmão que sumiu ou que ninguém menciona' }
];
// Estado civil: rola 1dN, com N vindo da Idade (maritalDie).
export const MARITAL = [
  { name: 'Solteiro', phrase: 'Livre, ou dizendo que está' },
  { name: 'Apaixonado', phrase: 'Por alguém que talvez nem saiba' },
  { name: 'Prometido', phrase: 'A família já escolheu com quem' },
  { name: 'Noivo', phrase: 'Com data marcada' },
  { name: 'Junto', phrase: 'Mora com alguém, sem cerimônia' },
  { name: 'Casado', phrase: 'Com aliança e tudo' },
  { name: 'Separado', phrase: 'Cada um para um lado, sem papel assinado' },
  { name: 'Com filhos', phrase: 'Pequenos, grandes ou longe de casa' },
  { name: 'Divorciado', phrase: 'A lei desfez o que a fé uniu' },
  { name: 'Viúvo', phrase: 'Perdeu quem amava' },
  { name: 'Casado de novo', phrase: 'Uma segunda chance, ou uma terceira' },
  { name: 'Com netos', phrase: 'A família cresceu sem pedir licença' }
];
// A origem do gerador vale mais que a rolagem (nota Origem). Cada regra limita as opções
// de uma tabela; 'unknown' troca a tabela inteira por "Não se lembra".
export const ORIGIN_RULES = {
  Aristocrata: { family: ['Nobre'] },
  Herdeiro: { family: ['Rica', 'Nobre'] },
  Pivete: { raisedBy: ['Ninguém', 'Estranhos'], family: ['Miserável', 'Pobre'] },
  Selvagem: { raisedBy: ['Pai e mãe', 'Só um', 'Avós', 'Parentes', 'Ninguém'], family: ['Miserável', 'Pobre', 'Modesta'] },
  Amnésico: { unknown: true }
};

// ---------------------------------------------------------------- Eventos de Vida (1d20)
// complications: se o personagem tem uma delas, o evento vira a origem da complicação.
export const LIFE_EVENTS = [
  { name: 'Perda', phrase: 'Alguém querido morreu ou sumiu', complications: ['Assombrado'] },
  { name: 'Ruína', phrase: 'A família perdeu tudo', complications: ['Endividado'] },
  { name: 'Sorte', phrase: 'Um achado, uma herança, um prêmio' },
  { name: 'Inimigo', phrase: 'Alguém jurou vingança, com ou sem motivo', complications: ['Rival'] },
  { name: 'Amigo', phrase: 'Para a vida toda' },
  { name: 'Ofício', phrase: 'Anos dedicados a um trabalho', complications: ['Utensílio', 'Hiperfocado'] },
  { name: 'Mestre', phrase: 'Alguém ensinou tudo o que sabia', complications: ['Código'] },
  { name: 'Encontro', phrase: 'Conheceu alguém importante, que ainda lembra', complications: ['Apaixonado'] },
  { name: 'Expedição', phrase: 'Uma viagem ou aventura que deu errado', complications: ['Fobia', 'Temeroso'] },
  { name: 'Guerra', phrase: 'Uma batalha, uma escaramuça de fronteira', complications: ['Mutilado', 'Caolho', 'Duro de Ouvido'] },
  { name: 'Crime', phrase: 'Cometeu um, ou foi acusado de um', complications: ['Procurado'] },
  { name: 'Viagem', phrase: 'Foi para muito longe de casa' },
  { name: 'Naufrágio', phrase: 'Sobreviveu ao mar revolto', complications: ['Navegante'] },
  { name: 'Praga', phrase: 'Viu uma doença levar uma cidade', complications: ['Combalido'] },
  { name: 'Exílio', phrase: 'Teve que deixar a terra natal' },
  { name: 'Prisão', phrase: 'Passou um tempo atrás das grades', complications: ['Procurado'] },
  { name: 'Dívida', phrase: 'Alguém ainda cobra o que deve', complications: ['Endividado'] },
  { name: 'Rasgo', phrase: 'Esteve perto demais do Abismo', complications: ['Filho do Caos', 'Assombrado'] },
  { name: 'Magia', phrase: 'Encontrou um objeto ou uma criatura mágica', complications: ['Ocultista', 'Alter-Ego'] },
  { name: 'Inexplicável', phrase: 'Algo aconteceu e ninguém sabe explicar' }
];

// ---------------------------------------------------------------- Personalidade (1d2 + 1d8)
export const PERSONALITIES = [
  { name: 'Escrivão (ISTJ)', phrase: 'Metódico e rígido. Segue regras, contratos e rotinas à risca, e não perdoa quem os quebra.' },
  { name: 'Mecânico (ISTP)', phrase: 'Calado e prático. Entende o mundo desmontando-o e age sem pedir licença nem dar explicações.' },
  { name: 'Protetor (ISFJ)', phrase: 'Discreto e atento. Guarda cada detalhe sobre os seus e faz qualquer coisa por eles, inclusive contra os outros.' },
  { name: 'Artista (ISFP)', phrase: 'Sensível e imprevisível. Vive o momento, segue o próprio gosto e ignora o que esperam dele.' },
  { name: 'Estrategista (INTJ)', phrase: 'Frio e visionário. Tem um plano para tudo e trata as pessoas como peças dele.' },
  { name: 'Pensador (INTP)', phrase: 'Curioso e distante. Persegue uma ideia até o fim, sem se importar muito com as consequências.' },
  { name: 'Confidente (INFJ)', phrase: 'Intuitivo e reservado. Lê as pessoas com facilidade e trabalha em silêncio por uma causa que raramente revela.' },
  { name: 'Sonhador (INFP)', phrase: 'Idealista e introspectivo. Guia-se por valores próprios e pode ser implacável com quem os fere.' },
  { name: 'Administrador (ESTJ)', phrase: 'Firme e controlador. Quer ordem, hierarquia e resultados, custe o que custar.' },
  { name: 'Desbravador (ESTP)', phrase: 'Ousado e inquieto. Age primeiro, pensa depois, e vive atrás de adrenalina e vantagem.' },
  { name: 'Anfitrião (ESFJ)', phrase: 'Sociável e atento às aparências. Sabe agradar, conhece todo mundo e se importa muito com o que dizem dele.' },
  { name: 'Animador (ESFP)', phrase: 'Espontâneo e intenso. Busca prazer e atenção, e não suporta o tédio.' },
  { name: 'Regente (ENTJ)', phrase: 'Ambicioso e decidido. Assume o comando naturalmente e não aceita ficar em segundo lugar.' },
  { name: 'Provocador (ENTP)', phrase: 'Esperto e irreverente. Desafia qualquer regra ou ideia só para ver no que dá.' },
  { name: 'Mentor (ENFJ)', phrase: 'Carismático e persuasivo. Enxerga o potencial dos outros e sabe conduzi-los aonde quer.' },
  { name: 'Entusiasta (ENFP)', phrase: 'Intenso e criativo. Abraça cada nova ideia ou pessoa com paixão e larga tudo pela próxima.' }
];

// ---------------------------------------------------------------- Manias (1d20)
export const MANIAS = [
  { name: 'Cantarola', phrase: 'Sem perceber, a mesma música' },
  { name: 'Rói as unhas', phrase: 'Até sangrar, quando está nervoso' },
  { name: 'Fala dormindo', phrase: 'E às vezes conta o que não devia' },
  { name: 'Assobia', phrase: 'Nos piores momentos' },
  { name: 'Estala os dedos', phrase: 'Um por um, antes de agir' },
  { name: 'Ajeita a roupa', phrase: 'O tempo todo, mesmo limpa' },
  { name: 'Bate o pé', phrase: 'Impaciente, sem perceber' },
  { name: 'Conta coisas', phrase: 'Degraus, moedas, janelas' },
  { name: 'Recolhe coisas', phrase: 'Objetos estranhos pelo caminho' },
  { name: 'Belisca comida', phrase: 'A toda hora, de qualquer prato' },
  { name: 'Cheira tudo', phrase: 'Antes de tocar ou de comer' },
  { name: 'Repete palavras', phrase: 'A última palavra que os outros disseram' },
  { name: 'Pede desculpas', phrase: 'Por tudo, até pelo que não fez' },
  { name: 'Faz um gesto', phrase: 'De proteção, antes de entrar em qualquer lugar' },
  { name: 'Mexe numa moeda', phrase: 'Ou num amuleto, entre os dedos' },
  { name: 'Range os dentes', phrase: 'Dormindo ou com raiva' },
  { name: 'Anota tudo', phrase: 'Num caderninho que ninguém pode ler' },
  { name: 'Sussurra', phrase: 'Para que só quem está perto ouça' },
  { name: 'Fala com as mãos', phrase: 'E abraça até desconhecidos' },
  { name: 'Chega perto demais', phrase: 'De quem está falando' }
];

// ---------------------------------------------------------------- Peculiaridades (1d2 + 1d20)
// complications: não sai para quem já tem essa complicação (seria repetir a complicação).
export const QUIRKS = [
  { name: 'Distraído', phrase: 'Se perde em qualquer coisa, sem perder o bom humor', complications: ['Distraído'] },
  { name: 'Falso rico', phrase: 'Ostenta uma riqueza que mal consegue sustentar' },
  { name: 'Assustadiço', phrase: 'Pula com qualquer barulho', complications: ['Covarde', 'Temeroso'] },
  { name: 'Contido', phrase: 'Está sempre engolindo a raiva' },
  { name: 'Elogiador', phrase: 'Tem sempre um elogio pronto para os amigos' },
  { name: 'Brigão', phrase: 'Resolve no braço e se arrepende depois', complications: ['Cabeça Quente'] },
  { name: 'Comedido', phrase: 'Fala pouco, devagar, e escolhe cada palavra' },
  { name: 'Ferido', phrase: 'Perdeu tudo uma vez e nunca fala disso' },
  { name: 'Encantado', phrase: 'Tudo é novo e maravilhoso' },
  { name: 'Conselheiro', phrase: 'Dá conselhos a quem não pediu, com toda a confiança' },
  { name: 'Partilhador', phrase: 'Divide a comida mesmo tendo pouco' },
  { name: 'Reservado', phrase: 'Sabe muito dos outros e pouco revela de si' },
  { name: 'Caçador de lendas', phrase: 'Coleciona histórias de monstros e quer ver um de perto' },
  { name: 'Impassível', phrase: 'Já ouviu falar dos heróis e não se impressiona' },
  { name: 'Protetor', phrase: 'É a mãe ou o pai de toda a vizinhança' },
  { name: 'Saudoso', phrase: 'Fala da pessoa amada que deixou em casa' },
  { name: 'Testemunha', phrase: 'Diz já ter visto um dragão, e ninguém acredita' },
  { name: 'Sangue nobre', phrase: 'Diz ter, mas ninguém conhece a família' },
  { name: 'Sonhador', phrase: 'Quer virar aventureiro e se encanta com qualquer magia' },
  { name: 'Revoltado', phrase: 'Culpa o governo por todos os males' },
  { name: 'Selvagem', phrase: 'Anda descalço e se sente melhor no mato', complications: ['Matuto'] },
  { name: 'Artista', phrase: 'Carrega um caderno de desenhos para todo lado' },
  { name: 'Erudito', phrase: 'Cita um livro da Universidade de Scatania a cada assunto', complications: ['Inculto'] },
  { name: 'Bem relacionado', phrase: 'Conhece meio mundo e sempre tem um contato' },
  { name: 'Exausto', phrase: 'Trabalha até tarde e vive cansado' },
  { name: 'Profeta tardio', phrase: 'Prevê o futuro em sonhos, mas só conta depois que acontece' },
  { name: 'Volúvel', phrase: 'Troca de chapéu conforme o humor do dia' },
  { name: 'Coruja', phrase: 'Fala dos filhos o tempo todo' },
  { name: 'Legalista', phrase: 'Segue a lei à risca, mais algumas regras que inventou' },
  { name: 'Esnobe', phrase: 'Julga as pessoas pelas roupas e joias' },
  { name: 'Modesto', phrase: 'Muito talentoso, foge de qualquer elogio' },
  { name: 'Apostador', phrase: 'Não perde uma aposta, e já ganhou muito com isso' },
  { name: 'Criado por outros', phrase: 'Tem os costumes de outra ancestralidade' },
  { name: 'Fofoqueiro', phrase: 'Sabe todos os boatos e acredita em metade' },
  { name: 'Doce e cruel', phrase: 'Diz as coisas mais cruéis com um sorriso' },
  { name: 'Fanfarrão', phrase: 'Exagera qualquer história', complications: ['Mentiroso'] },
  { name: 'Indiscreto', phrase: 'Conta segredos que não devia' },
  { name: 'Questionador', phrase: 'Responde perguntas com outras perguntas' },
  { name: 'Inseguro', phrase: 'Termina toda frase como se fosse uma pergunta' },
  { name: 'Apegado', phrase: 'Carrega algo quebrado e não larga por nada' }
];

// ---------------------------------------------------------------- Descritores (2 x d100)
export const DESCRIPTORS = [
  'Afobado', 'Agressivo', 'Alegre', 'Ambicioso', 'Ameaçador', 'Ansioso', 'Antiquado', 'Arrogante', 'Astuto', 'Austero',
  'Aventureiro', 'Avoado', 'Bajulador', 'Barulhento', 'Bizarro', 'Brincalhão', 'Calculista', 'Calmo', 'Cansado', 'Carismático',
  'Cauteloso', 'Charmoso', 'Cínico', 'Compassivo', 'Corajoso', 'Cortês', 'Crédulo', 'Cruel', 'Curioso', 'Desastrado',
  'Desconfiado', 'Desleixado', 'Despreocupado', 'Determinado', 'Devoto', 'Disciplinado', 'Dissimulado', 'Elegante', 'Enigmático', 'Erudito',
  'Esquecido', 'Estourado', 'Exagerado', 'Excêntrico', 'Exótico', 'Fanático', 'Ferido', 'Fofoqueiro', 'Franco', 'Frio',
  'Fútil', 'Ganancioso', 'Generoso', 'Gentil', 'Grosseiro', 'Humilde', 'Idealista', 'Implacável', 'Inconveniente', 'Indeciso',
  'Indiferente', 'Intimidador', 'Invejoso', 'Leal', 'Malicioso', 'Manipulador', 'Medroso', 'Melancólico', 'Mesquinho', 'Metódico',
  'Misterioso', 'Nervoso', 'Observador', 'Oportunista', 'Orgulhoso', 'Otimista', 'Paciente', 'Poderoso', 'Pragmático', 'Prestativo',
  'Rabugento', 'Rancoroso', 'Reservado', 'Rico', 'Rústico', 'Sarcástico', 'Selvagem', 'Sofisticado', 'Solitário', 'Sombrio',
  'Sonhador', 'Sorrateiro', 'Sossegado', 'Supersticioso', 'Tagarela', 'Teimoso', 'Tímido', 'Traiçoeiro', 'Vaidoso', 'Vingativo'
];
// Descritores que são versões leves de complicações: se o personagem já tem a complicação, role de novo.
export const DESCRIPTOR_COMPLICATIONS = {
  Afobado: ['Impulsivo'],
  Avoado: ['Distraído'],
  Esquecido: ['Distraído'],
  Medroso: ['Covarde', 'Temeroso'],
  Estourado: ['Cabeça Quente'],
  Crédulo: ['Ingênuo', 'Tolo'],
  Desconfiado: ['Paranoico'],
  Franco: ['Honesto'],
  Desastrado: ['Azarado'],
  Devoto: ['Iconoclasta'],
  Fanático: ['Iconoclasta']
};

// ---------------------------------------------------------------- Objetivos (1d20)
export const GOALS = [
  { name: 'Excelência', phrase: 'Ser o melhor no que faz' },
  { name: 'Riqueza', phrase: 'Juntar bens e fortuna' },
  { name: 'Equilíbrio', phrase: 'Pôr as coisas em harmonia' },
  { name: 'Proteção', phrase: 'Cuidar, curar e consertar' },
  { name: 'Criação', phrase: 'Construir ou inventar algo novo' },
  { name: 'Descoberta', phrase: 'Explorar o que ninguém viu' },
  { name: 'Conhecimento', phrase: 'Aprender, ensinar ou entender' },
  { name: 'Prazer', phrase: 'Aproveitar tudo o que a vida oferece' },
  { name: 'Liberdade', phrase: 'Libertar a si ou a outros' },
  { name: 'Honra', phrase: 'Ser íntegro, honesto e corajoso' },
  { name: 'Poder', phrase: 'Controlar e liderar' },
  { name: 'Fama', phrase: 'Ter reconhecimento e status' },
  { name: 'Vingança', phrase: 'Fazer alguém pagar' },
  { name: 'Redenção', phrase: 'Compensar um erro do passado' },
  { name: 'Amor', phrase: 'Conquistar, reencontrar ou proteger alguém' },
  { name: 'Lealdade', phrase: 'Servir uma pessoa, família ou causa' },
  { name: 'Pertencimento', phrase: 'Encontrar um lugar para chamar de lar' },
  { name: 'Fé', phrase: 'Cumprir a vontade de um Arconte', complications: ['Iconoclasta'] },
  { name: 'Fuga', phrase: 'Ficar longe de algo ou alguém' },
  { name: 'Mudança', phrase: 'Transformar a si mesmo ou o mundo' }
];

// ---------------------------------------------------------------- Missão (1d20 ação + 1d20 alvo)
export const MISSION_ACTIONS = [
  'Encontrar', 'Entregar', 'Proteger', 'Destruir', 'Roubar', 'Recuperar', 'Investigar', 'Escoltar', 'Esconder', 'Vender',
  'Fabricar', 'Mapear', 'Libertar', 'Capturar', 'Convencer', 'Vingar', 'Pagar', 'Expor', 'Curar', 'Fugir de'
];
export const MISSION_TARGETS = [
  'um parente', 'um velho amigo', 'um desconhecido', 'um nobre', 'um criminoso', 'uma carta ou documento', 'um mapa',
  'uma relíquia antiga', 'uma arma', 'um segredo', 'uma dívida', 'uma carga valiosa', 'um animal ou criatura',
  'um autômato ou invenção', 'uma ruína', 'uma cidade ou vilarejo', 'um navio', 'uma guilda ou organização',
  'um templo ou santuário', 'uma rota de comércio'
];

// ---------------------------------------------------------------- Fé (1d20, pela devoção)
export const FAITH_DEVOTED = [
  { name: 'Silenciosa', phrase: 'Firme, sem precisar dizer', weight: 3 },
  { name: 'Herdada', phrase: 'Da família, nunca questionada', weight: 4 },
  { name: 'Recente', phrase: 'Convertido há pouco, ainda descobrindo', weight: 2 },
  { name: 'Fervorosa', phrase: 'Quase fanática', weight: 2 },
  { name: 'Estudiosa', phrase: 'Conhece cada texto sagrado', weight: 2 },
  { name: 'Em crise', phrase: 'Reza pedindo um sinal', weight: 2 },
  { name: 'Missionária', phrase: 'Quer levar o Arconte a todos', weight: 1 },
  { name: 'Prática', phrase: 'Reza antes do perigo e esquece depois', weight: 4 }
];
export const FAITH_UNDEVOTED = [
  { name: 'Casual', phrase: 'Reza só no aperto', weight: 6 },
  { name: 'Curioso', phrase: 'Interessado em todos os cultos, sem escolher nenhum', weight: 3 },
  { name: 'Distante', phrase: 'Respeita os templos, mas de longe', weight: 4 },
  { name: 'Desiludido', phrase: 'Perdeu a fé que tinha', weight: 2 },
  { name: 'Supersticioso', phrase: 'Mais que religioso', weight: 3 },
  { name: 'Cético', phrase: 'E não esconde', weight: 2 }
];
// Quem tem a complicação Iconoclasta (e nenhuma devoção) é sempre Cético.
export const ICONOCLAST_FAITH = 'Cético';
