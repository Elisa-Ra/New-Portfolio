export type SkillGroup = {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      'HTML',
      'DOM',
      'JavaScript',
      'TypeScript',
      'Redux',
      'React',
      'React Native',
      'CSS',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    category: 'Backend',
    items: ['Java', 'Maven', 'Spring', 'Spring Boot'],
  },
  {
    category: 'Database',
    items: ['SQL', 'PostgreSQL'],
  },
  {
    category: 'Linguaggi',
    items: ['Python', 'Ren’Py'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VSC', 'Android Studio'],
  },
  {
    category: 'Grafica',
    items: ['Procreate', 'Adobe Illustrator', 'Canva'],
  },
]