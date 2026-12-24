import { ProjectCard } from '@/components/ProjectCard'
import { SectionHeading } from '@/components/SectionHeading'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section
      id="projects"
      aria-label="Selected work"
      className="relative overflow-x-clip bg-ink py-24 md:py-32 lg:py-40"
    >
      <div className="shell relative">
        <SectionHeading
          label="Selected work"
          title="Selected *work*, built to be *felt*."
          lead="A selection of real projects — full-stack products, machine learning experiments and focused web apps, each built end to end with an eye for the details."
        />

        <div className="mt-8 md:mt-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} position={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
