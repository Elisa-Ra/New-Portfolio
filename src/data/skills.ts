export type SkillGroup = {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST API'] },
  { category: 'Database', items: ['PostgreSQL', 'MongoDB'] },
  { category: 'Tools', items: ['Git', 'Docker', 'Vite'] },
  { category: 'Grafica', items: ['Da aggiungere'] },
  { category: 'Altro', items: ['Da aggiungere'] },
]