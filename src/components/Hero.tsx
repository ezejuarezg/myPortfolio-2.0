import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { site } from "../config/site";

const ease = [0.22, 1, 0.36, 1] as const;

type LinkEvent = MouseEvent<HTMLAnchorElement>;

function openWhatsapp(e: LinkEvent) {
  e.preventDefault();
  window.open(atob(site.whatsappCode), "_blank", "noopener,noreferrer");
}

function openEmail(e: LinkEvent) {
  e.preventDefault();
  window.location.href = atob(site.emailCode);
}

function toggleFullscreen(el: HTMLElement | null) {
  if (!el) return;
  if (document.fullscreenElement) {
    void document.exitFullscreen();
  } else {
    void el.requestFullscreen?.();
  }
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const drawIn: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease } },
};

const cardsStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const cardIn: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease } },
};

function Highlight({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-4 -inset-y-4 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] overflow-visible"
      >
        <motion.path
          d="M8 40 C 30 6, 260 6, 292 40 C 300 60, 280 76, 150 76 C 40 76, 4 60, 8 40 Z"
          fill="none"
          stroke="#a6d8f7"
          strokeWidth="3"
          strokeLinecap="round"
          variants={drawIn}
        />
      </svg>
    </span>
  );
}

function Squiggle({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 200 10"
        preserveAspectRatio="none"
        className="absolute -bottom-1 left-0 h-2 w-full"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.8, ease }}
      >
        <motion.path
          d="M0 5 Q 10 0 20 5 T 40 5 T 60 5 T 80 5 T 100 5 T 120 5 T 140 5 T 160 5 T 180 5 T 200 5"
          fill="none"
          stroke="#ff7a7a"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.svg>
    </span>
  );
}

type WindowControlsProps = {
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  closeLabel?: string;
};

function WindowControls({
  onClose,
  onMinimize,
  onMaximize,
  closeLabel = "Cerrar",
}: WindowControlsProps) {
  const dot = "flex size-4 items-center justify-center rounded-full";
  return (
    <div className="ml-auto flex items-center gap-2">
      <button
        type="button"
        onClick={onMinimize}
        aria-label="Minimizar"
        title="Minimizar"
        className={`${dot} bg-[#ffbd2e] text-[#9a6700]`}
      >
        <svg
          viewBox="0 0 12 12"
          className="size-2.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <line x1="3" y1="6" x2="9" y2="6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={onMaximize}
        aria-label="Pantalla completa"
        title="Pantalla completa"
        className={`${dot} bg-[#28c840] text-[#0f6b1f]`}
      >
        <svg
          viewBox="0 0 12 12"
          className="size-2.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <rect x="3" y="3" width="6" height="6" rx="1" />
        </svg>
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        title={closeLabel}
        className={`${dot} bg-[#ff5f57] text-[#8a1f19]`}
      >
        <svg
          viewBox="0 0 12 12"
          className="size-2.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M3.5 3.5L8.5 8.5M8.5 3.5L3.5 8.5" />
        </svg>
      </button>
    </div>
  );
}

function Illustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease, delay: 0.4 }}
      className="relative ml-auto aspect-square w-full max-w-sm"
    >
      <img
        src={site.photo}
        alt={site.photoAlt}
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

function ProjectsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    if (!open) {
      setMinimized(false);
      return;
    }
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Trabajos"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 backdrop-blur-sm md:p-8"
        >
          <motion.div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.45, ease }}
            className="flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-paper shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-black/10 bg-neutral-200 px-4 py-3">
              <span className="font-heading text-sm font-bold">
                {site.viewWorksLabel}
              </span>
              <WindowControls
                closeLabel="Cerrar trabajos"
                onClose={onClose}
                onMinimize={() => setMinimized((v) => !v)}
                onMaximize={() => toggleFullscreen(modalRef.current)}
              />
            </div>

            <motion.div
              initial={false}
              animate={{ height: minimized ? 0 : "auto" }}
              transition={{ duration: 0.4, ease }}
              className="min-h-0 overflow-hidden"
            >
              <motion.ul
                variants={cardsStagger}
                initial="hidden"
                animate="show"
                className="grid gap-4 overflow-y-auto p-4 md:grid-cols-3 md:p-8"
              >
                {site.projects.map((project) => (
                  <motion.li key={project.title} variants={cardIn}>
                    <motion.a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -6 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                      className="relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper"
                      style={{ backgroundColor: project.color }}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="relative">
                        <h3 className="font-heading text-2xl font-bold">
                          {project.title}
                        </h3>
                        <p className="mt-2 font-body text-sm md:text-base">
                          {project.description}
                        </p>
                        <span className="mt-6 block font-body text-xs uppercase tracking-[0.2em]">
                          Ver proyecto →
                        </span>
                      </div>
                    </motion.a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const linkHover = { color: "#ff7a7a" };
const linkClass = "underline underline-offset-4";

export default function Portfolio() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [closed, setClosed] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeModal = () => setOpen(false);
  const enter = reduce ? false : "hidden";

  return (
    <main className="flex min-h-dvh items-center justify-center bg-paper p-4 md:p-10">
      <AnimatePresence mode="wait">
        {closed ? (
          <motion.button
            key="restore"
            type="button"
            onClick={() => setClosed(false)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease }}
            className="rounded-full bg-paper px-6 py-3 font-body text-sm shadow-lg transition-colors hover:bg-ink hover:text-paper"
          >
            Mostrar portfolio
          </motion.button>
        ) : (
          <motion.div
            key="card"
            ref={cardRef}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.9, ease }}
            className="w-full max-w-5xl overflow-hidden rounded-xl bg-paper shadow-2xl shadow-sky-900/20"
          >
            <div className="flex items-center gap-2 border-b border-black/10 bg-neutral-200 px-4 py-3">
              <WindowControls
                onClose={() => setClosed(true)}
                onMinimize={() => setMinimized((v) => !v)}
                onMaximize={() => toggleFullscreen(cardRef.current)}
              />
            </div>

            <motion.div
              initial={{ height: "auto" }}
              animate={{ height: minimized ? 0 : "auto" }}
              transition={{ duration: 0.4, ease }}
              className="overflow-hidden"
            >
              <motion.div
                initial={enter}
                animate="show"
                variants={stagger}
                className="flex min-h-140 flex-col bg-paper px-6 py-8 md:px-14 md:py-12"
              >
                <header className="flex items-center justify-between">
                  <motion.h1
                    variants={fadeUp}
                    className="font-heading text-xl font-bold md:text-2xl"
                  >
                    {site.name}
                  </motion.h1>
                  <motion.div variants={fadeUp} className="ml-auto">
                    <motion.button
                      type="button"
                      onClick={() => setOpen(true)}
                      whileHover={reduce ? undefined : { scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-full border border-neutral-300 px-4 py-1.5 font-body text-sm transition-colors hover:bg-ink hover:text-paper"
                    >
                      {site.viewWorksLabel}
                    </motion.button>
                  </motion.div>
                </header>

                <div className="grid flex-1 grid-cols-1 items-center gap-10 md:grid-cols-2">
                  <div className="relative">
                    <motion.h2
                      variants={fadeUp}
                      className="font-heading text-3xl font-bold leading-[1.40] md:text-[2.6rem]"
                    >
                      {site.intro} <Highlight>{site.highlight}</Highlight>
                      <br />
                      {site.rest}{" "}
                      <span className="whitespace-nowrap">
                        {site.between} <Squiggle>{site.highlight2}</Squiggle>
                      </span>
                      <br />
                      {site.tail}
                    </motion.h2>

                    <motion.p
                      variants={fadeUp}
                      className="mt-6 max-w-md font-body text-sm leading-relaxed text-neutral-600 md:text-base"
                    >
                      {site.links.prefix}
                      {site.links.middle}{" "}
                      <motion.a
                        whileHover={linkHover}
                        href={site.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={linkClass}
                      >
                        {site.links.instagram}
                      </motion.a>
                      , o por{" "}
                      <motion.a
                        whileHover={linkHover}
                        href="#"
                        onClick={openWhatsapp}
                        className={linkClass}
                      >
                        {site.links.whatsapp}
                      </motion.a>
                      , o mediante{" "}
                      <motion.a
                        whileHover={linkHover}
                        href="#"
                        onClick={openEmail}
                        className={linkClass}
                      >
                        {site.links.email}
                      </motion.a>
                      , encontrá mi código en{" "}
                      <motion.a
                        whileHover={linkHover}
                        href={site.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={linkClass}
                      >
                        {site.links.github}
                      </motion.a>{" "}
                      y, {site.links.suffix}
                    </motion.p>
                  </div>

                  <div className="relative">
                    <Illustration />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectsModal open={open} onClose={closeModal} />
    </main>
  );
}
