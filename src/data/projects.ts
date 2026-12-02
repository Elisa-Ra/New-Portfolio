export type Project = {
  slug: string
  title: string
  result?: string
  tags: string[]
  imageSrc?: string
  gallery?: string[]
  repo?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'travelers-notebook-valley-edition',
    title: `Traveler's Notebook Valley Edition`,
    result: `Ho realizzato questo progetto come lavoro finale del Master in Full Stack Web Developer di EPICODE. È una piattaforma dedicata al turismo culturale e collegata al parco archeologico della Valle dei Templi di Agrigento, pensata per accompagnare i visitatori anche dopo la visita. Gli utenti registrati possono creare un diario di viaggio digitale, associare ogni pagina a un monumento visitato e arricchirla con testi e fotografie. Un sistema di gamification con medaglie digitali incentiva la scoperta dei monumenti. Il diario può essere scaricato in PDF, per conservare i ricordi dell'esperienza. Ho inoltre realizzato un'area di back-office con funzionalità CRUD per la gestione di monumenti e medaglie.`,
    tags: [
      'React',
      'Java',
      'PostgreSQL',
      'CSS',
      'HTML',
      'Javascript',
      'Bootstrap',
      'Vite',
      'Fetch API',
      'HTMLFlipBook',
      'Html2Canvas',
      'Jspdf',
      'Recharts',
      'Vercel',
      'Koyeb',
      'Aiven',
      'Canva',
    ],
    imageSrc: '/images/progetti/TN1.webp',
    gallery: [
      '/images/progetti/TN1.webp',
      '/images/progetti/TN2.webp',
      '/images/progetti/TN3.webp',
      '/images/progetti/TN4.webp',
      '/images/progetti/TN5.webp',
      '/images/progetti/TN6.webp',
      '/images/progetti/TN7.webp',
      '/images/progetti/TN8.webp',
      '/images/progetti/TN9.webp',
      '/images/progetti/TN10.webp',
      '/images/progetti/TN11.webp',
      '/images/progetti/TN12.webp',
      '/images/progetti/TN13.webp',
      '/images/progetti/TN14.webp',
    ],
    repo: 'https://github.com/Elisa-Ra/travelers-notebook-valley-frontend',
    demo: 'https://travelers-notebook-valley-frontend.vercel.app/',
  },
  {
    slug: 'recomp',
    title: 'RE-COMP',
    result: `Ho collaborato al rinnovamento grafico e allo sviluppo del front-end dell'app mobile RE-COMP, già esistente, concentrandomi sul refactoring dell'interfaccia. Ho lavorato con React Native, traducendo in schermate e componenti i mockup realizzati in Figma e confrontandomi con un team multidisciplinare. Ho inoltre contribuito all'ottimizzazione delle prestazioni, con l'obiettivo di rendere l'app più veloce e leggera. Seguendo il metodo Agile, ho collaborato alla pianificazione delle attività tramite una board Kanban e al versionamento del codice con GitHub. Ho partecipato anche alle fasi di testing e ai successivi miglioramenti dell'interfaccia e dell'esperienza utente.`,
    tags: ['React Native', 'Figma', 'Kanban', 'Agile', 'UX/UI'],
  },
  {
    slug: 'avventura-valle-dei-templi-agrigento',
    title: 'Avventura nella Valle dei Templi di Agrigento',
    result: `Ho sviluppato questo videogioco per la mia tesi di laurea in Informatica Umanistica, dedicata all'edutainment: l'apprendimento attraverso l'intrattenimento. Il progetto è un videogioco educativo per bambini in stile visual novel, un racconto interattivo che combina narrazione, elementi visivi e minigiochi. L'ho realizzato con Ren'Py, un motore open source basato su Python, curandone ogni aspetto: dalla scrittura della storia alla programmazione, fino alla creazione di disegni e fotografie. Il gioco è disponibile gratuitamente su Itch.io.`,
    tags: [
      'Ren\'Py',
      'Python',
      'Procreate',
      'Adobe Photoshop',
      'Adobe Illustrator',
    ],
    demo: 'https://elyraptor.itch.io/avventura-nella-valle-dei-templi',
    imageSrc: '/images/progetti/anvdt.webp',
    gallery: [
      '/images/progetti/anvdt.webp',
      '/images/progetti/anvdt1.webp',
      '/images/progetti/anvdt2.webp',
      '/images/progetti/anvdt3.webp',
      '/images/progetti/anvdt4.webp',
      '/images/progetti/anvdt5.webp',
      '/images/progetti/anvdt6.webp',
      '/images/progetti/anvdt7.webp',
      '/images/progetti/anvdt8.webp',
      '/images/progetti/anvdt9.webp',
      '/images/progetti/anvdt10.webp',
      '/images/progetti/anvdt11.webp',
      '/images/progetti/anvdt12.webp',
    ],
  },
]