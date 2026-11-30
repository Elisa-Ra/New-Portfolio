export type Project = {
  slug: string
  title: string
  description: string
  result?: string
  tags: string[]
  imageSrc: string
  repo?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'nome-progetto',
    title: 'Nome progetto',
    description: 'Che problema risolve e cosa hai costruito.',
    result: 'Un risultato concreto: utenti, tempi ridotti, prestazioni...',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    imageSrc: 'https://placecats.com/neo/1000/750',
    repo: 'https://github.com/tuo-user/progetto',
    demo: 'https://progetto.example.com',
  },
  {
    slug: 'progetto-in-arrivo',
    title: 'Progetto in arrivo',
    description: 'Spazio per descrivere un altro progetto.',
    tags: ['Stack da definire'],
    imageSrc: 'https://placecats.com/900/650',
  },
  {
    slug: 'un-altro-progetto',
    title: 'Un altro progetto',
    description: 'Aggiungi qui i dettagli del progetto.',
    tags: ['Tecnologie da aggiungere'],
    imageSrc: 'https://placecats.com/g/900/650',
  },
]