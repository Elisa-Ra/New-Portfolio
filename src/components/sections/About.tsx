import Section from '../ui/Section'
import ImagePlaceholder from '../ui/ImagePlaceholder'
import { Flower, Leaf, Sprout } from 'lucide-react'

const milestones = [
  {
    type: 'Esperienza',
    title: 'Front-end Developer da remoto',
    period: 'Lug 2026 - Ott 2026',
    details: [
      'Cosmo Agency',
      'Rifacimento del front-end dell’app mobile RE-COMP',
      'Implementazione di nuove funzionalità e miglioramento UX/UI',
      'Gestione dei task e versionamento del codice con GitHub',
    ],
    imageLabel: 'Logo Cosmo Agency',
    imageSrc: '/images/loghi/cosmo.webp',
  },
  {
    type: 'Formazione',
    title: 'Master Full-stack Web Developer',
    period: '03/04/2026',
    details: [
      'Epicode - Institute of Technology',
      'Percorso full-time di 6 mesi con progetti individuali e di gruppo',
      'Progetto finale: Traveler\'s Notebook',
    ],
    imageLabel: 'Logo Epicode',
    imageSrc: '/images/loghi/epicode.webp',
  },
  {
    type: 'Esperienza',
    title: 'Welcome Staff',
    period: 'Giu 2025 - Set 2025',
    details: [
      'CoopCulture',
      'Mediazione linguistica per pubblico internazionale',
      'Supporto ai sistemi di fruizione multimediale',
    ],
    imageLabel: 'Logo CoopCulture',
    imageSrc: '/images/loghi/coopculture.webp',
  },
  {
    type: 'Formazione',
    title: 'Laurea triennale in Informatica Umanistica',
    period: '13/02/2025',
    details: [
      'Università di Pisa',
      'Votazione: 101/110',
      'Tesi: Avventura nella Valle dei Templi di Agrigento',
      'Storia interattiva educativa realizzata con Ren’Py e Python',
      'Design con Procreate e Adobe Illustrator',
    ],
    imageLabel: 'Logo Università di Pisa',
    imageSrc: '/images/loghi/Emblem_of_University_of_Pisa.webp',
  },
  {
    type: 'Esperienza',
    title: 'Tirocinante - TedLab',
    period: '2022 - 2023',
    details: [
      'Università di Pisa',
      'Transmedia storytelling e comunicazione attraverso diversi media',
      'Sviluppo di due applicazioni Android di disegno per bambini con React Native e MIT App Inventor',
    ],
    imageLabel: 'Logo TedLab',
    imageSrc: '/images/loghi/tedlab.webp',
  },
  {
    type: 'Esperienza',
    title: 'App Developer',
    period: '2022',
    details: [
      'Ristostore',
      'Sviluppo dell’applicazione Ristostore per Android e iOS in React Native',
    ],
    imageLabel: 'Logo Ristostore',
    imageSrc: '/images/loghi/ristostore.webp',
  },
]

