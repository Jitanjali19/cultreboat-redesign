import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  X,
} from 'lucide-react'

const photos = {
  studio:
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
  design:
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=82',
  pr:
    'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=82',
  social:
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=82',
  packaging:
    'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1100&q=82',
  launch:
    'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1100&q=82',
  campaign:
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=82',
  editorial:
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1100&q=82',
  team:
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
}

const services = [
  {
    id: 'design',
    number: '01',
    title: 'DESIGN',
    description:
      'Build a distinctive world for your brand, from the first impression to every detail in between.',
    image: photos.design,
    imageAlt: 'Thoughtfully arranged beauty and packaging products',
    deliverables: [
      'Brand identity & visual systems',
      'Campaign concepts & creative',
      'Digital design & art direction',
    ],
    accent: 'bg-[#ebe6dc]',
  },
  {
    id: 'pr',
    number: '02',
    title: 'PR',
    description:
      'Give your story a clear voice and connect it with the people who will care about it.',
    image: photos.pr,
    imageAlt: 'A creative launch event with an audience',
    deliverables: [
      'Communications strategy',
      'Media relations & story pitching',
      'Influencer partnerships',
    ],
    accent: 'bg-[#f0dfd4]',
  },
  {
    id: 'social',
    number: '03',
    title: 'SOCIAL',
    description:
      'Turn a good idea into thoughtful content and digital experiences people want to spend time with.',
    image: photos.social,
    imageAlt: 'Fashion campaign portrait in natural light',
    deliverables: [
      'Social strategy & channel planning',
      'Content creation & calendars',
      'Digital campaigns & community',
    ],
    accent: 'bg-[#dce7e3]',
  },
]

const projects = [
  {
    id: 'identity',
    category: 'Design',
    title: 'A quieter kind of care',
    type: 'Brand identity & packaging',
    image: photos.packaging,
    imageAlt: 'Minimal skincare packaging arranged as a brand concept',
    description:
      'A considered visual world for a modern self-care concept, built around tactile materials, soft color and a confident point of view.',
  },
  {
    id: 'launch',
    category: 'PR',
    title: 'Made for a moment',
    type: 'Luxury PR launch',
    image: photos.launch,
    imageAlt: 'An atmospheric creative event imagined as a launch concept',
    description:
      'An invitation-led launch concept bringing a new collection and its community together through thoughtful storytelling.',
  },
  {
    id: 'social',
    category: 'Social',
    title: 'Out of office, in our element',
    type: 'Social campaign shoot',
    image: photos.campaign,
    imageAlt: 'Editorial fashion portrait for a social campaign concept',
    description:
      'A sunlit social-first campaign concept designed to feel personal, expressive and easy to share.',
  },
  {
    id: 'editorial',
    category: 'Design',
    title: 'The art of looking closer',
    type: 'Editorial art direction',
    image: photos.editorial,
    imageAlt: 'Colorful artist studio with works in progress',
    description:
      'An exploratory art direction study using expressive color, studio textures and a hands-on creative process.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Listen closely',
    description:
      'We get to know your people, your ambition and the change you want to make.',
  },
  {
    number: '02',
    title: 'Find the story',
    description:
      'We uncover the human truth that gives your brand a point of view.',
  },
  {
    number: '03',
    title: 'Make with intent',
    description:
      'We shape one clear idea into connected strategy, creative and communication.',
  },
  {
    number: '04',
    title: 'Put it in motion',
    description:
      'We bring the work to life across the moments that matter to your audience.',
  },
]

const disciplines = [
  'Brand strategy',
  'Creative direction',
  'Public relations',
  'Social storytelling',
  'Visual identity',
  'Digital creation',
]
const filters = ['All', 'Design', 'PR', 'Social']

