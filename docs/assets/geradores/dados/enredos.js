// Como cada enredo monta as suas peças, seguindo a linha "Peças" de cada seção da nota Enredos.
// O texto das tabelas vem de dados/aventuras.js (gerado do vault); isto aqui é escrito à mão.
//
// Cada peça: { papel, tabela, ... }
//   tabela: 'elenco' | 'ameacas' | 'locais' | 'objetos' | 'eventos'
//   lado (elenco): 'favor' | 'contra'; sem lado, sorteia entre os dois
//   papeis (elenco): papéis possíveis em vez do 1d12 (ex.: ['Protegido'])
//   vezes: quantas peças iguais (número ou dado, ex.: '1d4', '1d3+1')
//   escolha: lista de peças; sorteia uma (o "role 1d3" ou o "X ou Y" das notas)
//   duplo (locais): rola dois locais e junta os dois
//   recusa (elenco): chance de "não querer ser salvo" (Resgate)
//   faccao (ameacas): sempre cria uma facção para a ameaça
//   seGancho: só entra se o gancho sorteado for um destes
// Enredos com dois caminhos (quem caça e quem foge, ataque ou desastre, julgamento)
// têm `variantes`; sorteia uma, com a mesma chance.

const elenco = (papel, extra = {}) => ({ papel, tabela: 'elenco', ...extra });
const ameaca = (papel, extra = {}) => ({ papel, tabela: 'ameacas', ...extra });
const local = (papel, extra = {}) => ({ papel, tabela: 'locais', ...extra });
const objeto = (papel, extra = {}) => ({ papel, tabela: 'objetos', ...extra });
const evento = (papel, extra = {}) => ({ papel, tabela: 'eventos', ...extra });
const escolha = (papel, opcoes, extra = {}) => ({ papel, escolha: opcoes, ...extra });

// Pista de Mistério, Julgamento e Caçada: 1 Elenco, 2 Objetos, 3 Locais.
const pista = (papel, [quem, prova, onde]) =>
  escolha(papel, [elenco(quem), objeto(prova), local(onde)]);

