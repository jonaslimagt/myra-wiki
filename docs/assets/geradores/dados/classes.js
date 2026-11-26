// Classes e arquétipos.
// - wiki: caminho da nota na Wiki (a partir de docs/), com âncora opcional.
// - equipment: conjunto de padrões de equipamento (veja dados/equipamentos.js).
//   Um arquétipo com equipment próprio usa esse conjunto no lugar do da classe.
// - attributes: atributos preferidos do arquétipo. O gerador sorteia o foco com peso 3 para eles.
// A chave e o id da classe não devem mudar: o histórico salvo no navegador usa esses ids.

export const CLASSES = {
  arcanista: {
    id: 'arcanista',
    name: 'Arcanista',
    wiki: 'biblioteca/classes/arcanista/arcanista.md',
    equipment: 'arcanista',
    archetypes: [
      { name: 'Bruxo', attributes: ['inteligência', 'destreza'] },
      { name: 'Feiticeiro', attributes: ['carisma', 'constituição'] },
      { name: 'Invocador', attributes: ['inteligência', 'constituição'] },
      { name: 'Mago', attributes: ['inteligência', 'sabedoria'] },
      { name: 'Pactuado', attributes: ['carisma', 'constituição'] }
    ]
  },
  'artífice': {
    id: 'artífice',
    name: 'Artífice',
    wiki: 'biblioteca/classes/artifice/artifice.md',
    equipment: 'artifice',
    archetypes: [
      { name: 'Alquimista', attributes: ['inteligência', 'sabedoria'], equipment: 'alquimista' },
      { name: 'Canhoneiro', attributes: ['inteligência', 'destreza'], equipment: 'canhoneiro' },
      { name: 'Engenheiro', attributes: ['inteligência', 'constituição'] },
      { name: 'Ferreiro de Batalha', attributes: ['inteligência', 'força', 'constituição'] },
      { name: 'Médico', attributes: ['inteligência', 'sabedoria'], equipment: 'medico' },
      { name: 'Piloto', attributes: ['inteligência', 'destreza', 'constituição'] }
    ]
  },
  atirador: {
    id: 'atirador',
    name: 'Atirador',
    wiki: 'biblioteca/classes/atirador/atirador.md',
    equipment: 'atirador',
    archetypes: [
      { name: 'Bucaneiro', attributes: ['destreza', 'força', 'carisma'] },
      {
        name: 'Franco-Atirador',
        attributes: ['destreza', 'sabedoria'],
        equipment: 'franco-atirador'
      },
      {
        name: 'Magiatirador',
        attributes: ['destreza', 'inteligência', 'carisma'],
        equipment: 'magiatirador'
      },
      { name: 'Mosqueteiro', attributes: ['destreza', 'carisma'], equipment: 'mosqueteiro' },
      { name: 'Pistoleiro', attributes: ['destreza', 'sabedoria'] }
    ]
  },
  'bárbaro': {
    id: 'bárbaro',
    name: 'Bárbaro',
    wiki: 'biblioteca/classes/barbaro/barbaro.md',
    equipment: 'barbaro',
    archetypes: [
      { name: 'Abominação', attributes: ['força', 'constituição'] },
      { name: 'Berserker', attributes: ['força', 'constituição'] },
      { name: 'Colosso', attributes: ['força', 'constituição'] },
      { name: 'Conquistador', attributes: ['força', 'carisma'] },
      { name: 'Gladiador', attributes: ['força', 'destreza', 'carisma'] },
      { name: 'Tempestuoso', attributes: ['força', 'sabedoria'] },
      { name: 'Totêmico', attributes: ['força', 'sabedoria'] }
    ]
  },
  bardo: {
    id: 'bardo',
    name: 'Bardo',
    wiki: 'biblioteca/classes/bardo/bardo.md',
    equipment: 'bardo',
    archetypes: [
      { name: 'Apostador', attributes: ['carisma', 'destreza'] },
      { name: 'Bailarino', attributes: ['carisma', 'destreza'] },
      { name: 'Bufão', attributes: ['carisma', 'destreza'] },
      { name: 'Ilusionista', attributes: ['carisma', 'inteligência'] },
      { name: 'Menestrel', attributes: ['carisma', 'sabedoria'] },
      { name: 'Trovador', attributes: ['carisma', 'força'] }
    ]
  },
  cavaleiro: {
    id: 'cavaleiro',
    name: 'Cavaleiro',
    wiki: 'biblioteca/classes/cavaleiro/cavaleiro.md',
    equipment: 'cavaleiro',
    archetypes: [
      { name: 'Campeão', attributes: ['força', 'constituição', 'carisma'] },
      { name: 'Carrasco', attributes: ['força', 'constituição', 'carisma'], equipment: 'divino' },
      { name: 'Ginete', attributes: ['força', 'constituição', 'destreza'], equipment: 'ginete' },
      { name: 'Paladino', attributes: ['força', 'constituição', 'carisma'], equipment: 'divino' },
      { name: 'Apóstata', attributes: ['força', 'constituição', 'inteligência'] },
      { name: 'Samurai', attributes: ['força', 'destreza', 'sabedoria'], equipment: 'samurai' },
      { name: 'Sentinela', attributes: ['força', 'constituição'] }
    ]
  },
  'clérigo': {
    id: 'clérigo',
    name: 'Clérigo',
    wiki: 'biblioteca/classes/clerigo/clerigo.md',
    equipment: 'divino',
    archetypes: [
      { name: 'Capelão', attributes: ['sabedoria', 'constituição'] },
      { name: 'Frade', attributes: ['sabedoria', 'carisma'], equipment: 'frade' },
      { name: 'Inquisidor', attributes: ['sabedoria', 'força'] },
      { name: 'Mártir', attributes: ['sabedoria', 'constituição'] },
      { name: 'Oráculo', attributes: ['sabedoria', 'carisma'] }
    ]
  },
  druida: {
    id: 'druida',
    name: 'Druida',
    wiki: 'biblioteca/classes/druida/druida.md',
    equipment: 'druida',
    archetypes: [
      { name: 'Animalista', attributes: ['sabedoria', 'constituição'] },
      { name: 'Elementalista', attributes: ['sabedoria', 'inteligência'] },
      { name: 'Fungimante', attributes: ['sabedoria', 'inteligência'] },
      { name: 'Herbalista', attributes: ['sabedoria', 'inteligência'] },
      { name: 'Xamã', attributes: ['sabedoria', 'carisma'] }
    ]
  },
  guerreiro: {
    id: 'guerreiro',
    name: 'Guerreiro',
    wiki: 'biblioteca/classes/guerreiro/guerreiro.md',
    equipment: 'combat',
    archetypes: [
      { name: 'Arqueiro', attributes: ['destreza', 'constituição'], equipment: 'arqueiro' },
      { name: 'Duelista', attributes: ['destreza', 'carisma'], equipment: 'duelista' },
      { name: 'Encouraçado', attributes: ['força', 'constituição'] },
      { name: 'Homem-de-Armas', attributes: ['força', 'constituição', 'inteligência'] },
      { name: 'Lanceiro', attributes: ['força', 'destreza'], equipment: 'lanceiro' },
      { name: 'Arsenal', attributes: ['força', 'destreza', 'inteligência'] },
      { name: 'Virtuoso', attributes: ['força', 'destreza', 'constituição'] }
    ]
  },
  ladino: {
    id: 'ladino',
    name: 'Ladino',
    wiki: 'biblioteca/classes/ladino/ladino.md',
    equipment: 'ladino',
    archetypes: [
      { name: 'Assassino', attributes: ['destreza', 'inteligência'], equipment: 'assassino' },
      { name: 'Detetive', attributes: ['inteligência', 'sabedoria'] },
      { name: 'Envenenador', attributes: ['destreza', 'inteligência'], equipment: 'envenenador' },
      { name: 'Espião', attributes: ['destreza', 'carisma'], equipment: 'espiao' },
      { name: 'Ladrão', attributes: ['destreza', 'inteligência'] },
      { name: 'Partisano', attributes: ['destreza', 'carisma'] },
      { name: 'Trapaceiro', attributes: ['destreza', 'carisma', 'inteligência'] }
    ]
  },
  lutador: {
    id: 'lutador',
    name: 'Lutador',
    wiki: 'biblioteca/classes/lutador/lutador.md',
    equipment: 'lutador',
    archetypes: [
      { name: 'Brigão', attributes: ['força', 'constituição'] },
      { name: 'Dobrador', attributes: ['destreza', 'sabedoria'] },
      { name: 'Imobilizador', attributes: ['força', 'constituição'] },
      { name: 'Mestre Bêbado', attributes: ['destreza', 'constituição'], equipment: 'monge' },
      { name: 'Monge', attributes: ['destreza', 'sabedoria'], equipment: 'monge' },
      { name: 'Pugilista', attributes: ['força', 'constituição'], equipment: 'pugilista' }
    ]
  },
  'místico': {
    id: 'místico',
    name: 'Magimarte',
    wiki: 'biblioteca/classes/magimarte/magimarte.md',
    equipment: 'mistico',
    archetypes: [
      { name: 'Avatar', attributes: ['constituição', 'carisma'] },
      { name: 'Eco', attributes: ['força', 'sabedoria'] },
      { name: 'Místico', attributes: ['destreza', 'inteligência'] },
      { name: 'Exconjurado', attributes: ['força', 'carisma'] },
      { name: 'Psiônico', attributes: ['força', 'inteligência'] },
      { name: 'Rúnico', attributes: ['força', 'sabedoria'] }
    ]
  },
  nobre: {
    id: 'nobre',
    name: 'Nobre',
    wiki: 'biblioteca/classes/nobre/nobre.md',
    equipment: 'combat',
    archetypes: [
      { name: 'Aristocrata', attributes: ['carisma', 'inteligência'] },
      { name: 'Carteador', attributes: ['inteligência', 'destreza'] },
      { name: 'Comandante', attributes: ['carisma', 'força'] },
      { name: 'Mafioso', attributes: ['inteligência', 'carisma'] },
      { name: 'Mercador', attributes: ['carisma', 'inteligência'] }
    ]
  },
  patrulheiro: {
    id: 'patrulheiro',
    name: 'Patrulheiro',
    wiki: 'biblioteca/classes/patrulheiro/patrulheiro.md',
    equipment: 'patrulheiro',
    archetypes: [
      { name: 'Anátema', attributes: ['destreza', 'sabedoria', 'carisma'] },
      { name: 'Caçador', attributes: ['destreza', 'sabedoria'] },
      { name: 'Caçador de Recompensas', attributes: ['destreza', 'sabedoria', 'inteligência'] },
      { name: 'Falcoeiro', attributes: ['destreza', 'sabedoria'] },
      {
        name: 'Guardião',
        attributes: ['destreza', 'sabedoria', 'constituição'],
        equipment: 'combat'
      },
      { name: 'Treinador', attributes: ['destreza', 'sabedoria'] }
    ]
  }
};
