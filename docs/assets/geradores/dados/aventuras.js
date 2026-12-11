// Tabelas do Gerador de Aventuras.
// ARQUIVO GERADO: não edite à mão. Mude as tabelas no vault e rode
// scripts/gerar_dados_aventuras.py. Fonte: Biblioteca/Tabelas/Aventuras e Itens.

export const PATAMARES = ["Iniciante", "Veterano", "Campeão", "Lenda"];

export const ENREDOS = [
 {
  "nome": "Trabalho de Aventureiro",
  "resumo": "Alguém contrata o grupo para acabar com um problema local",
  "n": 1,
  "descricao": "Uma figura conhecida da cidade (uma taverneira, um sacerdote, o capataz do porto) precisa de gente que resolva um problema que a população não consegue enfrentar. A ameaça está por perto. O grupo descobre de onde ela vem ou qual é a sua fraqueza, depois a enfrenta. É a estrutura mais simples de todas, boa para começar uma campanha. Às vezes o problema ainda não aconteceu: alguém prepara um ritual, e o grupo precisa impedi-lo antes da hora marcada.",
  "objetivo": "destruir a ameaça ou proteger a região dela.",
  "pecas": "Elenco ×2 (quem contrata, a favor; o vilão, contra). Ameaças ×1 (os capangas do vilão). Locais ×2 (onde o grupo investiga; onde está o vilão). Objetos ×1 (a recompensa, ou algo achado no primeiro local que ajuda contra o vilão).",
  "arco": "Investigar no primeiro local. Desafio contra os capangas. Clímax contra o vilão, no segundo local.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#1-trabalho-de-aventureiro"
 },
 {
  "nome": "Jornada",
  "resumo": "Chegar a um lugar distante; o caminho importa mais que o destino",
  "n": 2,
  "descricao": "O grupo precisa chegar a um lugar distante, por terras ou águas que conhece pouco. A aventura é uma sequência de encontros ligados pela estrada, e cada parada deve ser marcante. Ficar parado custa caro, por pressa ou por perigo. Ao chegar, a missão se cumpre, mas a viagem deve ter mudado alguém. A pressa pode ter hora certa: um ritual vai acontecer no destino, e o grupo precisa chegar antes para impedi-lo, ou a tempo de participar.",
  "objetivo": "entregar algo ou alguém, ou descobrir o que há no destino.",
  "pecas": "o motivo da viagem ×1 (role 1d3: 1 Elenco, quem se escolta; 2 Objetos, o que se leva ou busca; 3 Eventos, o que se precisa resolver lá). Locais ×3 (os trechos do caminho, o último é o destino). Um encontro por trecho ×3 (role 1d3 para cada: 1 Elenco, 2 Ameaças, 3 Eventos).",
  "arco": "cada trecho é uma etapa. Investigar e Desafio nos dois primeiros, Clímax na chegada.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#2-jornada"
 },
 {
  "nome": "Resgate",
  "resumo": "Entrar em território inimigo, pegar algo ou alguém e voltar inteiro",
  "n": 3,
  "descricao": "Algo ou alguém está preso em território hostil. O grupo entra, pega e volta. A volta costuma ser pior que a ida, porque agora o inimigo sabe que eles estão lá.",
  "objetivo": "resgatar.",
  "pecas": "o que será resgatado ×1 (Elenco se for alguém, no papel de Protegido; Objetos se for algo). Se for alguém, role 1d6: no 6, ele não quer sair. Locais ×2 (o caminho; o cativeiro). Ameaças ×1 (quem guarda o cativeiro). Eventos ×1 (complica a volta).",
  "arco": "Investigar como chegar e entrar. Desafio para alcançar o cativeiro. Clímax na fuga, com o evento e os guardas no encalço.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#3-resgate"
 },
 {
  "nome": "Perseguição",
  "resumo": "Alcançar quem já está à vista, ou escapar de quem está nos calcanhares",
  "n": 4,
  "descricao": "Dois lados: um foge, o outro persegue. Role 1d6: no ímpar, o grupo é o caçador; no par, é a presa. É uma cena contínua, de movimento e pressão constante, em que o alvo já está à vista: ninguém precisa descobrir onde ele está, só alcançá-lo ou escapar dele, trecho após trecho. A presa está sempre um passo à frente; o caçador está sempre nos calcanhares.",
  "objetivo": "capturar (se o grupo caça) ou escapar (se o grupo foge).",
  "pecas": "o outro lado ×1 (Elenco ou Ameaças). O motivo ×1 (Objetos, algo que a presa carrega; ou Eventos, algo que a presa causou ou pode resolver). Locais ×3 (por onde a perseguição passa; se a presa sair do último, está a salvo). Elenco ×2 (gente pelo caminho; qualquer um pode ajudar ou entregar o grupo).",
  "arco": "um local por etapa. O Clímax é o alcance, ou o último trecho desesperado.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#4-perseguicao"
 },
 {
  "nome": "Conflito",
  "resumo": "Facções prestes a se enfrentar; o grupo pode decidir o resultado",
  "n": 5,
  "descricao": "Duas ou mais facções disputam o mesmo lugar ou a mesma coisa e estão a um passo da briga. O grupo chega de fora para ajudar um lado, apartar ou tirar proveito, ou é ele mesmo uma das facções. Pode virar intriga e traição ou batalha campal.",
  "objetivo": "proteger um dos lados, destruir outro ou evitar a guerra.",
  "pecas": "Elenco ×1d3+1 (o líder de cada facção). Ameaças ×1 por facção (a força de cada uma). A disputa ×1 (Locais ou Objetos). Locais ×1 (onde o conflito vai estourar).",
  "arco": "Investigar as facções e o que cada uma quer. Desafio numa escaramuça ou numa negociação que dá errado. Clímax no confronto: batalha, acordo ou traição.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#5-conflito"
 },
 {
  "nome": "Diplomacia",
  "resumo": "Um problema que não se resolve na força: um conselho, um baile, um julgamento",
  "n": 6,
  "descricao": "O problema não se resolve com armas. Um julgamento, um conselho de nobres, um baile onde é preciso arrancar um segredo ou cair nas graças de alguém. Há farpas, chantagem e boatos, mas qualquer violência põe tudo a perder. Num julgamento, alguém foi acusado e o veredito se aproxima: num tribunal, numa assembleia de anciãos, diante de um conselho de magos ou de uma multidão com tochas. O grupo reúne provas e testemunhas para mostrar a inocência ou a culpa do acusado, enquanto alguém tenta calar uma testemunha ou plantar uma prova falsa.",
  "objetivo": "convencer alguém, provar a inocência ou a culpa de alguém, ou impedir que algo aconteça.",
  "pecas": "o que está em jogo ×1 (Elenco, inocentar ou conquistar alguém; Objetos, conseguir algo; Eventos, reunir apoio contra um problema). Elenco ×1d4 (quem se opõe ao grupo). Locais ×1 (o terreno neutro onde todos se encontram).",
  "julgamento": "Elenco ×3 (o acusado; quem acusa; quem julga). Eventos ×1 (o fato em julgamento). Provas ×3 (role 1d3 para cada: 1 Elenco, uma testemunha; 2 Objetos, uma prova; 3 Locais, onde o fato aconteceu).",
  "arco": "Investigar os interesses e os segredos de cada um. Desafio nos bastidores. Clímax na sessão, na votação, no baile ou no veredito.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#6-diplomacia"
 },
 {
  "nome": "Mistério",
  "resumo": "Algo ruim aconteceu; descobrir como, por quê e quem foi",
  "n": 7,
  "descricao": "Algo ruim aconteceu: um assassinato, um roubo, uma maldição, uma cidade que fechou os portões sem explicação. O grupo precisa descobrir como e por quê, e chegar ao culpado. Todas as respostas devem estar na própria aventura.",
  "objetivo": "solucionar.",
  "pecas": "o mistério ×1 (Elenco, a vítima; Objetos, o que sumiu; ou Eventos, o que aconteceu). Elenco ×1 (o culpado; role em segredo). Ameaças ×1 (quem protege o culpado). Pistas ×4 (role 1d3 para cada: 1 Elenco, uma testemunha; 2 Objetos, uma prova; 3 Locais, um lugar com indícios).",
  "arco": "Investigar as pistas. Desafio quando o culpado percebe que está sendo caçado. Clímax na revelação e no confronto.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#7-misterio"
 },
 {
  "nome": "Golpe",
  "resumo": "Tirar algo muito bem guardado de onde está, ou entrar onde não se deve, sem ser pego",
  "n": 8,
  "descricao": "Algo valioso está guardado num lugar que parece impenetrável. O grupo planeja, entra, pega e sai, de preferência sem ninguém perceber. Às vezes o alvo não é uma coisa, mas um segredo ou uma pessoa, e o jeito de entrar é se passar por alguém de dentro: um criado, um convidado, um novo membro da ordem. O plano nunca sai exatamente como foi pensado.",
  "objetivo": "obter, ou descobrir.",
  "pecas": "Objetos ×1 (o alvo; ou Elenco, se for uma pessoa ou alguém que guarda um segredo). Locais ×1 (onde ele está). Elenco ×2 (o dono do alvo, contra; um contato de dentro, a favor). Ameaças ×1 (a segurança). Eventos ×1 (o que desanda o plano).",
  "arco": "Investigar e planejar. Desafio para entrar e pegar o alvo. Clímax na saída, quando o evento acontece.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#8-golpe"
 },
 {
  "nome": "Resistência",
  "resumo": "Aguentar um ataque ou um desastre até o perigo passar ou a ajuda chegar",
  "n": 9,
  "descricao": "Um lugar e as pessoas nele precisam aguentar até o perigo passar ou a ajuda chegar. O perigo pode ser um ataque (um cerco, uma invasão, uma horda) ou um desastre (um maremoto, um incêndio, uma praga, um Rasgo que se abre). O prazo deste enredo é sempre uma contagem regressiva: resistir até certo momento.",
  "objetivo": "proteger e sobreviver.",
  "pecas": "o perigo ×1 (role 1d6: no ímpar, Ameaças, um ataque; no par, Eventos, um desastre). Locais ×1 (o que precisa resistir). Elenco ×1 (quem depende do lugar, no papel de Protegido ou Autoridade). Objetos ×1 (um recurso que pode virar o jogo). Uma complicação ×1 no meio da resistência (se o perigo é um ataque, role Eventos; se é um desastre, role Ameaças: o que o desastre trouxe ou quem se aproveita dele).",
  "arco": "Investigar o lugar e preparar a defesa. Desafio na primeira onda ou no primeiro abalo. Clímax no pior momento, quando tudo parece perdido.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#9-resistencia"
 },
 {
  "nome": "Exploração",
  "resumo": "Desbravar um lugar que ninguém mapeou e sair de lá vivo",
  "n": 10,
  "descricao": "Um lugar que ninguém mapeou: uma ruína que surgiu depois de um tremor, uma ilha fora das cartas, uma reserva de mana escondida. O grupo entra, descobre o que há lá e tenta voltar para contar.",
  "objetivo": "descobrir.",
  "pecas": "Locais ×1 (o lugar; role duas vezes e junte os dois, como \"uma mina dentro de um navio naufragado\"). Objetos ×1 (o que há de valioso lá). Ameaças ×1 (o que vive lá). Elenco ×1 (alguém que busca a mesma coisa, no papel de Rival). Eventos ×1.",
  "arco": "Investigar a entrada e os arredores. Desafio contra o que vive lá. Clímax no coração do lugar, e depois a saída.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#10-exploracao"
 },
 {
  "nome": "Competição",
  "resumo": "Vencer rivais num torneio, numa corrida ou numa caça ao tesouro",
  "n": 11,
  "descricao": "Um torneio, uma corrida, uma disputa de guildas, uma caça ao tesouro. O grupo quer vencer, e os rivais também. Nem sempre é uma questão de vida ou morte, mas sempre há alguém disposto a trapacear, e o prêmio costuma valer mais do que parece.",
  "objetivo": "vencer.",
  "pecas": "Elenco ×1d4 (os rivais; pelo menos um no papel de Rival ou de Aliado, que compete limpo). Locais ×1 (a arena, o percurso ou o lugar da caça). Objetos ×1 (o prêmio). Eventos ×1 (o que bagunça a disputa).",
  "arco": "Investigar os rivais e as regras. Desafio nas provas ou nas etapas da disputa. Clímax na prova final, quando o evento acontece.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#11-competicao"
 },
 {
  "nome": "Obra",
  "resumo": "Construir, forjar ou fazer acontecer algo que outros querem impedir",
  "n": 12,
  "descricao": "Alguém precisa que algo seja construído, forjado ou feito: uma ponte, uma arma lendária, um navio, uma festa de casamento, um ritual, a abertura de uma rota. O grupo reúne os materiais, as pessoas e as condições, e protege o trabalho de quem quer que ele fracasse.",
  "objetivo": "criar.",
  "pecas": "a obra ×1 (Objetos, se for uma coisa; Eventos, se for algo que precisa acontecer). Elenco ×1 (quem encomenda). Locais ×2 (onde estão os materiais ou a ajuda que falta). Ameaças ×1 (quem quer impedir a obra).",
  "arco": "Investigar o que falta. Desafio para conseguir cada parte. Clímax no dia da obra, quando a ameaça tenta acabar com tudo.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#12-obra"
 },
 {
  "nome": "Expurgo",
  "resumo": "Retomar um lugar tomado por algo e garantir que não volte",
  "n": 13,
  "descricao": "Algo tomou um lugar que já foi de alguém: mortos-vivos numa abadia, uma praga num celeiro, uma fera numa mina, um culto num templo abandonado, um Rasgo aberto no porão de uma torre. O grupo descobre o que se instalou ali e por quê, limpa o lugar e garante que aquilo não volte. A diferença para o Trabalho de Aventureiro é que o centro da história é o lugar, não a ameaça: nem sempre dá para destruir o que está lá, e às vezes basta selar, banir ou fazer as pazes.",
  "objetivo": "retomar.",
  "pecas": "Locais ×1 (o lugar tomado). Ameaças ×2 (o que ocupa o lugar; a fonte, o que mantém a ocupação viva). Elenco ×1 (quem quer o lugar de volta, ou quem o perdeu). Objetos ×1 (a chave do problema: o que sela, bane ou atrai a ameaça).",
  "arco": "Investigar a história do lugar e o que aconteceu ali. Desafio nas partes tomadas. Clímax na fonte.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#13-expurgo"
 },
 {
  "nome": "Fuga",
  "resumo": "Sair de onde o grupo está preso: uma cela, uma emboscada, uma cidade hostil",
  "n": 14,
  "descricao": "O grupo está preso: numa cela, numa emboscada sem saída, numa cidade que se voltou contra ele, numa masmorra que se fechou, num trabalho que foi obrigado a aceitar. Ficar custa caro, e sair exige plano, aliados e o momento certo. A diferença para a Perseguição é que a aventura começa num lugar fechado: o desafio é sair, não correr.",
  "objetivo": "escapar.",
  "pecas": "Locais ×1 (a prisão: o lugar ou a situação que prende o grupo). Elenco ×2 (o carcereiro, contra; alguém lá dentro, a favor). Ameaças ×1 (quem vigia a saída). Objetos ×1 (o que o grupo precisa para sair: uma chave, um mapa, o equipamento confiscado). Eventos ×1 (a brecha, o momento em que a fuga fica possível).",
  "arco": "Investigar a prisão e as saídas. Desafio para juntar os meios e os aliados. Clímax na saída, quando a brecha se abre.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#14-fuga"
 },
 {
  "nome": "Caçada",
  "resumo": "Descobrir, rastrear e encontrar um alvo que ninguém sabe onde está",
  "n": 15,
  "descricao": "O grupo tem um alvo: uma fera que causa problemas, algo que serve de ingrediente, uma espécie invasora, um criminoso procurado, uma entidade importante que precisa ser escondida, ou alguém que está sendo caçado e precisa de proteção. Ninguém sabe ao certo onde ele está, nem tudo o que ele é capaz de fazer. O grupo precisa descobrir as características do alvo e como neutralizá-las, explorar o território, seguir o rastro e chegar até ele, enquanto outros grupos correm atrás do mesmo alvo para caçá-lo, capturá-lo ou extraí-lo antes. Ao encontrá-lo, cumpre o que veio fazer. A diferença para a Perseguição é que aqui o alvo não está à vista: a aventura é a busca, não a corrida.",
  "objetivo": "encontrar o alvo antes dos outros, e abatê-lo, capturá-lo, levá-lo a outro lugar ou protegê-lo.",
  "pecas": "o alvo ×1 (Elenco ou Ameaças). Pistas ×3 (role 1d3 para cada: 1 Elenco, quem sabe algo sobre o alvo; 2 Objetos, o que revela uma força ou uma fraqueza dele; 3 Locais, onde ele passou). Locais ×1 (o território onde ele se esconde). Rivais ×1d3 (Elenco ou Ameaças: outros grupos atrás do mesmo alvo, ou quem o protege). Se o alvo precisa ser levado a outro lugar, Locais +1 (o destino).",
  "arco": "Investigar quem é o alvo e do que é capaz. Desafio ao rastreá-lo pelo território, preparando-se contra as suas forças. Clímax no encontro, ou na entrega, se o alvo precisa chegar a outro lugar.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#15-cacada"
 },
 {
  "nome": "Duelo",
  "resumo": "Um desafio aceito, e pouco tempo para se preparar",
  "n": 16,
  "descricao": "Alguém desafia o grupo, ou um dos personagens: um rival, um campeão, um nobre ofendido, uma criatura que só respeita a força. A data e as regras estão marcadas e, até lá, o grupo se prepara: treina, procura uma arma, estuda o oponente e descobre quem quer roubar no jogo. A diferença para a Competição é que há um só adversário, e é pessoal.",
  "objetivo": "vencer, ou sair do duelo com honra.",
  "pecas": "Elenco ×2 (o desafiante; quem testemunha ou julga o duelo). Objetos ×1 (o que pode virar o jogo: uma arma, um segredo do oponente). Locais ×2 (onde o grupo se prepara; o campo do duelo). Ameaças ×1 (quem quer garantir o resultado na trapaça).",
  "arco": "Investigar o oponente. Desafio na preparação e contra as sabotagens. Clímax no duelo.",
  "wiki": "biblioteca/tabelas/aventuras/enredos.md#16-duelo"
 }
];

export const GANCHOS = {
 "1": [
  {
   "nome": "Hospitalidade",
   "resumo": "Alguém ajuda o grupo antes de pedir algo"
  },
  {
   "nome": "Anúncio",
   "resumo": "A notícia corre e chega até o grupo"
  },
  {
   "nome": "Testemunho",
   "resumo": "Alguém viu o problema de perto"
  },
  {
   "nome": "Convocação",
   "resumo": "Quem manda chama quem pode resolver"
  },
  {
   "nome": "Laço",
   "resumo": "O problema toca alguém que o grupo conhece"
  },
  {
   "nome": "À porta",
   "resumo": "O problema chega até o grupo"
  },
  {
   "nome": "Dívida",
   "resumo": "O grupo deve a quem pede"
  },
  {
   "nome": "Aposta",
   "resumo": "Alguém duvida que o grupo consiga"
  }
 ],
 "2": [
  {
   "nome": "Cura",
   "resumo": "A solução está longe, e o tempo corre"
  },
  {
   "nome": "Entrega",
   "resumo": "Algo precisa chegar a outro lugar"
  },
  {
   "nome": "Chamado",
   "resumo": "Algo distante chama o grupo"
  },
  {
   "nome": "Escolta",
   "resumo": "Alguém não pode viajar sozinho"
  },
  {
   "nome": "Promessa",
   "resumo": "Uma palavra dada exige partir"
  },
  {
   "nome": "Desvio",
   "resumo": "O caminho conhecido se fecha"
  },
  {
   "nome": "Herança",
   "resumo": "Algo deixado longe espera o grupo"
  },
  {
   "nome": "Sonho",
   "resumo": "Um sonho repetido aponta o caminho"
  }
 ],
 "3": [
  {
   "nome": "Perda",
   "resumo": "Alguém ou algo foi levado"
  },
  {
   "nome": "Preço",
   "resumo": "Exigem algo em troca"
  },
  {
   "nome": "Mensagem",
   "resumo": "Quem está preso dá um jeito de avisar"
  },
  {
   "nome": "Oferta",
   "resumo": "Alguém paga pelo retorno"
  },
  {
   "nome": "Testemunha",
   "resumo": "O grupo vê acontecer"
  },
  {
   "nome": "Ausência",
   "resumo": "Alguém não voltou"
  },
  {
   "nome": "Cela",
   "resumo": "Alguém do grupo é o prisioneiro"
  },
  {
   "nome": "Juramento",
   "resumo": "O grupo prometeu trazer alguém de volta"
  }
 ],
 "4": [
  {
   "nome": "Fuga",
   "resumo": "O grupo começa sem liberdade"
  },
  {
   "nome": "Fracasso",
   "resumo": "Um erro custa caro"
  },
  {
   "nome": "Roubo",
   "resumo": "Algo é tirado do grupo"
  },
  {
   "nome": "Recompensa",
   "resumo": "Há um preço pela cabeça de alguém"
  },
  {
   "nome": "Flagrante",
   "resumo": "O grupo pega alguém no ato"
  },
  {
   "nome": "Segredo",
   "resumo": "Saber demais é perigoso"
  },
  {
   "nome": "Pegadas",
   "resumo": "Marcas recentes levam a alguém"
  },
  {
   "nome": "Afronta",
   "resumo": "Alguém fez mal ao grupo e fugiu"
  }
 ],
 "5": [
  {
   "nome": "Divisão",
   "resumo": "Os dois lados querem o grupo"
  },
  {
   "nome": "Sangue",
   "resumo": "Um laço prende o grupo a um dos lados"
  },
  {
   "nome": "Acusação",
   "resumo": "Uma perda acende a disputa"
  },
  {
   "nome": "Contrato",
   "resumo": "Um dos lados paga"
  },
  {
   "nome": "Mediação",
   "resumo": "Alguém quer evitar a briga"
  },
  {
   "nome": "Tropeço",
   "resumo": "O grupo atrapalha alguém sem querer"
  },
  {
   "nome": "Alistamento",
   "resumo": "O grupo é recrutado à força"
  },
  {
   "nome": "Calúnia",
   "resumo": "Uma mentira bem contada põe um lado contra o outro"
  }
 ],
 "6": [
  {
   "nome": "Pacto",
   "resumo": "Uma promessa prende alguém"
  },
  {
   "nome": "Acusação",
   "resumo": "Alguém precisa provar a inocência"
  },
  {
   "nome": "Convite",
   "resumo": "Uma porta se abre para o grupo"
  },
  {
   "nome": "Representação",
   "resumo": "O grupo fala em nome de outro"
  },
  {
   "nome": "Aliança",
   "resumo": "Algo importante está por um fio"
  },
  {
   "nome": "Favor",
   "resumo": "O que o grupo precisa não se compra"
  },
  {
   "nome": "Casamento",
   "resumo": "Uma união pode selar a paz"
  },
  {
   "nome": "Refém",
   "resumo": "A paz depende de alguém que está do outro lado"
  }
 ],
 "7": [
  {
   "nome": "Crime",
   "resumo": "Algo terrível aconteceu"
  },
  {
   "nome": "Estranheza",
   "resumo": "Algo está fora do lugar"
  },
  {
   "nome": "Desaparecimento",
   "resumo": "Alguém ou algo sumiu"
  },
  {
   "nome": "Pista",
   "resumo": "Uma resposta chega antes da pergunta"
  },
  {
   "nome": "Suspeita",
   "resumo": "O grupo é o primeiro suspeito"
  },
  {
   "nome": "Desconfiança",
   "resumo": "Quem deveria resolver não é confiável"
  },
  {
   "nome": "Cifra",
   "resumo": "Uma mensagem que ninguém consegue ler"
  },
  {
   "nome": "Repetição",
   "resumo": "Aconteceu de novo, como há muitos anos"
  }
 ],
 "8": [
  {
   "nome": "Encomenda",
   "resumo": "Alguém quer o que está guardado"
  },
  {
   "nome": "Necessidade",
   "resumo": "O grupo precisa daquilo para seguir"
  },
  {
   "nome": "Reivindicação",
   "resumo": "O que está guardado já foi do grupo"
  },
  {
   "nome": "Comparsa",
   "resumo": "Um velho conhecido traz um plano"
  },
  {
   "nome": "Dívida",
   "resumo": "O serviço é a única saída"
  },
  {
   "nome": "Prova",
   "resumo": "A verdade está trancada"
  },
  {
   "nome": "Disfarce",
   "resumo": "Alguém confunde o grupo com outra pessoa"
  },
  {
   "nome": "Troca",
   "resumo": "O alvo precisa ser substituído sem que percebam"
  }
 ],
 "9": [
  {
   "nome": "Acaso",
   "resumo": "O grupo está no lugar errado, na hora errada"
  },
  {
   "nome": "Aviso",
   "resumo": "O perigo foi anunciado, e ninguém acredita"
  },
  {
   "nome": "Contrato",
   "resumo": "Alguém paga pela defesa"
  },
  {
   "nome": "Lar",
   "resumo": "O lugar importa para alguém do grupo"
  },
  {
   "nome": "Armadilha",
   "resumo": "Já não há como sair"
  },
  {
   "nome": "Presságio",
   "resumo": "Um sinal anuncia o que vem"
  },
  {
   "nome": "Refugiados",
   "resumo": "Quem fugiu do perigo pede abrigo"
  },
  {
   "nome": "Dever",
   "resumo": "O grupo jurou defender o lugar"
  }
 ],
 "10": [
  {
   "nome": "Lenda",
   "resumo": "Uma história aponta o caminho"
  },
  {
   "nome": "Revelação",
   "resumo": "Algo escondido vem à tona"
  },
  {
   "nome": "Patrocínio",
   "resumo": "Alguém financia a busca"
  },
  {
   "nome": "Rastro",
   "resumo": "Outros foram antes e não voltaram"
  },
  {
   "nome": "Riqueza",
   "resumo": "Há algo valioso lá dentro"
  },
  {
   "nome": "Extravio",
   "resumo": "O grupo chega lá sem querer"
  },
  {
   "nome": "Mapa",
   "resumo": "Um mapa incompleto cai nas mãos do grupo"
  },
  {
   "nome": "Saber",
   "resumo": "Um estudioso precisa de provas do que há lá"
  }
 ],
 "11": [
  {
   "nome": "Prêmio",
   "resumo": "O que está em jogo é o que o grupo precisa"
  },
  {
   "nome": "Desafio",
   "resumo": "Alguém chama o grupo para a disputa"
  },
  {
   "nome": "Inscrição",
   "resumo": "Alguém colocou o grupo na disputa"
  },
  {
   "nome": "Aposta",
   "resumo": "Alguém depende da vitória do grupo"
  },
  {
   "nome": "Bandeira",
   "resumo": "O grupo compete em nome de outro"
  },
  {
   "nome": "Corrida",
   "resumo": "Todos querem a mesma coisa"
  },
  {
   "nome": "Honra",
   "resumo": "Perder humilha alguém que o grupo ama"
  },
  {
   "nome": "Trapaça",
   "resumo": "A disputa está armada"
  }
 ],
 "12": [
  {
   "nome": "Encomenda",
   "resumo": "Alguém precisa que seja feito"
  },
  {
   "nome": "Ambição",
   "resumo": "Alguém do grupo quer deixar a sua marca"
  },
  {
   "nome": "Urgência",
   "resumo": "Sem a obra, algo se perde"
  },
  {
   "nome": "Celebração",
   "resumo": "Uma data depende da obra"
  },
  {
   "nome": "Ferramenta",
   "resumo": "A obra é o meio para outro fim"
  },
  {
   "nome": "Legado",
   "resumo": "Alguém deixou a obra inacabada"
  },
  {
   "nome": "Planta",
   "resumo": "O grupo tem o projeto e não tem os meios"
  },
  {
   "nome": "Patrono",
   "resumo": "Alguém financia, e quer mandar"
  }
 ],
 "13": [
  {
   "nome": "Herança",
   "resumo": "O grupo recebe um lugar tomado"
  },
  {
   "nome": "Transbordo",
   "resumo": "O que está lá dentro começa a sair"
  },
  {
   "nome": "Contrato",
   "resumo": "Alguém paga pela limpeza"
  },
  {
   "nome": "Consagração",
   "resumo": "O lugar era sagrado e precisa voltar a ser"
  },
  {
   "nome": "Cobiça",
   "resumo": "Há algo valioso lá no fundo"
  },
  {
   "nome": "Lar",
   "resumo": "O lugar é a casa de alguém do grupo"
  },
  {
   "nome": "Profanação",
   "resumo": "Alguém do grupo acordou o que estava lá"
  },
  {
   "nome": "Último desejo",
   "resumo": "Alguém morreu pedindo que o lugar fosse libertado"
  }
 ],
 "14": [
  {
   "nome": "Captura",
   "resumo": "O grupo acorda preso"
  },
  {
   "nome": "Cerco",
   "resumo": "Uma emboscada fecha todas as saídas"
  },
  {
   "nome": "Hostilidade",
   "resumo": "A cidade inteira se volta contra o grupo"
  },
  {
   "nome": "Desabamento",
   "resumo": "O caminho de volta se fechou"
  },
  {
   "nome": "Servidão",
   "resumo": "O grupo é obrigado a trabalhar para alguém"
  },
  {
   "nome": "Sentença",
   "resumo": "O grupo foi condenado, e a execução tem data"
  },
  {
   "nome": "Companheiro",
   "resumo": "Alguém preso junto com o grupo conhece uma saída"
  },
  {
   "nome": "Exílio",
   "resumo": "O grupo foi levado para longe, sem meios de voltar"
  }
 ],
 "15": [
  {
   "nome": "Flagelo",
   "resumo": "O alvo está causando problemas"
  },
  {
   "nome": "Ingrediente",
   "resumo": "O alvo é a cura ou a chave para algo"
  },
  {
   "nome": "Deslocado",
   "resumo": "O alvo está no lugar errado e precisa ir para outro"
  },
  {
   "nome": "Foragido",
   "resumo": "O alvo é perigoso e está à solta"
  },
  {
   "nome": "Desertor",
   "resumo": "O alvo quer mudar de lado, e todos o procuram"
  },
  {
   "nome": "Caçado",
   "resumo": "O alvo é importante, e os caçadores estão mais perto"
  },
  {
   "nome": "Extração",
   "resumo": "Outros já estão a caminho para levar o alvo"
  },
  {
   "nome": "Sumiço",
   "resumo": "O alvo desapareceu sem deixar rastro"
  }
 ],
 "16": [
  {
   "nome": "Ofensa",
   "resumo": "Alguém do grupo ofendeu quem não devia"
  },
  {
   "nome": "Honra",
   "resumo": "O grupo defende a honra de alguém"
  },
  {
   "nome": "Campeão",
   "resumo": "O grupo luta em nome de outro"
  },
  {
   "nome": "Revanche",
   "resumo": "Um inimigo derrotado volta para outra luta"
  },
  {
   "nome": "Costume",
   "resumo": "Uma tradição local exige o duelo"
  },
  {
   "nome": "Prova",
   "resumo": "Vencer abre uma porta: uma ordem, um título, um direito"
  },
  {
   "nome": "Herança",
   "resumo": "Um duelo marcado há uma geração cai sobre o grupo"
  },
  {
   "nome": "Fama",
   "resumo": "Alguém quer o nome do grupo"
  }
 ]
};

