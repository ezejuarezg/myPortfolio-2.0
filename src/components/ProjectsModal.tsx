import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "../config/site";

const ease = [0.22, 1, 0.36, 1] as const;
const ICON_CDN = "https://cdn.jsdelivr.net/npm/simple-icons@11/icons";

type Project = (typeof site.projects)[number];

const techIcons: Record<string, string> = {
  Astro: "astro",
  React: "react",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
};

function TechBadge({ name }: { name: string }) {
  const slug = techIcons[name];
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 font-body text-[11px] text-ink sm:gap-1.5 sm:py-1 sm:text-xs">
      {slug && (
        <img
          src={`${ICON_CDN}/${slug}.svg`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="size-3"
        />
      )}
      {name}
    </span>
  );
}

function ProjectInfo({ project }: { project: Project }) {
  return (
    <div className="rounded-3xl border border-black/5 bg-paper p-4 text-ink shadow-md sm:p-6 md:p-8">
      <p className="font-body text-[10px] uppercase tracking-[0.2em] text-neutral-500 sm:text-[11px]">
        {project.type}
      </p>
      <h3 className="mt-1 font-heading text-lg font-bold sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-1.5 font-body text-sm leading-snug text-neutral-700 sm:mt-2">
        {project.description}
      </p>

      <ul className="mt-3 space-y-0.5 font-body text-xs text-neutral-600 sm:mt-4 sm:space-y-1">
        {project.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <span aria-hidden="true">•</span>
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
        {project.technologies.map((tech) => (
          <TechBadge key={tech} name={tech} />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 sm:mt-6">
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="flex-1 rounded-full bg-ink py-2 text-center font-body text-sm text-paper transition-opacity hover:opacity-80 sm:py-2.5"
        >
          Ver proyecto
        </a>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`Repositorio de ${project.title}`}
          title="Repositorio"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 transition-colors hover:bg-ink sm:size-10"
        >
          <img
            src={`${ICON_CDN}/github.svg`}
            alt=""
            aria-hidden="true"
            className="size-4 sm:size-5"
          />
        </a>
      </div>
    </div>
  );
}

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  const label = direction === "prev" ? "Proyecto anterior" : "Proyecto siguiente";
  const side =
    direction === "prev"
      ? "left-1 md:-left-16 max-md:left-[calc(50%-2.5rem)]"
      : "right-1 md:-right-16 max-md:right-[calc(50%-2.5rem)]";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`absolute top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/60 text-ink shadow-md backdrop-blur-sm transition-colors hover:bg-white/90 md:size-12 max-md:top-auto max-md:bottom-14 max-md:translate-y-0 ${side}`}
    >
      <svg
        viewBox="0 0 12 12"
        className="size-3.5 md:size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {direction === "prev" ? (
          <path d="M7.5 2.5L4 6l3.5 3.5" />
        ) : (
          <path d="M4.5 2.5L8 6l-3.5 3.5" />
        )}
      </svg>
    </button>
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
  const total = projects.length;
  const project = projects[index];

  useEffect(() => {
    if (!open) return;
    setIndex(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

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
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 backdrop-blur-[2px] sm:p-4 md:p-8"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease }}
            className="relative flex w-full max-w-md flex-col items-center pb-16 md:pb-0"
          >
            <ArrowButton direction="prev" onClick={prev} />
            <ArrowButton direction="next" onClick={next} />

            <div className="w-full md:px-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease }}
                >
                  <ProjectInfo project={project} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex gap-1.5">
              {projects.map((p, i) => (
                <span
                  key={p.title}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-5 bg-white" : "w-1.5 bg-white/50"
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