import { projects } from './projects'
import { skillCategories, uniqueTechnologies } from './skills'

/**
 * ——— EDIT ME ———
 * Every piece of personal content on the site comes from this file (plus
 * `projects.ts` and `skills.ts`). Replace the placeholder values below
 * with your own details. The name is taken from the project owner; the
 * email, location, socials and links are safe placeholders to swap out.
 */

export const currentYear = new Date().getFullYear()

export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: 'GitHub' | 'LinkedIn' | string
  handle: string
  href: string
}

export type TimelineType = 'work' | 'education' | 'milestone'

export interface TimelineEntry {
  period: string
  role: string
  organization: string
  description: string
  tags?: string[]
  type: TimelineType
}

export interface Certification {
  label: string
  issuer: string
  year: string
  href?: string
}

export const site = {
  name: 'Sandip Shrestha',
  firstName: 'Sandip',
  lastName: 'Shrestha',
  initials: 'SS',
  role: 'Full-Stack Developer',
  roleShort: 'Full-Stack Developer',
  location: 'Kathmandu, Nepal',
  phone: '+977 9765424574',
  email: 'shresthashandip@gmail.com',
  url: 'https://yourdomain.com',
  /** Optional: drop a portrait in /public and set this to e.g. '/portrait.jpg' */
  profileImage: '/portrait.jpg',
  heroIntro:
    'I design and engineer digital experiences where sharp systems meet art direction — fast, accessible products with motion that means something.',
  footerTagline:
    'Full-stack developer shaping digital products with care, code and motion.',
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socials: SocialLink[] = [
  { label: 'GitHub', handle: 'sandeep9813', href: 'https://github.com/sandeep9813' },
  { label: 'LinkedIn', handle: 'in/sandeep-shrestha-165a70265', href: 'https://www.linkedin.com/in/sandeep-shrestha-165a70265/' },
]

export const about = {
  title: 'Engineered with care. Shaped with *taste*.',
  paragraphs: [
    "I'm a full-stack developer in Kathmandu. I like building the back end, then fussing over how a button feels.",
  ],
  interests: [
    'Going deeper on backend concepts — queues, caching, auth and database design',
    'Building front ends in Next.js — server components, routing and caching',
    'Training AI/ML models — from computer vision to practical LLM features',
  ],
}

/**
 * Timeline of work, education and milestones — most recent first.
 * `certifications` renders automatically when populated.
 */
export const experience: TimelineEntry[] = [
  {
    period: 'May 2026 — Sep 2026',
    role: 'Frontend Development Intern',
    organization: 'Voxcrow Pvt. Ltd. · Kathmandu',
    description:
      'Worked across frontend development — building user interfaces, developing reusable components, implementing responsive layouts and enhancing web application functionality.',
    tags: ['Frontend', 'UI Components', 'Responsive Design'],
    type: 'work',
  },
  {
    period: 'Expected Dec 2026',
    role: 'B.Sc. CSIT',
    organization: 'Tribhuvan University',
    description:
      'Final-year Computer Science & Information Technology student — studying the fundamentals behind the craft while putting them to work in hands-on projects.',
    tags: ['Computer Science', 'Software Engineering'],
    type: 'education',
  },
  {
    period: '2080',
    role: 'Core Organizing Member',
    organization: 'CodeFest 2080',
    description:
      'Helped plan and run a large-scale collegiate coding competition — coordinating logistics, participant communication and event operations.',
    tags: ['Leadership', 'Events'],
    type: 'milestone',
  },
]

export const certifications: Certification[] = []

export const contact = {
  heading: 'Have a project in *mind?*',
  message:
    "Whether it's a product from scratch, a redesign, or an idea that's still half-formed — I'd love to hear about it.",
  cta: 'Start a conversation',
  prompt: 'A good place to start is a short note about what you want to make and why it matters.',
}