function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] ${
        light ? 'text-white/60' : 'text-[#D96B43]'
      }`}
    >
      {children}
    </p>
  )
}

function ContactLink({ children, className = '', navigate }) {
  function handleClick(event) {
    event.preventDefault()
    navigate('/contact')
  }

  return (
    <a className={className} href="/contact" onClick={handleClick}>
      {children}
    </a>
  )
}

function Home({ navigate }) {
  const [expandedService, setExpandedService] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  useEffect(() => {
    if (!activeProject) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleDialogKeyDown(event) {
      if (event.key === 'Escape') {
        setActiveProject(null)
        return
      }

      if (event.key !== 'Tab') return
      const dialog = event.currentTarget
      const focusable = dialog.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    const dialog = document.getElementById('project-preview-dialog')
    dialog?.addEventListener('keydown', handleDialogKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      dialog?.removeEventListener('keydown', handleDialogKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [activeProject])

  function openProject(project, event) {
    previousFocusRef.current = event.currentTarget
    setActiveProject(project)
  }

  return (
    <main>
      <section className="home-hero overflow-hidden">
        <div className="mx-auto grid min-h-[min(760px,calc(100svh-76px))] max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:py-16">
          <div className="hero-copy relative z-10">
            <Eyebrow>Creative studio · Delhi, India</Eyebrow>
            <h1 className="hero-title max-w-3xl font-serif text-[clamp(2.7rem,8vw,7.1rem)] font-medium leading-[0.91] tracking-[-0.075em] text-[#1E3A4C] sm:text-[clamp(3.2rem,7.5vw,7.1rem)]">
              We build stories
              <br />
              that make brands
              <br />
              <span className="hero-title-accent text-[#D96B43]">matter.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#52656b] sm:mt-7 sm:text-lg sm:leading-8">
              Everybody loves a good story, and we love to build them. We
              bring brand strategy, PR, social media and digital creation
              together to help your business grow.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ContactLink
                className="group inline-flex items-center gap-3 rounded-full bg-[#D96B43] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#bd5737]"
                navigate={navigate}
              >
                Start a Project
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  size={17}
                />
              </ContactLink>
              <a
                className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-[#1E3A4C] transition-colors hover:text-[#D96B43]"
                href="#work"
              >
                Explore Work <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4 border-t border-[#1E3A4C]/15 pt-4 text-xs uppercase tracking-[0.14em] text-[#6d7b7d] sm:mt-10">
              <span className="h-px w-9 bg-[#D96B43]" />
              Ideas with feeling. Work with purpose.
            </div>
          </div>

          <div className="hero-visual relative mx-auto w-full max-w-[530px] pb-5 lg:ml-auto">
            <div className="relative ml-auto w-[86%] overflow-hidden rounded-t-[48%] rounded-b-[1.5rem] bg-[#ebe6dc]">
              <img
                alt="Sunlit creative studio ready for a day of ideas"
                className="hero-photo aspect-[0.9] h-full w-full object-cover"
                fetchPriority="high"
                src={photos.studio}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A4C]/45 via-transparent to-transparent" />
              <span className="absolute bottom-5 right-5 font-serif text-sm italic text-white sm:bottom-7 sm:right-7 sm:text-base">
                Good stories travel.
              </span>
            </div>
            <div
              aria-label="Cultre Boat sailboat emblem"
              className="hero-emblem absolute bottom-0 left-0 z-10 flex aspect-square w-[37%] items-center justify-center rounded-full border-[10px] border-[#F7F4EE] bg-[#ebe6dc] shadow-sm sm:border-[14px]"
            >
              <svg
                aria-hidden="true"
                className="w-[78%]"
                fill="none"
                viewBox="0 0 220 190"
              >
                <path d="M12 142c22-11 39 10 61 0s39 10 61 0 39 10 61 0" stroke="#1E3A4C" strokeOpacity=".42" strokeWidth="2" />
                <path d="M12 158c22-11 39 10 61 0s39 10 61 0 39 10 61 0" stroke="#1E3A4C" strokeOpacity=".42" strokeWidth="2" />
                <path d="M110 33v98M110 40 56 123h54V40Z" fill="#D96B43" />
                <path d="m116 51 49 72h-49V51Z" fill="#1E3A4C" />
                <path d="M43 132c27 15 105 15 134 0l-15 14H57l-14-14Z" fill="#1E3A4C" />
                <path d="M110 33V24" stroke="#1E3A4C" strokeLinecap="round" strokeWidth="3" />
              </svg>
            </div>
            <span className="hero-sticker absolute right-0 top-[8%] hidden -rotate-6 rounded-full bg-[#D96B43] px-5 py-3 font-serif text-sm italic text-white shadow-lg sm:block">
              Stay curious.
            </span>
            <span className="absolute -bottom-2 right-1 font-serif text-[4.5rem] leading-none tracking-[-0.08em] text-[#1E3A4C]/10 sm:text-[6rem]">
              CB
            </span>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-title"
        className="services-section scroll-mt-24 bg-[#1E3A4C] py-16 text-white sm:py-20 lg:py-24"
        id="services"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end lg:mb-14">
            <div>
              <Eyebrow light>What we do</Eyebrow>
              <h2
                className="max-w-3xl font-serif text-5xl leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl"
                id="services-title"
              >
                Make the story
                <br />
                <span className="text-[#e7a189]">work for you.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/65 sm:text-base">
              From a clear point of view to creative people remember, we
              connect the pieces that make your brand matter.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const isExpanded = expandedService === service.id
              const deliverablesId = `${service.id}-deliverables`

              return (
                <article
                  className={`group overflow-hidden rounded-2xl text-[#1E3A4C] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${service.accent} ${
                    service.id === 'social' ? 'md:col-span-2 xl:col-span-1' : ''
                  }`}
                  key={service.id}
                >
                  <div className="relative h-44 overflow-hidden sm:h-52">
                    <img
                      alt={service.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      src={service.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A4C]/35 to-transparent" />
                    <span className="absolute bottom-4 left-5 font-serif text-sm text-white/90">
                      {service.number} / 03
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="absolute bottom-4 right-5 text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      size={20}
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <h3 className="font-serif text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 min-h-14 max-w-md text-sm leading-7 text-[#52656b]">
                      {service.description}
                    </p>
                    <button
                      aria-controls={deliverablesId}
                      aria-expanded={isExpanded}
                      className="mt-4 inline-flex min-h-11 items-center gap-3 border-t border-[#1E3A4C]/15 pt-3 text-left text-sm font-semibold text-[#1E3A4C] transition-colors hover:text-[#D96B43]"
                      onClick={() =>
                        setExpandedService(isExpanded ? null : service.id)
                      }
                      type="button"
                    >
                      {isExpanded ? 'Hide deliverables' : 'Explore deliverables'}
                      {isExpanded ? (
                        <Minus aria-hidden="true" size={16} />
                      ) : (
                        <Plus aria-hidden="true" size={16} />
                      )}
                    </button>
                    <div
                      className="overflow-hidden"
                      hidden={!isExpanded}
                      id={deliverablesId}
                    >
                      <ul className="mt-4 flex flex-wrap gap-2 border-t border-[#1E3A4C]/15 pt-4">
                        {service.deliverables.map((deliverable) => (
                          <li
                            className="inline-flex items-center gap-2 rounded-full border border-[#1E3A4C]/15 px-3 py-2 text-xs leading-5 text-[#52656b]"
                            key={deliverable}
                          >
                            <Check
                              aria-hidden="true"
                              className="shrink-0 text-[#D96B43]"
                              size={14}
                            />
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="work-title"
        className="scroll-mt-24 bg-[#F7F4EE] py-16 sm:py-20 lg:py-24"
        id="work"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Selected work & studio reel</Eyebrow>
              <h2
                className="max-w-3xl font-serif text-4xl leading-[1.02] tracking-[-0.055em] text-[#1E3A4C] sm:text-5xl lg:text-6xl"
                id="work-title"
              >
                Ideas, made visible.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#52656b]">
              A glimpse at the worlds we love to imagine. Explore a concept
              study to see the thinking behind it.
            </p>
          </div>

          <div aria-label="Filter projects" className="mb-7 flex flex-wrap gap-2" role="group">
            {filters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'border-[#1E3A4C] bg-[#1E3A4C] text-white'
                    : 'border-[#1E3A4C]/20 text-[#1E3A4C] hover:border-[#D96B43] hover:text-[#D96B43]'
                }`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <button
                aria-label={`Preview ${project.title}, ${project.type} concept study`}
                className="work-card group relative isolate min-h-[270px] overflow-hidden rounded-2xl bg-[#1E3A4C] text-left sm:min-h-[350px]"
                key={project.id}
                onClick={(event) => openProject(project, event)}
                type="button"
              >
                <img
                  alt={project.imageAlt}
                  className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading={index > 1 ? 'lazy' : 'eager'}
                  src={project.image}
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#102a38]/90 via-[#102a38]/15 to-transparent transition-colors duration-300 group-hover:from-[#102a38]/95" />
                <span className="absolute left-5 top-5 z-20 rounded-full border border-white/40 bg-[#1E3A4C]/20 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:left-7 sm:top-7">
                  {project.category} · Concept study
                </span>
                <span className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[#D96B43] group-hover:bg-[#D96B43] sm:right-7 sm:top-7">
                  <ArrowUpRight aria-hidden="true" size={18} />
                </span>
                <span className="absolute inset-x-5 bottom-5 z-20 text-white sm:inset-x-7 sm:bottom-7">
                  <span className="mb-2 block text-xs text-white/70">
                    {project.type}
                  </span>
                  <span className="block font-serif text-2xl leading-tight tracking-[-0.035em] sm:text-3xl">
                    {project.title}
                  </span>
                  <span className="mt-3 inline-block translate-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/80 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    View concept <ArrowRight aria-hidden="true" className="ml-1 inline" size={14} />
                  </span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-[#6d7b7d]">
            Photography is illustrative; portfolio entries are concept studies,
            not client case studies.
          </p>
        </div>
      </section>

      <section
        aria-label="Our creative disciplines"
        className="overflow-hidden border-y border-[#1E3A4C]/10 bg-[#ebe6dc] py-5"
      >
        <div className="discipline-marquee flex w-max items-center" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="flex shrink-0 items-center" key={copy}>
              {disciplines.map((discipline) => (
                <span
                  className="mx-5 inline-flex items-center gap-5 whitespace-nowrap font-serif text-lg text-[#1E3A4C] sm:mx-8 sm:text-xl"
                  key={discipline}
                >
                  {discipline}
                  <span className="text-[#D96B43]">+</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="sr-only">
          Our disciplines: {disciplines.join(', ')}.
        </span>
      </section>

      <section
        aria-labelledby="process-title"
        className="bg-[#F7F4EE] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl lg:mb-14">
            <Eyebrow>Good work, built together</Eyebrow>
            <h2
              className="font-serif text-4xl leading-[1.02] tracking-[-0.055em] text-[#1E3A4C] sm:text-5xl lg:text-6xl"
              id="process-title"
            >
              How We Build Stories
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#52656b]">
              Clear thinking, open collaboration and a little curiosity at
              every step.
            </p>
          </div>

          <ol className="grid border-t border-[#1E3A4C]/15 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <li
                className="border-b border-[#1E3A4C]/15 py-7 md:border-r md:px-6 md:py-8 md:first:pl-0 xl:border-b-0 xl:last:border-r-0 xl:last:pr-0"
                key={step.number}
              >
                <span className="font-serif text-sm text-[#D96B43]">
                  {step.number}
                </span>
                <h3 className="mt-8 font-serif text-2xl tracking-[-0.035em] text-[#1E3A4C] sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-[#647477]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="about-title"
        className="scroll-mt-24 bg-[#ebe6dc] py-16 sm:py-20 lg:py-24"
        id="about"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 sm:px-8 md:grid-cols-2 md:gap-12 lg:gap-16 lg:px-12">
          <div className="relative overflow-hidden rounded-t-[45%] rounded-b-2xl bg-[#d6d1c6]">
            <img
              alt="Creative team exchanging ideas around a studio table"
              className="aspect-[1.12] w-full object-cover"
              loading="lazy"
              src={photos.team}
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-[#F7F4EE]/90 px-4 py-2 text-xs font-medium uppercase tracking-[0.13em] text-[#1E3A4C] backdrop-blur-sm sm:bottom-6 sm:left-6">
              Inside the studio · Delhi
            </span>
          </div>
          <div>
            <Eyebrow>Inside the studio</Eyebrow>
            <h2
              className="max-w-3xl font-serif text-4xl leading-[1.05] tracking-[-0.055em] text-[#1E3A4C] sm:text-5xl lg:text-6xl"
              id="about-title"
            >
              Everybody loves a good story, and we love to build them.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#52656b]">
              Cultre Boat is a creative studio specialising in brand
              strategy, PR, social media and digital creation. Based in
              Delhi, India, we find the human truth in a brand and turn it
              into thoughtful work people can connect with.
            </p>
            <ContactLink
              className="mt-7 inline-flex items-center gap-3 border-b border-[#D96B43] pb-2 text-sm font-semibold text-[#1E3A4C] transition-colors hover:text-[#D96B43]"
              navigate={navigate}
            >
              Tell us what you&apos;re building
              <ArrowUpRight aria-hidden="true" size={16} />
            </ContactLink>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="story-cta mx-auto flex max-w-7xl flex-col gap-8 rounded-[2rem] bg-[#1E3A4C] px-7 py-10 text-white sm:px-12 sm:py-14 md:flex-row md:items-end md:justify-between lg:px-16">
          <div>
            <Eyebrow light>Have a story worth sharing?</Eyebrow>
            <h2 className="max-w-2xl font-serif text-4xl leading-[1.02] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Let&apos;s make your next story matter.
            </h2>
          </div>
          <ContactLink
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#D96B43] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#1E3A4C] md:self-auto"
            navigate={navigate}
          >
            Start a Project
            <ArrowRight
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
              size={16}
            />
          </ContactLink>
        </div>
      </section>

      {activeProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#102a38]/80 p-4 backdrop-blur-sm sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveProject(null)
          }}
        >
          <div
            aria-labelledby="project-preview-title"
            aria-modal="true"
            className="relative my-auto grid w-full max-w-4xl overflow-hidden rounded-2xl bg-[#F7F4EE] shadow-2xl md:grid-cols-2"
            id="project-preview-dialog"
            role="dialog"
            tabIndex={-1}
          >
            <button
              aria-label="Close project preview"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F4EE]/90 text-[#1E3A4C] transition-colors hover:bg-white"
              onClick={() => setActiveProject(null)}
              ref={closeButtonRef}
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </button>
            <img
              alt={activeProject.imageAlt}
              className="h-64 w-full object-cover md:h-full md:min-h-[440px]"
              src={activeProject.image}
            />
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <Eyebrow>{activeProject.category} · Concept study</Eyebrow>
              <h2
                className="font-serif text-3xl leading-tight tracking-[-0.045em] text-[#1E3A4C] sm:text-4xl"
                id="project-preview-title"
              >
                {activeProject.title}
              </h2>
              <p className="mt-3 text-sm font-medium text-[#D96B43]">
                {activeProject.type}
              </p>
              <p className="mt-5 text-sm leading-7 text-[#52656b]">
                {activeProject.description}
              </p>
              <p className="mt-6 border-t border-[#1E3A4C]/15 pt-4 text-xs leading-5 text-[#6d7b7d]">
                An illustrative concept study, not a client commission.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default Home
