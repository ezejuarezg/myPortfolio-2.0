import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { useCallback, useRef, useState, type MouseEvent } from "react";
import { site } from "../config/site";
import ProjectsModal from "./ProjectsModal";

const ease = [0.22, 1, 0.36, 1] as const;
const ICON_CDN = "https://cdn.jsdelivr.net/npm/simple-icons@11/icons";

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
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const drawIn: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease } },
};

function Highlight({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] overflow-visible sm:-inset-x-4 sm:-inset-y-4 sm:w-[calc(100%+2rem)]"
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
      className="relative mx-auto aspect-square w-3/5 max-w-60 sm:w-2/3 md:mx-0 md:ml-auto md:w-full md:max-w-sm"
    >
      <img
        src={site.photo}
        alt={site.photoAlt}
        className="h-full w-full rounded-xl object-cover"
      />
    </motion.div>
  );
}

type Social = {
  label: string;
  icon: string;
  href: string;
  external?: boolean;
  onClick?: (e: LinkEvent) => void;
};

const socials: Social[] = [
  {
    label: "Instagram",
    icon: "instagram",
    href: site.instagramUrl,
    external: true,
  },
  {
    label: "GitHub",
    icon: "github",
    href: site.githubUrl,
    external: true,
  },
  {
    label: "WhatsApp",
    icon: "whatsapp",
    href: "#",
    onClick: openWhatsapp,
  },
];

function SocialLinks() {
  return (
    <motion.div variants={fadeUp} className="mt-5 flex gap-2.5 sm:mt-6 sm:gap-3">
      {socials.map((s) => (
        <motion.a
          key={s.label}
          href={s.href}
          onClick={s.onClick}
          target={s.external ? "_blank" : undefined}
          rel={s.external ? "noreferrer" : undefined}
          aria-label={s.label}
          title={s.label}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="flex size-10 items-center justify-center rounded-full bg-neutral-200 transition-colors hover:bg-neutral-300 sm:size-11"
        >
          <img
            src={`${ICON_CDN}/${s.icon}.svg`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="size-5"
          />
        </motion.a>
      ))}
    </motion.div>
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
  const closeProjects = useCallback(() => setOpen(false), []);
  const enter = reduce ? false : "hidden";

  return (
    <main className="flex min-h-dvh items-center justify-center bg-paper p-3 sm:p-4 md:p-10">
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
            className="rounded-full bg-paper px-6 py-3 font-body text-sm text-ink shadow-lg transition-colors hover:bg-ink hover:text-paper"
          >
            Mostrar portfolio
          </motion.button>
        ) : (
          <motion.div
            key="card"
            ref={cardRef}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease }}
            className="w-full max-w-5xl overflow-hidden rounded-xl bg-paper shadow-xl shadow-sky-900/20"
          >
            <div className="flex items-center gap-2 border-b border-black/10 bg-neutral-200 px-3 py-3 sm:px-4 sm:py-3">
              <WindowControls
                onClose={() => setClosed(true)}
                onMinimize={() => setMinimized((v) => !v)}
                onMaximize={() => toggleFullscreen(cardRef.current)}
              />
            </div>

            <motion.div
              initial={false}
              animate={{ opacity: minimized ? 0 : 1 }}
              transition={{ duration: 0.3 }}
              className={minimized ? "pointer-events-none" : ""}
            >
              <motion.div
                initial={enter}
                animate="show"
                variants={stagger}
                className="flex flex-col bg-paper px-4 py-6 sm:px-8 md:min-h-140 md:px-14 md:py-12"
              >
                <header className="flex items-center justify-between gap-3">
                  <motion.h1
                    variants={fadeUp}
                    className="font-heading text-base font-bold text-ink sm:text-xl md:text-2xl"
                  >
                    {site.name}
                  </motion.h1>
                  <motion.div variants={fadeUp} className="ml-auto shrink-0">
                    <div className="inline-flex rounded-full bg-neutral-200 p-1.5">
                      <motion.button
                        type="button"
                        onClick={() => setOpen(true)}
                        whileTap={{ scale: 0.97 }}
                        className="rounded-full bg-paper px-3 py-1.5 font-body text-xs text-ink shadow-sm transition-shadow hover:shadow-md sm:px-4 sm:text-sm"
                      >
                        {site.viewWorksLabel}
                      </motion.button>
                    </div>
                  </motion.div>
                </header>

                <div className="mt-6 grid flex-1 grid-cols-1 items-center gap-6 sm:mt-8 md:mt-0 md:grid-cols-2 md:gap-10">
                  <div className="relative">
                    <motion.h2
                      variants={fadeUp}
                      className="font-heading text-xl font-bold leading-[1.4] text-ink sm:text-3xl md:text-[2.6rem]"
                    >
                      {site.intro} <Highlight>{site.highlight}</Highlight>
                      <br className="hidden md:block" />
                      {site.rest}{" "}
                      <span className="md:whitespace-nowrap">
                        {site.between} <Squiggle>{site.highlight2}</Squiggle>
                      </span>
                      <br className="hidden md:block" />
                      {site.tail}
                    </motion.h2>

                    <motion.p
                      variants={fadeUp}
                      className="mt-4 max-w-md font-body text-sm leading-relaxed text-neutral-600 md:mt-6 md:text-base"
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

                    <SocialLinks />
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

      <ProjectsModal open={open} onClose={closeProjects} />
    </main>
  );
}