export const ELENCO = [
 {
  "nome": "Autoridade",
  "resumo": "Manda num domínio, mas não põe a mão na massa",
  "descricao": "Manda num domínio (uma vila, uma guilda, um navio, um reino) e age através dos outros. Enfrentá-la muda a campanha.",
  "exemplos": {
   "Iniciante": "Prefeita de uma vila. Humana, prática e cansada de pedir ajuda",
   "Veterano": "Mestre de uma guilda. Draconato espirituoso e de pavio curto",
   "Campeão": "Matriarca de uma corte élfica. Paciente como quem vive séculos",
   "Lenda": "Um dragão celestial. Governa do alto e raramente desce"
  },
  "aFavor": [
   "Proteger o seu domínio",
   "Cumprir a lei",
   "Pagar uma dívida com o grupo",
   "Ganhar prestígio",
   "Corrigir uma injustiça",
   "Usar o grupo como peça"
  ],
  "contra": [
   "Manter o poder a qualquer custo",
   "Esconder um erro",
   "Cobrar uma dívida do grupo",
   "Eliminar um rival",
   "Impor a sua vontade",
   "Usar o grupo como culpado"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#1-autoridade"
 },
 {
  "nome": "Aliado",
  "resumo": "Igual ao grupo, com a sua própria vida",
  "descricao": "Está em pé de igualdade com o grupo e tem a sua própria vida. Não é um servo nem um fã.",
  "exemplos": {
   "Iniciante": "Taverneira. Orque generosa, que sabe mais do que diz",
   "Veterano": "Capitã de navio. Anã exigente e rabugenta, mas confia no grupo",
   "Campeão": "Cavaleiro de uma ordem arcana. Veterano de guerras esquecidas",
   "Lenda": "Um viajante comum. Na verdade, algo muito mais antigo disfarçado"
  },
  "aFavor": [
   "Amizade",
   "Gratidão",
   "Um inimigo em comum",
   "Gosto pela aventura",
   "Interesse próprio",
   "Dever"
  ],
  "contra": [
   "O grupo falhou com ele",
   "Acredita numa mentira sobre o grupo",
   "Está sendo chantageado",
   "Disputa o mesmo prêmio, de forma limpa",
   "O grupo tem o que ele queria",
   "Algo tomou a sua vontade"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#2-aliado"
 },
 {
  "nome": "Rival",
  "resumo": "Igual ao grupo, e oposto a ele",
  "descricao": "Igual ao grupo em poder e oposto a ele em interesse. Pode ser uma pessoa, um bando ou uma guilda inteira.",
  "exemplos": {
   "Iniciante": "Aventureiro novato e convencido, sempre um passo atrás",
   "Veterano": "Agente de uma companhia de comércio. Elegante, com um contrato para tudo",
   "Campeão": "Campeão de uma nação rival. Honrado e implacável",
   "Lenda": "Um arcanista que busca o mesmo segredo que o grupo há séculos"
  },
  "aFavor": [
   "Um mal maior pede trégua",
   "Respeito pelo grupo",
   "Uma dívida de honra",
   "Um interesse em comum, por enquanto",
   "Quer vencer o grupo depois, de forma justa",
   "Atração"
  ],
  "contra": [
   "Quer o mesmo prêmio",
   "Humilhar o grupo",
   "Vingança",
   "Ordens de alguém acima",
   "Ambição",
   "Inveja"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#3-rival"
 },
 {
  "nome": "Protegido",
  "resumo": "Não consegue se salvar sozinho",
  "descricao": "Vai sofrer algo terrível se ninguém intervier, e não consegue se virar sozinho.",
  "exemplos": {
   "Iniciante": "Órfão goblin. Verde, esperto e sem ninguém",
   "Veterano": "Herdeiro de uma família mercante. Envenenado por alguém da casa",
   "Campeão": "Uma princesa caçada por um reino inteiro",
   "Lenda": "Uma criança que carrega, sem saber, a chave de um Rasgo"
  },
  "aFavor": [
   "Gratidão",
   "Esperança",
   "Um dom escondido",
   "Lealdade",
   "Provar o próprio valor",
   "Inocência"
  ],
  "contra": [
   "Medo",
   "Atração pelo poder de quem o ameaça",
   "Ingenuidade: conta o que não devia",
   "Não quer ser salvo",
   "Ressentimento",
   "Um segredo: ele não é tão inocente"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#4-protegido"
 },
 {
  "nome": "Mentor",
  "resumo": "Ensina, aconselha e cobra",
  "descricao": "Ensina, aconselha e repreende. Age pouco, mas é respeitado; quando manda o grupo numa missão, o grupo vai.",
  "exemplos": {
   "Iniciante": "Velho mestre de armas que bebe mais do que treina",
   "Veterano": "Professora de uma academia arcana. Severa e justa",
   "Campeão": "Eremita sílfide com séculos de idade. Sábia e irritante",
   "Lenda": "Um espírito ancestral que só fala em sonhos"
  },
  "aFavor": [
   "Formar o grupo",
   "Deixar um legado",
   "Culpa por um erro antigo",
   "Ver o pupilo superá-lo",
   "Dever com uma ordem ou escola",
   "Proteger um segredo"
  ],
  "contra": [
   "Testar o grupo, sem piedade",
   "Foi corrompido",
   "Orgulho ferido",
   "Medo de ser superado",
   "Ensinar uma lição dura",
   "Proteger um segredo"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#5-mentor"
 },
 {
  "nome": "Profeta",
  "resumo": "Sabe o que ninguém sabe, e cobra por isso",
  "descricao": "Uma voz dos [[Panteão|Arcontes]], do destino ou de algo maior. Nunca é fácil de alcançar, e falar com ele sempre tem um preço.",
  "exemplos": {
   "Iniciante": "Vidente de feira que às vezes acerta",
   "Veterano": "Oráculo cego de um templo esquecido",
   "Campeão": "Naga anciã que só acorda uma vez a cada década",
   "Lenda": "A voz de um Arconte"
  },
  "aFavor": [
   "Evitar uma catástrofe",
   "Cumprir a vontade de um Arconte",
   "Guiar um escolhido",
   "Pagar um preço antigo",
   "Livrar-se do dom",
   "Curiosidade pelo grupo"
  ],
  "contra": [
   "Garantir que ela aconteça",
   "Punir quem desafiou um Arconte",
   "Impedir um escolhido",
   "Cobrar um preço alto",
   "Vingar-se de quem não ouviu",
   "Loucura"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#6-profeta"
 },
 {
  "nome": "Bufão",
  "resumo": "Ri de tudo e, por isso, diz a verdade",
  "descricao": "Aponta o ridículo de tudo e, por isso, diz as maiores verdades. Quase sempre é ignorado pelos poderosos; se for ferido, a história fica séria.",
  "exemplos": {
   "Iniciante": "O bêbado da taverna, que viu tudo",
   "Veterano": "Palhaço de uma trupe itinerante",
   "Campeão": "Arquimago distraído que esquece o próprio nome",
   "Lenda": "Um dragão que se acha poeta"
  },
  "aFavor": [
   "Diversão",
   "Simpatia pelo grupo",
   "Dizer a verdade",
   "Sobreviver",
   "Ser levado a sério",
   "Proteger alguém"
  ],
  "contra": [
   "A bobagem é fachada",
   "Alguém o paga",
   "Expor o grupo",
   "Uma vingança disfarçada",
   "O caos pelo caos",
   "Testar o grupo"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#7-bufao"
 },
 {
  "nome": "Capanga",
  "resumo": "Serve a alguém e só quer sobreviver",
  "descricao": "Serve a alguém e é relevante para a história, mas só quer sobreviver e receber o seu pagamento.",
  "exemplos": {
   "Iniciante": "Bandido de estrada que odeia o chefe",
   "Veterano": "Mercenário anão com um contrato a cumprir",
   "Campeão": "Braço direito de um senhor da guerra",
   "Lenda": "Arauto de algo que veio do Abismo"
  },
  "aFavor": [
   "Pagamento",
   "Medo do antigo chefe",
   "Sonha ser aventureiro",
   "Foi capturado e mudou de lado",
   "Redenção",
   "Uma dívida com o grupo"
  ],
  "contra": [
   "Pagamento",
   "Medo do chefe",
   "Lealdade ao chefe",
   "Quer tomar o lugar do chefe",
   "Rancor do grupo",
   "Uma dívida com o chefe"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#8-capanga"
 },
 {
  "nome": "Ídolo",
  "resumo": "Está acima do grupo, e sabe disso",
  "descricao": "Está acima do grupo: mais famoso, mais poderoso ou mais honrado. Não manda nem ensina. Um dia, o grupo vai falar com ele de igual para igual.",
  "exemplos": {
   "Iniciante": "Campeã da arena local",
   "Veterano": "Capitão famoso das rotas do mar",
   "Campeão": "Uma lenda viva, aposentada, que só quer paz",
   "Lenda": "Uma tirana honrada, que nunca mente e quer conquistar o mundo"
  },
  "aFavor": [
   "Vê potencial no grupo",
   "Precisa de ajuda e não admite",
   "Deixar um legado",
   "Dever",
   "Saudade dos velhos tempos",
   "Pagar uma dívida"
  ],
  "contra": [
   "Desprezo",
   "Proteger a própria fama",
   "Medo de ser superado",
   "Ordens de alguém maior",
   "Desilusão",
   "Uma ambição maior que o grupo"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#9-idolo"
 },
 {
  "nome": "Entidade",
  "resumo": "Uma força que o grupo não consegue ferir",
  "descricao": "Uma força que o grupo não consegue ferir: pode ser negociada, apaziguada, evitada ou obedecida. Chamar a sua atenção quase sempre traz problemas.",
  "exemplos": {
   "Iniciante": "O espírito de um bosque",
   "Veterano": "Uma corte feérica",
   "Campeão": "Um dragão ancião",
   "Lenda": "Um Arconte"
  },
  "aFavor": [
   "Curiosidade",
   "Equilíbrio",
   "Diversão",
   "Uma aposta",
   "Um pacto antigo",
   "Um propósito incompreensível"
  ],
  "contra": [
   "Tédio",
   "Fome",
   "Desprezo pelos mortais",
   "Uma aposta",
   "Um pacto quebrado",
   "Um propósito incompreensível"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#10-entidade"
 },
 {
  "nome": "Agente",
  "resumo": "Contrata, é contratado, ou age por conta própria",
  "descricao": "Vende um serviço, uma mercadoria ou um talento: o comerciante, o especialista, o caçador de recompensas. Pode contratar o grupo, ser contratado por ele ou estar a serviço de outro, inclusive contra o grupo. O que o move é o acordo, não o laço.",
  "exemplos": {
   "Iniciante": "Herbalista da vila, a única que conhece a cura",
   "Veterano": "Caçador de recompensas que nunca perde um alvo",
   "Campeão": "Chefe de uma família criminosa que controla as rotas do contrabando",
   "Lenda": "Um mercador que negocia anos de vida, lembranças e nomes"
  },
  "aFavor": [
   "Pagamento justo",
   "Orgulho do próprio ofício",
   "Um cliente fiel é um bom negócio",
   "Uma dívida com o grupo",
   "Um desafio à altura",
   "Acabar com um concorrente"
  ],
  "contra": [
   "Alguém pagou mais",
   "O grupo atrapalha os negócios",
   "Quer o que o grupo carrega",
   "Cobrar uma dívida do grupo",
   "Cumpre um contrato, nada pessoal",
   "Vende aos dois lados"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#11-agente"
 },
 {
  "nome": "Guardião",
  "resumo": "Cuida, protege ou julga, e decide quem passa",
  "descricao": "Cuida de algo ou de alguém: uma passagem, um lugar sagrado, um segredo, uma lei, um povo. É o protetor que não abandona o seu posto, o juiz que pesa quem chega e o guardião do limiar que testa quem quer passar. Não precisa ser vencido; precisa ser convencido, provado ou contornado.",
  "exemplos": {
   "Iniciante": "Velho guarda da ponte, que não deixa ninguém passar sem um bom motivo",
   "Veterano": "Curandeira que protege um vilarejo de quarentena e não confia em forasteiros",
   "Campeão": "Juiz de uma ordem que decide quem é digno de entrar na cidadela",
   "Lenda": "A sentinela imortal de um Rasgo selado"
  },
  "aFavor": [
   "Proteger quem não pode se defender",
   "O grupo provou o seu valor",
   "Justiça",
   "Um juramento antigo",
   "Passar o fardo a alguém digno",
   "Cuidar até o fim"
  ],
  "contra": [
   "Ninguém passa, nem quem deveria",
   "O grupo ainda não provou nada",
   "A lei acima das pessoas",
   "Um juramento que já não faz sentido",
   "Medo de falhar de novo",
   "Sufoca o que protege"
  ],
  "wiki": "biblioteca/tabelas/aventuras/elenco.md#12-guardiao"
 }
];

export const AMEACAS = [
 {
  "nome": "Fiéis & Cultistas",
  "resumo": "O lado mundano da fé, quando ela se volta contra o grupo",
  "descricao": "O lado mais mundano da fé: devotos, sacerdotes, inquisidores e seitas. Uns acreditam demais, outros não acreditam em nada e usam a fé dos outros.",
  "exemplos": {
   "Iniciante": "Acólitos fanáticos, pregador de estrada, altar com uma oferenda armadilhada",
   "Veterano": "Inquisidor e a sua escolta, seita escondida numa vila, templo com relíquias protegidas",
   "Campeão": "Sumo-sacerdote corrompido, cruzada em marcha, um milagre que deu errado",
   "Lenda": "Uma igreja inteira em guerra, o profeta de um fim do mundo, um ritual que pode chamar um Arconte"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#fieis-cultistas"
 },
 {
  "nome": "Arcanistas & Mágicos",
  "resumo": "Quem domina a magia, e o que ela cria ou deixa escapar",
  "descricao": "Conjuradores, bruxas, alquimistas e as criaturas e fenômenos que a magia deixa para trás.",
  "exemplos": {
   "Iniciante": "Aprendiz que perdeu o controle, familiar fugido, runa de alarme",
   "Veterano": "Bruxa do pântano, alquimista e as suas cobaias, biblioteca com livros vivos",
   "Campeão": "Arquimago renegado, quimera de laboratório, uma tempestade de mana",
   "Lenda": "Lich, um círculo de arquimagos, um feitiço capaz de reescrever uma cidade"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#arcanistas-magicos"
 },
 {
  "nome": "Criminosos",
  "resumo": "Quem vive à margem da lei, nas sombras das cidades e das estradas",
  "descricao": "Bandidos, contrabandistas, assassinos e chefes do crime. Podem ser os capangas do vilão ou o perigo de um lugar. Trazem venenos, armadilhas e emboscadas.",
  "exemplos": {
   "Iniciante": "Ladrões de estrada, batedores de carteira, agulha envenenada numa fechadura",
   "Veterano": "Contrabandistas de mana, gangue de um bairro portuário, emboscada num beco",
   "Campeão": "Mestre assassino, rede de espiões, o cofre de um chefe do crime",
   "Lenda": "Uma organização do submundo que alcança todos os reinos, um assassino que nunca foi visto"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#criminosos"
 },
 {
  "nome": "Forças da Lei",
  "resumo": "Guardas, exércitos e nobres que mandam no lugar",
  "descricao": "As forças locais, de diferentes tamanhos: a guarda da cidade, o exército do reino, a nobreza e os seus cavaleiros. Nem sempre são vilões; às vezes só estão do outro lado, cumprindo ordens ou protegendo o que é seu.",
  "exemplos": {
   "Iniciante": "Guarda da vila, posto de pedágio, um xerife que não gosta de forasteiros",
   "Veterano": "Patrulha do reino, os cavaleiros de um barão, um cerco aos portões da cidade",
   "Campeão": "Um exército em marcha, a guarda pessoal de um nobre poderoso, um mandado de prisão em todo o reino",
   "Lenda": "As forças de uma nação inteira, a nobreza de um império unida contra o grupo"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#forcas-da-lei"
 },
 {
  "nome": "Mercenários",
  "resumo": "Gente contratada para agir contra o grupo",
  "descricao": "Figuras contratadas para agir contra o grupo: caçadores de recompensas, assassinos de aluguel, bandos de espadas à venda. O que importa é quem pagou, e quanto.",
  "exemplos": {
   "Iniciante": "Brutamontes de aluguel, um caçador de recompensas iniciante, uma armadilha encomendada",
   "Veterano": "Companhia mercenária, caçador de recompensas veterano, um rastreador com cães",
   "Campeão": "Mestre duelista contratado, uma companhia lendária, um caçador de magos",
   "Lenda": "Um exército particular, alguém que nunca falhou um contrato"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#mercenarios"
 },
 {
  "nome": "Conquistadores & Saqueadores",
  "resumo": "Quem toma pela força: impérios, hordas e piratas",
  "descricao": "Quem toma pela força o que quer: o lado conquistador do Império Kizir, o barbarismo e a pirataria dos orques, a trambicagem dos goblins desertores, o mercenarismo dos gnolls, os corsários de Grandlion e outros.",
  "exemplos": {
   "Iniciante": "Goblins desertores aplicando golpes, bando de saqueadores orques, barricada na estrada",
   "Veterano": "Companhia de mercenários gnolls, navio corsário, patrulha de fronteira",
   "Campeão": "Horda em marcha, legião de um império, frota pirata",
   "Lenda": "Um conquistador e o seu exército, uma guerra entre nações, a armada que fecha um mar"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#conquistadores-saqueadores"
 },
 {
  "nome": "Guildas & Organizações",
  "resumo": "Grupos organizados cujos interesses se chocam com os do grupo",
  "descricao": "Quando o caminho do grupo cruza o de um grupo organizado, pequeno ou grande: uma guilda local, uma ordem, uma companhia de comércio, uma sociedade secreta. Raramente atacam de frente; usam leis, contratos, dinheiro e influência. Para criar uma, use [[Facções]].",
  "exemplos": {
   "Iniciante": "Guilda local que não quer concorrência, fiscais de mercado, um contrato com letras miúdas",
   "Veterano": "Agentes de uma companhia de comércio, ordem que reivindica a mesma relíquia, boicote em toda a cidade",
   "Campeão": "Uma ordem de cavalaria inteira, o monopólio de uma rota, uma sociedade secreta com espiões em toda parte",
   "Lenda": "Uma potência que se diz empresa, uma organização mais antiga que os reinos"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#guildas-organizacoes"
 },
 {
  "nome": "Engenhos & Constructos",
  "resumo": "Máquinas, golens e armas de mana fora de controle",
  "descricao": "Em Myra, magia é tecnologia, e a tecnologia também ameaça: golens, autômatos, máquinas de guerra, armadilhas mecânicas e armas de mana.",
  "exemplos": {
   "Iniciante": "Autômato de vigia, piso de placas de pressão, caldeira prestes a explodir",
   "Veterano": "Golem de guarda, torreta de mana, oficina cheia de engenhos",
   "Campeão": "Máquina de cerco, colosso de batalha, uma fábrica que se defende sozinha",
   "Lenda": "Fortaleza ambulante, uma arma capaz de abrir um Rasgo"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#engenhos-constructos"
 },
 {
  "nome": "Feras & Bestas Mágicas",
  "resumo": "Animais, monstros e o lugar onde vivem",
  "descricao": "Animais, monstros e bestas mágicas: predadores, espiões, montarias e guardiões. Também o lugar onde vivem, como um ninho, uma toca ou areia movediça. Para dar forma a uma criatura, use [[Feras e Monstros]].",
  "exemplos": {
   "Iniciante": "Matilha de lobos, javali gigante, areia movediça",
   "Veterano": "Mantícora, grifo, enxame de insetos gigantes",
   "Campeão": "Hidra, serpente marinha, uma migração de bestas",
   "Lenda": "Kraken, uma besta do tamanho de uma ilha, a mãe de todas as feras de uma região"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#feras-bestas-magicas"
 },
 {
  "nome": "Celestiais & Ínferos",
  "resumo": "Criaturas de Averno, dos Elísios e de Celestia",
  "descricao": "A relação com as criaturas extraplanares de Averno, dos Elísios e de Celestia: mensageiros, guardiões, tentadores e exércitos de outros planos.",
  "exemplos": {
   "Iniciante": "Diabrete, mensageiro celestial, um círculo de invocação mal feito",
   "Veterano": "Tentador de Averno, guardião dos Elísios, um pacto cobrado",
   "Campeão": "Comandante de uma legião infernal, anjo vingador, uma passagem entre planos",
   "Lenda": "Um senhor de Averno, o exército de Celestia, o arauto de um Arconte"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#celestiais-inferos"
 },
 {
  "nome": "Dragões & Dracônicos",
  "resumo": "Dragões, os seus servos e o que carrega o seu sangue",
  "descricao": "Há poucos dragões em Myra, mas a sua sombra é grande: servos, cultos, crias e criaturas com sangue dracônico.",
  "exemplos": {
   "Iniciante": "Kobolds, filhote de dragão, limo dracônico",
   "Veterano": "Wyvern, culto ao dragão, um ninho abandonado",
   "Campeão": "Dragão adulto, uma ninhada desperta",
   "Lenda": "Dragão ancião, um dragão celestial"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#dragoes-draconicos"
 },
 {
  "nome": "Fadas & Espíritos",
  "resumo": "Tudo o que tem sangue feérico, os yokais e a flora mágica",
  "descricao": "Tudo o que tem sangue feérico, os yokais e a flora mágica. Seguem regras próprias e cobram caro por quem as quebra.",
  "exemplos": {
   "Iniciante": "Duendes brincalhões, planta carnívora, um círculo de cogumelos",
   "Veterano": "Bruxa feérica, yokai de uma estrada, um bosque que muda de lugar",
   "Campeão": "Cavaleiro de uma corte feérica, árvore ancestral desperta, uma encruzilhada feérica",
   "Lenda": "Um senhor feérico, um yokai ancestral, uma floresta inteira com vontade própria"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#fadas-espiritos"
 },
 {
  "nome": "Perigos Elementais",
  "resumo": "A fúria dos elementos e o que vem dos seus planos",
  "descricao": "A fúria dos elementos e o que vem do seu plano: elementais, gênios, Rasgos para o Plano Elemental e a própria natureza em fúria.",
  "exemplos": {
   "Iniciante": "Elemental menor zombeteiro, avalanche, tempestade de areia",
   "Veterano": "Elemental grande, tempestade em alto-mar, um Rasgo para o Plano Elemental",
   "Campeão": "Gênio, erupção, um mar revolto que não acalma",
   "Lenda": "Elemental ancião, um senhor dos gênios, o Plano Elemental derramando-se no mundo"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#perigos-elementais"
 },
 {
  "nome": "Aberrações do Abismo",
  "resumo": "O que vem pelos Rasgos e é tocado pelo Caos",
  "descricao": "O que vem pelos Rasgos e é tocado pelo Caos: criaturas, cultos, lugares e objetos corrompidos. Onde passam, as coisas deixam de fazer sentido.",
  "exemplos": {
   "Iniciante": "Criatura que escapou de um Rasgo, um lugar que distorce os sentidos, um aberrante perdendo o controle",
   "Veterano": "Horror de muitas bocas, uma vila que enlouquece aos poucos, um fragmento do Abismo",
   "Campeão": "Um Rasgo aberto, uma aberração que se alimenta de mana",
   "Lenda": "Um Rasgo do tamanho de uma região, algo que fala pelo próprio Caos"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#aberracoes-do-abismo"
 },
 {
  "nome": "Mortos-vivos",
  "resumo": "Os mortos que não descansam",
  "descricao": "Os mortos que não descansam: servos do vilão, guardiões de tumbas, nobres da noite.",
  "exemplos": {
   "Iniciante": "Esqueletos, turba de zumbis, cemitério revirado",
   "Veterano": "Aparição, carniçal, a cria de um vampiro",
   "Campeão": "Múmia, vampiro antigo, uma cripta que desperta",
   "Lenda": "Lich, um senhor vampiro, uma necrópole inteira em marcha"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#mortos-vivos"
 },
 {
  "nome": "Maldições",
  "resumo": "Criaturas amaldiçoadas e forças obscuras que assombram",
  "descricao": "Quando criaturas amaldiçoadas ameaçam o grupo ou forças obscuras o assombram: licantropos, assombrações, objetos malditos e pragas sem explicação.",
  "exemplos": {
   "Iniciante": "Casa assombrada, objeto amaldiçoado, lobisomem que não sabe o que é",
   "Veterano": "Família amaldiçoada, poço dos desejos que cobra caro, um sonho que se repete",
   "Campeão": "Uma terra que não dá frutos, um nome que não pode ser dito",
   "Lenda": "A maldição de uma linhagem inteira, um povo condenado"
  },
  "wiki": "biblioteca/tabelas/aventuras/ameacas.md#maldicoes"
 }
];

export const EVENTOS = [
 {
  "nome": "Acidente",
  "resumo": "Algo dá errado, sem culpa de ninguém, na pior hora",
  "descricao": "Algo dá errado sem culpa de ninguém, na pior hora possível. Raramente decide a história, mas a complica.",
  "exemplos": {
   "Iniciante": "Roda de carroça quebrada, ponte que desaba, cavalo que foge",
   "Veterano": "Naufrágio, desabamento numa mina, incêndio numa oficina",
   "Campeão": "Uma nave voadora que cai, uma explosão de mana numa cidade",
   "Lenda": "Um feitiço que dá errado e apaga um lugar do mapa"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#1-acidente"
 },
 {
  "nome": "Anomalia",
  "resumo": "O mundo deixa de seguir as próprias regras",
  "descricao": "O mundo deixa de seguir as próprias regras: um dia que se repete, a gravidade que some, corpos trocados. Outras formas: uma noite sem fim, sombras que se soltam dos donos, estradas que mudam de lugar, os mortos que voltam a falar. Em Myra quase sempre há uma causa, como mana instável, um Rasgo ou a Feéria vazando.",
  "exemplos": {
   "Iniciante": "Todos os relógios param, os animais falam por uma noite, uma sombra sem dono",
   "Veterano": "Um dia que se repete, uma vila onde ninguém dorme, a chuva que cai para cima",
   "Campeão": "Uma cidade que troca de lugar com outra, o tempo que corre diferente num vale",
   "Lenda": "Uma região inteira presa entre dois planos, o passado e o presente misturados"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#2-anomalia"
 },
 {
  "nome": "Celebração",
  "resumo": "Uma festa, uma coroação, um torneio, um funeral",
  "descricao": "Uma festa, uma coroação, um torneio, um casamento, até um funeral. Muita gente reunida, qualquer um presente, e o lugar na sua versão mais extrema.",
  "exemplos": {
   "Iniciante": "Festa da colheita, casamento na vila, feira anual",
   "Veterano": "Torneio, festival de uma cidade portuária, funeral de um mercador rico",
   "Campeão": "Coroação, casamento entre duas casas nobres, jubileu de uma ordem",
   "Lenda": "A coroação de um imperador, uma festa a que os Arcontes comparecem"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#3-celebracao"
 },
 {
  "nome": "Chegada",
  "resumo": "Alguém ou algo novo entra em cena",
  "descricao": "Alguém ou algo novo entra em cena e muda o equilíbrio. Também vale o contrário, quando muita gente parte de uma vez: um êxodo, uma expulsão, um povo inteiro que se muda. Não é bom nem ruim de saída: depende do que traz, ou do que leva.",
  "exemplos": {
   "Iniciante": "Um forasteiro na taverna, uma caravana, uma carta inesperada",
   "Veterano": "Um navio estrangeiro no porto, um herdeiro desconhecido, refugiados",
   "Campeão": "Um exército no horizonte, uma embaixada de um reino distante",
   "Lenda": "Um cometa, algo que atravessa um Rasgo, um Arconte que desce ao mundo"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#4-chegada"
 },
 {
  "nome": "Conflito",
  "resumo": "Lados se enfrentam, de uma briga de rua a uma guerra",
  "descricao": "Lados se enfrentam, e o grupo fica no meio: de uma briga de rua a uma guerra entre nações. Obriga a pensar em escala maior e fecha caminhos. Às vezes o conflito é entre quem manda e quem obedece: um decreto (toque de recolher, proibição de magia, de armas ou de festas, um imposto novo, um alistamento) ou uma onda de crimes (roubos, assassinatos, uma fuga em massa da prisão, um matador em série).",
  "exemplos": {
   "Iniciante": "Briga entre famílias, rixa de taverna, disputa por um poço",
   "Veterano": "Guerra entre guildas, revolta numa cidade, rebelião no campo",
   "Campeão": "Cerco a uma cidade, guerra civil, fronteiras fechadas",
   "Lenda": "Uma guerra entre nações, a disputa entre dois Arcontes"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#5-conflito"
 },
 {
  "nome": "Dádiva",
  "resumo": "Algo a favor do grupo, que ele vai temer perder",
  "descricao": "Algo a favor do grupo: um item, um abrigo, um aliado, uma oportunidade. Dá ao grupo algo a mais para valorizar, e para temer perder.",
  "exemplos": {
   "Iniciante": "Um abrigo na tempestade, um mapa achado, um desconhecido que ajuda",
   "Veterano": "O favor de um nobre, um navio emprestado, um aliado inesperado",
   "Campeão": "Uma bênção, uma herança, uma terra concedida ao grupo",
   "Lenda": "O favor de um Arconte, uma segunda chance"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#6-dadiva"
 },
 {
  "nome": "Fenômeno Natural",
  "resumo": "Tempestade, terremoto, incêndio: a natureza fora de controle",
  "descricao": "Tempestade, terremoto, nevasca, enchente, incêndio, e também o estranho: chuva de peixes, aurora fora de época, nuvem de cinzas. Algo fora de controle, que lembra que o grupo é mortal.",
  "exemplos": {
   "Iniciante": "Tempestade na estrada, nevasca, enchente de um rio",
   "Veterano": "Terremoto, incêndio na floresta, tempestade em alto-mar",
   "Campeão": "Erupção de um vulcão, maremoto, tempestade de mana",
   "Lenda": "Um mar revolto que não acalma, uma terra que se move como no Estilhaçar"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#7-fenomeno-natural"
 },
 {
  "nome": "Negociação",
  "resumo": "Os dois lados querem algo e precisam ceder",
  "descricao": "Os dois lados querem algo e precisam ceder: um leilão, um tratado, um suborno, um resgate. Não se resolve com combate.",
  "exemplos": {
   "Iniciante": "Barganha no mercado, acordo com um bando, preço de uma informação",
   "Veterano": "Leilão, contrato com uma guilda, resgate de um refém",
   "Campeão": "Tratado entre dois reinos, sucessão de uma casa nobre",
   "Lenda": "Um pacto com uma entidade, o acordo que decide o destino de uma nação"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#8-negociacao"
 },
 {
  "nome": "Praga",
  "resumo": "Doença, maldição ou veneno que se espalha",
  "descricao": "Uma doença, maldição ou veneno impessoal, que se espalha. Também pode ser a falta do que não podia faltar: grãos, água, sal, remédio, mana. Não se vence com espada, e pode ser o objetivo de toda a aventura.",
  "exemplos": {
   "Iniciante": "Febre na vila, poço envenenado, gado doente",
   "Veterano": "Epidemia numa cidade, colheita apodrecida, maldição que passa de pessoa a pessoa",
   "Campeão": "Uma praga que muda quem toca, uma cidade em quarentena",
   "Lenda": "Uma praga nascida de um Rasgo, um povo inteiro condenado"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#9-praga"
 },
 {
  "nome": "Presença Divina",
  "resumo": "Um Arconte mostra interesse",
  "descricao": "Um Arconte mostra interesse: um sinal, um enviado, uma intervenção, ou só as marcas da sua passagem.",
  "exemplos": {
   "Iniciante": "Um presságio, uma estátua que chora, um sonho compartilhado",
   "Veterano": "Um milagre, um enviado celestial, uma relíquia que desperta",
   "Campeão": "Uma ordem divina, uma cidade abençoada ou punida",
   "Lenda": "Um Arconte em pessoa"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#10-presenca-divina"
 },
 {
  "nome": "Revelação",
  "resumo": "A verdade vem à tona e muda tudo",
  "descricao": "A verdade vem à tona e muda o que o grupo achava: um segredo, uma identidade, a causa real de tudo.",
  "exemplos": {
   "Iniciante": "O contratante mentiu, a vítima não era tão inocente, um parentesco escondido",
   "Veterano": "O vilão age por outro, um aliado tem outra identidade, o tesouro é falso",
   "Campeão": "Um nobre é impostor, a guerra foi armada, a profecia foi mal lida",
   "Lenda": "A verdade sobre um Arconte, a causa real de um Rasgo"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#11-revelacao"
 },
 {
  "nome": "Traição",
  "resumo": "Alguém de confiança se volta contra o grupo",
  "descricao": "Alguém de confiança se volta contra o grupo. Quebra a segurança e obriga a repensar tudo o que veio antes.",
  "exemplos": {
   "Iniciante": "O guia some com o pagamento, um informante vende o grupo",
   "Veterano": "Um aliado muda de lado, o contratante entrega o grupo à guarda",
   "Campeão": "Um mentor revela outros planos, uma ordem abandona o grupo",
   "Lenda": "Um reino inteiro vira as costas, um Arconte retira o seu favor"
  },
  "wiki": "biblioteca/tabelas/aventuras/eventos.md#12-traicao"
 }
];

export const LOCAIS = [
 {
  "nome": "Urbano",
  "resumo": "Cidades, portos e mercados: gente demais e olhos em toda parte",
  "descricao": "Cidades, portos e mercados. Muita gente, muitas leis e muitos olhos: aqui os problemas se resolvem tanto com conversa quanto com aço.",
  "exemplos": {
   "Iniciante": "Vila com uma praça e uma taverna, mercado de rua, armazém abandonado no cais",
   "Veterano": "Cidade portuária, bairro de guildas, feira que reúne mercadores de todo o mar",
   "Campeão": "Capital de um reino, palácio, a bolsa de comércio de uma grande companhia",
   "Lenda": "Uma metrópole de vários povos, uma cidade construída sobre outra mais antiga"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#urbano",
  "tracos": [
   {
    "nome": "Controlado",
    "resumo": "Guardas, toque de recolher, cerco ou quarentena: ninguém circula livre"
   },
   {
    "nome": "Em festa",
    "resumo": "A cidade comemora algo"
   },
   {
    "nome": "Labiríntico",
    "resumo": "Becos que não levam a lugar nenhum"
   },
   {
    "nome": "Em chamas",
    "resumo": "Um incêndio corre pelas ruas"
   },
   {
    "nome": "Superlotado",
    "resumo": "Refugiados ou peregrinos por toda parte"
   },
   {
    "nome": "Decadente",
    "resumo": "A cidade já foi grande"
   },
   {
    "nome": "Deserto",
    "resumo": "Ruas vazias, portas fechadas"
   },
   {
    "nome": "Interiorano",
    "resumo": "Uma vila ou uma cidade pequena"
   },
   {
    "nome": "Vertical",
    "resumo": "Torres e construções altas por toda parte"
   },
   {
    "nome": "Periférico",
    "resumo": "Pobreza, improviso e becos sem lei"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Fortificação",
  "resumo": "Castelos, torres, muralhas e prisões",
  "descricao": "Castelos, torres, muralhas, quartéis e prisões. Feitos para manter alguém fora, ou dentro.",
  "exemplos": {
   "Iniciante": "Torre de vigia, posto de fronteira, cadeia da vila",
   "Veterano": "Castelo de um barão, forte numa passagem, calabouço sob uma cidade",
   "Campeão": "Cidadela de uma ordem, prisão de segurança máxima, muralha que divide dois reinos",
   "Lenda": "Fortaleza que se move, uma prisão feita para conter algo que não é deste mundo"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#fortificacao",
  "tracos": [
   {
    "nome": "Luxuosa",
    "resumo": "Um palácio ou castelo cheio de luxos"
   },
   {
    "nome": "Desmoronando",
    "resumo": "As muralhas já não aguentam"
   },
   {
    "nome": "Assombrada",
    "resumo": "Os mortos ainda guardam os portões"
   },
   {
    "nome": "Distorcida",
    "resumo": "Tomada pela influência de outros planos"
   },
   {
    "nome": "Abandonada",
    "resumo": "Ninguém defende mais nada"
   },
   {
    "nome": "Labiríntica",
    "resumo": "Passagens secretas por toda parte"
   },
   {
    "nome": "Prisão",
    "resumo": "A fortificação é um cárcere"
   },
   {
    "nome": "Comendatária",
    "resumo": "Pertence a uma ordem religiosa ou militar"
   },
   {
    "nome": "Estratificada",
    "resumo": "Dividida em vários níveis"
   },
   {
    "nome": "Inexpugnável",
    "resumo": "Ninguém nunca entrou sem convite"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Lar de Vilão",
  "resumo": "Esconderijos, acampamentos e palácios de quem se opõe ao grupo",
  "descricao": "O território de quem se opõe ao grupo. Tudo ali foi pensado pelo dono, e o dono sabe que o grupo vem.",
  "exemplos": {
   "Iniciante": "Esconderijo de bandidos, porão de uma taverna, acampamento na mata",
   "Veterano": "Covil de uma gangue, sede de um culto, mansão com passagens secretas",
   "Campeão": "Base de uma organização secreta, palácio de um tirano, navio-capitânia pirata",
   "Lenda": "O trono de um conquistador, um domínio moldado à imagem do seu senhor"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#lar-de-vilao",
  "tracos": [
   {
    "nome": "Armadilhado",
    "resumo": "Cada passo foi pensado"
   },
   {
    "nome": "Vigiado",
    "resumo": "O dono vê tudo"
   },
   {
    "nome": "Gala",
    "resumo": "O vilão recebe convidados"
   },
   {
    "nome": "Boêmio",
    "resumo": "É um local de prazeres"
   },
   {
    "nome": "Troféus",
    "resumo": "O vilão exibe o que tirou dos outros",
    "revisar": true
   },
   {
    "nome": "Vazio",
    "resumo": "O dono não está, e devia estar"
   },
   {
    "nome": "Luxuoso",
    "resumo": "O vilão ostenta seu poder"
   },
   {
    "nome": "Disfarçado",
    "resumo": "Parece um lugar comum"
   },
   {
    "nome": "Cárcere",
    "resumo": "Há gente presa lá dentro"
   },
   {
    "nome": "Pré-Ritual",
    "resumo": "Algo grande vai acontecer ali"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Arcano",
  "resumo": "Laboratórios, bibliotecas, oficinas e torres de magia",
  "descricao": "Onde se estuda, se cria e se guarda magia. Em Myra, isso inclui as oficinas e fábricas de mana.",
  "exemplos": {
   "Iniciante": "Laboratório de alquimista, oficina de engenhoqueiro, loja de poções",
   "Veterano": "Biblioteca mágica, academia arcana, fábrica de mana",
   "Campeão": "Torre de arquimago, observatório, um cofre de artefatos",
   "Lenda": "Um nexo de mana, uma cidade-laboratório, o lugar onde um feitiço lendário foi lançado"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#arcano",
  "tracos": [
   {
    "nome": "Instável",
    "resumo": "Um experimento saiu do controle"
   },
   {
    "nome": "Distorcido",
    "resumo": "Outro plano vaza para dentro"
   },
   {
    "nome": "Proibido",
    "resumo": "O saber dali é crime"
   },
   {
    "nome": "Vivo",
    "resumo": "O lugar pensa, ou sente"
   },
   {
    "nome": "Atemporal",
    "resumo": "O tempo passa diferente nesse lugar"
   },
   {
    "nome": "Infestado",
    "resumo": "Algo escapou dos frascos"
   },
   {
    "nome": "Lacrado",
    "resumo": "Selado por dentro"
   },
   {
    "nome": "Cobaias",
    "resumo": "Ali se testa magia em gente",
    "revisar": true
   },
   {
    "nome": "Animado",
    "resumo": "Livros, vassouras e armaduras se movem"
   },
   {
    "nome": "Saturado",
    "resumo": "A magia transborda"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Sagrado",
  "resumo": "Santuários, templos e mosteiros, de qualquer fé",
  "descricao": "Santuários, templos, mosteiros e lugares de peregrinação, de qualquer fé, abençoados ou profanados.",
  "exemplos": {
   "Iniciante": "Capela de estrada, santuário à beira de um rio, cemitério de uma vila",
   "Veterano": "Templo de uma grande cidade, mosteiro nas montanhas, santuário profanado",
   "Campeão": "Catedral, sede de uma ordem religiosa, lugar de um milagre",
   "Lenda": "O lugar onde um Arconte caminhou, um templo que existe em dois planos ao mesmo tempo"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#sagrado",
  "tracos": [
   {
    "nome": "Abençoado",
    "resumo": "Algo zela por ele"
   },
   {
    "nome": "Profanado",
    "resumo": "Alguém sujou o que era santo"
   },
   {
    "nome": "Monástico",
    "resumo": "A fé ali é silenciosa"
   },
   {
    "nome": "Venerado",
    "resumo": "Fiéis chegam de toda parte"
   },
   {
    "nome": "Sincrético",
    "resumo": "Muitas fés dividem aquele lugar"
   },
   {
    "nome": "Ascendido",
    "resumo": "O plano do seu deus está perto demais"
   },
   {
    "nome": "Esquecido",
    "resumo": "As pessoas se esqueceram dali"
   },
   {
    "nome": "Milagroso",
    "resumo": "Algo impossível acaba de acontecer"
   },
   {
    "nome": "Herético",
    "resumo": "O que se reza ali é proibido ou mal visto"
   },
   {
    "nome": "Festivo",
    "resumo": "É dia santo"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Acadêmico",
  "resumo": "Escolas, academias e universidades: hierarquia, rivalidade e segredos",
  "descricao": "Universidades, academias militares, escolas de esgrima, colégios de bardos, seminários e conservatórios: onde se aprende, e onde se disputa quem aprende melhor. Há hierarquia, regras antigas, rivalidade entre alunos e segredos de professores.",
  "exemplos": {
   "Iniciante": "Escola de uma vila, sala de esgrima, aprendizado numa oficina de mestre",
   "Veterano": "Academia militar, colégio de bardos, seminário de uma ordem religiosa",
   "Campeão": "Uma grande universidade, a academia da guarda real, um conservatório famoso",
   "Lenda": "Uma escola fundada por um Arconte, uma academia que forma os heróis de uma era"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#academico",
  "tracos": [
   {
    "nome": "Probatório",
    "resumo": "Os exames finais se aproximam"
   },
   {
    "nome": "Vazio",
    "resumo": "É período de férias e poucos estão lá"
   },
   {
    "nome": "Secreto",
    "resumo": "Há uma ala que ninguém pode visitar"
   },
   {
    "nome": "Festivo",
    "resumo": "Uma formatura, um aniversário da fundação"
   },
   {
    "nome": "Conspiratório",
    "resumo": "Algo está em curso, mas os alunos não sabem"
   },
   {
    "nome": "Obscuro",
    "resumo": "Ali se aprende artes ocultas"
   },
   {
    "nome": "Rebelde",
    "resumo": "Os alunos se levantaram"
   },
   {
    "nome": "Decadente",
    "resumo": "Poucos alunos, mestres velhos"
   },
   {
    "nome": "Instável",
    "resumo": "O experimento de um aluno escapou"
   },
   {
    "nome": "Competitivo",
    "resumo": "Um torneio entre escolas"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Ruínas",
  "resumo": "O que sobrou do passado, e o que ficou lá dentro",
  "descricao": "O que sobrou do passado: tumbas, cidades perdidas, minas abandonadas. O que ficou lá dentro raramente quer sair.",
  "exemplos": {
   "Iniciante": "Cripta abandonada, torre caída, mina desativada",
   "Veterano": "Templo esquecido, castelo destruído numa guerra, labirinto sob uma colina",
   "Campeão": "Cidade élfica perdida, nave voadora caída, uma tumba selada há séculos",
   "Lenda": "Uma cidade engolida pelo Estilhaçar, as ruínas de algo anterior aos povos"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#ruinas",
  "tracos": [
   {
    "nome": "Assombrado",
    "resumo": "Os antigos donos não foram embora"
   },
   {
    "nome": "Desmoronando",
    "resumo": "Cai mais um pouco a cada passo"
   },
   {
    "nome": "Ocupado",
    "resumo": "Alguém chegou antes e ficou"
   },
   {
    "nome": "Afundando",
    "resumo": "A terra, a areia ou a água engolem tudo"
   },
   {
    "nome": "Esquecido",
    "resumo": "Ninguém sabe o que era"
   },
   {
    "nome": "Acordando",
    "resumo": "Algo voltou a funcionar"
   },
   {
    "nome": "Inundado",
    "resumo": "A água tomou os andares de baixo"
   },
   {
    "nome": "Saqueado",
    "resumo": "Outros levaram quase tudo"
   },
   {
    "nome": "Tomado pela mata",
    "resumo": "Raízes por toda parte, e ainda crescendo"
   },
   {
    "nome": "Distorcido",
    "resumo": "Outro plano vaza para dentro"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Fronteiras",
  "resumo": "Divisas e terras inexploradas",
  "descricao": "Divisas e terras inexploradas: onde um lugar termina e outro começa, e o que ninguém mapeou ainda.",
  "exemplos": {
   "Iniciante": "Marco de pedra entre dois feudos, posto de fronteira esquecido, campos vazios a perder de vista",
   "Veterano": "Divisa entre dois reinos em disputa, terra de ninguém, um vale que não pertence a ninguém",
   "Campeão": "Terras inexploradas, uma reserva de mana recém-descoberta, uma maravilha natural",
   "Lenda": "O fim do mundo conhecido, a fronteira entre Myra e outro plano"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#fronteiras",
  "tracos": [
   {
    "nome": "Disputado",
    "resumo": "Dois donos, e nenhum cede"
   },
   {
    "nome": "Vigiado",
    "resumo": "Patrulhas dos dois lados"
   },
   {
    "nome": "Fechado",
    "resumo": "Ninguém passa sem permissão"
   },
   {
    "nome": "Desconhecido",
    "resumo": "Nenhum mapa chega até aqui"
   },
   {
    "nome": "Instável",
    "resumo": "O terreno muda a cada viagem"
   },
   {
    "nome": "Distorcido",
    "resumo": "Myra termina, e outra coisa começa"
   },
   {
    "nome": "Contrabando",
    "resumo": "Tudo passa, por um preço"
   },
   {
    "nome": "Refugiados",
    "resumo": "Gente fugindo de um lado para o outro"
   },
   {
    "nome": "Terra de ninguém",
    "resumo": "Nenhuma lei vale aqui"
   },
   {
    "nome": "Marcado",
    "resumo": "Monólitos e marcos de um povo antigo"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Estradas",
  "resumo": "O caminho entre os lugares, e quem vive dele",
  "descricao": "Estradas, pontes, travessias, estalagens e caravanas: o caminho entre os lugares, e quem vive dele. Todo mundo está de passagem, ninguém conhece ninguém, e o próximo abrigo pode estar longe.",
  "exemplos": {
   "Iniciante": "Estrada afastada, estalagem de beira de caminho, ponte com pedágio",
   "Veterano": "Rota de caravanas, balsa num rio largo, encruzilhada com uma forca",
   "Campeão": "A estrada real de um império, um desfiladeiro que liga dois reinos, uma caravana do tamanho de uma vila",
   "Lenda": "Uma estrada que atravessa planos, um caminho que só aparece para quem foi chamado"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#estradas",
  "tracos": [
   {
    "nome": "Movimentada",
    "resumo": "Caravanas, peregrinos e soldados"
   },
   {
    "nome": "Deserta",
    "resumo": "Ninguém passa há dias"
   },
   {
    "nome": "Perigosa",
    "resumo": "Bandidos ou feras rondam"
   },
   {
    "nome": "Bloqueada",
    "resumo": "Uma ponte caída, um deslizamento"
   },
   {
    "nome": "Alagada",
    "resumo": "A chuva levou o caminho"
   },
   {
    "nome": "Assombrada",
    "resumo": "Algo segue os viajantes à noite"
   },
   {
    "nome": "Pedágio",
    "resumo": "Alguém cobra para passar"
   },
   {
    "nome": "Em obras",
    "resumo": "Alguém está construindo, e precisa de braços"
   },
   {
    "nome": "Longa",
    "resumo": "O próximo abrigo está a dias"
   },
   {
    "nome": "Encruzilhada",
    "resumo": "Caminhos demais, e todos parecem certos"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Arena",
  "resumo": "Onde se luta, se corre ou se aposta diante de uma plateia",
  "descricao": "Arenas, rinhas, hipódromos, teatros e campos de torneio: onde se luta, se corre ou se encena diante de uma plateia. Aqui tudo é espetáculo, e alguém sempre está apostando no resultado.",
  "exemplos": {
   "Iniciante": "Rinha clandestina, círculo de luta no porão de uma taverna, raia de corrida da vila",
   "Veterano": "Arena de gladiadores, hipódromo, campo de justas de um torneio",
   "Campeão": "O coliseu de uma capital, uma arena flutuante, um teatro onde se decidem duelos de honra",
   "Lenda": "Uma arena onde os Arcontes assistem, um torneio entre planos"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#arena",
  "tracos": [
   {
    "nome": "Lotada",
    "resumo": "A cidade inteira está assistindo"
   },
   {
    "nome": "Armada",
    "resumo": "O resultado já foi comprado"
   },
   {
    "nome": "Sangrenta",
    "resumo": "Ninguém sai vivo da última luta"
   },
   {
    "nome": "Ilegal",
    "resumo": "Os jogos foram banidos, e continuam"
   },
   {
    "nome": "Em festa",
    "resumo": "É o dia do grande torneio"
   },
   {
    "nome": "Bem Frequentada",
    "resumo": "As elites locais enchem os camarotes"
   },
   {
    "nome": "Vazia",
    "resumo": "Os jogos acabaram, e algo ficou"
   },
   {
    "nome": "Feras",
    "resumo": "Há criaturas nas jaulas"
   },
   {
    "nome": "Inundada",
    "resumo": "Uma batalha naval no meio da arena"
   },
   {
    "nome": "Decisiva",
    "resumo": "Uma luta vai decidir uma disputa de verdade"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Festividade",
  "resumo": "Uma festa em curso: todos distraídos, todos de olho",
  "descricao": "Uma festa em curso: o baile da nobreza, a festa da vila, a feira da colheita, o aniversário do herói, o carnaval, um leilão, a quermesse da igreja. Muita gente, música alta e ninguém prestando atenção, o lugar perfeito para um golpe, um encontro secreto ou uma tragédia.",
  "exemplos": {
   "Iniciante": "Quermesse da igreja, feira da colheita, casamento na vila",
   "Veterano": "Carnaval numa cidade portuária, leilão de uma guilda, aniversário de um herói local",
   "Campeão": "Baile da nobreza, coroação, festival que reúne vários reinos",
   "Lenda": "A festa de uma corte da Feéria, a celebração de um Arconte"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#festividade",
  "tracos": [
   {
    "nome": "Mascarada",
    "resumo": "Ninguém mostra o rosto"
   },
   {
    "nome": "Lotada",
    "resumo": "Gente demais para controlar"
   },
   {
    "nome": "Alta Classe",
    "resumo": "A festa é para a elite local"
   },
   {
    "nome": "Interrompida",
    "resumo": "Algo para a festa no meio"
   },
   {
    "nome": "Religiosa",
    "resumo": "Um rito, com rezas e oferendas"
   },
   {
    "nome": "Encantada",
    "resumo": "A festa não termina"
   },
   {
    "nome": "Ébria",
    "resumo": "Ninguém está sóbrio"
   },
   {
    "nome": "Sazonal",
    "resumo": "Acontece só uma vez no ano"
   },
   {
    "nome": "Secreta",
    "resumo": "Só entra quem foi convidado"
   },
   {
    "nome": "Fúnebre",
    "resumo": "Celebra-se um morto"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Campo de Batalha",
  "resumo": "Onde a guerra acontece, ou aconteceu",
  "descricao": "Onde a guerra acontece, ou aconteceu: trincheiras, acampamentos, cercos, campos de mortos. O perigo vem de todos os lados, as ordens mudam a cada hora, e ninguém sabe ao certo quem está ganhando.",
  "exemplos": {
   "Iniciante": "Escaramuça entre dois bandos, acampamento militar, campo de uma batalha antiga",
   "Veterano": "Linha de frente de uma guerra entre senhores, cerco a uma cidade, hospital de campanha",
   "Campeão": "Batalha entre dois reinos, um campo de mortos que não descansam",
   "Lenda": "Uma guerra entre Arcontes, uma batalha que se repete para sempre"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#campo-de-batalha",
  "tracos": [
   {
    "nome": "Em trégua",
    "resumo": "As armas descansam, por enquanto"
   },
   {
    "nome": "Em chamas",
    "resumo": "O fogo tomou o campo"
   },
   {
    "nome": "Assombrado",
    "resumo": "Os mortos continuam lutando"
   },
   {
    "nome": "Alagado",
    "resumo": "Lama até os joelhos"
   },
   {
    "nome": "Abandonado às pressas",
    "resumo": "Um dos lados fugiu e deixou tudo"
   },
   {
    "nome": "Saqueado",
    "resumo": "Os abutres chegaram antes"
   },
   {
    "nome": "Em combate",
    "resumo": "A batalha acontece agora"
   },
   {
    "nome": "Envenenado",
    "resumo": "Gás, mana ou peste no ar"
   },
   {
    "nome": "Minado",
    "resumo": "Armadilhas e engenhos escondidos"
   },
   {
    "nome": "Feridos",
    "resumo": "Gente dos dois lados pedindo ajuda"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Planícies",
  "resumo": "Campos, pradarias e estepes: horizonte aberto, e nenhum lugar para se esconder",
  "descricao": "Campos, pradarias, savanas, estepes e tundras, e as vilas e fazendas espalhadas por eles. O horizonte é aberto: tudo se vê de longe, e não há onde se esconder.",
  "exemplos": {
   "Iniciante": "Fazenda isolada, moinho, vilarejo à beira da estrada",
   "Veterano": "Pradaria de manadas selvagens, vinhedo com um segredo, aldeia que fecha as portas à noite",
   "Campeão": "Estepe de um povo nômade, as terras de um grande senhor, um vale inteiro sob uma mesma vontade",
   "Lenda": "Uma planície que não aparece nos mapas, um campo onde o tempo não passa"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#planicies",
  "tracos": [
   {
    "nome": "Rural",
    "resumo": "Vilarejos e fazendas a perder de vista"
   },
   {
    "nome": "Alagada",
    "resumo": "A água cobriu os campos"
   },
   {
    "nome": "Congelada",
    "resumo": "Tundra: gelo e vento até o horizonte"
   },
   {
    "nome": "Seca",
    "resumo": "A grama virou palha"
   },
   {
    "nome": "Florida",
    "resumo": "Cores e pólen por toda parte"
   },
   {
    "nome": "Em chamas",
    "resumo": "O fogo corre pelo capim"
   },
   {
    "nome": "Ventosa",
    "resumo": "Nada segura o vento"
   },
   {
    "nome": "Migração",
    "resumo": "Manadas cruzam o caminho"
   },
   {
    "nome": "Em colheita",
    "resumo": "Todos trabalham, ninguém tem tempo"
   },
   {
    "nome": "Desolada",
    "resumo": "Nada além de grama e céu"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Floresta & Pântano",
  "resumo": "Natureza densa, que esconde e prende",
  "descricao": "Natureza densa e viva: não se enxerga longe, tudo cresce, tudo observa, e é fácil se perder.",
  "exemplos": {
   "Iniciante": "Bosque perto da vila, charco, trilha de caçadores",
   "Veterano": "Floresta sombria, mangue, pântano funesto",
   "Campeão": "Selva fechada, floresta feérica, uma árvore colossal",
   "Lenda": "Uma floresta que muda de lugar, um pântano que engoliu um reino"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#floresta-pantano",
  "tracos": [
   {
    "nome": "Vivo",
    "resumo": "As árvores se movem"
   },
   {
    "nome": "Labiríntico",
    "resumo": "As trilhas se repetem"
   },
   {
    "nome": "Silencioso",
    "resumo": "Nenhum pássaro canta"
   },
   {
    "nome": "Intocado",
    "resumo": "Longe demais da civilização"
   },
   {
    "nome": "Distorcido",
    "resumo": "A Feéria está perto"
   },
   {
    "nome": "Em chamas",
    "resumo": "Um incêndio corre pelas copas"
   },
   {
    "nome": "Alagado",
    "resumo": "O rio subiu"
   },
   {
    "nome": "Enevoado",
    "resumo": "Névoa densa entre as árvores"
   },
   {
    "nome": "Sagrado",
    "resumo": "O bosque é de um povo ou de um deus"
   },
   {
    "nome": "Infestado",
    "resumo": "Insetos, sanguessugas, aranhas"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Alturas",
  "resumo": "Montanhas, penhascos e céus",
  "descricao": "Montanhas, penhascos, picos e céus. Subir é difícil, cair é fácil, e o isolamento é total.",
  "exemplos": {
   "Iniciante": "Colina rochosa, trilha de cabras, penhasco à beira de um rio",
   "Veterano": "Desfiladeiro, passagem nas montanhas, ninho de feras voadoras",
   "Campeão": "Pico nas nuvens, vulcão, ninho de draconautas",
   "Lenda": "Ilha flutuante, o lombo de uma besta voadora, o céu acima das nuvens"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#alturas",
  "tracos": [
   {
    "nome": "Desmoronando",
    "resumo": "Avalanches e deslizamentos"
   },
   {
    "nome": "Gelado",
    "resumo": "O frio parou tudo"
   },
   {
    "nome": "Coberto",
    "resumo": "Névoa ou nuvens escondem o caminho"
   },
   {
    "nome": "Ventoso",
    "resumo": "O vento derruba quem não se segura"
   },
   {
    "nome": "Habitado",
    "resumo": "Alguém mora lá em cima"
   },
   {
    "nome": "Sagrado",
    "resumo": "A montanha é de um deus"
   },
   {
    "nome": "Tempestuoso",
    "resumo": "Raios caem nos picos"
   },
   {
    "nome": "Vulcânico",
    "resumo": "A montanha está acordando"
   },
   {
    "nome": "Rarefeito",
    "resumo": "Falta ar"
   },
   {
    "nome": "Ninhos",
    "resumo": "Algo voa e caça ali"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Terras Inóspitas",
  "resumo": "Desertos e gelos, onde o clima é o inimigo",
  "descricao": "Desertos, tundras e geleiras. O clima é o inimigo: sobreviver já é uma aventura.",
  "exemplos": {
   "Iniciante": "Charneca seca, encosta nevada, oásis",
   "Veterano": "Dunas, tundra, estepe árida",
   "Campeão": "Coração de um grande deserto, geleira, mar de sal",
   "Lenda": "Um deserto que já foi um oceano, um gelo que guarda algo vivo"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#terras-inospitas",
  "tracos": [
   {
    "nome": "Tempestuoso",
    "resumo": "Areia, neve ou sal no ar"
   },
   {
    "nome": "Miragem",
    "resumo": "O que se vê não está lá"
   },
   {
    "nome": "Afundando",
    "resumo": "O chão engole quem para"
   },
   {
    "nome": "Seco",
    "resumo": "Não há água por dias"
   },
   {
    "nome": "Esquecido",
    "resumo": "Um povo antigo viveu aqui"
   },
   {
    "nome": "Instável",
    "resumo": "Dunas ou geleiras que mudam de lugar"
   },
   {
    "nome": "Escaldante",
    "resumo": "O sol mata ao meio-dia"
   },
   {
    "nome": "Congelado",
    "resumo": "O frio mata à noite"
   },
   {
    "nome": "Oásis",
    "resumo": "Há água, e todos sabem"
   },
   {
    "nome": "Nômade",
    "resumo": "Um povo cruza o caminho"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Mar & Costa",
  "resumo": "Praias, ilhas, navios e alto-mar",
  "descricao": "Praias, falésias, recifes, ilhas, navios e alto-mar. Em Myra, o mar é a estrada mais importante.",
  "exemplos": {
   "Iniciante": "Praia de pescadores, barco de pesca, gruta na falésia",
   "Veterano": "Navio mercante, recife traiçoeiro, ilha desabitada",
   "Campeão": "Navio de guerra, alto-mar em tempestade, arquipélago pirata",
   "Lenda": "Um mar revolto que não acalma, uma cidade no fundo do oceano"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#mar-costa",
  "tracos": [
   {
    "nome": "Revolto",
    "resumo": "O mar não acalma"
   },
   {
    "nome": "Calmo",
    "resumo": "Nenhum vento, e o tempo corre"
   },
   {
    "nome": "Coberto",
    "resumo": "Névoa sobre a água"
   },
   {
    "nome": "Assombrado",
    "resumo": "Navios e vozes que não deveriam estar ali"
   },
   {
    "nome": "Portuário",
    "resumo": "Ali é um porto movimentado"
   },
   {
    "nome": "Infestado",
    "resumo": "Algo vive sob a água, em grande número"
   },
   {
    "nome": "Pesqueiro",
    "resumo": "Vive apenas da pesca"
   },
   {
    "nome": "Velas negras",
    "resumo": "Piratas no horizonte"
   },
   {
    "nome": "Congelado",
    "resumo": "Gelo sobre o mar"
   },
   {
    "nome": "Encalhado",
    "resumo": "Um navio ou uma criatura na praia"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Subterrâneo",
  "resumo": "Cavernas, minas, túneis e esgotos",
  "descricao": "Cavernas, minas, túneis e esgotos. Escuro, apertado e sem saída fácil.",
  "exemplos": {
   "Iniciante": "Caverna ocupada, porão, esgoto",
   "Veterano": "Mina profunda, rede de túneis, cidade anã abandonada",
   "Campeão": "Rio subterrâneo, cidade nas profundezas, um mundo sob o mundo",
   "Lenda": "Uma fenda para o vazio, o coração de uma montanha viva"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#subterraneo",
  "tracos": [
   {
    "nome": "Inundado",
    "resumo": "A água sobe"
   },
   {
    "nome": "Precário",
    "resumo": "O teto não aguenta"
   },
   {
    "nome": "Labiríntico",
    "resumo": "Túneis demais"
   },
   {
    "nome": "Infestado",
    "resumo": "Ratos, aranhas, fungos"
   },
   {
    "nome": "Fossa",
    "resumo": "A descida parece não ter fim"
   },
   {
    "nome": "Habitado",
    "resumo": "Um povo vive aqui embaixo"
   },
   {
    "nome": "Escuro",
    "resumo": "Nenhuma luz dura muito"
   },
   {
    "nome": "Sísmico",
    "resumo": "A lava está perto"
   },
   {
    "nome": "Minas",
    "resumo": "Riquezas tomam as paredes"
   },
   {
    "nome": "Toca",
    "resumo": "Alguma criatura mora ali"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Covil",
  "resumo": "O território de uma criatura",
  "descricao": "O território de uma criatura, não de uma pessoa. Ela conhece cada canto e não gosta de visitas.",
  "exemplos": {
   "Iniciante": "Toca de lobos, poço gosmento, ninho de aranhas",
   "Veterano": "Toca de um predador, ninho de grifos, fosso de um monstro",
   "Campeão": "Covil de uma hidra, ninho de uma besta voadora",
   "Lenda": "Covil dracônico, o ninho de algo que não devia existir"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#covil",
  "tracos": [
   {
    "nome": "Ocupado",
    "resumo": "O dono está em casa"
   },
   {
    "nome": "Vazio",
    "resumo": "O dono saiu, e vai voltar"
   },
   {
    "nome": "Ninho",
    "resumo": "Há filhotes ou ovos"
   },
   {
    "nome": "Disputado",
    "resumo": "Duas criaturas dividem o lugar"
   },
   {
    "nome": "Tesouro",
    "resumo": "O dono guarda o que juntou"
   },
   {
    "nome": "Ossário",
    "resumo": "Os ossos de quem veio antes"
   },
   {
    "nome": "Ferido",
    "resumo": "O dono está machucado e furioso"
   },
   {
    "nome": "Prisioneiros",
    "resumo": "Há gente viva lá dentro"
   },
   {
    "nome": "Armadilhado",
    "resumo": "O dono é esperto"
   },
   {
    "nome": "Adormecido",
    "resumo": "O dono dorme, por enquanto"
   }
  ],
  "colunaTraco": "Traço"
 },
 {
  "nome": "Planar",
  "resumo": "Outros planos: a Feéria, o Plano Elemental, Averno, os Elísios, Celestia",
  "descricao": "Outros planos: a Feéria, o Plano Elemental, Averno, os Elísios, Celestia. Chegar é difícil; voltar, mais ainda.",
  "exemplos": {
   "Iniciante": "Um círculo de cogumelos, um reflexo que mostra outro lugar",
   "Veterano": "Encruzilhada feérica, um Rasgo para o Plano Elemental",
   "Campeão": "Uma corte da Feéria, as fronteiras de Averno ou dos Elísios",
   "Lenda": "Celestia, o coração de um domínio do Plano Elemental, o domínio de um Arconte"
  },
  "wiki": "biblioteca/tabelas/aventuras/locais.md#planar",
  "tracos": [
   {
    "nome": "Instável",
    "resumo": "As regras mudam a cada passo"
   },
   {
    "nome": "Hostil",
    "resumo": "O próprio plano quer o grupo fora",
    "revisar": true
   },
   {
    "nome": "Cárcere",
    "resumo": "Alguém está preso ali"
   },
   {
    "nome": "Encantador",
    "resumo": "Ninguém quer ir embora"
   },
   {
    "nome": "Sagrado",
    "resumo": "É tocado por Celestial ou os Elísios"
   },
   {
    "nome": "Profano",
    "resumo": "É tocado por Averno ou o Abismo"
   },
   {
    "nome": "Atemporal",
    "resumo": "O tempo corre diferente"
   },
   {
    "nome": "Cósmico",
    "resumo": "Fica no Éter Cósmico entre os planos"
   },
   {
    "nome": "Elemental",
    "resumo": "Um elemento domina tudo"
   },
   {
    "nome": "Onírico",
    "resumo": "O lugar revela sonhos e lembranças"
   }
  ],
  "colunaTraco": "Traço"
 }
];

export const OBJETOS = [
 {
  "nome": "Armas & Armaduras",
  "resumo": "Uma arma ou armadura superior, mágica ou com história",
  "descricao": "Uma arma ou armadura que se destaca: superior, mágica, famosa ou usada num crime. Para criar uma, use [[Armas e Armaduras Notáveis]].",
  "exemplos": {
   "Iniciante": "Espada bem forjada, escudo com um brasão esquecido, a arma de um crime",
   "Veterano": "Pistola de duelo com runas, armadura de uma ordem extinta, lâmina que nunca enferruja",
   "Campeão": "A arma de um herói antigo, armadura forjada com aço dracônico",
   "Lenda": "Uma lâmina capaz de ferir um Arconte, a armadura de quem fechou um Rasgo"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#armas-armaduras"
 },
 {
  "nome": "Riquezas",
  "resumo": "Moedas, joias, coroas: fáceis de levar e de vender",
  "descricao": "Moedas, joias, gemas e coroas: valiosas, fáceis de levar e de vender pelo preço justo. Por isso mesmo, todo mundo quer.",
  "exemplos": {
   "Iniciante": "Bolsa de moedas, anel de prata, o pagamento de um contrato",
   "Veterano": "Baú de um navio, colar de uma nobre, gemas lapidadas",
   "Campeão": "O tesouro de um reino, a coroa de uma rainha deposta",
   "Lenda": "O tesouro de um dragão, uma fortuna capaz de comprar uma nação"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#riquezas",
  "itens": [
   {
    "nome": "Dobrões de ouro"
   },
   {
    "nome": "Liras de prata"
   },
   {
    "nome": "Moedas Exóticas"
   },
   {
    "nome": "Barras de Metal",
    "links": [
     {
      "texto": "Metal",
      "wiki": "biblioteca/tabelas/metais-aleatorios.md"
     }
    ]
   },
   {
    "nome": "Gemas brutas"
   },
   {
    "nome": "Gemas lapidadas"
   },
   {
    "nome": "Pérolas"
   },
   {
    "nome": "Âmbar"
   },
   {
    "nome": "Anel"
   },
   {
    "nome": "Colar"
   },
   {
    "nome": "Bracelete"
   },
   {
    "nome": "Broche"
   },
   {
    "nome": "Coroa ou diadema"
   },
   {
    "nome": "Cetro"
   },
   {
    "nome": "Cálice"
   },
   {
    "nome": "Baixela de prata"
   },
   {
    "nome": "Relicário"
   },
   {
    "nome": "Caixa de joias"
   },
   {
    "nome": "Selo de ouro"
   },
   {
    "nome": "Letra de câmbio"
   }
  ],
  "colunaTraco": "O que é"
 },
 {
  "nome": "Mercadorias",
  "resumo": "Carga valiosa, difícil de vender sem o comprador certo",
  "descricao": "Valiosas, mas difíceis de vender: só valem o preço integral com o comprador certo. Em Myra, o comércio move tudo.",
  "exemplos": {
   "Iniciante": "Carroça de vinho, fardos de tecido, especiarias",
   "Veterano": "O carregamento de um navio, uma coleção de tomos raros, cavalos de raça",
   "Campeão": "O estoque de uma guilda inteira, as obras de um grande artista",
   "Lenda": "O monopólio de uma rota, o carregamento que pode quebrar uma companhia"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#mercadorias",
  "itens": [
   {
    "nome": "Grãos"
   },
   {
    "nome": "Bebida",
    "links": [
     {
      "texto": "Bebida",
      "wiki": "biblioteca/tabelas/itens/bebidas-comuns.md"
     }
    ]
   },
   {
    "nome": "Alvenaria"
   },
   {
    "nome": "Especiarias"
   },
   {
    "nome": "Sal"
   },
   {
    "nome": "Chá ou café"
   },
   {
    "nome": "Tabaco"
   },
   {
    "nome": "Tecidos finos"
   },
   {
    "nome": "Peles"
   },
   {
    "nome": "Madeira nobre"
   },
   {
    "nome": "Minério Bruto"
   },
   {
    "nome": "Barras de Metal",
    "links": [
     {
      "texto": "Metal",
      "wiki": "biblioteca/tabelas/metais-aleatorios.md"
     }
    ]
   },
   {
    "nome": "Armas em lote"
   },
   {
    "nome": "Gado"
   },
   {
    "nome": "Montarias"
   },
   {
    "nome": "Coleção de Livros"
   },
   {
    "nome": "Ervas medicinais"
   },
   {
    "nome": "Tinturas"
   },
   {
    "nome": "Vidro e cerâmica"
   },
   {
    "nome": "Óleo para lamparinas"
   }
  ],
  "colunaTraco": "O que é"
 },
 {
  "nome": "Quinquilharias",
  "resumo": "Algo sem valor aparente, que importa para alguém",
  "descricao": "Objetos sem valor aparente, que importam para alguém: uma lembrança, uma pista, uma curiosidade, um símbolo. Para criar uma, use [[Quinquilharias]].",
  "exemplos": {
   "Iniciante": "Boneca de pano, carta de amor, medalha de uma ordem extinta",
   "Veterano": "Caixa de música que toca sozinha, chave sem fechadura, retrato de um desconhecido",
   "Campeão": "Estandarte de um exército derrotado, o selo de uma família caída",
   "Lenda": "Um brinquedo que pertenceu a um Arconte, a semente da primeira árvore"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#quinquilharias"
 },
 {
  "nome": "Contrabando",
  "resumo": "O que é proibido aqui, e vale muito por isso",
  "descricao": "O que é proibido aqui, e vale muito por isso. O que é crime numa cidade pode ser comum na outra.",
  "exemplos": {
   "Iniciante": "Bebida sem selo, ervas proibidas, veneno barato",
   "Veterano": "Mana sem registro, documentos falsos, chaves de um cofre",
   "Campeão": "Armas para uma revolta, segredos de uma nação, um fugitivo escondido no porão de um navio",
   "Lenda": "Algo vindo de um Rasgo, um item que nenhuma lei sabe nomear"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#contrabando",
  "itens": [
   {
    "nome": "Drogas",
    "revisar": true
   },
   {
    "nome": "Venenos",
    "revisar": true
   },
   {
    "nome": "Armas proibidas",
    "revisar": true
   },
   {
    "nome": "Pólvora",
    "revisar": true
   },
   {
    "nome": "Livros proibidos",
    "revisar": true
   },
   {
    "nome": "Ídolos de um culto",
    "revisar": true
   },
   {
    "nome": "Tomos de necromancia",
    "revisar": true
   },
   {
    "nome": "Mana bruta",
    "revisar": true
   },
   {
    "nome": "Moeda falsa",
    "revisar": true
   },
   {
    "nome": "Documentos falsos",
    "revisar": true
   },
   {
    "nome": "Relíquias roubadas",
    "revisar": true
   },
   {
    "nome": "Obras de arte roubadas",
    "revisar": true
   },
   {
    "nome": "Criaturas exóticas",
    "revisar": true
   },
   {
    "nome": "Partes de criaturas protegidas",
    "revisar": true
   },
   {
    "nome": "Fungos alucinógenos",
    "revisar": true
   },
   {
    "nome": "Bebida proibida",
    "revisar": true
   },
   {
    "nome": "Sementes proibidas",
    "revisar": true
   },
   {
    "nome": "Carga sem imposto",
    "revisar": true
   },
   {
    "nome": "Mapas de rotas secretas",
    "revisar": true
   },
   {
    "nome": "Um fugitivo escondido",
    "revisar": true
   }
  ],
  "colunaTraco": "O que é"
 },
 {
  "nome": "Itens Mágicos",
  "resumo": "Poções, pergaminhos, acessórios e outras maravilhas",
  "descricao": "Poções, pergaminhos, anéis, varinhas e acessórios. Recompensa cobiçada, ou mistério a investigar.",
  "exemplos": {
   "Iniciante": "Poção de cura, pergaminho, amuleto de proteção",
   "Veterano": "Varinha, manto que esconde, bolsa maior por dentro",
   "Campeão": "Anel com um desejo, espelho que mostra outro lugar, ovo de dragão",
   "Lenda": "Um anel que concede desejos, um objeto feito por um Arconte"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#itens-magicos",
  "itens": [
   {
    "nome": "Pergaminhos"
   },
   {
    "nome": "Poções"
   },
   {
    "nome": "Componentes e catalisadores",
    "links": [
     {
      "texto": "Componentes e catalisadores",
      "wiki": "biblioteca/tabelas/itens/componentes-magicos.md"
     }
    ]
   },
   {
    "nome": "Foco arcano",
    "links": [
     {
      "texto": "Foco arcano",
      "wiki": "biblioteca/tabelas/itens/focos-arcanos.md"
     }
    ]
   },
   {
    "nome": "Anéis, Joias, Tiaras e Coroas"
   },
   {
    "nome": "Grimórios ou Tomos"
   },
   {
    "nome": "Amuletos ou Talismãs"
   },
   {
    "nome": "Runas"
   },
   {
    "nome": "Cálices, Garrafas ou Odres"
   },
   {
    "nome": "Máscaras e Chapéus"
   },
   {
    "nome": "Lanternas e Lâmpadas"
   },
   {
    "nome": "Relíquia Sagrada"
   },
   {
    "nome": "Gemas e Cristais"
   },
   {
    "nome": "Estatuetas"
   },
   {
    "nome": "Espelhos e Oráculos"
   },
   {
    "nome": "Equipamentos de Aventura"
   },
   {
    "nome": "Mantos, Capas e Robes"
   },
   {
    "nome": "Botas, Cintos e Braceletes"
   },
   {
    "nome": "Bolsas e Bainhas"
   },
   {
    "nome": "Instrumentos Musicais"
   }
  ],
  "colunaTraco": "O que é"
 },
 {
  "nome": "Engenhocas",
  "resumo": "Cristais de mana, protótipos, máquinas e invenções",
  "descricao": "Em Myra, magia é tecnologia: cristais de mana, protótipos, máquinas, ferramentas e invenções.",
  "exemplos": {
   "Iniciante": "Lanterna de mana, cadeado engenhoso, autômato de brinquedo",
   "Veterano": "Cristal de mana carregado, protótipo de uma arma, braço mecânico",
   "Campeão": "Motor de uma nave voadora, uma máquina que ninguém sabe desligar",
   "Lenda": "O mapa de uma reserva de mana, uma invenção que muda o mundo"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#engenhocas",
  "itens": [
   {
    "nome": "Protótipo",
    "resumo": "Nunca foi testada"
   },
   {
    "nome": "Portátil",
    "resumo": "Cabe numa bolsa"
   },
   {
    "nome": "Enorme",
    "resumo": "Não passa por nenhuma porta"
   },
   {
    "nome": "Clandestina",
    "resumo": "Feita sem licença de nenhuma guilda"
   },
   {
    "nome": "Elemental",
    "resumo": "Movida a energia elemental"
   },
   {
    "nome": "Rúnica",
    "resumo": "Movida a runas arcanas"
   },
   {
    "nome": "Autônoma",
    "resumo": "Funciona sozinha, e às vezes decide sozinha"
   },
   {
    "nome": "Militar",
    "resumo": "Feita para a guerra"
   },
   {
    "nome": "Doméstica",
    "resumo": "Feita para facilitar a vida"
   },
   {
    "nome": "Explosiva",
    "resumo": "Um erro e tudo vai pelos ares"
   },
   {
    "nome": "Barulhenta",
    "resumo": "Todo mundo ouve quando liga"
   },
   {
    "nome": "Alquímica",
    "resumo": "Faz reações alquímicas"
   },
   {
    "nome": "Disfarçada",
    "resumo": "Parece um objeto comum"
   },
   {
    "nome": "Defeituosa",
    "resumo": "Funciona, até não funcionar"
   },
   {
    "nome": "Sem manual",
    "resumo": "Ninguém sabe usar direito"
   },
   {
    "nome": "Descarregada",
    "resumo": "Falta combustível ou um cristal"
   },
   {
    "nome": "Orgânica",
    "resumo": "Tem partes de criatura no lugar de peças"
   },
   {
    "nome": "Blindada",
    "resumo": "Aguenta golpes e quedas"
   },
   {
    "nome": "Desmontada",
    "resumo": "Está em peças, espalhadas"
   },
   {
    "nome": "Obsoleta",
    "resumo": "Ninguém mais fabrica as peças"
   }
  ],
  "colunaTraco": "Como é"
 },
 {
  "nome": "Documentos & Segredos",
  "resumo": "Mapas, cartas, contratos, títulos, provas e tomos",
  "descricao": "Mapas, cartas, contratos, títulos, provas e tomos. O que importa é a informação, e quem sabe dela.",
  "exemplos": {
   "Iniciante": "Mapa rabiscado, carta interceptada, recibo de uma dívida",
   "Veterano": "Escritura de uma terra, diário de um morto, prova de uma traição",
   "Campeão": "Título de nobreza, tratado secreto, concessão de uma rota",
   "Lenda": "A verdade sobre o Estilhaçar, um livro que não devia existir"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#documentos-segredos",
  "itens": [
   {
    "nome": "Mapa"
   },
   {
    "nome": "Carta"
   },
   {
    "nome": "Diário"
   },
   {
    "nome": "Contrato"
   },
   {
    "nome": "Escritura"
   },
   {
    "nome": "Título de nobreza"
   },
   {
    "nome": "Testamento"
   },
   {
    "nome": "Tratado"
   },
   {
    "nome": "Decreto"
   },
   {
    "nome": "Mandado de prisão"
   },
   {
    "nome": "Livro-caixa"
   },
   {
    "nome": "Lista de nomes"
   },
   {
    "nome": "Planta de um edifício"
   },
   {
    "nome": "Fórmula"
   },
   {
    "nome": "Genealogia"
   },
   {
    "nome": "Confissão"
   },
   {
    "nome": "Profecia"
   },
   {
    "nome": "Senha ou código"
   },
   {
    "nome": "Tomo"
   },
   {
    "nome": "Partitura cifrada"
   }
  ],
  "colunaTraco": "O que é"
 },
 {
  "nome": "Partes de Criaturas",
  "resumo": "Escamas, chifres, glândulas, ovos: ingredientes e troféus",
  "descricao": "Escamas, chifres, glândulas, sangue, penas e ovos: ingredientes de alquimia, forja e rituais, troféus e provas de caça.",
  "exemplos": {
   "Iniciante": "Presas de lobo, veneno de aranha gigante, pele de urso",
   "Veterano": "Glândula de mantícora, penas de grifo, couro de troll",
   "Campeão": "Cabeça de hidra, escamas de dragão, coração de elemental",
   "Lenda": "O sangue de um dragão ancião, um fragmento de uma criatura do Abismo"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#partes-de-criaturas",
  "itens": [
   {
    "nome": "Cabeça"
   },
   {
    "nome": "Garras"
   },
   {
    "nome": "Penas"
   },
   {
    "nome": "Escamas"
   },
   {
    "nome": "Chifres"
   },
   {
    "nome": "Coração"
   },
   {
    "nome": "Cauda"
   },
   {
    "nome": "Asas"
   },
   {
    "nome": "Couro"
   },
   {
    "nome": "Carne"
   },
   {
    "nome": "Ossos"
   },
   {
    "nome": "Presas"
   },
   {
    "nome": "Ovos"
   },
   {
    "nome": "Vísceras"
   },
   {
    "nome": "Sangue"
   },
   {
    "nome": "Peçonha"
   },
   {
    "nome": "Olhos"
   },
   {
    "nome": "Glândula"
   },
   {
    "nome": "Pelo ou crina"
   },
   {
    "nome": "Carapaça"
   }
  ],
  "colunaTraco": "O que é"
 },
 {
  "nome": "Veículos & Montarias",
  "resumo": "Barcos, carruagens, naves e bestas domadas",
  "descricao": "Barcos, carruagens, naves e bestas domadas: o que leva o grupo, ou o que alguém quer de volta.",
  "exemplos": {
   "Iniciante": "Cavalo, carroça, barco a remo",
   "Veterano": "Navio mercante, grifo domado, carruagem blindada",
   "Campeão": "Nave voadora, navio de guerra, besta dracônica",
   "Lenda": "Uma fortaleza que se move, um navio que navega entre planos"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#veiculos-montarias",
  "itens": [
   {
    "nome": "Gigante",
    "resumo": "Maior do que devia"
   },
   {
    "nome": "Selvagem",
    "resumo": "Nunca foi domado de verdade"
   },
   {
    "nome": "Alado",
    "resumo": "Voa"
   },
   {
    "nome": "Mecânico",
    "resumo": "Engrenagens no lugar de músculos"
   },
   {
    "nome": "Cargueiro",
    "resumo": "Leva muito, e devagar"
   },
   {
    "nome": "Planador",
    "resumo": "Desce do alto, mas não sobe"
   },
   {
    "nome": "Lento",
    "resumo": "Chega, um dia"
   },
   {
    "nome": "Veloz",
    "resumo": "Nada o alcança"
   },
   {
    "nome": "Blindado",
    "resumo": "Feito para aguentar ataques"
   },
   {
    "nome": "Aquático",
    "resumo": "Nada ou navega, inclusive por baixo"
   },
   {
    "nome": "Escavador",
    "resumo": "Abre caminho por baixo da terra"
   },
   {
    "nome": "Bípede",
    "resumo": "Anda sobre duas pernas"
   },
   {
    "nome": "Furtivo",
    "resumo": "Passa sem ser notado"
   },
   {
    "nome": "Arisco",
    "resumo": "Só obedece a quem respeita"
   },
   {
    "nome": "Leal",
    "resumo": "Volta para o dono, onde quer que esteja"
   },
   {
    "nome": "Hexápode",
    "resumo": "Anda sobre seis pernas"
   },
   {
    "nome": "Barulhento",
    "resumo": "Faz muito barulho por onde passa"
   },
   {
    "nome": "Danificado",
    "resumo": "Precisa de conserto antes de ir longe"
   },
   {
    "nome": "Luxuoso",
    "resumo": "Conhece caminhos esquecidos"
   },
   {
    "nome": "Exótico",
    "resumo": "Ninguém aqui sabe conduzir ou cuidar"
   }
  ],
  "colunaTraco": "Como é"
 },
 {
  "nome": "Arte & Luxo",
  "resumo": "Belo, raro e difícil de transportar",
  "descricao": "Pinturas, tapeçarias, estátuas, partituras, vinhos raros, perfumes e roupas de corte. Valem muito para quem entende, quase nada para quem não entende, e quebram, mancham ou estragam no caminho.",
  "exemplos": {
   "Iniciante": "Um quadro de família, uma garrafa de vinho antigo, um vestido de festa",
   "Veterano": "Tapeçaria de uma casa nobre, a partitura inédita de um bardo famoso, um perfume que só uma pessoa sabe fazer",
   "Campeão": "A estátua de um fundador, a coleção de um príncipe, um retrato que esconde um segredo",
   "Lenda": "Uma obra que mostra o futuro, uma canção que fez um Arconte chorar"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#arte-luxo",
  "itens": [
   {
    "nome": "Pintura"
   },
   {
    "nome": "Retrato"
   },
   {
    "nome": "Tapeçaria"
   },
   {
    "nome": "Tapete"
   },
   {
    "nome": "Estátua"
   },
   {
    "nome": "Busto"
   },
   {
    "nome": "Partitura"
   },
   {
    "nome": "Instrumento raro"
   },
   {
    "nome": "Vinho raro"
   },
   {
    "nome": "Perfume"
   },
   {
    "nome": "Seda"
   },
   {
    "nome": "Traje de corte"
   },
   {
    "nome": "Porcelana"
   },
   {
    "nome": "Vidro soprado"
   },
   {
    "nome": "Mobília entalhada"
   },
   {
    "nome": "Espelho ornamentado"
   },
   {
    "nome": "Livro ilustrado"
   },
   {
    "nome": "Mapa decorativo"
   },
   {
    "nome": "Iguarias"
   },
   {
    "nome": "Chá ou tabaco raro"
   }
  ],
  "colunaTraco": "O que é"
 },
 {
  "nome": "Artefatos & Relíquias",
  "resumo": "Restos de uma civilização perdida, que ninguém sabe ler",
  "descricao": "Restos de um povo que já não existe: tabuletas, ferramentas, joias, mecanismos e ossos de uma era esquecida. Ninguém sabe ao certo o que eram, e é aí que mora o perigo. Estudiosos, colecionadores e saqueadores disputam cada peça.",
  "exemplos": {
   "Iniciante": "Uma moeda que ninguém reconhece, um caco de cerâmica com escrita estranha, uma ferramenta de uso desconhecido",
   "Veterano": "Uma tabuleta com um mapa, a máscara funerária de um rei sem nome, um mecanismo que ainda gira",
   "Campeão": "A chave de uma cidade soterrada, um idioma inteiro gravado num cilindro, uma arma de antes do Estilhaçar",
   "Lenda": "Um objeto de antes dos Arcontes, a prova de que Myra já foi outra coisa"
  },
  "wiki": "biblioteca/tabelas/aventuras/objetos.md#artefatos-reliquias",
  "itens": [
   {
    "nome": "Ilegível",
    "resumo": "Escrita que ninguém conhece"
   },
   {
    "nome": "Desperto",
    "resumo": "Voltou a funcionar"
   },
   {
    "nome": "Inerte",
    "resumo": "Já foi algo; agora só pesa"
   },
   {
    "nome": "Pulsante",
    "resumo": "Tem um ritmo, como um coração"
   },
   {
    "nome": "Fragmento",
    "resumo": "É só uma parte de algo maior"
   },
   {
    "nome": "Gêmeo",
    "resumo": "Tem um par em outro lugar"
   },
   {
    "nome": "Colossal",
    "resumo": "Não dá para levar, só estudar"
   },
   {
    "nome": "Minúsculo",
    "resumo": "Cabe na palma da mão, e pesa como pedra"
   },
   {
    "nome": "Sagrado",
    "resumo": "Um povo ainda o venera"
   },
   {
    "nome": "Profanado",
    "resumo": "Alguém o usou para o mal"
   },
   {
    "nome": "Funerário",
    "resumo": "Foi tirado de um túmulo"
   },
   {
    "nome": "Selado",
    "resumo": "Foi fechado por um motivo"
   },
   {
    "nome": "Perigoso",
    "resumo": "Ninguém sabe o que ele faz, até fazer"
   },
   {
    "nome": "Chave",
    "resumo": "Abre um lugar esquecido"
   },
   {
    "nome": "Astronômico",
    "resumo": "Aponta para as estrelas"
   },
   {
    "nome": "Disputado",
    "resumo": "Estudiosos, colecionadores e saqueadores o querem"
   },
   {
    "nome": "Sussurrante",
    "resumo": "Fala, ou parece falar"
   },
   {
    "nome": "Vivo",
    "resumo": "Cresce, muda ou respira"
   },
   {
    "nome": "Falso",
    "resumo": "Uma réplica, e das boas"
   },
   {
    "nome": "Anacrônico",
    "resumo": "Parece mais novo do que tudo à volta"
   }
  ],
  "colunaTraco": "Como é"
 }
];

export const BOATOS = {
 "sujeitos": [
  {
   "nome": "Um grupo",
   "formas": [
    "Uma família",
    "Um bando",
    "Uma tripulação",
    "Uma ordem",
    "Uma caravana",
    "Uma trupe",
    "Uma guilda",
    "Uma escola"
   ]
  },
  {
   "nome": "Uma classe social",
   "formas": [
    "Os nobres",
    "Os mercadores",
    "Os artesãos",
    "Os camponeses",
    "Os marinheiros",
    "Os esquecidos",
    "Os soldados",
    "Os artistas"
   ]
  },
  {
   "nome": "Um lugar",
   "formas": [
    "Uma casa",
    "Um lugar de encontro",
    "Um lugar sagrado",
    "Uma ruína",
    "Uma passagem",
    "Um lugar proibido",
    "Uma estalagem",
    "Um poço"
   ]
  },
  {
   "nome": "Um objeto",
   "formas": [
    "Uma arma",
    "Uma carga",
    "Um documento",
    "Uma relíquia",
    "Uma engenhoca",
    "Um tesouro",
    "Uma estátua",
    "Um sino"
   ]
  },
  {
   "nome": "Uma autoridade",
   "formas": [
    "Quem governa",
    "A guarda",
    "O clero",
    "Uma guilda",
    "Um juiz",
    "Quem cobra os impostos",
    "Um embaixador",
    "Um general"
   ]
  },
  {
   "nome": "Uma ameaça",
   "formas": [
    "Uma fera",
    "Um bando armado",
    "Um culto",
    "Um espírito",
    "Os mortos",
    "Uma doença",
    "Um dragão",
    "Um Rasgo"
   ]
  },
  {
   "nome": "Um evento",
   "formas": [
    "Uma festa",
    "Uma tempestade",
    "Uma morte",
    "Uma chegada",
    "Um acordo",
    "Uma briga",
    "Um casamento",
    "Um julgamento"
   ]
  },
  {
   "nome": "Alguém conhecido",
   "formas": [
    "Um velho amigo",
    "Um parente",
    "Um rival",
    "Um mentor",
    "Um antigo inimigo",
    "Um herói local",
    "Um ex-amor",
    "Um devedor"
   ]
  }
 ],
 "tempo": [
  {
   "nome": "Já aconteceu",
   "frase": "esteve"
  },
  {
   "nome": "Já aconteceu",
   "frase": "esteve"
  },
  {
   "nome": "Está acontecendo",
   "frase": "está"
  },
  {
   "nome": "Está acontecendo",
   "frase": "está"
  },
  {
   "nome": "Vai acontecer",
   "frase": "logo vai estar"
  },
  {
   "nome": "Vai acontecer",
   "frase": "logo vai estar"
  }
 ],
 "verbos": [
  "sumindo",
  "sumindo",
  "voltando",
  "voltando",
  "crescendo",
  "crescendo",
  "mudando",
  "mudando",
  "escondendo",
  "escondendo",
  "buscando",
  "buscando",
  "vendendo",
  "vendendo",
  "comprando",
  "comprando",
  "construindo",
  "construindo",
  "destruindo",
  "destruindo",
  "despertando",
  "despertando",
  "adoecendo",
  "adoecendo",
  "prosperando",
  "prosperando",
  "enganando",
  "enganando",
  "protegendo",
  "protegendo",
  "ameaçando",
  "ameaçando",
  "atraindo",
  "atraindo",
  "chamando",
  "chamando",
  "se dividindo",
  "se dividindo",
  "caindo",
  "caindo",
  "casando",
  "casando",
  "fugindo",
  "fugindo",
  "mentindo",
  "mentindo",
  "roubando",
  "roubando",
  "cobrando",
  "cobrando",
  "envenenando",
  "envenenando",
  "desenterrando",
  "desenterrando",
  "invocando",
  "invocando",
  "conspirando",
  "conspirando",
  "apodrecendo",
  "apodrecendo",
  "se multiplicando",
  "se multiplicando",
  "contratando",
  "contratando",
  "sonhando",
  "sonhando",
  "cantando",
  "cantando",
  "rezando",
  "rezando",
  "apostando",
  "apostando",
  "enlouquecendo",
  "enlouquecendo",
  "recrutando",
  "recrutando",
  "assombrando",
  "assombrando",
  "contrabandeando",
  "contrabandeando",
  "devorando",
  "devorando",
  "falsificando",
  "falsificando",
  "sequestrando",
  "sequestrando",
  "curando",
  "curando",
  "enterrando",
  "enterrando",
  "profetizando",
  "profetizando",
  "se transformando",
  "se transformando",
  "negociando",
  "negociando",
  "festejando",
  "festejando",
  "vigiando",
  "vigiando"
 ],
 "descritores": [
  "estranho",
  "estranho",
  "perigoso",
  "perigoso",
  "proibido",
  "proibido",
  "sagrado",
  "sagrado",
  "amaldiçoado",
  "amaldiçoado",
  "secreto",
  "secreto",
  "valioso",
  "valioso",
  "antigo",
  "antigo",
  "sombrio",
  "sombrio",
  "falso",
  "falso",
  "sangrento",
  "sangrento",
  "milagroso",
  "milagroso",
  "estrangeiro",
  "estrangeiro",
  "impossível",
  "impossível",
  "silencioso",
  "silencioso",
  "corrompido",
  "corrompido",
  "lucrativo",
  "lucrativo",
  "esquecido",
  "esquecido",
  "vergonhoso",
  "vergonhoso",
  "inevitável",
  "inevitável",
  "absurdo",
  "absurdo",
  "romântico",
  "romântico",
  "contagioso",
  "contagioso",
  "festivo",
  "festivo",
  "herético",
  "herético",
  "escandaloso",
  "escandaloso",
  "glorioso",
  "glorioso",
  "triste",
  "triste",
  "vingativo",
  "vingativo",
  "ganancioso",
  "ganancioso",
  "monstruoso",
  "monstruoso",
  "selvagem",
  "selvagem",
  "profano",
  "profano",
  "cômico",
  "cômico",
  "trágico",
  "trágico",
  "suspeito",
  "suspeito",
  "inútil",
  "inútil",
  "urgente",
  "urgente",
  "mágico",
  "mágico",
  "barulhento",
  "barulhento",
  "nobre",
  "nobre",
  "faminto",
  "faminto",
  "febril",
  "febril",
  "gelado",
  "gelado",
  "ardente",
  "ardente",
  "invisível",
  "invisível",
  "vulgar",
  "vulgar",
  "divino",
  "divino",
  "mecânico",
  "mecânico",
  "sedutor",
  "sedutor"
 ]
};

export const FACCOES = {
 "tipos": [
  {
   "nome": "Guilda"
  },
  {
   "nome": "Ordem de cavalaria"
  },
  {
   "nome": "Culto"
  },
  {
   "nome": "Igreja"
  },
  {
   "nome": "Casa nobre"
  },
  {
   "nome": "Clã"
  },
  {
   "nome": "Gangue"
  },
  {
   "nome": "Sindicato do crime"
  },
  {
   "nome": "Companhia mercante"
  },
  {
   "nome": "Companhia de mercenários"
  },
  {
   "nome": "Academia"
  },
  {
   "nome": "Sociedade secreta"
  },
  {
   "nome": "Rebeldes"
  },
  {
   "nome": "Milícia"
  },
  {
   "nome": "Tribo"
  },
  {
   "nome": "Círculo druídico"
  },
  {
   "nome": "Corte feérica"
  },
  {
   "nome": "Tripulação"
  },
  {
   "nome": "Exército"
  },
  {
   "nome": "Conselho"
  }
 ],
 "tracos": [
  {
   "nome": "Antiga",
   "resumo": "Mais velha que a cidade"
  },
  {
   "nome": "Emergente",
   "resumo": "Ninguém ouvia falar dela até ontem"
  },
  {
   "nome": "Decadente",
   "resumo": "Já foi grande, e ainda age como se fosse"
  },
  {
   "nome": "Rica",
   "resumo": "Resolve tudo com dinheiro"
  },
  {
   "nome": "Fanática",
   "resumo": "Morre pela causa, e mata também"
  },
  {
   "nome": "Corrupta",
   "resumo": "Cada membro tem um preço"
  },
  {
   "nome": "Idealista",
   "resumo": "Quer melhorar o mundo, custe o que custar"
  },
  {
   "nome": "Dividida",
   "resumo": "Duas alas disputam a liderança"
  },
  {
   "nome": "Secreta",
   "resumo": "Quem é membro não diz"
  },
  {
   "nome": "Popular",
   "resumo": "O povo gosta dela"
  },
  {
   "nome": "Odiada",
   "resumo": "O povo quer ela longe"
  },
  {
   "nome": "Militarizada",
   "resumo": "Todo membro sabe lutar"
  },
  {
   "nome": "Burocrática",
   "resumo": "Nada anda sem um papel carimbado"
  },
  {
   "nome": "Familiar",
   "resumo": "Todos são parentes, de sangue ou de juramento"
  },
  {
   "nome": "Estrangeira",
   "resumo": "Veio de fora, e responde a alguém de fora"
  },
  {
   "nome": "Expansionista",
   "resumo": "Quer estar em toda parte"
  },
  {
   "nome": "Isolada",
   "resumo": "Não se mistura com ninguém"
  },
  {
   "nome": "Mística",
   "resumo": "Sabe de coisas que não devia saber"
  },
  {
   "nome": "Pequena",
   "resumo": "Meia dúzia de pessoas, e muita influência"
  },
  {
   "nome": "Fachada",
   "resumo": "É outra coisa por trás"
  }
 ],
 "poder": [
  {
   "nome": "Dinheiro",
   "resumo": "Compra quem precisa"
  },
  {
   "nome": "Armas",
   "resumo": "Tem gente armada e disposta"
  },
  {
   "nome": "Fé",
   "resumo": "Fala em nome de algo maior"
  },
  {
   "nome": "Conhecimento",
   "resumo": "Sabe o que os outros não sabem"
  },
  {
   "nome": "Linhagem",
   "resumo": "Um sangue, um título ou uma tradição"
  },
  {
   "nome": "Lei",
   "resumo": "Tem um documento, um cargo ou um juiz do seu lado"
  },
  {
   "nome": "Medo",
   "resumo": "Ninguém ousa dizer não"
  },
  {
   "nome": "Mana",
   "resumo": "Controla uma fonte, um cristal ou um segredo arcano"
  }
 ],
 "crise": [
  {
   "nome": "Racha",
   "resumo": "Uma parte quer sair, ou tomar o comando"
  },
  {
   "nome": "Sem líder",
   "resumo": "O chefe morreu, sumiu ou enlouqueceu"
  },
  {
   "nome": "Dívida",
   "resumo": "Deve a alguém, e o prazo está acabando"
  },
  {
   "nome": "Escândalo",
   "resumo": "Um segredo vazou"
  },
  {
   "nome": "Rival",
   "resumo": "Outra facção quer o seu lugar"
  },
  {
   "nome": "Perseguida",
   "resumo": "A lei, a igreja ou um Arconte está atrás dela"
  },
  {
   "nome": "Traidor",
   "resumo": "Alguém de dentro está passando informações"
  },
  {
   "nome": "Escassez",
   "resumo": "O que lhe dá poder está acabando"
  }
 ],
 "plano": [
  {
   "nome": "Crescer",
   "resumo": "Mais membros, mais território, mais influência"
  },
  {
   "nome": "Eliminar",
   "resumo": "Tirar um rival do caminho"
  },
  {
   "nome": "Tomar o poder",
   "resumo": "Um trono, um conselho, uma cidade"
  },
  {
   "nome": "Esconder",
   "resumo": "Enterrar um segredo antes que apareça"
  },
  {
   "nome": "Despertar",
   "resumo": "Trazer de volta algo que estava adormecido"
  },
  {
   "nome": "Enriquecer",
   "resumo": "Um negócio, um roubo, um monopólio"
  },
  {
   "nome": "Vingar",
   "resumo": "Alguém vai pagar pelo que fez"
  },
  {
   "nome": "Proteger",
   "resumo": "Guardar algo ou alguém, a qualquer preço"
  }
 ]
};

export const RECOMPENSAS = {
 "recompensas": [
  {
   "nome": "Título",
   "resumo": "Um nome antes do nome: cavaleiro, barão, mestre"
  },
  {
   "nome": "Terra",
   "resumo": "Um pedaço de chão: um sítio, uma ilha, uma ruína"
  },
  {
   "nome": "Base",
   "resumo": "Um lugar para voltar: uma casa, uma torre, um quarto na taverna"
  },
  {
   "nome": "Transporte",
   "resumo": "Um navio, uma carruagem, uma montaria, uma nave"
  },
  {
   "nome": "Cargo",
   "resumo": "Um posto numa guilda, numa ordem ou na corte"
  },
  {
   "nome": "Licença",
   "resumo": "Permissão para o que antes era proibido"
  },
  {
   "nome": "Perdão",
   "resumo": "Um crime esquecido, uma recompensa pela cabeça retirada"
  },
  {
   "nome": "Honra",
   "resumo": "O nome limpo, diante de quem importa"
  },
  {
   "nome": "Fama",
   "resumo": "Canções, cartazes e gente que reconhece na rua"
  },
  {
   "nome": "Aliado",
   "resumo": "Alguém que agora luta do lado do grupo"
  },
  {
   "nome": "Favor",
   "resumo": "Alguém poderoso deve uma ao grupo"
  },
  {
   "nome": "Patrono",
   "resumo": "Alguém paga as contas, e vai pedir trabalhos"
  },
  {
   "nome": "Segredo",
   "resumo": "Algo que ninguém mais sabe"
  },
  {
   "nome": "Caminho",
   "resumo": "Uma rota, uma passagem ou uma chave para um lugar"
  },
  {
   "nome": "Treinamento",
   "resumo": "Um mestre aceita ensinar"
  },
  {
   "nome": "Bênção",
   "resumo": "Um deus, um espírito ou um Arconte olhou para o grupo"
  },
  {
   "nome": "Laço",
   "resumo": "Uma família, um clã ou um povo adota o grupo"
  },
  {
   "nome": "Voz",
   "resumo": "Um lugar à mesa onde se decide"
  },
  {
   "nome": "Liberdade",
   "resumo": "Alguém que estava preso, ou o próprio grupo, sai livre"
  },
  {
   "nome": "Herança",
   "resumo": "Algo de quem já se foi: um nome, uma dívida a cobrar, um baú"
  }
 ],
 "junto": [
  {
   "nome": "Nada",
   "resumo": "É do grupo, sem amarras"
  },
  {
   "nome": "Obrigação",
   "resumo": "Quem recebe passa a dever algo"
  },
  {
   "nome": "Disputa",
   "resumo": "Alguém achava que era seu"
  },
  {
   "nome": "Prazo",
   "resumo": "Vale por um tempo, ou até alguém mudar de ideia"
  },
  {
   "nome": "Holofote",
   "resumo": "Agora todo mundo sabe quem o grupo é"
  },
  {
   "nome": "Armadilha",
   "resumo": "Vem com um problema escondido"
  }
 ]
};

export const BUGIGANGAS = [
 {
  "nome": "uma agulha"
 },
 {
  "nome": "um apanhador de sonhos"
 },
 {
  "nome": "um apito"
 },
 {
  "nome": "um pequeno autômato quebrado"
 },
 {
  "nome": "um bilhete de rifa"
 },
 {
  "nome": "um frasco de bolhinhas de sabão"
 },
 {
  "nome": "um saquinho de bolinhas de gude"
 },
 {
  "nome": "uma boneca de pano"
 },
 {
  "nome": "um botão"
 },
 {
  "nome": "um brinquedo velho"
 },
 {
  "nome": "um cachimbo"
 },
 {
  "nome": "uma caixa de rapé"
 },
 {
  "nome": "uma caixa-quebra-cabeça"
 },
 {
  "nome": "uma caixinha de madeira"
 },
 {
  "nome": "uma caixinha de música"
 },
 {
  "nome": "um caleidoscópio"
 },
 {
  "nome": "uma carta antiga"
 },
 {
  "nome": "uma carta de baralho"
 },
 {
  "nome": "uma chave"
 },
 {
  "nome": "uma comenda"
 },
 {
  "nome": "uma concha marinha"
 },
 {
  "nome": "um convite"
 },
 {
  "nome": "um pequenino crânio de metal",
  "links": [
   {
    "texto": "metal",
    "wiki": "biblioteca/tabelas/metais-aleatorios.md"
   }
  ]
 },
 {
  "nome": "um cristal"
 },
 {
  "nome": "um dedal"
 },
 {
  "nome": "um dente de ouro"
 },
 {
  "nome": "um dente de uma fera desconhecida"
 },
 {
  "nome": "um dente falso"
 },
 {
  "nome": "um desenho velho"
 },
 {
  "nome": "um diapasão"
 },
 {
  "nome": "um diário"
 },
 {
  "nome": "um disco de metal",
  "links": [
   {
    "texto": "metal",
    "wiki": "biblioteca/tabelas/metais-aleatorios.md"
   }
  ]
 },
 {
  "nome": "um distintivo"
 },
 {
  "nome": "uma empunhadura de espada quebrada"
 },
 {
  "nome": "engrenagens soltas"
 },
 {
  "nome": "uma escama de uma fera desconhecida"
 },
 {
  "nome": "um escaravelho de metal",
  "links": [
   {
    "texto": "metal",
    "wiki": "biblioteca/tabelas/metais-aleatorios.md"
   }
  ]
 },
 {
  "nome": "uma esfera de metal",
  "links": [
   {
    "texto": "metal",
    "wiki": "biblioteca/tabelas/metais-aleatorios.md"
   }
  ]
 },
 {
  "nome": "um velho estandarte"
 },
 {
  "nome": "uma estatueta"
 },
 {
  "nome": "uma fita de cetim"
 },
 {
  "nome": "uma flecha"
 },
 {
  "nome": "uma flor prensada"
 },
 {
  "nome": "um fragmento de pedra"
 },
 {
  "nome": "uma garrafa com uma mensagem"
 },
 {
  "nome": "uma gema brilhante"
 },
 {
  "nome": "uma gema elemental de algum elemento",
  "links": [
   {
    "texto": "algum elemento",
    "wiki": "biblioteca/tabelas/elementos.md"
   }
  ]
 },
 {
  "nome": "um ingresso amassado"
 },
 {
  "nome": "uma lista de compras"
 },
 {
  "nome": "uma maçaneta quebrada"
 },
 {
  "nome": "um mapa"
 },
 {
  "nome": "um mapa estelar"
 },
 {
  "nome": "uma mecha de cabelo"
 },
 {
  "nome": "uma medalha de metal",
  "links": [
   {
    "texto": "metal",
    "wiki": "biblioteca/tabelas/metais-aleatorios.md"
   }
  ]
 },
 {
  "nome": "uma moeda furada"
 },
 {
  "nome": "moedas antigas"
 },
 {
  "nome": "uma mola"
 },
 {
  "nome": "um olho de vidro"
 },
 {
  "nome": "um osso de dedo"
 },
 {
  "nome": "um ovo pintado"
 },
 {
  "nome": "uma página arrancada de um livro"
 },
 {
  "nome": "um panfleto"
 },
 {
  "nome": "uma partitura"
 },
 {
  "nome": "um pé de coelho"
 },
 {
  "nome": "uma peça de arquixadrez"
 },
 {
  "nome": "uma pedra-ímã"
 },
 {
  "nome": "uma pena de uma fera desconhecida"
 },
 {
  "nome": "um pente"
 },
 {
  "nome": "um frasco de perfume"
 },
 {
  "nome": "um pião"
 },
 {
  "nome": "uma pistola quebrada"
 },
 {
  "nome": "um frasco com um estranho pó colorido"
 },
 {
  "nome": "um poema manuscrito"
 },
 {
  "nome": "uma receita de família"
 },
 {
  "nome": "um relógio de bolso"
 },
 {
  "nome": "um retrato em miniatura"
 },
 {
  "nome": "um sinete"
 },
 {
  "nome": "um talher de metal",
  "links": [
   {
    "texto": "metal",
    "wiki": "biblioteca/tabelas/metais-aleatorios.md"
   }
  ]
 },
 {
  "nome": "uma tampa de garrafa"
 },
 {
  "nome": "um trevo de quatro folhas"
 }
];

export const ITENS_DE_AVENTURA = [
 {
  "nome": "um ábaco"
 },
 {
  "nome": "algemas"
 },
 {
  "nome": "um alicate"
 },
 {
  "nome": "um almofariz e pilão"
 },
 {
  "nome": "uma ampulheta"
 },
 {
  "nome": "um anzol"
 },
 {
  "nome": "um aparelho de chá"
 },
 {
  "nome": "um apito de caça"
 },
 {
  "nome": "uma armadilha de caça"
 },
 {
  "nome": "um arpéu"
 },
 {
  "nome": "um aspersório"
 },
 {
  "nome": "um astrolábio"
 },
 {
  "nome": "uma balaclava"
 },
 {
  "nome": "uma balança de mercador"
 },
 {
  "nome": "um balde"
 },
 {
  "nome": "uma barraca"
 },
 {
  "nome": "uma broca manual"
 },
 {
  "nome": "uma bússola"
 },
 {
  "nome": "um cadeado"
 },
 {
  "nome": "um caderno de anotações"
 },
 {
  "nome": "um cajado de pastor"
 },
 {
  "nome": "um cálice"
 },
 {
  "nome": "uma caneca"
 },
 {
  "nome": "uma caneta tinteiro"
 },
 {
  "nome": "um canivete"
 },
 {
  "nome": "um cantil"
 },
 {
  "nome": "um cinzel"
 },
 {
  "nome": "um cobertor"
 },
 {
  "nome": "uma corneta acústica"
 },
 {
  "nome": "uma corrente"
 },
 {
  "nome": "um diagrama anatômico"
 },
 {
  "nome": "uma escada de corda"
 },
 {
  "nome": "uma escada retrátil"
 },
 {
  "nome": "uma escova de aço"
 },
 {
  "nome": "um espelho"
 },
 {
  "nome": "um estandarte"
 },
 {
  "nome": "um estetoscópio"
 },
 {
  "nome": "um fole"
 },
 {
  "nome": "um forcado"
 },
 {
  "nome": "um funil"
 },
 {
  "nome": "garfo, faca e colher"
 },
 {
  "nome": "uma gazua"
 },
 {
  "nome": "grilhões"
 },
 {
  "nome": "um incensário"
 },
 {
  "nome": "um kit de costura"
 },
 {
  "nome": "um lampião"
 },
 {
  "nome": "uma lanterna coberta"
 },
 {
  "nome": "uma lanterna de papel"
 },
 {
  "nome": "uma lanterna furta-fogo"
 },
 {
  "nome": "uma lima de metal"
 },
 {
  "nome": "livros"
 },
 {
  "nome": "uma lousa portátil"
 },
 {
  "nome": "uma luneta"
 },
 {
  "nome": "uma lupa"
 },
 {
  "nome": "uma marreta"
 },
 {
  "nome": "um martelo"
 },
 {
  "nome": "um mecanismo de mola"
 },
 {
  "nome": "um odre"
 },
 {
  "nome": "uma pá"
 },
 {
  "nome": "uma panela de ferro"
 },
 {
  "nome": "um pé de cabra"
 },
 {
  "nome": "uma pederneira"
 },
 {
  "nome": "uma pedra de amolar"
 },
 {
  "nome": "uma pena"
 },
 {
  "nome": "uma picareta"
 },
 {
  "nome": "um par de pinças"
 },
 {
  "nome": "um pote"
 },
 {
  "nome": "uma prancheta"
 },
 {
  "nome": "uma rede"
 },
 {
  "nome": "um relógio de sol"
 },
 {
  "nome": "uma roldana"
 },
 {
  "nome": "um saco de dormir"
 },
 {
  "nome": "uma sela"
 },
 {
  "nome": "um serrote"
 },
 {
  "nome": "um sextante"
 },
 {
  "nome": "um sino"
 },
 {
  "nome": "uma tenaz"
 },
 {
  "nome": "uma tesoura"
 },
 {
  "nome": "uma vara de madeira"
 },
 {
  "nome": "uma vara de pescar"
 }
];

export const VESTUARIO = [
 {
  "nome": "um anel de metal",
  "links": [
   {
    "texto": "metal",
    "wiki": "biblioteca/tabelas/metais-aleatorios.md"
   }
  ]
 },
 {
  "nome": "um avental de couro"
 },
 {
  "nome": "uma bandana"
 },
 {
  "nome": "uma bengala"
 },
 {
  "nome": "um bicórnio"
 },
 {
  "nome": "uma boina"
 },
 {
  "nome": "um par de botas"
 },
 {
  "nome": "um bracelete"
 },
 {
  "nome": "um par de brincos"
 },
 {
  "nome": "um broche"
 },
 {
  "nome": "um cachecol"
 },
 {
  "nome": "um camafeu"
 },
 {
  "nome": "uma camisa bufante"
 },
 {
  "nome": "uma capa"
 },
 {
  "nome": "uma capa de caça"
 },
 {
  "nome": "um capuz"
 },
 {
  "nome": "uma cartola"
 },
 {
  "nome": "um casaco longo"
 },
 {
  "nome": "um chapéu"
 },
 {
  "nome": "um chapéu de feltro"
 },
 {
  "nome": "um chapéu de palha"
 },
 {
  "nome": "um chapéu de três pontas"
 },
 {
  "nome": "um chapéu emplumado"
 },
 {
  "nome": "um cinto"
 },
 {
  "nome": "um colar de joias"
 },
 {
  "nome": "um colete"
 },
 {
  "nome": "um diadema"
 },
 {
  "nome": "um par de dragonas"
 },
 {
  "nome": "uma faixa de cintura"
 },
 {
  "nome": "uma faixa na testa"
 },
 {
  "nome": "uma gola de rufo"
 },
 {
  "nome": "um gorro"
 },
 {
  "nome": "um gorro com guizos"
 },
 {
  "nome": "uma jaqueta de couro"
 },
 {
  "nome": "um lenço"
 },
 {
  "nome": "um leque"
 },
 {
  "nome": "uma luva de falcoaria"
 },
 {
  "nome": "um par de luvas"
 },
 {
  "nome": "um manto"
 },
 {
  "nome": "uma máscara"
 },
 {
  "nome": "uma máscara de baile"
 },
 {
  "nome": "um par de meias"
 },
 {
  "nome": "um monóculo"
 },
 {
  "nome": "um par de óculos com lentes coloridas"
 },
 {
  "nome": "um par de óculos de aeronauta"
 },
 {
  "nome": "uma peruca"
 },
 {
  "nome": "um piercing"
 },
 {
  "nome": "uma pluma de elmo"
 },
 {
  "nome": "uma pulseira"
 },
 {
  "nome": "um quepe"
 },
 {
  "nome": "um par de sandálias"
 },
 {
  "nome": "um par de sapatos de camurça"
 },
 {
  "nome": "um par de sapatos de salto alto"
 },
 {
  "nome": "um par de suspensórios"
 },
 {
  "nome": "um tabardo"
 },
 {
  "nome": "um tapa-olho"
 },
 {
  "nome": "uma tiara"
 },
 {
  "nome": "uma touca"
 },
 {
  "nome": "um turbante"
 },
 {
  "nome": "um véu"
 }
];

export const BOLSAS = [
 {
  "nome": "um alforje"
 },
 {
  "nome": "uma algibeira"
 },
 {
  "nome": "uma aljava"
 },
 {
  "nome": "uma bainha"
 },
 {
  "nome": "uma bandoleira"
 },
 {
  "nome": "um baú"
 },
 {
  "nome": "uma bolsa"
 },
 {
  "nome": "uma bolsa de lona"
 },
 {
  "nome": "uma bolsa de moedas"
 },
 {
  "nome": "um bornal"
 },
 {
  "nome": "uma cesta"
 },
 {
  "nome": "um cinto de utilidades"
 },
 {
  "nome": "um cofre pequeno"
 },
 {
  "nome": "um estojo de frascos"
 },
 {
  "nome": "um estojo de pergaminhos"
 },
 {
  "nome": "uma gaiola de pássaro"
 },
 {
  "nome": "uma maleta"
 },
 {
  "nome": "uma mochila"
 },
 {
  "nome": "um porta-joias"
 },
 {
  "nome": "um saco"
 },
 {
  "nome": "uma trouxa de pano"
 }
];

export const COMPONENTES = [
 {
  "nome": "uma asa de morcego seca"
 },
 {
  "nome": "um bastão de giz ritual"
 },
 {
  "nome": "uma bolsa de pó de osso"
 },
 {
  "nome": "uma bolsa de pó de prata"
 },
 {
  "nome": "um cone de incenso de mirra"
 },
 {
  "nome": "uma costela de lich"
 },
 {
  "nome": "um dedo de ente"
 },
 {
  "nome": "um dente de lobo"
 },
 {
  "nome": "uma escama de serpente"
 },
 {
  "nome": "um fio de teia de aranha"
 },
 {
  "nome": "um frasco de lágrimas"
 },
 {
  "nome": "um frasco de mercúrio"
 },
 {
  "nome": "um frasco de óleo consagrado"
 },
 {
  "nome": "um frasco de orvalho colhido na lua cheia"
 },
 {
  "nome": "um frasco de pólen feérico"
 },
 {
  "nome": "um frasco de sangue de dragão"
 },
 {
  "nome": "um frasco de veneno de aranha"
 },
 {
  "nome": "uma lasca de cristal de mana"
 },
 {
  "nome": "um maço de ervas secas"
 },
 {
  "nome": "uma mecha de cabelo de alguém"
 },
 {
  "nome": "uma mecha de crina de unicórnio"
 },
 {
  "nome": "um olho de vidro"
 },
 {
  "nome": "um ovo de galinha preta"
 },
 {
  "nome": "um pedaço de âmbar"
 },
 {
  "nome": "uma pedra vulcânica"
 },
 {
  "nome": "uma pedra-ímã"
 },
 {
  "nome": "uma pele de cobra trocada"
 },
 {
  "nome": "uma pena de corvo"
 },
 {
  "nome": "uma pérola rachada"
 },
 {
  "nome": "um pote de tinta de lula"
 },
 {
  "nome": "um punhado de musgo de túmulo"
 },
 {
  "nome": "um punhado de sal grosso"
 },
 {
  "nome": "uma raiz de mandrágora"
 },
 {
  "nome": "um ramo de visco"
 },
 {
  "nome": "um saquinho de enxofre"
 },
 {
  "nome": "uma semente que nunca brotou"
 },
 {
  "nome": "um toco de carvão de cemitério"
 },
 {
  "nome": "uma unha de troll"
 },
 {
  "nome": "uma vela de cera negra"
 },
 {
  "nome": "um vidro de areia de ampulheta"
 }
];

export const SUPRIMENTOS = [
 {
  "nome": "ataduras"
 },
 {
  "nome": "um rolo de barbante"
 },
 {
  "nome": "um pequeno barril de bebida",
  "links": [
   {
    "texto": "bebida",
    "wiki": "biblioteca/tabelas/itens/bebidas-comuns.md"
   }
  ]
 },
 {
  "nome": "um bloco de cera de abelha"
 },
 {
  "nome": "um saco de cal"
 },
 {
  "nome": "um punhado de calços de porta"
 },
 {
  "nome": "cera de lacre"
 },
 {
  "nome": "um pote de cola"
 },
 {
  "nome": "corda"
 },
 {
  "nome": "um rolo de corda de seda"
 },
 {
  "nome": "um saco com esferas de metal"
 },
 {
  "nome": "estacas de ferro"
 },
 {
  "nome": "estrepes"
 },
 {
  "nome": "um rolo de fio de cobre"
 },
 {
  "nome": "frascos de vidro vazios"
 },
 {
  "nome": "uma garrafa de bebida",
  "links": [
   {
    "texto": "bebida",
    "wiki": "biblioteca/tabelas/itens/bebidas-comuns.md"
   }
  ]
 },
 {
  "nome": "giz"
 },
 {
  "nome": "um pote de graxa"
 },
 {
  "nome": "incenso"
 },
 {
  "nome": "um saco de iscas"
 },
 {
  "nome": "lápis e borracha"
 },
 {
  "nome": "um frasco de óleo"
 },
 {
  "nome": "folhas de pergaminho"
 },
 {
  "nome": "pitóns de escalada"
 },
 {
  "nome": "um ramo de acônito"
 },
 {
  "nome": "uma barra de sabão"
 },
 {
  "nome": "sacos de lona"
 },
 {
  "nome": "tinta"
 },
 {
  "nome": "tochas"
 },
 {
  "nome": "velas"
 }
];

export const ALQUIMICOS = [
 {
  "nome": "um frasco de ácido"
 },
 {
  "nome": "um frasco de água benta"
 },
 {
  "nome": "um frasco de álcool puro"
 },
 {
  "nome": "um antídoto"
 },
 {
  "nome": "um bálsamo restaurador"
 },
 {
  "nome": "uma bomba de fumaça"
 },
 {
  "nome": "um frasco de cola alquímica"
 },
 {
  "nome": "um elixir de vigor"
 },
 {
  "nome": "um frasco de éter"
 },
 {
  "nome": "um frasco de fogo alquímico"
 },
 {
  "nome": "um frasco de luz líquida"
 },
 {
  "nome": "um saquinho de pó de clarão"
 },
 {
  "nome": "um saquinho de pólvora"
 },
 {
  "nome": "uma poção de cura"
 },
 {
  "nome": "uma poção de mana"
 },
 {
  "nome": "uma poção do sono"
 },
 {
  "nome": "um vidro de sais de cheiro"
 },
 {
  "nome": "um frasco de tinta invisível"
 },
 {
  "nome": "um pote de unguento"
 },
 {
  "nome": "um frasco de veneno"
 }
];

export const CULINARIOS = [
 {
  "nome": "um frasco de azeite"
 },
 {
  "nome": "bacon"
 },
 {
  "nome": "biscoito velho"
 },
 {
  "nome": "biscoitos"
 },
 {
  "nome": "bolinhos"
 },
 {
  "nome": "carne seca"
 },
 {
  "nome": "castanhas"
 },
 {
  "nome": "chips de batata"
 },
 {
  "nome": "chips de cenoura"
 },
 {
  "nome": "um pote de farinha"
 },
 {
  "nome": "frutas secas"
 },
 {
  "nome": "geleia"
 },
 {
  "nome": "legumes em conserva"
 },
 {
  "nome": "um pote de mel"
 },
 {
  "nome": "pão"
 },
 {
  "nome": "pão duro"
 },
 {
  "nome": "peixe enlatado"
 },
 {
  "nome": "presunto"
 },
 {
  "nome": "queijo"
 },
 {
  "nome": "uma ração de viagem"
 },
 {
  "nome": "uma réstia de alho"
 },
 {
  "nome": "um saco de sal"
 },
 {
  "nome": "temperos"
 },
 {
  "nome": "um frasco de vinagre"
 }
];

export const BEBIDAS = [
 {
  "nome": "aguardente"
 },
 {
  "nome": "cerveja"
 },
 {
  "nome": "cerveja preta"
 },
 {
  "nome": "conhaque"
 },
 {
  "nome": "hidromel"
 },
 {
  "nome": "licor de frutas"
 },
 {
  "nome": "rum"
 },
 {
  "nome": "vinho"
 }
];

export const METAIS = [
 "aço",
 "adamante",
 "bronze",
 "cobre",
 "estanho",
 "ferro",
 "latão",
 "mitral",
 "oricalco",
 "ouro",
 "platina",
 "prata"
];

export const ELEMENTOS = [
 "água",
 "fogo",
 "terra",
 "ar",
 "luz",
 "trevas"
];

export const TIPOS_DE_DANO = [
 "fogo",
 "gelo",
 "ácido",
 "eletricidade",
 "luz",
 "trevas",
 "dano psíquico",
 "essência",
 "dano trovejante"
];

export const PROPRIEDADES_CONSUMIVEIS = [
 {
  "nome": "Vigorosa",
  "ingerivel": "melhora a Constituição de quem a consome, por um tempo",
  "naoIngerivel": "melhora a Constituição de quem a usa, enquanto ela durar"
 },
 {
  "nome": "Luminosa",
  "ingerivel": "brilha no escuro, como um vaga-lume",
  "naoIngerivel": "brilha no escuro, como um vaga-lume"
 },
 {
  "nome": "Amarga",
  "ingerivel": "o gosto é terrível",
  "naoIngerivel": "o cheiro é terrível"
 },
 {
  "nome": "Açucarada",
  "ingerivel": "atrai insetos, animais e crianças",
  "naoIngerivel": "tem cheiro doce e atrai insetos, animais e crianças"
 },
 {
  "nome": "Duradoura",
  "ingerivel": "rende o dobro do normal",
  "naoIngerivel": "rende o dobro do normal"
 },
 {
  "nome": "Minguada",
  "ingerivel": "acaba na metade do tempo",
  "naoIngerivel": "acaba na metade do tempo"
 },
 {
  "nome": "Efervescente",
  "ingerivel": "borbulha, chia e espirra ao ser aberta",
  "naoIngerivel": "borbulha, chia e espirra ao ser aberta"
 },
 {
  "nome": "Tingidora",
  "ingerivel": "deixa a língua, a pele ou o cabelo de outra cor por um dia",
  "naoIngerivel": "mancha de outra cor, por um dia, a pele de quem a usa"
 },
 {
  "nome": "Letárgica",
  "ingerivel": "deixa quem a consome mais lento",
  "naoIngerivel": "o cheiro ou a fumaça deixa quem está perto mais lento"
 },
 {
  "nome": "Calmante",
  "ingerivel": "acalma os nervos e espanta o medo por um tempo",
  "naoIngerivel": "o cheiro ou a luz acalma quem está perto"
 },
 {
  "nome": "Ardente",
  "ingerivel": "esquenta o corpo e protege do frio por algumas horas",
  "naoIngerivel": "aquece quem a usa ou está perto e protege do frio"
 },
 {
  "nome": "Gélida",
  "ingerivel": "sempre fria ao toque; refresca no calor",
  "naoIngerivel": "sempre fria ao toque; refresca no calor"
 },
 {
  "nome": "Perfumada",
  "ingerivel": "deixa um cheiro forte que denuncia quem a usou",
  "naoIngerivel": "deixa um cheiro forte que denuncia quem a usou"
 },
 {
  "nome": "Ativa",
  "ingerivel": "vai até o portador, que pode consumi-la sem precisar pegá-la",
  "naoIngerivel": "funciona sozinha, sem precisar ser manuseada"
 },
 {
  "nome": "Viciante",
  "ingerivel": "quem prova quer mais",
  "naoIngerivel": "quem usa não quer saber de outra"
 },
 {
  "nome": "Traiçoeira",
  "ingerivel": "parece perfeita, mas tem um efeito colateral imprevisível",
  "naoIngerivel": "parece perfeita, mas falha ou dá errado na hora errada"
 },
 {
  "nome": "Fumacenta",
  "ingerivel": "solta uma fumaça colorida ao ser aberta ou usada",
  "naoIngerivel": "solta uma fumaça colorida ao ser aberta ou usada"
 },
 {
  "nome": "Barulhenta",
  "ingerivel": "dá soluço ou arroto alto a quem consome",
  "naoIngerivel": "estala, chia ou assobia quando é usada"
 },
 {
  "nome": "Abençoada",
  "ingerivel": "feita com uma prece; afasta um pouco as trevas",
  "naoIngerivel": "feita com uma prece; afasta um pouco as trevas"
 },
 {
  "nome": "Potente",
  "ingerivel": "o efeito é dobrado, mas só desta vez",
  "naoIngerivel": "faz o dobro do que deveria fazer: a corda aguenta o dobro do peso, a vela ilumina o dobro da área"
 },
 {
  "nome": "Poderosa",
  "ingerivel": "melhora a Força de quem a consome, por um tempo",
  "naoIngerivel": "melhora a Força de quem a usa, enquanto ela durar"
 },
 {
  "nome": "Ágil",
  "ingerivel": "melhora a Destreza de quem a consome, por um tempo",
  "naoIngerivel": "melhora a Destreza de quem a usa, enquanto ela durar"
 },
 {
  "nome": "Engenhosa",
  "ingerivel": "melhora a Inteligência de quem a consome, por um tempo",
  "naoIngerivel": "melhora a Inteligência de quem a usa, enquanto ela durar"
 },
 {
  "nome": "Sapiente",
  "ingerivel": "melhora a Sabedoria de quem a consome, por um tempo",
  "naoIngerivel": "melhora a Sabedoria de quem a usa, enquanto ela durar"
 },
 {
  "nome": "Charmosa",
  "ingerivel": "melhora o Carisma de quem a consome, por um tempo",
  "naoIngerivel": "melhora o Carisma de quem a usa, enquanto ela durar"
 },
 {
  "nome": "Falante",
  "ingerivel": "solta a língua; é difícil guardar segredos depois",
  "naoIngerivel": "quem a usa fala sem parar enquanto ela dura"
 },
 {
  "nome": "Sonhadora",
  "ingerivel": "traz sonhos vívidos na noite seguinte",
  "naoIngerivel": "quem a usa antes de dormir tem sonhos vívidos"
 },
 {
  "nome": "Picante",
  "ingerivel": "queima a boca e faz chorar",
  "naoIngerivel": "arde nos olhos e no nariz de quem está perto"
 },
 {
  "nome": "Infinita",
  "ingerivel": "nunca acaba",
  "naoIngerivel": "nunca acaba"
 },
 {
  "nome": "Dupla",
  "ingerivel": "role mais duas propriedades",
  "naoIngerivel": "role mais duas propriedades"
 }
];

export const PROPRIEDADES = [
 {
  "nome": "Espelhada",
  "resumo": "polida como espelho; ofusca quem a encara contra a luz"
 },
 {
  "nome": "Brumosa",
  "resumo": "parece feita de névoa e pesa metade do que deveria"
 },
 {
  "nome": "Sonora",
  "resumo": "soa como um sino quando algo dá muito certo"
 },
 {
  "nome": "Temporal",
  "resumo": "nova ao amanhecer, gasta e velha ao anoitecer"
 },
 {
  "nome": "Gulosa",
  "resumo": "o portador não precisa comer, mas sente fome o tempo todo"
 },
 {
  "nome": "Mecânica",
  "resumo": "coberta de engrenagens que giram e estalam sozinhas"
 },
 {
  "nome": "Aquário",
  "resumo": "tem uma parte transparente, cheia d'água, com um peixinho imortal dentro"
 },
 {
  "nome": "Fumegante",
  "resumo": "quente ao toque, solta vapor quando usada"
 },
 {
  "nome": "Clarividente",
  "resumo": "às vezes mostra um vislumbre do futuro, sem dizer quando"
 },
 {
  "nome": "Fênix",
  "resumo": "salva o portador da morte uma vez, em chamas, e perde esse dom"
 },
 {
  "nome": "Contadora",
  "resumo": "ganha um risco a cada vida que o portador tira"
 },
 {
  "nome": "Chamariz",
  "resumo": "atrai criaturas de um certo tipo"
 },
 {
  "nome": "Relógio",
  "resumo": "o portador sempre sabe a hora e o dia exatos"
 },
 {
  "nome": "Bestial",
  "resumo": "o portador ganha pelos, presas ou orelhas pontudas enquanto a carrega"
 },
 {
  "nome": "Suave",
  "resumo": "quedas machucam menos quem a carrega"
 },
 {
  "nome": "Guia",
  "resumo": "o portador não se perde com facilidade"
 },
 {
  "nome": "Devoradora de luz",
  "resumo": "negra como breu; pode apagar a luz ao redor por um instante"
 },
 {
  "nome": "Nostálgica",
  "resumo": "o portador sempre sabe a distância até onde ela foi achada"
 },
 {
  "nome": "Florescente",
  "resumo": "faz as flores se abrirem ao toque"
 },
 {
  "nome": "Noturna",
  "resumo": "o portador enxerga no escuro, mas tudo em tons de uma cor só"
 },
 {
  "nome": "Intimidativa",
  "resumo": "engrossa a voz do portador e acende os seus olhos em vermelho"
 },
 {
  "nome": "Agourenta",
  "resumo": "sussurra mensagens que ninguém consegue decifrar"
 },
 {
  "nome": "Encorajadora",
  "resumo": "sussurra palavras de ânimo nos momentos de medo"
 },
 {
  "nome": "Repelente",
  "resumo": "criaturas de outros planos evitam chegar perto do portador"
 },
 {
  "nome": "Ínfera",
  "resumo": "o portador entende a língua de Averno, e é confundido com um ínfero"
 },
 {
  "nome": "Celestial",
  "resumo": "o portador entende a língua dos céus, e é confundido com um celestial"
 },
 {
  "nome": "Feérica",
  "resumo": "o portador entende a língua da Feéria, e é confundido com uma fada"
 },
 {
  "nome": "Invocada",
  "resumo": "ocupa um espaço extradimensional e surge à mão sempre que o portador quiser"
 },
 {
  "nome": "Charmosa",
  "resumo": "melhora o Carisma de quem a carrega"
 },
 {
  "nome": "Longeva",
  "resumo": "o portador envelhece mais devagar enquanto a carrega"
 },
 {
  "nome": "Destinada",
  "resumo": "se desfaz quando o portador morre"
 },
 {
  "nome": "Disfarçada",
  "resumo": "parece outro objeto, mais comum"
 },
 {
  "nome": "Companheira",
  "resumo": "um animalzinho ilusório segue o portador"
 },
 {
  "nome": "Incendiária",
  "resumo": "acende o que for inflamável ao toque"
 },
 {
  "nome": "Revigorante",
  "resumo": "depois de dormir, o portador acorda mais disposto que o normal"
 },
 {
  "nome": "Empática",
  "resumo": "o portador sente uma dor inofensiva sempre que fere alguém"
 },
 {
  "nome": "Limpa",
  "resumo": "nunca se suja e deixa limpo o que esfrega"
 },
 {
  "nome": "Armada",
  "resumo": "pode virar uma adaga quando o portador precisa; se já for uma arma, vira outra arma à escolha do portador"
 },
 {
  "nome": "Infame",
  "resumo": "todos a reconhecem, e lembram o que ela fez"
 },
 {
  "nome": "Sapiente",
  "resumo": "melhora a Sabedoria de quem a carrega"
 },
 {
  "nome": "Inteligente",
  "resumo": "fala, pensa, quer coisas e às vezes recusa"
 },
 {
  "nome": "Cobiçada",
  "resumo": "alguém poderoso a quer, e sabe que ela existe"
 },
 {
  "nome": "Imóvel",
  "resumo": "só sai do lugar com uma palavra, um gesto ou um dono"
 },
 {
  "nome": "Meditativa",
  "resumo": "o portador flutua um palmo acima do chão quando dorme ou medita"
 },
 {
  "nome": "Desafiadora",
  "resumo": "quando o portador escapa da morte, quem está perto ganha coragem"
 },
 {
  "nome": "Sangrenta",
  "resumo": "os ferimentos que o portador causa sangram de forma escandalosa, mas sem dano adicional"
 },
 {
  "nome": "Cupido",
  "resumo": "se solteiro, o portador se apaixona por alguém. Se apaixonado ou em relacionamento, se declara"
 },
 {
  "nome": "Rangente",
  "resumo": "range alto quando é apertada ou bate em algo; é difícil usá-la em silêncio"
 },
 {
  "nome": "Sombra",
  "resumo": "a sombra do objeto tem vontade própria"
 },
 {
  "nome": "Dobrável",
  "resumo": "pode ser dobrada até um quarto do tamanho"
 },
 {
  "nome": "Prática",
  "resumo": "tem um compartimento escondido, pequeno demais para quase tudo"
 },
 {
  "nome": "Engenhosa",
  "resumo": "melhora a Inteligência de quem a carrega"
 },
 {
  "nome": "Brisa",
  "resumo": "solta uma brisa leve e constante"
 },
 {
  "nome": "Estrelada",
  "resumo": "coberta pelas estrelas do céu de onde ela está"
 },
 {
  "nome": "Chuvosa",
  "resumo": "uma garoa fina cai sobre ela quando o portador está triste"
 },
 {
  "nome": "Líquida",
  "resumo": "parece feita quase toda de água, e some quando mergulhada"
 },
 {
  "nome": "Recipiente",
  "resumo": "pode armazenar um líquido e liberá-lo quando o portador quiser"
 },
 {
  "nome": "Adesiva",
  "resumo": "gruda as coisas em que é pressionada"
 },
 {
  "nome": "Gravitacional",
  "resumo": "puxa os objetos soltos ao redor"
 },
 {
  "nome": "Peluda",
  "resumo": "faz crescer uma barba cheia em quem a usa, de qualquer espécie"
 },
 {
  "nome": "Dobra-espaço",
  "resumo": "por um instante, o portador surge um passo adiante de onde estava"
 },
 {
  "nome": "Sazonal",
  "resumo": "muda com as estações: aquece no verão, empalidece no inverno"
 },
 {
  "nome": "Restauradora",
  "resumo": "se for destruída, volta a se formar horas depois"
 },
 {
  "nome": "Longínqua",
  "resumo": "deixa o portador enxergar muito longe por um instante"
 },
 {
  "nome": "Vigilante",
  "resumo": "esquenta, vibra ou brilha quando há inimigos por perto"
 },
 {
  "nome": "Mordedor",
  "resumo": "os animais adoram roê-la"
 },
 {
  "nome": "Abissal",
  "resumo": "coberta de pequenos tentáculos, murmura frases de um Rasgo"
 },
 {
  "nome": "Sensível",
  "resumo": "muda de cor com o humor do portador"
 },
 {
  "nome": "Pulsante",
  "resumo": "pulsa como um coração, mais rápido quando o portador se emociona"
 },
 {
  "nome": "Heroica",
  "resumo": "enche o portador de pensamentos de glória e proteção aos inocentes"
 },
 {
  "nome": "Oficial",
  "resumo": "produz um papel que declara o portador seu dono legítimo"
 },
 {
  "nome": "Polida",
  "resumo": "os palavrões do portador saem como música suave"
 },
 {
  "nome": "Vigorosa",
  "resumo": "melhora a Constituição de quem a carrega"
 },
 {
  "nome": "Pesada",
  "resumo": "pesa o dobro, e faz o chão tremer quando cai"
 },
 {
  "nome": "Fotossintética",
  "resumo": "o portador se alimenta de sol em vez de comida"
 },
 {
  "nome": "Calculadora",
  "resumo": "faz contas sozinha, com números que aparecem no ar"
 },
 {
  "nome": "Iniciada",
  "resumo": "tem um juramento gravado, e aquece quando o portador o cumpre"
 },
 {
  "nome": "Orbital",
  "resumo": "gira ao redor do portador, e é difícil tirá-la dali"
 },
 {
  "nome": "Poderosa",
  "resumo": "melhora a Força de quem a carrega"
 },
 {
  "nome": "Deslocada",
  "resumo": "muda de forma e tamanho por alguns segundos quando é atingida"
 },
 {
  "nome": "Planar",
  "resumo": "brilha perto de Rasgos, portais e coisas de outros planos"
 },
 {
  "nome": "Onírica",
  "resumo": "aparece nos sonhos e visões do portador"
 },
 {
  "nome": "Mentirosa",
  "resumo": "a cada amanhecer, uma frase falsa aparece escrita nela"
 },
 {
  "nome": "Ágil",
  "resumo": "melhora a Destreza de quem a carrega"
 },
 {
  "nome": "Codificada",
  "resumo": "tem uma mensagem escondida que só alguém sabe ler"
 },
 {
  "nome": "Caligráfica",
  "resumo": "serve de pena, e escreve com letra perfeita"
 },
 {
  "nome": "Desbotada",
  "resumo": "o portador vê o mundo em cores mais pálidas"
 },
 {
  "nome": "Flutuante",
  "resumo": "flutua um palmo acima do chão quando ninguém a segura"
 },
 {
  "nome": "Magna",
  "resumo": "parece impossível de tão bem-feita, e todos acreditam no seu valor"
 },
 {
  "nome": "Fiel",
  "resumo": "sempre volta para o dono quando perdida"
 },
 {
  "nome": "Canora",
  "resumo": "o portador consegue se comunicar com pássaros"
 },
 {
  "nome": "Protetora",
  "resumo": "melhora a Defesa de quem a carrega"
 },
 {
  "nome": "Seca",
  "resumo": "nem ela nem o portador se molham na chuva"
 },
 {
  "nome": "Ébria",
  "resumo": "não consegue se manter no lugar, mas nunca tomba sem ser empurrada"
 },
 {
  "nome": "Maldita",
  "resumo": "qualquer magia que a examina a vê como algo terrível"
 },
 {
  "nome": "Bendita",
  "resumo": "qualquer magia que a examina a vê como algo sagrado"
 },
 {
  "nome": "Druídica",
  "resumo": "feita de madeira e cipós, ensina a língua dos druidas"
 },
 {
  "nome": "Dimensional",
  "resumo": "tem um bolsão dimensional embutido que guarda dez vezes o seu tamanho"
 },
 {
  "nome": "Ocular",
  "resumo": "coberta de olhos que piscam, deixa o portador mais atento"
 },
 {
  "nome": "Indecisa",
  "resumo": "role mais duas propriedades: ela troca entre as duas a cada dia"
 }
];

export const ARMAS_DESCRICAO = {
 "Açoite": "chicote curto de várias tiras com nós ou pontas de metal",
 "Adaga": "lâmina curta de dois gumes; fácil de esconder e boa de arremessar",
 "Adaga de Soco": "lâmina curta que sai entre os dedos, para golpear com o punho fechado",
 "Katar": "lâmina curta que sai entre os dedos, para golpear com o punho fechado",
 "Adaga Oposta": "adaga de guarda larga, usada na outra mão para aparar golpes",
 "Alabarda": "haste longa com lâmina de machado, ponta de lança e gancho",
 "Arcabuz": "arma de fogo longa e pesada, de pavio; demora a recarregar, mas fura armaduras",
 "Arco Curto": "pequeno e rápido; o preferido de caçadores e arqueiros montados",
 "Arco de Guerra": "grosso e duro de puxar; a sua flecha atravessa escudos",
 "Arco Longo": "da altura de quem atira; alcança mais longe que os outros",
 "Arpão": "lança farpada presa a uma corda; crava no alvo e o puxa de volta",
 "Azagaia": "lança leve e curta, feita para arremessar",
 "Bacamarte": "arma de fogo de boca larga, que espalha chumbo em quem estiver perto",
 "Baioneta": "mosquete com uma lâmina na ponta do cano; atira de longe e estoca de perto",
 "Balestra": "besta robusta, armada por catracas; quanto mais forte quem a usa, mais forte o disparo",
 "Bastão de Três Partes": "três bastões ligados por correntes; golpeia de onde não se espera",
 "Bazuca": "tubo apoiado no ombro que dispara foguetes; barulhenta e devastadora",
 "Besta de Repetição": "tem uma alavanca e um carregador; dispara vários virotes seguidos",
 "Besta Dupla": "dispara dois virotes antes de precisar recarregar",
 "Besta Leve": "fácil de usar e de carregar; arma-se com a mão",
 "Besta Pesada": "arma-se com manivela; lenta, mas o seu virote atravessa uma porta",
 "Bico de Corvo": "haste com martelo de um lado e um bico curvo do outro, para furar armaduras",
 "Boleadeira": "pesos presos por cordas, que se lançam para enrolar as pernas do alvo",
 "Bordão": "cajado de madeira resistente; apoio na estrada e arma no aperto",
 "Broquel": "pequeno escudo de punho, feito para aparar golpes",
 "Bumerangue": "madeira curva de arremesso; quando erra, volta para a mão",
 "Canhão Portátil": "um canhão pequeno o bastante para uma pessoa carregar, com muito esforço",
 "Cassetete": "bastão curto dos guardas; derruba mais do que mata",
 "Chakram": "anel de metal afiado por fora, feito para arremessar",
 "Chicote": "longa tira de couro trançado; alcança longe, enrola e desarma",
 "Cimitarra": "lâmina curva e larga, que corta fundo num só movimento",
 "Cinquedea": "punhal largo como cinco dedos, quase sempre muito enfeitado",
 "Clava": "um pedaço de madeira pesado; a arma mais simples que existe",
 "Clava Cravejada": "clava coberta de pregos ou pontas de ferro",
 "Corrente de Espinhos": "corrente com pontas nos elos; difícil de dominar, e pior de enfrentar",
 "Dardo e Corda": "dardo de metal na ponta de uma corda; gira, acerta de longe e volta",
 "Escudo Leve": "madeira ou metal preso ao antebraço; também serve para bater",
 "Escudo Pesado": "madeira reforçada com metal; também serve para bater, e com força",
 "Espada Bastarda": "maior que a longa e menor que a montante; usa-se com uma ou duas mãos",
 "Espada Canora": "lâmina com frestas, que canta ao ser brandida; nas mãos de um bardo, é também um instrumento",
 "Espada Curta": "lâmina curta e rápida, boa em corredores e lugares apertados",
 "Espada de Execução": "lâmina larga e sem ponta, feita para cortar cabeças",
 "Espada Longa": "a espada clássica dos cavaleiros; corta e estoca igualmente bem",
 "Estilingue": "forquilha com elástico, que atira pedrinhas; arma de crianças e caçadores",
 "Florete": "lâmina fina e flexível dos duelistas, feita para estocar",
 "Foice": "lâmina curva de colheita, num cabo curto",
 "Funda": "tira de couro que se gira para lançar pedras",
 "Gadanho": "foice enorme de cabo longo; a arma preferida da Coletora",
 "Gancho": "gancho de metal num cabo curto; prende, puxa e desarma",
 "Garrucha": "pistola curta de um ou dois canos, fácil de esconder",
 "Gládio": "espada curta e larga dos legionários, feita para estocar atrás do escudo",
 "Kanabo": "bastão enorme de madeira coberto de cravos de ferro; arma de oni",
 "Katana": "lâmina longa, curva e de um gume só; a alma de um samurai",
 "Khanjar": "punhal curvo, tão usado em cerimônias quanto em brigas",
 "Kopesh": "espada curva como uma foice, que engancha escudos e armas",
 "Lança": "haste de madeira com ponta de metal; barata, simples e eficiente",
 "Lança de Falange": "lança muito comprida, usada com escudo, ombro a ombro com os aliados",
 "Lança Montada": "lança pesada de cavaleiro, feita para a carga a galope",
 "Lança-Chamas": "cospe fogo líquido de um tanque preso às costas",
 "Maça": "cabo curto com uma cabeça de metal; amassa até armaduras",
 "Maça de Guerra": "maça grande e pesada, que se empunha com as duas mãos",
 "Maça-Estrela": "maça de cabeça redonda coberta de espinhos",
 "Machadinha": "machado pequeno; corta lenha, corta gente e pode ser arremessado",
 "Machado Anão": "lâmina larga num cabo curto e grosso; costuma passar de pai para filho",
 "Machado de Batalha": "machado de uma mão, equilibrado para a luta",
 "Machado de Guerra": "machado grande de duas mãos, que racha escudos",
 "Machado de Haste": "lâmina de machado na ponta de uma haste longa",
 "Machado de Lenha": "ferramenta de lenhador; serve quando não há nada melhor",
 "Machado Táurico": "machado enorme de duas lâminas, feito para a força dos minotauros",
 "Malho": "martelo gigante de madeira ou ferro, para derrubar portas e gente",
 "Mangual": "bola de ferro presa a um cabo por uma corrente; passa por cima do escudo",
 "Manopla": "luva de placas de metal, que faz do soco uma arma",
 "Marrão": "marreta de quebrar pedra, pesada demais para a maioria",
 "Marreta": "martelo grande de cabo longo, que se empunha com as duas mãos",
 "Martelo de Guerra": "cabeça pesada de metal, feita para amassar armaduras",
 "Martelo Longo": "martelo na ponta de uma haste; derruba cavaleiros da sela",
 "Martelo Meteoro": "peso de metal na ponta de uma corrente, que gira e esmaga de longe",
 "Montante": "espada gigante de duas mãos, quase da altura de quem a usa",
 "Mosquete": "arma de fogo longa dos soldados; acerta de longe, mas demora a recarregar",
 "Neko-te": "garras de ferro presas aos dedos; arma de espiões e assassinos",
 "Nunchaku": "dois bastões curtos ligados por uma corrente; rápido e imprevisível",
 "Picareta": "ferramenta de mineiro, de ponta que fura pedra e armadura",
 "Pique": "lança de vários metros, feita para deter cavalarias",
 "Pistola": "arma de fogo de uma mão; a companheira de piratas e duelistas",
 "Pistola-Punhal": "pistola com uma lâmina presa ao cano; atira e depois estoca",
 "Pistola-Tambor": "pistola de tambor giratório, que dá vários tiros sem recarregar",
 "Porrete": "bastão curto e grosso; arma de taverna, de guarda e de bandido",
 "Punhal": "lâmina fina e pontuda, que passa pelas frestas da armadura",
 "Punho de Macaco": "nó apertado em volta de uma bola de ferro, na ponta de uma corda; arma de marinheiro",
 "Rapieira": "espada longa e fina, de guarda trabalhada; elegante e mortal",
 "Rede": "rede com pesos nas bordas, para prender o alvo sem ferir",
 "Sabre Élfico": "lâmina longa, leve e curva, feita por mestres élficos",
 "Sai": "adaga de três pontas, que prende e quebra a lâmina do outro",
 "Shuriken": "estrela de metal afiada, que se arremessa às dúzias",
 "Soqueira": "anéis de metal que protegem os dedos e pesam o soco",
 "Tacape": "clava achatada de madeira dura, esculpida e pintada",
 "Tetsubo": "barra de ferro maciça coberta de cravos; mais pesada que um kanabo",
 "Tonfa": "bastão com um cabo lateral, que protege o antebraço e gira no golpe",
 "Traque": "arma de fogo leve, feita de sucata; pode se destruir quando erra o tiro",
 "Wakizashi": "a lâmina curta que acompanha a katana",
 "Zarabatana": "tubo comprido que sopra dardos, quase sempre envenenados"
};

export const NOTAVEIS = {
 "feituraArma": [
  {
   "nome": "Precisa",
   "resumo": "encontra os pontos vitais com mais facilidade"
  },
  {
   "nome": "Cruel",
   "resumo": "fere mais fundo"
  },
  {
   "nome": "Atroz",
   "resumo": "fere muito mais fundo; já inclui a Cruel e vale por duas rolagens"
  },
  {
   "nome": "Equilibrada",
   "resumo": "obedece a cada movimento"
  },
  {
   "nome": "Maciça",
   "resumo": "os golpes certeiros são devastadores"
  },
  {
   "nome": "Penetrante",
   "resumo": "atravessa proteções"
  },
  {
   "nome": "Farpada",
   "resumo": "a ferida não fecha"
  },
  {
   "nome": "Certeira",
   "resumo": "raramente erra"
  },
  {
   "nome": "Telescópica",
   "resumo": "tem uma mira que aumenta o alcance (só em armas à distância; nas outras, role de novo)"
  },
  {
   "nome": "Injetora",
   "resumo": "aplica um preparado alquímico ao ferir"
  },
  {
   "nome": "Pressurizada",
   "resumo": "possui um mecanismo pressurizado"
  },
  {
   "nome": "Luminosa",
   "resumo": "brilha como uma tocha"
  },
  {
   "nome": "Harmonizada",
   "resumo": "facilita a canalização de mana de quem a empunha"
  },
  {
   "nome": "Discreta",
   "resumo": "passa despercebida"
  },
  {
   "nome": "Cerimonial",
   "resumo": "ouro e gemas, feita para desfiles e rituais, não para a guerra"
  },
  {
   "nome": "Amaldiçoada",
   "resumo": "cobra um preço de quem a empunha"
  },
  {
   "nome": "Macabra",
   "resumo": "assusta quem a vê"
  },
  {
   "nome": "Quebrada",
   "resumo": "partida, mas ainda guarda o que era; consertá-la é outra aventura"
  },
  {
   "nome": "De material raro",
   "resumo": "role em Material"
  },
  {
   "nome": "Guarnecida",
   "resumo": "a guarda protege a mão e apara golpes (só em armas corpo a corpo; nas outras, role de novo)"
  }
 ],
 "feituraArmadura": [
  {
   "nome": "Sob medida",
   "resumo": "feita para um corpo só; já inclui a Ajustada e vale por duas rolagens"
  },
  {
   "nome": "Reforçada",
   "resumo": "pesada, e quase impenetrável"
  },
  {
   "nome": "Ajustada",
   "resumo": "incomoda menos que o normal"
  },
  {
   "nome": "Delicada",
   "resumo": "leve, e não atrapalha a agilidade (só em armaduras pesadas; nas outras, role de novo)"
  },
  {
   "nome": "Lustrosa",
   "resumo": "ofusca no primeiro instante da luta"
  },
  {
   "nome": "Espinhosa",
   "resumo": "fere quem agarra ou encosta"
  },
  {
   "nome": "Selada",
   "resumo": "protege do que não é aço (só em armaduras pesadas; nas outras, role de novo)"
  },
  {
   "nome": "Rúnica",
   "resumo": "resiste à magia"
  },
  {
   "nome": "Ligeira",
   "resumo": "veste-se num instante"
  },
  {
   "nome": "Injetora",
   "resumo": "aplica uma poção em quem a veste"
  },
  {
   "nome": "Ardilosa",
   "resumo": "tem mecanismos escondidos"
  },
  {
   "nome": "Prudente",
   "resumo": "salva quem a veste dos piores erros"
  },
  {
   "nome": "Inscrita",
   "resumo": "serve de símbolo sagrado"
  },
  {
   "nome": "Discreta",
   "resumo": "pode ser usada sob a roupa sem ser notada"
  },
  {
   "nome": "Cerimonial",
   "resumo": "ouro e gemas, feita para desfiles e rituais, não para a guerra"
  },
  {
   "nome": "Amaldiçoada",
   "resumo": "cobra um preço de quem a veste"
  },
  {
   "nome": "Macabra",
   "resumo": "assusta quem a vê"
  },
  {
   "nome": "Quebrada",
   "resumo": "rachada, mas ainda guarda o que era; consertá-la é outra aventura"
  },
  {
   "nome": "De material raro",
   "resumo": "role em Material"
  },
  {
   "nome": "Abafada",
   "resumo": "não range nem tilinta"
  }
 ],
 "feituraEscudo": [
  {
   "nome": "Sob medida",
   "resumo": "feito para um braço só; já inclui o Ajustado e vale por duas rolagens"
  },
  {
   "nome": "Reforçado",
   "resumo": "pesado, e quase impenetrável"
  },
  {
   "nome": "Ajustado",
   "resumo": "incomoda menos que o normal"
  },
  {
   "nome": "Balístico",
   "resumo": "dispara uma carga de munição"
  },
  {
   "nome": "Lustroso",
   "resumo": "ofusca no primeiro instante da luta"
  },
  {
   "nome": "Espinhoso",
   "resumo": "o golpe com ele fere mais fundo"
  },
  {
   "nome": "Estampado",
   "resumo": "o desenho engana os olhos e ajuda a fintar"
  },
  {
   "nome": "Rúnico",
   "resumo": "resiste à magia"
  },
  {
   "nome": "Retrátil",
   "resumo": "abre e fecha num instante"
  },
  {
   "nome": "Injetor",
   "resumo": "aplica um preparado alquímico em quem golpeia"
  },
  {
   "nome": "Ardiloso",
   "resumo": "tem mecanismos escondidos"
  },
  {
   "nome": "Prudente",
   "resumo": "salva quem o empunha dos piores erros"
  },
  {
   "nome": "Inscrito",
   "resumo": "serve de símbolo sagrado"
  },
  {
   "nome": "Discreto",
   "resumo": "passa por outro objeto"
  },
  {
   "nome": "Cerimonial",
   "resumo": "ouro e gemas, feito para desfiles e rituais, não para a guerra"
  },
  {
   "nome": "Amaldiçoado",
   "resumo": "cobra um preço de quem o empunha"
  },
  {
   "nome": "Macabro",
   "resumo": "assusta quem o vê"
  },
  {
   "nome": "Quebrado",
   "resumo": "rachado, mas ainda guarda o que era; consertá-lo é outra aventura"
  },
  {
   "nome": "De material raro",
   "resumo": "role em Material"
  },
  {
   "nome": "Abafado",
   "resumo": "não faz barulho quando leva um golpe"
  }
 ],
 "material": [
  {
   "nome": "Ferro Frio",
   "resumo": "forjado sem fogo; queima fadas e quebra encantos"
  },
  {
   "nome": "Adamante",
   "resumo": "escuro e denso; a arma bate mais forte, a armadura absorve golpes"
  },
  {
   "nome": "Mitral",
   "resumo": "prateado e leve; a arma acha os pontos vitais, a armadura quase não pesa"
  },
  {
   "nome": "Aço Damasco",
   "resumo": "receita secreta dos gnomos; a arma nunca perde o fio, a armadura nunca se parte"
  },
  {
   "nome": "Prata",
   "resumo": "repele espíritos e mortos-vivos"
  },
  {
   "nome": "Azougue",
   "resumo": "metal líquido e vivo; muda de forma a pedido do dono"
  },
  {
   "nome": "Obsidiana",
   "resumo": "negra e afiada como navalha, mas lasca fácil"
  },
  {
   "nome": "Vidro Alquímico",
   "resumo": "vidro forjado, cristalino mas duro quanto o aço"
  },
  {
   "nome": "Cavorita",
   "resumo": "mineral vindo do Éter Cósmico, capaz de dobrar a gravidade; a arma esmaga, a armadura flutua"
  },
  {
   "nome": "Metal Comum",
   "resumo": "trabalhado como nunca se viu",
   "links": [
    {
     "texto": "Metal",
     "wiki": "biblioteca/tabelas/metais-aleatorios.md"
    }
   ]
  },
  {
   "nome": "Magmarita",
   "resumo": "lava que endureceu sem apagar; a arma queima, a armadura protege do frio"
  },
  {
   "nome": "Gelo Eterno",
   "resumo": "nunca derrete; a arma gela, a armadura protege do fogo"
  },
  {
   "nome": "Vitríolo",
   "resumo": "cristal verde dos alquimistas; a arma corrói como ácido, a armadura resiste a ele"
  },
  {
   "nome": "Oricalco",
   "resumo": "rosa-dourado, conduz e guarda a eletricidade; a arma dá choques, a armadura protege dos raios"
  },
  {
   "nome": "Fulgurito",
   "resumo": "nascido de raios poderosos, guarda a força dos impactos; a arma a solta num estrondo, a armadura a engole"
  },
  {
   "nome": "Ferro Estelar",
   "resumo": "guarda o brilho das estrelas; a arma fere com luz, a armadura brilha no escuro"
  },
  {
   "nome": "Prata Negra",
   "resumo": "prata manchada de sangue antigo; a arma fere com trevas, a armadura some na escuridão"
  },
  {
   "nome": "Almagema",
   "resumo": "fragmentos de alma vindos do Além cristalizados; a arma fere a mente, a armadura protege os pensamentos"
  },
  {
   "nome": "Aetério",
   "resumo": "mana sólida; a arma fere com pura essência, a armadura resiste a ela"
  },
  {
   "nome": "Flogisto",
   "resumo": "um construto de pura energia condensada; não tem peso e atravessa metal"
  },
  {
   "nome": "Osso de Dragão",
   "resumo": "fere com o elemento do dragão (só em armas; nas outras peças, role de novo)"
  },
  {
   "nome": "Escamas de Dragão",
   "resumo": "protegem do elemento do dragão (só em armaduras e escudos; em armas, role de novo)"
  },
  {
   "nome": "Chifre de Monstro",
   "resumo": "fura o que nenhuma lâmina fura (só em armas; nas outras peças, role de novo)"
  },
  {
   "nome": "Marfim Monstruoso",
   "resumo": "presas de uma fera, entalhadas com as suas caçadas; assusta os animais"
  },
  {
   "nome": "Chifre de Unicórnio",
   "resumo": "purifica venenos e maldições"
  },
  {
   "nome": "Couraça de Bulette",
   "resumo": "cava a terra como se fosse areia, e o ácido não a corrói"
  },
  {
   "nome": "Couraça de Kaiju",
   "resumo": "a arma vence qualquer resistência, a armadura aguenta o que derrubaria uma torre"
  },
  {
   "nome": "Âmbar Feérico",
   "resumo": "seiva cristalizada de árvores mágicas, como Yarandah, a Árvore Mãe; a arma não mata, adormece; a armadura cura aos poucos quem a veste"
  },
  {
   "nome": "Madrepérola",
   "resumo": "move-se debaixo d'água como se fosse no ar"
  },
  {
   "nome": "Pau-Ferro",
   "resumo": "leve como madeira, duro como aço"
  }
 ],
 "encantoArma": [
  {
   "nome": "Ameaçadora",
   "resumo": "encontra os pontos fracos com uma facilidade assustadora"
  },
  {
   "nome": "Anticriatura",
   "resumo": "feita para ferir um tipo de criatura (role em Ameaças)",
   "links": [
    {
     "texto": "Ameaças",
     "wiki": "biblioteca/tabelas/aventuras/ameacas.md"
    }
   ]
  },
  {
   "nome": "Arremessável",
   "resumo": "pode ser lançada, mesmo que não tenha sido feita para isso, e volta para a mão do dono"
  },
  {
   "nome": "Assassina",
   "resumo": "mais letal contra quem não a vê chegar"
  },
  {
   "nome": "Caçadora",
   "resumo": "encontra o alvo mesmo na névoa, no escuro ou atrás de cobertura"
  },
  {
   "nome": "Congelante",
   "resumo": "cobre de gelo o que atinge"
  },
  {
   "nome": "Conjuradora",
   "resumo": "guarda um feitiço para ser solto depois"
  },
  {
   "nome": "Corrosiva",
   "resumo": "pinga ácido e corrói o que toca"
  },
  {
   "nome": "Dançarina",
   "resumo": "luta sozinha, flutuando ao lado do dono"
  },
  {
   "nome": "Defensora",
   "resumo": "protege quem a empunha tanto quanto um escudo"
  },
  {
   "nome": "Destruidora",
   "resumo": "despedaça constructos, golens e engenhocas"
  },
  {
   "nome": "Dilacerante",
   "resumo": "os golpes certeiros rasgam até o osso"
  },
  {
   "nome": "Drenante",
   "resumo": "rouba a força de quem fere"
  },
  {
   "nome": "Elétrica",
   "resumo": "solta faíscas e choques"
  },
  {
   "nome": "Excruciante",
   "resumo": "deixa quem é ferido fraco e trêmulo"
  },
  {
   "nome": "Flamejante",
   "resumo": "arde em chamas que não queimam o dono"
  },
  {
   "nome": "Formidável",
   "resumo": "simplesmente melhor que qualquer outra do seu tipo"
  },
  {
   "nome": "Lancinante",
   "resumo": "um golpe certeiro dela pode acabar com uma luta; já inclui a Dilacerante e vale por dois encantos"
  },
  {
   "nome": "Magnífica",
   "resumo": "uma das melhores armas do mundo; já inclui a Formidável e vale por dois encantos"
  },
  {
   "nome": "Piedosa",
   "resumo": "derruba sem matar"
  },
  {
   "nome": "Profana",
   "resumo": "fere com mais força quem serve à luz"
  },
  {
   "nome": "Sagrada",
   "resumo": "fere com mais força quem serve às trevas"
  },
  {
   "nome": "Sanguinária",
   "resumo": "as feridas que abre não param de sangrar"
  },
  {
   "nome": "Rompante",
   "resumo": "atordoa com um estrondo"
  },
  {
   "nome": "Tumular",
   "resumo": "carrega o frio das trevas e da morte"
  },
  {
   "nome": "Veloz",
   "resumo": "rápida demais para os olhos, golpeia duas vezes"
  },
  {
   "nome": "Venenosa",
   "resumo": "envenena quem fere"
  },
  {
   "nome": "Condutora",
   "resumo": "conduz a magia de quem a empunha"
  },
  {
   "nome": "Energética",
   "resumo": "a parte que fere é pura energia, e atravessa quase tudo; já inclui a Formidável e vale por dois encantos"
  },
  {
   "nome": "Alvorada",
   "resumo": "arde com a luz do amanhecer"
  },
  {
   "nome": "Magicida",
   "resumo": "enfraquece a magia de quem fere"
  },
  {
   "nome": "Nebulosa",
   "resumo": "envolve o dono em névoa a cada golpe certeiro"
  },
  {
   "nome": "Cantante",
   "resumo": "canta durante a luta e inspira os aliados"
  },
  {
   "nome": "Ciclônica",
   "resumo": "solta rajadas de vento que empurram"
  },
  {
   "nome": "Crescente",
   "resumo": "cresce de tamanho e de alcance quando o dono quer"
  },
  {
   "nome": "Cristalina",
   "resumo": "brilha como cristal e ofusca"
  },
  {
   "nome": "Cronal",
   "resumo": "às vezes o golpe acontece duas vezes, e vale o melhor"
  },
  {
   "nome": "Cuidadora",
   "resumo": "quando erra, protege quem a empunha"
  },
  {
   "nome": "Espreitadora",
   "resumo": "pega o alvo desprevenido"
  },
  {
   "nome": "Frenética",
   "resumo": "fica mais forte a cada golpe certo"
  },
  {
   "nome": "Gárgula",
   "resumo": "chama uma gárgula de pedra para lutar ao lado do dono"
  },
  {
   "nome": "Horrenda",
   "resumo": "exala uma aura de medo"
  },
  {
   "nome": "Infestada",
   "resumo": "solta um enxame de insetos"
  },
  {
   "nome": "Manáfaga",
   "resumo": "rouba a mana de quem fere"
  },
  {
   "nome": "Indignada",
   "resumo": "depois de errar, acerta com mais vontade"
  },
  {
   "nome": "Rebote",
   "resumo": "cada erro acumula força, e o acerto a solta de uma vez"
  },
  {
   "nome": "Reflexiva",
   "resumo": "devolve a magia lançada contra o dono"
  },
  {
   "nome": "Ressonante",
   "resumo": "solta uma onda de choque na mente dos inimigos"
  },
  {
   "nome": "Sepulcral",
   "resumo": "as feridas que abre não se curam tão cedo"
  },
  {
   "nome": "Sombria",
   "resumo": "esconde o dono e chama a escuridão"
  },
  {
   "nome": "Vampírica",
   "resumo": "bebe a vida de quem fere e a dá ao dono"
  },
  {
   "nome": "Polivalente",
   "resumo": "tem um mecanismo que muda a sua forma: uma lâmina que vira lança, um bastão que dispara"
  },
  {
   "nome": "Viva",
   "resumo": "respira, cresce e se cura sozinha, como um ser vivo"
  },
  {
   "nome": "Vingadora",
   "resumo": "fere com mais força quem feriu os aliados do dono"
  },
  {
   "nome": "Banidora",
   "resumo": "fere criaturas de outros planos e pode mandá-las de volta"
  },
  {
   "nome": "Silenciosa",
   "resumo": "não faz som algum, nem ao ferir"
  },
  {
   "nome": "Pesadelo",
   "resumo": "quem é ferido por ela sonha com ela por muitas noites"
  },
  {
   "nome": "Juramentada",
   "resumo": "mais certeira para quem segue um código de conduta, mais pesada para quem não segue"
  },
  {
   "nome": "Totêmica",
   "resumo": "invoca um aliado animal poderoso"
  },
  {
   "nome": "Vorpal",
   "resumo": "pode atravessar qualquer oponente em apenas um corte (só em armas de corte de lâmina longa; nas outras, role de novo)"
  }
 ],
 "encantoArmadura": [
  {
   "nome": "Abascanta",
   "resumo": "resiste à magia"
  },
  {
   "nome": "Abençoada",
   "resumo": "protege das trevas"
  },
  {
   "nome": "Acrobática",
   "resumo": "quem a veste salta e rola como um acrobata"
  },
  {
   "nome": "Alada",
   "resumo": "permite voar"
  },
  {
   "nome": "Assustadora",
   "resumo": "espalha medo em quem se aproxima"
  },
  {
   "nome": "Defensora",
   "resumo": "protege mais do que uma peça comum"
  },
  {
   "nome": "Escorregadia",
   "resumo": "é quase impossível agarrar quem a veste"
  },
  {
   "nome": "Fantasmagórica",
   "resumo": "envolve quem a veste num manto de sombras"
  },
  {
   "nome": "Fortificada",
   "resumo": "desvia os golpes que seriam fatais"
  },
  {
   "nome": "Guardiã",
   "resumo": "protege como poucas no mundo; já inclui a Defensora e vale por dois encantos"
  },
  {
   "nome": "Hipnótica",
   "resumo": "prende o olhar de quem a encara"
  },
  {
   "nome": "Ilusória",
   "resumo": "muda de aparência quando o dono quer"
  },
  {
   "nome": "Invulnerável",
   "resumo": "ignora golpes que deveriam ferir"
  },
  {
   "nome": "Inabalável",
   "resumo": "protege o corpo e a mente"
  },
  {
   "nome": "Refletora",
   "resumo": "devolve a magia lançada contra quem a veste"
  },
  {
   "nome": "Reluzente",
   "resumo": "cega quem olha diretamente"
  },
  {
   "nome": "Sombria",
   "resumo": "quem a veste se move sem ser notado"
  },
  {
   "nome": "Zelosa",
   "resumo": "atrai os golpes destinados aos aliados"
  },
  {
   "nome": "Sulfúrica",
   "resumo": "protege do fogo e do ácido, e fere quem a toca"
  },
  {
   "nome": "Aracnídea",
   "resumo": "deixa quem a veste escalar qualquer parede"
  },
  {
   "nome": "Anuladora",
   "resumo": "desfaz a magia que a toca"
  },
  {
   "nome": "Arbórea",
   "resumo": "protege da magia divina e fala com as plantas"
  },
  {
   "nome": "Astuta",
   "resumo": "vê o escondido e o invisível"
  },
  {
   "nome": "Densa",
   "resumo": "deixa o ar pesado ao redor, e os inimigos lentos"
  },
  {
   "nome": "Égide",
   "resumo": "protege de flechas, balas e projéteis"
  },
  {
   "nome": "Enraizada",
   "resumo": "cria raízes no chão, e nada a arranca dali"
  },
  {
   "nome": "Estígia",
   "resumo": "segura quem a veste à beira da morte"
  },
  {
   "nome": "Etérea",
   "resumo": "deixa quem a veste atravessar paredes"
  },
  {
   "nome": "Geomântica",
   "resumo": "tem a firmeza da pedra e comanda a terra"
  },
  {
   "nome": "Opaca",
   "resumo": "sem cor nem brilho; abranda o fogo, o frio, o ácido e os raios"
  },
  {
   "nome": "Luminescente",
   "resumo": "brilha quando o dono quer"
  },
  {
   "nome": "Prístina",
   "resumo": "protege de doenças, venenos e da morte em vida"
  },
  {
   "nome": "Purificadora",
   "resumo": "protege do medo e do controle da mente"
  },
  {
   "nome": "Reanimadora",
   "resumo": "cura quem a veste"
  },
  {
   "nome": "Replicante",
   "resumo": "devolve parte do golpe a quem atacou"
  },
  {
   "nome": "Resiliente",
   "resumo": "protege da paralisia e da pedra"
  },
  {
   "nome": "Vórtice",
   "resumo": "puxa os inimigos para perto"
  },
  {
   "nome": "Elemental",
   "resumo": "protege de um tipo de dano",
   "links": [
    {
     "texto": "tipo de dano",
     "wiki": "biblioteca/tabelas/tipos-de-dano.md"
    }
   ]
  },
  {
   "nome": "Esmérica",
   "resumo": "verde e cravejada de esmeraldas; protege de venenos quem a veste e os aliados por perto"
  },
  {
   "nome": "Viva",
   "resumo": "respira, cresce e se cura sozinha, como um ser vivo"
  }
 ],
 "encantoEscudo": [
  {
   "nome": "Animado",
   "resumo": "se defende sozinho, flutuando ao lado do dono"
  },
  {
   "nome": "Esmagador",
   "resumo": "golpeia com a força de uma maça"
  },
  {
   "nome": "Peçonhento",
   "resumo": "envenena quem acerta"
  },
  {
   "nome": "Sentinela",
   "resumo": "cria um espírito guardião que protege o portador"
  },
  {
   "nome": "Refletor",
   "resumo": "devolve a magia lançada contra o dono"
  },
  {
   "nome": "Égide",
   "resumo": "para flechas, balas e projéteis"
  },
  {
   "nome": "Reluzente",
   "resumo": "cega quem olha diretamente"
  },
  {
   "nome": "Assustador",
   "resumo": "traz um rosto que apavora quem o encara"
  },
  {
   "nome": "Guardião",
   "resumo": "protege como poucos no mundo; já inclui o Defensor e vale por dois encantos"
  },
  {
   "nome": "Defensor",
   "resumo": "protege mais do que um escudo comum"
  },
  {
   "nome": "Fortificado",
   "resumo": "desvia os golpes que seriam fatais"
  },
  {
   "nome": "Zeloso",
   "resumo": "atrai os golpes destinados aos aliados"
  },
  {
   "nome": "Vórtice",
   "resumo": "puxa os inimigos para perto"
  },
  {
   "nome": "Enraizado",
   "resumo": "cria raízes no chão, e nada o arranca dali"
  },
  {
   "nome": "Anulador",
   "resumo": "desfaz a magia que o toca"
  },
  {
   "nome": "Elemental",
   "resumo": "protege de um tipo de dano",
   "links": [
    {
     "texto": "tipo de dano",
     "wiki": "biblioteca/tabelas/tipos-de-dano.md"
    }
   ]
  },
  {
   "nome": "Abençoado",
   "resumo": "protege das trevas"
  },
  {
   "nome": "Gárgula",
   "resumo": "o rosto gravado nele ganha vida e morde"
  },
  {
   "nome": "Muralha",
   "resumo": "ergue um enorme muro de energia que dá cobertura aos aliados"
  },
  {
   "nome": "Espelho",
   "resumo": "mostra o que está atrás de quem o empunha"
  }
 ],
 "naoCombina": [
  [
   "arma",
   "Discreta",
   "Cerimonial"
  ],
  [
   "arma",
   "Discreta",
   "Luminosa"
  ],
  [
   "arma",
   "Discreta",
   "Macabra"
  ],
  [
   "arma",
   "Discreta",
   "Alvorada"
  ],
  [
   "arma",
   "Discreta",
   "Cantante"
  ],
  [
   "arma",
   "Discreta",
   "Cristalina"
  ],
  [
   "arma",
   "Discreta",
   "Horrenda"
  ],
  [
   "arma",
   "Amaldiçoada",
   "Sagrada"
  ],
  [
   "arma",
   "Amaldiçoada",
   "Chifre de Unicórnio"
  ],
  [
   "arma",
   "Sagrada",
   "Profana"
  ],
  [
   "arma",
   "Sagrada",
   "Tumular"
  ],
  [
   "arma",
   "Sagrada",
   "Prata Negra"
  ],
  [
   "arma",
   "Alvorada",
   "Profana"
  ],
  [
   "arma",
   "Alvorada",
   "Sombria"
  ],
  [
   "arma",
   "Alvorada",
   "Tumular"
  ],
  [
   "arma",
   "Alvorada",
   "Prata Negra"
  ],
  [
   "arma",
   "Sombria",
   "Luminosa"
  ],
  [
   "arma",
   "Sombria",
   "Cristalina"
  ],
  [
   "arma",
   "Sombria",
   "Ferro Estelar"
  ],
  [
   "arma",
   "Flamejante",
   "Congelante"
  ],
  [
   "arma",
   "Flamejante",
   "Gelo Eterno"
  ],
  [
   "arma",
   "Congelante",
   "Magmarita"
  ],
  [
   "arma",
   "Silenciosa",
   "Cantante"
  ],
  [
   "arma",
   "Silenciosa",
   "Rompante"
  ],
  [
   "arma",
   "Piedosa",
   "Assassina"
  ],
  [
   "arma",
   "Piedosa",
   "Lancinante"
  ],
  [
   "arma",
   "Piedosa",
   "Sanguinária"
  ],
  [
   "arma",
   "Piedosa",
   "Sepulcral"
  ],
  [
   "arma",
   "Piedosa",
   "Vorpal"
  ],
  [
   "arma",
   "Âmbar Feérico",
   "Assassina"
  ],
  [
   "arma",
   "Âmbar Feérico",
   "Lancinante"
  ],
  [
   "arma",
   "Âmbar Feérico",
   "Sanguinária"
  ],
  [
   "arma",
   "Âmbar Feérico",
   "Vorpal"
  ],
  [
   "arma",
   "Maciça",
   "Flogisto"
  ],
  [
   "armadura",
   "Discreta",
   "Cerimonial"
  ],
  [
   "armadura",
   "Discreta",
   "Espinhosa"
  ],
  [
   "armadura",
   "Discreta",
   "Lustrosa"
  ],
  [
   "armadura",
   "Discreta",
   "Macabra"
  ],
  [
   "armadura",
   "Discreta",
   "Reforçada"
  ],
  [
   "armadura",
   "Discreta",
   "Assustadora"
  ],
  [
   "armadura",
   "Discreta",
   "Hipnótica"
  ],
  [
   "armadura",
   "Discreta",
   "Reluzente"
  ],
  [
   "armadura",
   "Discreta",
   "Sulfúrica"
  ],
  [
   "armadura",
   "Reforçada",
   "Delicada"
  ],
  [
   "armadura",
   "Amaldiçoada",
   "Abençoada"
  ],
  [
   "armadura",
   "Amaldiçoada",
   "Chifre de Unicórnio"
  ],
  [
   "armadura",
   "Abençoada",
   "Fantasmagórica"
  ],
  [
   "armadura",
   "Abençoada",
   "Prata Negra"
  ],
  [
   "armadura",
   "Opaca",
   "Cerimonial"
  ],
  [
   "armadura",
   "Opaca",
   "Lustrosa"
  ],
  [
   "armadura",
   "Opaca",
   "Esmérica"
  ],
  [
   "armadura",
   "Opaca",
   "Luminescente"
  ],
  [
   "armadura",
   "Opaca",
   "Reluzente"
  ],
  [
   "armadura",
   "Sombria",
   "Lustrosa"
  ],
  [
   "armadura",
   "Sombria",
   "Reluzente"
  ],
  [
   "armadura",
   "Sombria",
   "Zelosa"
  ],
  [
   "armadura",
   "Sombria",
   "Ferro Estelar"
  ],
  [
   "armadura",
   "Fantasmagórica",
   "Lustrosa"
  ],
  [
   "armadura",
   "Fantasmagórica",
   "Reluzente"
  ],
  [
   "armadura",
   "Fantasmagórica",
   "Ferro Estelar"
  ],
  [
   "armadura",
   "Enraizada",
   "Acrobática"
  ],
  [
   "armadura",
   "Enraizada",
   "Alada"
  ],
  [
   "escudo",
   "Discreto",
   "Cerimonial"
  ],
  [
   "escudo",
   "Discreto",
   "Espinhoso"
  ],
  [
   "escudo",
   "Discreto",
   "Lustroso"
  ],
  [
   "escudo",
   "Discreto",
   "Macabro"
  ],
  [
   "escudo",
   "Discreto",
   "Reforçado"
  ],
  [
   "escudo",
   "Discreto",
   "Assustador"
  ],
  [
   "escudo",
   "Discreto",
   "Reluzente"
  ],
  [
   "escudo",
   "Amaldiçoado",
   "Abençoado"
  ],
  [
   "escudo",
   "Amaldiçoado",
   "Chifre de Unicórnio"
  ],
  [
   "escudo",
   "Abençoado",
   "Prata Negra"
  ],
  [
   "escudo",
   "Enraizado",
   "Animado"
  ]
 ]
};

