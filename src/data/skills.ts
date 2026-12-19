export interface SkillCategory {
  id: string
  index: string
  title: string
  description: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend development',
    description:
      'Interfaces that feel alive — component-driven, accessible, and tuned for motion, rhythm and micro-interaction.',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend development',
    description:
      'APIs and services designed to be predictable under the hood and pleasant to build on top of.',
    skills: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    id: 'databases',
    index: '03',
    title: 'Databases',
    description:
      'Relational and document data modelled for clarity, integrity, and whatever the product becomes next.',
    skills: ['PostgreSQL', 'MongoDB'],
  },
  {
    id: 'languages',
    index: '04',
    title: 'Programming languages',
    description:
      'The vocabulary I move between — from typed application code to queries, markup and styles.',
    skills: ['TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools & technologies',
    description:
      'The day-to-day instruments — version control, containers, bundlers and motion tooling.',
    skills: ['Git', 'GitHub', 'Docker', 'Vite', 'GSAP'],
  },
]

export const marqueeTechnologies: string[] = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'GSAP',
  'PostgreSQL',
  'Tailwind CSS',
  'Framer Motion',
  'MongoDB',
  'Docker',
  'Express',
  'JavaScript',
  'Git',
]

export const uniqueTechnologies: string[] = Array.from(
  new Set(skillCategories.flatMap((category) => category.skills)),
)
