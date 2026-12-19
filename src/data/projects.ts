export type ProjectVisualVariant = 'aether' | 'monolith' | 'vanishing'

export interface Project {
  id: string
  index: string
  title: string
  category: string
  year: string
  status: string
  description: string
  stack: string[]
  liveUrl?: string
  repoUrl: string
  /** Optional screenshot in /public — overrides the generative `visual` art. */
  image?: string
  visual: ProjectVisualVariant
}

/**
 * Real projects from github.com/sandeep9813 — most recent first.
 * Add a `liveUrl` when a project has a public demo.
 */
export const projects: Project[] = [
  {
    id: 'plantguard-ai',
    index: '01',
    title: 'PlantGuard AI',
    category: 'Full-stack — AI / ML',
    year: '2026',
    status: 'Full-stack · AI',
    description:
      'A full-stack plant disease detection platform — upload a leaf photo and get an EfficientNet-B4 diagnosis with Grad-CAM heatmaps, PDF reports, scan history and an AI chat assistant for treatment advice.',
    stack: ['React', 'TypeScript', 'FastAPI', 'TensorFlow', 'SQLite', 'JWT'],
    repoUrl: 'https://github.com/sandeep9813/PlantGuard_AI',
    image: '/projects/plantguard.jpg',
    visual: 'aether',
  },
  {
    id: 'budget-visualization',
    index: '02',
    title: 'Budget Visualization',
    category: 'Full-stack — Civic tech',
    year: '2026',
    status: 'Full-stack · Data viz',
    description:
      'An interactive e-governance dashboard for exploring government budget allocations by sector and province, comparing historical years, and collecting citizen feedback.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
    repoUrl: 'https://github.com/sandeep9813/budget-visualization',
    visual: 'monolith',
  },
  {
    id: 'movie-recommendation',
    index: '03',
    title: 'Movie Recommendation',
    category: 'Full-stack — Recommendations',
    year: '2026',
    status: 'ML · Recommendations',
    description:
      'A Netflix-style movie discovery app with TF-IDF content-based recommendations, genre filtering, autocomplete search and TMDB-powered artwork.',
    stack: ['FastAPI', 'Streamlit', 'scikit-learn', 'Pandas', 'TMDB API'],
    repoUrl: 'https://github.com/sandeep9813/Movie-Recommendation',
    visual: 'vanishing',
  },
]