export const ESTRUTURAS = {
  1: {
    pecas: [
      elenco('Quem contrata', { lado: 'favor' }),
      elenco('O vilão', { lado: 'contra' }),
      ameaca('Os capangas do vilão'),
      local('Onde o grupo investiga'),
      local('Onde está o vilão'),
      objeto('A recompensa, ou algo que ajuda contra o vilão')
    ]
  },
  2: {
    pecas: [
      escolha('O motivo da viagem', [
        elenco('Quem se escolta', { lado: 'favor' }),
        objeto('O que se leva ou se busca'),
        evento('O que se precisa resolver no destino')
      ]),
      local('Primeiro trecho do caminho'),
      escolha('Encontro no primeiro trecho', [elenco('Encontro no primeiro trecho'), ameaca('Encontro no primeiro trecho'), evento('Encontro no primeiro trecho')]),
      local('Segundo trecho do caminho'),
      escolha('Encontro no segundo trecho', [elenco('Encontro no segundo trecho'), ameaca('Encontro no segundo trecho'), evento('Encontro no segundo trecho')]),
      local('O destino'),
      escolha('Encontro na chegada', [elenco('Encontro na chegada'), ameaca('Encontro na chegada'), evento('Encontro na chegada')])
    ]
  },
  3: {
    pecas: [
      escolha('O que será resgatado', [
        elenco('Quem será resgatado', { papeis: ['Protegido'], lado: 'favor', recusa: 1 / 6 }),
        objeto('O que será resgatado')
      ]),
      local('O caminho'),
      local('O cativeiro'),
      ameaca('Quem guarda o cativeiro'),
      evento('O que complica a volta')
    ]
  },
  4: {
    variantes: [
      {
        nome: 'O grupo é o caçador',
        pecas: [
          escolha('A presa', [elenco('A presa', { lado: 'contra' }), ameaca('A presa')]),
          escolha('O motivo', [objeto('O que a presa carrega'), evento('O que a presa causou, ou pode resolver')]),
          local('Primeiro trecho da perseguição'),
          local('Segundo trecho da perseguição'),
          local('Último trecho: se a presa sair dele, está a salvo'),
          elenco('Gente pelo caminho', { vezes: 2 })
        ]
      },
      {
        nome: 'O grupo é a presa',
        pecas: [
          escolha('O caçador', [elenco('O caçador', { lado: 'contra' }), ameaca('O caçador')]),
          escolha('O motivo', [objeto('O que o grupo carrega'), evento('O que o grupo causou, ou pode resolver')]),
          local('Primeiro trecho da fuga'),
          local('Segundo trecho da fuga'),
          local('Último trecho: se o grupo sair dele, está a salvo'),
          elenco('Gente pelo caminho', { vezes: 2 })
        ]
      }
    ]
  },
  5: {
    // 1d3+1 facções, cada uma com um líder e uma força
    faccoes: '1d3+1',
    pecas: [
      escolha('O que está em disputa', [local('O que está em disputa'), objeto('O que está em disputa')]),
      local('Onde o conflito vai estourar')
    ],
    porFaccao: (n) => [
      elenco(`Líder da facção ${n}`),
      ameaca(`A força da facção ${n}`, { faccao: true })
    ]
  },
  6: {
    variantes: [
      {
        nome: 'Encontro',
        pecas: [
          escolha('O que está em jogo', [
            elenco('Quem é preciso inocentar ou conquistar'),
            objeto('O que é preciso conseguir'),
            evento('O problema contra o qual se reúne apoio')
          ]),
          elenco('Quem se opõe ao grupo', { lado: 'contra', vezes: '1d4' }),
          local('O terreno neutro onde todos se encontram')
        ]
      },
      {
        nome: 'Julgamento',
        pecas: [
          elenco('O acusado'),
          elenco('Quem acusa'),
          elenco('Quem julga'),
          evento('O fato em julgamento'),
          pista('Prova', ['Uma testemunha', 'Uma prova', 'Onde o fato aconteceu']),
          pista('Prova', ['Uma testemunha', 'Uma prova', 'Onde o fato aconteceu']),
          pista('Prova', ['Uma testemunha', 'Uma prova', 'Onde o fato aconteceu'])
        ]
      }
    ]
  },
  7: {
    pecas: [
      escolha('O mistério', [elenco('A vítima', { lado: 'favor' }), objeto('O que sumiu'), evento('O que aconteceu')]),
      elenco('O culpado (em segredo)', { lado: 'contra', segredo: true }),
      ameaca('Quem protege o culpado'),
      pista('Pista', ['Uma testemunha', 'Uma prova', 'Um lugar com indícios']),
      pista('Pista', ['Uma testemunha', 'Uma prova', 'Um lugar com indícios']),
      pista('Pista', ['Uma testemunha', 'Uma prova', 'Um lugar com indícios']),
      pista('Pista', ['Uma testemunha', 'Uma prova', 'Um lugar com indícios'])
    ]
  },
  8: {
    pecas: [
      escolha('O alvo', [objeto('O alvo'), elenco('O alvo: uma pessoa, ou quem guarda um segredo')]),
      local('Onde o alvo está'),
      elenco('O dono do alvo', { lado: 'contra' }),
      elenco('Um contato de dentro', { lado: 'favor' }),
      ameaca('A segurança'),
      evento('O que desanda o plano')
    ]
  },
  9: {
    variantes: [
      {
        nome: 'Ataque',
        pecas: [
          ameaca('O perigo: um ataque'),
          local('O que precisa resistir'),
          elenco('Quem depende do lugar', { papeis: ['Protegido', 'Autoridade'], lado: 'favor' }),
          objeto('Um recurso que pode virar o jogo'),
          evento('A complicação, no meio da resistência')
        ]
      },
      {
        nome: 'Desastre',
        pecas: [
          evento('O perigo: um desastre'),
          local('O que precisa resistir'),
          elenco('Quem depende do lugar', { papeis: ['Protegido', 'Autoridade'], lado: 'favor' }),
          objeto('Um recurso que pode virar o jogo'),
          ameaca('A complicação: o que o desastre trouxe, ou quem se aproveita dele')
        ]
      }
    ]
  },
  10: {
    pecas: [
      local('O lugar', { duplo: true }),
      objeto('O que há de valioso lá'),
      ameaca('O que vive lá'),
      elenco('Quem busca a mesma coisa', { papeis: ['Rival'] }),
      evento('O que acontece lá')
    ]
  },
  11: {
    pecas: [
      elenco('Rival que compete limpo', { papeis: ['Rival', 'Aliado'] }),
      elenco('Outro rival', { vezes: '1d4-1' }),
      local('A arena, o percurso ou o lugar da caça'),
      objeto('O prêmio'),
      evento('O que bagunça a disputa')
    ]
  },
  12: {
    pecas: [
      escolha('A obra', [objeto('A obra: algo a construir ou forjar'), evento('A obra: algo que precisa acontecer')]),
      elenco('Quem encomenda', { lado: 'favor' }),
      local('Onde estão os materiais ou a ajuda que falta', { vezes: 2 }),
      ameaca('Quem quer impedir a obra')
    ]
  },
  13: {
    pecas: [
      local('O lugar tomado'),
      ameaca('O que ocupa o lugar'),
      ameaca('A fonte: o que mantém a ocupação viva'),
      elenco('Quem quer o lugar de volta', { lado: 'favor' }),
      objeto('A chave do problema: o que sela, bane ou atrai a ameaça')
    ]
  },
  14: {
    pecas: [
      local('A prisão'),
      elenco('O carcereiro', { lado: 'contra' }),
      elenco('Alguém lá dentro', { lado: 'favor' }),
      ameaca('Quem vigia a saída'),
      objeto('O que o grupo precisa para sair'),
      evento('A brecha: quando a fuga fica possível')
    ]
  },
  15: {
    pecas: [
      escolha('O alvo', [elenco('O alvo'), ameaca('O alvo')]),
      pista('Pista', ['Quem sabe algo sobre o alvo', 'O que revela uma força ou fraqueza dele', 'Por onde ele passou']),
      pista('Pista', ['Quem sabe algo sobre o alvo', 'O que revela uma força ou fraqueza dele', 'Por onde ele passou']),
      pista('Pista', ['Quem sabe algo sobre o alvo', 'O que revela uma força ou fraqueza dele', 'Por onde ele passou']),
      local('O território onde ele se esconde'),
      escolha('Outros atrás do alvo, ou quem o protege', [elenco('Outros atrás do alvo, ou quem o protege'), ameaca('Outros atrás do alvo, ou quem o protege')], { vezes: '1d3' }),
      local('O destino do alvo', { seGancho: ['Deslocado'] })
    ]
  },
  16: {
    pecas: [
      elenco('O desafiante', { lado: 'contra' }),
      elenco('Quem testemunha ou julga o duelo'),
      objeto('O que pode virar o jogo'),
      local('Onde o grupo se prepara'),
      local('O campo do duelo'),
      ameaca('Quem quer garantir o resultado na trapaça')
    ]
  }
};
