import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { CyberGridCanvas } from './components/CyberGridCanvas';
import { ProjectModal } from './components/ProjectModal';
import { ProjectVisual } from './components/ProjectVisual';
import {
  DEVELOPER_PROFILE,
  EXPERIENCE_TIMELINE,
  IMPACT_METRICS,
  LEARNING_FOCUS,
  PROJECTS,
  STACK_LAYERS,
  type ProjectCategory,
  type ProjectItem,
  type StackLayer,
} from './data/portfolioData';

type FilterOption = 'Todos' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['Todos', 'Full Stack', 'Frontend', 'Backend & APIs'];

const MARQUEE_ITEMS = [
  'React 19',
  'Next.js 15',
  'TypeScript',
  'NestJS',
  'Python & FastAPI',
  'PostgreSQL',
  'Prisma & TypeORM',
  'Docker',
  'Tailwind CSS',
  'Clean Architecture',
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeLayerId, setActiveLayerId] = useState<StackLayer['id']>('frontend');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: 'Proyecto Full Stack / Freelance',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredProjects =
    activeFilter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const activeLayer =
    STACK_LAYERS.find((layer) => layer.id === activeLayerId) ?? STACK_LAYERS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (trimmedName.length < 2) {
      setFormError('Por favor ingresá tu nombre.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Ingresá una dirección de email válida.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setFormError('Contame brevemente sobre el proyecto o propuesta (mínimo 10 caracteres).');
      return;
    }

    setFormError(null);
    setFormSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${formState.topic} — ${formState.name}`);
    const body = encodeURIComponent(
      `Hola Carolina,\n\nSoy ${formState.name} (${formState.email}).\n\n${formState.message}`
    );
    return `mailto:${DEVELOPER_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#07080D] text-[#F1F5F9]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080D]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Carolina Ariza
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#proyectos"
              className="transition-colors duration-150 hover:text-[#00F0FF] whitespace-nowrap shrink-0"
            >
              Proyectos
            </a>
            <a
              href="#trayectoria"
              className="transition-colors duration-150 hover:text-[#00F0FF] whitespace-nowrap shrink-0"
            >
              Trayectoria
            </a>
            <a
              href="#arquitectura"
              className="transition-colors duration-150 hover:text-[#00F0FF] whitespace-nowrap shrink-0"
            >
              Arquitectura
            </a>
            <a
              href="#contacto"
              className="transition-colors duration-150 hover:text-[#00F0FF] whitespace-nowrap shrink-0"
            >
              Contacto
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#contacto"
              className="cyber-chamfer-sm inline-flex min-h-[40px] items-center justify-center bg-[#00F0FF] px-4 py-2 text-xs font-semibold text-[#07080D] transition-colors duration-150 hover:bg-[#47F5FF] whitespace-nowrap shrink-0"
            >
              Hablemos
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="inicio" className="relative overflow-hidden border-b border-white/10">
          <CyberGridCanvas />

          <div className="relative z-10 mx-auto max-w-6xl px-6 pb-14 pt-12 md:pb-20 md:pt-16">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Editorial Typographic Hierarchy */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div className="space-y-6">
                  <p className="font-mono text-xs tracking-wide text-[#00F0FF]">
                    {DEVELOPER_PROFILE.location} · {DEVELOPER_PROFILE.role}
                  </p>

                  <h1 className="max-w-xl text-balance text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white">
                    Ingeniería de software con estética y precisión.
                  </h1>

                  <p className="max-w-lg text-base leading-relaxed text-slate-300 md:text-lg">
                    Construyo aplicaciones web escalables con{' '}
                    <span className="text-white font-medium">
                      React, Next.js, TypeScript y NestJS
                    </span>
                    , enfocadas en producto real, experiencia de usuario clara y código mantenible.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <a
                    href="#proyectos"
                    className="cyber-chamfer-sm inline-flex min-h-[44px] items-center gap-2.5 bg-[#00F0FF] px-6 py-3 text-sm font-semibold text-[#07080D] transition-transform duration-150 hover:bg-[#47F5FF] whitespace-nowrap shrink-0"
                  >
                    <span>Explorar proyectos</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={DEVELOPER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-[#00F0FF] whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub · {DEVELOPER_PROFILE.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: High-Impact Cyber Studio Showcase */}
              <div className="lg:col-span-6">
                <div className="cyber-chamfer relative h-full min-h-[320px] overflow-hidden border border-white/10 bg-[#0D1018]">
                  <img
                    src={DEVELOPER_PROFILE.heroImage}
                    alt="Estación de desarrollo de software de estética cyberpunk"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover lg:h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#07080D]/80 px-5 py-3.5 backdrop-blur-md">
                    <span className="font-mono text-xs text-slate-200">
                      React · Next.js · TypeScript · NestJS · PostgreSQL
                    </span>
                    <span className="font-mono text-xs text-[#00F0FF]">
                      {DEVELOPER_PROFILE.availability}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Quantitative Proof Row */}
            <div className="mt-12 grid grid-cols-2 border border-white/10 bg-[#0B0E16]/90 lg:grid-cols-4">
              {IMPACT_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-5 md:p-6 ${
                    idx > 0 ? 'border-t border-white/10 lg:border-t-0 lg:border-l' : ''
                  } ${idx % 2 === 1 ? 'border-l border-white/10 lg:border-l' : ''}`}
                >
                  <div className="font-display text-2xl font-bold tracking-tight text-white tabular-nums md:text-3xl">
                    {metric.value}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 md:text-sm">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Architectural Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-white/10 bg-[#0A0C13] py-3.5"
        >
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs tracking-wider text-slate-400">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#00F0FF]/50">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Section 01: Featured Projects Bento Grid */}
        <section id="proyectos" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
                01. Proyectos Destacados
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
                Selección de sistemas reales desarrollados y publicados en GitHub, abarcando plataformas comerciales, APIs REST y paneles administrativos.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filtrar proyectos por especialidad"
              className="flex flex-wrap items-center gap-1 border border-white/10 bg-[#0D1018] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option)}
                    className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#00F0FF] text-[#07080D] font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const isSpanTwo =
                (activeFilter === 'Todos' && index === 0) ||
                filteredProjects.length === 1 ||
                (filteredProjects.length % 2 === 1 && index === 0);

              return (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Ver arquitectura de ${project.title}`}
                  className={`group cyber-chamfer flex cursor-pointer flex-col overflow-hidden border border-white/10 bg-[#0D1018] transition-colors duration-200 hover:border-[#00F0FF]/50 ${
                    isSpanTwo ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <ProjectVisual
                    project={project}
                    className={
                      isSpanTwo
                        ? 'aspect-video w-full border-b border-white/10 lg:col-span-7 lg:aspect-auto lg:min-h-[320px] lg:border-b-0 lg:border-r'
                        : 'aspect-video w-full border-b border-white/10'
                    }
                  />

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 md:p-7 ${
                      isSpanTwo ? 'lg:col-span-5' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                        <span className="text-[#00F0FF]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-white transition-colors duration-150 group-hover:text-[#00F0FF] md:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                      <p className="font-mono text-xs leading-relaxed text-slate-400">
                        {project.stack.join(' · ')}
                      </p>

                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#00F0FF]">
                          <span>Inspeccionar arquitectura</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </span>

                        <div
                          className="flex items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Repositorio GitHub de ${project.title}`}
                            className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#131824] text-slate-300 transition-colors hover:border-[#00F0FF]/60 hover:text-[#00F0FF]"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Demo en vivo de ${project.title}`}
                              className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#131824] text-slate-300 transition-colors hover:border-[#00F0FF]/60 hover:text-[#00F0FF]"
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 02: Experience & Engineering Philosophy */}
        <section
          id="trayectoria"
          className="border-y border-white/10 bg-[#0A0C13] py-16 md:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
            {/* Left Column: Philosophy & Focus */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
                  02. Trayectoria e Impacto
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">
                  Experiencia real construyendo plataformas comerciales en equipo y acompañando nuevos talentos técnicos en su crecimiento profesional.
                </p>
              </div>

              <blockquote className="cyber-chamfer-sm border border-white/10 bg-[#0D1018] p-6 text-sm leading-relaxed text-slate-200 md:text-base">
                “{DEVELOPER_PROFILE.quote}”
              </blockquote>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-white">
                  Foco actual de profundización técnica
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/10 pt-3 font-mono text-xs text-slate-300">
                  {LEARNING_FOCUS.map((focus) => (
                    <div key={focus} className="py-1">
                      {focus}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={DEVELOPER_PROFILE.previousPortfolioLive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-[#00F0FF]"
                >
                  <span>Explorar edición anterior del portafolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Experience Timeline */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={item.id} className="py-7 first:pt-2 last:pb-2 md:py-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-white md:text-xl">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-[#00F0FF] tabular-nums">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-medium text-slate-400">
                      {item.organization}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                      {item.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#00F0FF]" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>

                    {item.linkUrl && item.linkLabel && (
                      <div className="mt-4">
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00F0FF] transition-opacity hover:opacity-80"
                        >
                          <span>{item.linkLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Interactive Architecture & Tech Stack Matrix */}
        <section id="arquitectura" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
              03. Arquitectura y Stack Tecnológico
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 md:text-base">
              Explorá cada capa técnica de mi flujo de trabajo y los repositorios reales donde las aplico en producción.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Layer Selector Tabs */}
            <div
              role="tablist"
              aria-label="Capas de arquitectura tecnológica"
              className="flex flex-col gap-2 lg:col-span-4"
            >
              {STACK_LAYERS.map((layer, idx) => {
                const isSelected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`cyber-chamfer-sm flex min-h-[56px] items-center justify-between border px-5 py-3.5 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#00F0FF]/70 bg-[#111726] text-white'
                        : 'border-white/10 bg-[#0D1018] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="font-display text-base font-semibold whitespace-nowrap shrink-0">
                      0{idx + 1}. {layer.label}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isSelected ? 'translate-x-0.5 text-[#00F0FF]' : 'text-slate-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Layer Detail Panel */}
            <div
              role="tabpanel"
              className="cyber-chamfer border border-white/10 bg-[#0D1018] p-6 md:p-8 lg:col-span-8"
            >
              <div className="border-b border-white/10 pb-5">
                <p className="font-mono text-xs text-[#00F0FF]">{activeLayer.label}</p>
                <h3 className="mt-1.5 text-xl font-semibold text-white md:text-2xl">
                  {activeLayer.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeLayer.description}
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {activeLayer.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="border border-white/10 bg-[#121622] p-4"
                  >
                    <div className="font-display text-base font-semibold text-white">
                      {tool.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {tool.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-xs font-medium text-slate-400">
                  Repositorios donde se aplica esta capa:
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {activeLayer.appliedIn.map((repo) => (
                    <a
                      key={repo.project}
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#00F0FF] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
                    >
                      <span>{repo.project}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Direct Contact & Lead Capture */}
        <section id="contacto" className="border-t border-white/10 bg-[#0A0C13] py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
                04. Contacto Directo
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 md:text-base">
                ¿Buscás sumar una Software Engineer Full Stack a tu equipo o lanzar un producto digital desde cero? Escribime y conversemos sobre tu proyecto.
              </p>

              <div className="space-y-3 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between gap-3 border border-white/10 bg-[#0D1018] px-4 py-3.5">
                  <div className="min-w-0">
                    <span className="block text-xs text-slate-400">Email profesional</span>
                    <a
                      href={`mailto:${DEVELOPER_PROFILE.email}`}
                      className="block truncate font-mono text-sm text-white hover:text-[#00F0FF]"
                    >
                      {DEVELOPER_PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-white/10 bg-[#131824] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#00F0FF]" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={DEVELOPER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between border border-white/10 bg-[#0D1018] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF]"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={DEVELOPER_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between border border-white/10 bg-[#0D1018] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF]"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="cyber-chamfer border border-white/10 bg-[#0D1018] p-6 md:p-8">
                {formSubmitted ? (
                  <div className="space-y-5 py-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center border border-[#00F0FF]/50 bg-[#00F0FF]/10 text-[#00F0FF]">
                      <Check className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        Mensaje preparado para enviar
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        Gracias, {formState.name}. Podés completar el envío directo desde tu cliente de correo o escribirme directamente a{' '}
                        <span className="font-mono text-[#00F0FF]">{DEVELOPER_PROFILE.email}</span>.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildMailtoHref()}
                        className="cyber-chamfer-sm inline-flex min-h-[42px] items-center gap-2 bg-[#00F0FF] px-5 py-2.5 text-sm font-semibold text-[#07080D] hover:bg-[#47F5FF] whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Abrir en mi cliente de email</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormState({
                            name: '',
                            email: '',
                            topic: 'Proyecto Full Stack / Freelance',
                            message: '',
                          });
                        }}
                        className="min-h-[42px] border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                      >
                        Enviar otro mensaje
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Nombre completo
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Tu nombre"
                          className="mt-2 w-full border border-white/15 bg-[#121622] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Correo electrónico
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="nombre@empresa.com"
                          className="mt-2 w-full border border-white/15 bg-[#121622] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Motivo de contacto
                      </label>
                      <select
                        id="contact-topic"
                        value={formState.topic}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="mt-2 w-full border border-white/15 bg-[#121622] px-4 py-3 text-sm text-white focus:border-[#00F0FF] focus:outline-none"
                      >
                        <option value="Proyecto Full Stack / Freelance">
                          Proyecto Full Stack / Freelance
                        </option>
                        <option value="Oportunidad Laboral Software Engineer">
                          Oportunidad Laboral Software Engineer
                        </option>
                        <option value="Desarrollo de Landing o E-Commerce">
                          Desarrollo de Landing o E-Commerce
                        </option>
                        <option value="Colaboración Técnica / Mentoría">
                          Colaboración Técnica / Mentoría
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Mensaje
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Contame sobre el producto, stack o desafío que querés resolver..."
                        className="mt-2 w-full resize-none border border-white/15 bg-[#121622] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#FF2A85]">
                        {formError}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <span className="font-mono text-xs text-slate-400">
                        Respuesta directa en 24h hábiles
                      </span>
                      <button
                        type="submit"
                        className="cyber-chamfer-sm inline-flex min-h-[44px] items-center gap-2 bg-[#00F0FF] px-6 py-2.5 text-sm font-semibold text-[#07080D] transition-colors duration-150 hover:bg-[#47F5FF] whitespace-nowrap shrink-0"
                      >
                        <Send className="h-4 w-4" />
                        <span>Enviar mensaje</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#07080D] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-white">Carolina Ariza</span>
            <span aria-hidden="true">·</span>
            <span>Buenos Aires, Argentina</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">2026</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00F0FF]"
            >
              GitHub
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#00F0FF]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              className="transition-colors hover:text-[#00F0FF]"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
