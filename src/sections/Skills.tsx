import { AnimatePresence, motion } from 'framer-motion'
import { Braces, Database, Monitor, Plus, Server, Wrench } from 'lucide-react'
import { useState, type ComponentType } from 'react'
import { fadeUp } from '@/animations/scrollAnimations'
import { MagneticButton } from '@/components/MagneticButton'
import { ArrowSwap } from '@/components/ArrowSwap'
import { Marquee } from '@/components/Marquee'
import { Mark } from '@/components/Mark'
import { SectionHeading } from '@/components/SectionHeading'
import { marqueeTechnologies, skillCategories } from '@/data/skills'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'
import { cn } from '@/lib/cn'

const categoryIcons: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  frontend: Monitor,
  backend: Server,
  databases: Database,
  languages: Braces,
  tools: Wrench,
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const

export function Skills() {
  const [openId, setOpenId] = useState<string | null>('frontend')

  const scope = useGSAPAnimation<HTMLDivElement>((root) => {
    const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-skill-row]'))
    if (rows.length) {
      fadeUp(rows, rows[0], { y: 34, stagger: 0.085, duration: 0.95, start: 'top 86%' })
    }
  })

  return (
    <section
      id="skills"
      aria-label="Skills and technologies"
      className="relative overflow-hidden border-y border-paper/10 bg-coal py-24 md:py-32 lg:py-36"
    >
      <div ref={scope} className="shell relative">
        <SectionHeading
          label="Capabilities"
          title="The toolkit behind the *craft*."
          lead="A practical stack I use to take products from first sketch to production — chosen for speed, clarity, and room to move."
          layout="stack"
          titleSize="xl"
          titleFont="sans"
        />

        <div className="mt-12 md:mt-16">
          <ul className="border-t border-paper/10">
            {skillCategories.map((category) => {
              const isOpen = openId === category.id
              const Icon = categoryIcons[category.id] ?? Monitor
              return (
                <li key={category.id} data-skill-row className="border-b border-paper/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`skill-panel-${category.id}`}
                    onClick={() => setOpenId(isOpen ? null : category.id)}
                    className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 py-5 text-left sm:gap-6 sm:py-7 md:grid-cols-[auto_1fr_auto]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'hidden h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 ease-expo md:flex',
                        isOpen
                          ? 'border-ember/60 bg-ember/10 text-ember'
                          : 'border-paper/12 text-paper/65 group-hover:border-paper/35 group-hover:text-paper',
                      )}
                    >
                      <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.5} />
                    </span>

                    <span className="min-w-0">
                      <span className="block font-serif text-[clamp(1.8rem,4.4vw,3.65rem)] leading-[1.05] tracking-[-0.015em] text-paper/85 transition-colors duration-500 ease-expo group-hover:text-paper">
                        {category.title}
                      </span>
                    </span>

                    <span className="flex items-center gap-4 sm:gap-6">
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ease-expo sm:h-10 sm:w-10',
                          isOpen
                            ? 'rotate-45 border-ember bg-ember text-ink'
                            : 'border-paper/20 text-paper/70 group-hover:border-paper/60 group-hover:text-paper',
                        )}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.7} />
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="panel"
                        id={`skill-panel-${category.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.55, ease: EASE_OUT },
                          opacity: { duration: 0.35, ease: 'easeOut' },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-5 pb-8 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-10 md:pb-10 md:pl-[4.25rem]">
                          <p className="max-w-md font-sans text-[0.95rem] leading-relaxed text-mist md:text-base">
                            {category.description}
                          </p>
                          <ul className="flex flex-wrap content-start gap-x-5 gap-y-2.5 font-sans text-[0.95rem] text-paper/75 md:text-base">
                            {category.skills.map((skill, index) => (
                              <motion.li
                                key={skill}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.08 + index * 0.035, ease: EASE_OUT }}
                              >
                                {skill}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-5 md:mt-14">
          <MagneticButton
            href="#projects"
            variant="outline"
            size="md"
            icon={<ArrowSwap className="h-3.5 w-3.5" />}
          >
            See it in practice
          </MagneticButton>
        </div>
      </div>

      <div className="relative mt-16 border-y border-paper/10 py-5 md:mt-24 md:py-7">
        <Marquee duration={46}>
          {marqueeTechnologies.map((tech, index) => (
            <span key={tech} className="flex items-center">
              <span
                className={cn(
                  'px-4 font-serif text-[clamp(2.7rem,5.8vw,5.4rem)] leading-none tracking-[-0.02em] md:px-7',
                  index % 2 === 1 ? 'text-outline italic' : 'text-paper/90',
                )}
              >
                {tech}
              </span>
              <Mark className="h-4 w-4 shrink-0 text-ember md:h-5 md:w-5" strokeWidth={2.2} />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
