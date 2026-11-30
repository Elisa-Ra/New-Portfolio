export type Stat = {
  label: string
  value: number // da 1 a 10
  hint?: string
}

export const character = {
  name: 'Elisa Raeli',
  class: 'Full-Stack Developer',
  level: '3',
  race: 'Umana (probabilmente)',
  alignment: 'Caotico Creativo',
  stats: [
    { label: 'Frontend', value: 8 },
    { label: 'Backend', value: 7 },
    { label: 'Database', value: 6 },
    { label: 'Creatività', value: 10 },
    { label: 'Precisione', value: 9, hint: 'tiro con l\'arco' },
    { label: 'Pazienza', value: 9, hint: 'uncinetto' },
  ] as Stat[],
  talents: [
    'Tiro con l\'arco',
    'Uncinetto',
    'Scrittura',
    'Fantasy',
    'GDR e videogiochi',
  ],
  quote: 'Scrivo codice come scrivo storie: struttura solida e un pizzico di magia.',
}