export default function About() {
  return (
    <>
      <Section id="about" title="Chi sono" level={1}>
        <div className="grid items-start gap-10 md:grid-cols-5">
          <div className="order-2 space-y-5 text-lg text-slate-700 md:order-1 md:col-span-3">
            <p>
              Sono Elisa Raeli, sono di Agrigento e dopo il Liceo Classico mi sono iscritta ad Informatica Umanistica all'Università di Pisa. 
            </p>
            <p>
              Mi sono sempre piaciute le materie umanistiche ma sentivo il richiamo della tecnologia, grazie anche alla mia passione per i videogiochi.
            </p>
            <p>  
              Ora mi occupo di sviluppo di applicazioni web e mobile utilizzando Javascript, Java, Spring 
              Boot, React e React Native, con particolare attenzione all'esperienza utente 
              e alla qualità del prodotto finale.
            </p>
            <p>
              La mia formazione interdisciplinare mi permette di coniugare sviluppo 
              software, progettazione digitale e storytelling, trasformando esigenze 
              tecniche e culturali in prodotti digitali accessibili e curati.
            </p>
            <p>
              Oltre al codice ho diverse passioni: i videogiochi, i GDR, la lettura (soprattutto di fantasy), il tiro con l'arco e l'uncinetto!
            </p>
            <ul className="space-y-2">
              {[
                'Film preferito: Parasite (2019) di Bong Joon-ho',
                'Libro preferito: (attualmente) Dracula di Bram Stoker',
                'Gioco preferito: (ne ho tanti e di generi diversissimi ma se devo sceglierne solo uno...) Life is Strange (2015) di Dontnod Entertainment',
                'GDR: Bardo in D&D, Netrunner in Cyberpunk, scoiattolo magus in Historia!!',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Flower
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-base text-slate-600">
              Cerco un team con cui crescere e dare il massimo, metto passione in ciò che faccio e voglio contribuire a qualcosa di bello.
            </p>
          </div>
          <div className="order-1 md:order-2 md:col-span-2">
            <h3 className="mb-4 text-center font-display text-2xl font-bold tracking-[0.18em] text-rose-400 sm:text-3xl">
              ELISA RAELI
            </h3>
            <ImagePlaceholder
              label="La mia foto"
              displayLabel=""
              src="/propic.webp"
              width={600}
              height={750}
              className="aspect-[4/5] rounded-3xl"
            />
          </div>
        </div>
      </Section>
      <Section id="percorso" title="Il mio percorso">
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-5 left-4 top-5 w-[3px] rounded-full bg-linear-to-b from-emerald-700/45 via-brand/55 to-gold-cta/70 shadow-[0_0_10px_rgb(39_91_62/0.16)] sm:left-1/2 sm:-translate-x-1/2"
          />
          <ol aria-label="Formazione ed esperienze" className="space-y-8">
            {milestones.map((milestone, index) => {
              const onLeft = index % 2 === 0

              return (
                <li
                  key={`${milestone.type}-${index}`}
                  className="relative grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4 sm:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] sm:items-center"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 hidden h-px w-10 bg-linear-to-r from-emerald-700/35 to-brand/45 sm:block ${onLeft ? 'right-1/2' : 'left-1/2'}`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-8 h-px w-8 bg-brand/40 sm:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-3 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-emerald-800/30 bg-emerald-50 text-emerald-800 shadow-[0_2px_8px_rgb(39_91_62/0.18)] sm:left-1/2"
                  >
                    {milestone.type === 'Formazione' ? (
                      <Sprout strokeWidth={1.6} className="h-5 w-5" />
                    ) : (
                      <Leaf strokeWidth={1.6} className="h-5 w-5" />
                    )}
                  </span>
                  <article
                    className={`col-start-2 min-w-0 rounded-3xl border border-slate-900/10 bg-white/70 p-5 shadow-sm shadow-slate-900/5 backdrop-blur sm:row-start-1 sm:p-6 ${onLeft ? 'sm:col-start-1 sm:mr-3' : 'sm:col-start-3 sm:ml-3'}`}
                  >
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-emerald-800/20 bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-900">
                        {milestone.type}
                      </span>
                      <span className="shrink-0 rounded-full border border-gold-cta/40 bg-gold-cta/15 px-3 py-1 text-xs font-semibold tracking-wide text-amber-900">
                        {milestone.period}
                      </span>
                    </div>
                    <div
                      className={`flex items-center gap-4 ${onLeft ? 'sm:flex-row-reverse sm:text-right' : ''}`}
                    >
                      <ImagePlaceholder
                        label={milestone.imageLabel}
                        displayLabel=""
                        src={milestone.imageSrc}
                        width={200}
                        height={200}
                        className="h-16 w-16 shrink-0 rounded-xl px-1 text-[10px] sm:h-20 sm:w-20"
                      />
                      <div className="min-w-0">
                        <h3 className="mt-1 break-words font-display text-lg font-bold sm:text-xl">
                          {milestone.title}
                        </h3>
                        <div className="mt-1 space-y-0.5 text-sm text-slate-600">
                          {milestone.details.map((detail) => (
                            <p key={detail}>{detail}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </Section>
    </>
  )
}