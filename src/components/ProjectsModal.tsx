import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type UIEvent } from "react";
import { site } from "../config/site";

const ease = [0.22, 1, 0.36, 1] as const;
const ICON_CDN = "https://cdn.jsdelivr.net/npm/simple-icons@11/icons";

type Project = (typeof site.projects)[number];

// Nombre de la tecnología -> slug de Simple Icons
const techIcons: Record<string, string> = {
  Astro: "astro",
  React: "react",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
};

function TechBadge({ name }: { name: string }) {
  const slug = techIcons[name];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 font-body text-xs text-ink">
      {slug && (
        <img
          src={`${ICON_CDN}/${slug}.svg`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="size-3.5"
        />
      )}
      {name}
    </span>
  );
}

function Slide({ project }: { project: Project }) {
  return (
    <article className="relative h-[min(80dvh,680px)] w-[88%] shrink-0 snap-center overflow-hidden rounded-[2.25rem] bg-neutral-900 md:w-[62%]">
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/30" />

      <div className="absolute inset-x-3 bottom-3 rounded-[1.75rem] border border-white/40 bg-white/60 p-5 text-ink shadow-xl backdrop-blur-2xl md:p-6">
        <p className="font-body text-[11px] uppercase tracking-[0.2em] text-neutral-600">
          {project.type}
        </p>
        <h3 className="mt-1 font-heading text-2xl font-bold">{project.title}</h3>
        <p className="mt-2 font-body text-sm text-neutral-800">
          {project.description}
        </p>

        <ul className="mt-3 space-y-1 font-body text-xs text-neutral-700">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <span aria-hidden="true">•</span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} name={tech} />
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-full bg-ink py-2.5 text-center font-body text-sm text-paper transition-opacity hover:opacity-80"
          >
            Ver proyecto
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Repositorio de ${project.title}`}
            title="Repositorio"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/80 transition-colors hover:bg-ink"
          >
            <img
              src={`${ICON_CDN}/github.svg`}
              alt=""
              aria-hidden="true"
              className="size-5"
            />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const projects = site.projects;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    const i =
      max > 0 ? Math.round((el.scrollLeft / max) * (projects.length - 1)) : 0;
    setIndex(i);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Proyectos"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm md:items-center md:p-8"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, ease }}
            className="flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[2.5rem] bg-neutral-100 shadow-2xl md:rounded-[2.5rem]"
          >
            {/* Barra superior con tirador y cierre */}
            <div className="relative flex flex-col items-center px-6 pb-2 pt-3">
              <span className="mb-4 h-1.5 w-10 rounded-full bg-neutral-300" />
              <div className="flex w-full items-center justify-between">
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                    {projects.length} proyectos
                  </p>
                  <h2 className="font-heading text-xl font-bold">
                    {site.viewWorksLabel}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar trabajos"
                  className="flex size-9 items-center justify-center rounded-full bg-neutral-800 text-paper transition-transform hover:scale-105"
                >
                  <svg
                    viewBox="0 0 12 12"
                    className="size-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <path d="M3 3L9 9M9 3L3 9" />
                  </svg>
                </button>
              </div>
            </div>

            <div
              onScroll={handleScroll}
              className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-3 md:gap-5 md:px-6 scrollbar-none [&::-webkit-scrollbar]:hidden"
            >
              {projects.map((project) => (
                <Slide key={project.title} project={project} />
              ))}
            </div>

            <div className="flex justify-center gap-1.5 pb-5 pt-2">
              {projects.map((p, i) => (
                <span
                  key={p.title}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-5 bg-ink" : "w-1.5 bg-neutral-400"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}