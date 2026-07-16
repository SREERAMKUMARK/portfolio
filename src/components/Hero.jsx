import { motion } from "framer-motion";
import { HiOutlineArrowDown, HiOutlineDocumentArrowDown, HiOutlineEnvelope } from "react-icons/hi2";
import { HiOutlineCode } from "react-icons/hi";
import { profile } from "../data/portfolioData";
import useTypingEffect from "../hooks/useTypingEffect";

function DeveloperIllustration() {
  return (
    <svg viewBox="0 0 480 420" className="h-full w-full" role="img" aria-label="Illustration of a developer working on a laptop">
      <defs>
        <linearGradient id="heroGrad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="heroGrad2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1D4FC4" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <ellipse cx="240" cy="360" rx="170" ry="18" fill="#0F172A" opacity="0.06" />

      {/* Desk */}
      <rect x="70" y="300" width="340" height="14" rx="7" fill="url(#heroGrad2)" opacity="0.15" />

      {/* Chair */}
      <rect x="150" y="180" width="14" height="120" rx="7" fill="#0F172A" opacity="0.12" />

      {/* Person body */}
      <rect x="180" y="150" width="90" height="110" rx="28" fill="url(#heroGrad1)" />
      <circle cx="225" cy="120" r="34" fill="#F8FAFC" stroke="#2563EB" strokeWidth="3" />

      {/* Arms */}
      <rect x="150" y="190" width="60" height="16" rx="8" fill="url(#heroGrad1)" transform="rotate(8 150 190)" />
      <rect x="255" y="190" width="60" height="16" rx="8" fill="url(#heroGrad1)" transform="rotate(-10 315 190)" />

      {/* Laptop */}
      <g transform="translate(178,240)">
        <rect x="0" y="0" width="110" height="70" rx="6" fill="#0F172A" />
        <rect x="6" y="6" width="98" height="52" rx="3" fill="#0B1220" />
        <rect x="14" y="14" width="45" height="4" rx="2" fill="#38BDF8" opacity="0.9" />
        <rect x="14" y="22" width="70" height="4" rx="2" fill="#2563EB" opacity="0.7" />
        <rect x="14" y="30" width="55" height="4" rx="2" fill="#38BDF8" opacity="0.6" />
        <rect x="14" y="38" width="65" height="4" rx="2" fill="#2563EB" opacity="0.5" />
        <rect x="-6" y="68" width="122" height="8" rx="4" fill="#1C2740" />
      </g>

      {/* Floating code chip */}
      <motion.g
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="330" y="120" width="90" height="48" rx="12" fill="white" stroke="#E4E9F0" />
        <text x="345" y="149" fontFamily="monospace" fontSize="18" fill="#2563EB">{"</>"}</text>
      </motion.g>

      {/* Floating AI chip */}
      <motion.g
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <rect x="50" y="90" width="86" height="48" rx="12" fill="white" stroke="#E4E9F0" />
        <text x="70" y="120" fontFamily="'Space Grotesk', sans-serif" fontSize="16" fontWeight="700" fill="#38BDF8">AI</text>
      </motion.g>

      {/* Floating database chip */}
      <motion.g
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <rect x="60" y="240" width="80" height="44" rx="12" fill="white" stroke="#E4E9F0" />
        <ellipse cx="100" cy="256" rx="16" ry="6" fill="none" stroke="#2563EB" strokeWidth="2" />
        <path d="M84 256 v10 a16 6 0 0 0 32 0 v-10" fill="none" stroke="#2563EB" strokeWidth="2" />
      </motion.g>
    </svg>
  );
}

export default function Hero() {
  const typed = useTypingEffect(profile.roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20 sm:pt-36"
    >
      {/* Background grid */}
      <div className="absolute inset-0 -z-20 bg-grid-light bg-grid opacity-70 dark:bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      {/* Gradient blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary-500/25 blur-3xl animate-blob" />
        <div
          className="absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-accent-400/20 blur-3xl animate-blob"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-400/15 blur-3xl animate-blob"
          style={{ animationDelay: "6s" }}
        />
      </div>

      <div className="container-max section-padding grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 shadow-glass dark:shadow-glass-dark">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500" />
            </span>
            <span className="text-xs font-medium text-secondary-600 dark:text-secondary-300">
              Open to Software Engineering roles
            </span>
          </div>

          <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-secondary-900 dark:text-white sm:text-6xl lg:text-[3.6rem]">
            {profile.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-secondary-600 dark:text-secondary-300 sm:text-xl">
            {profile.titles.map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-secondary-400" />}
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex h-8 items-center font-heading text-xl font-semibold text-gradient sm:text-2xl">
            <HiOutlineCode className="mr-2 h-5 w-5 text-primary-500 dark:text-accent-400" />
            {typed}
            <span className="ml-1 inline-block h-6 w-[2px] animate-blink bg-primary-500 dark:bg-accent-400" />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary-600 dark:text-secondary-300 sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={profile.resumeUrl} download className="btn-primary">
              <HiOutlineDocumentArrowDown className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-secondary"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-2 text-sm font-semibold text-secondary-900 dark:text-white group"
            >
              <HiOutlineEnvelope className="h-4 w-4 text-primary-500 dark:text-accent-400" />
              Contact Me
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <DeveloperIllustration />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-secondary-500 dark:text-secondary-400 sm:flex"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
        <HiOutlineArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
