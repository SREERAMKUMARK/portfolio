import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineArrowTopRightOnSquare, HiOutlineCodeBracket } from "react-icons/hi2";
import SectionReveal from "./SectionReveal";
import { projects } from "../data/portfolioData";

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 8 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <SectionReveal delay={index * 0.1}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        style={{ transformStyle: "preserve-3d", transformPerspective: 1000 }}
        className="card group relative overflow-hidden p-8 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="eyebrow">{project.subtitle}</p>
            <h3 className="mt-2 font-heading text-2xl font-bold text-secondary-900 dark:text-white sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-accent-400">
            <HiOutlineCodeBracket className="h-6 w-6" />
          </div>
        </div>

        <div className="relative mt-5 flex flex-wrap gap-2">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-secondary-900/10 dark:border-white/10 bg-secondary-900/5 dark:bg-white/5 px-3 py-1 text-xs font-medium text-secondary-600 dark:text-secondary-300"
            >
              {badge}
            </span>
          ))}
        </div>

        <p className="relative mt-6 max-w-2xl text-sm leading-relaxed text-secondary-600 dark:text-secondary-300 sm:text-base">
          {project.description}
        </p>

        <div className="relative mt-8 flex flex-wrap items-center gap-4">
          <a href={project.primaryCta.href} target="_blank" rel="noreferrer" className="btn-primary">
            {project.primaryCta.label}
            <HiOutlineArrowTopRightOnSquare className="h-4 w-4" />
          </a>
          <a
            href={project.secondaryCta.href}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            {project.secondaryCta.label}
          </a>
        </div>
      </motion.div>
    </SectionReveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding py-24 sm:py-32 bg-secondary-50/50 dark:bg-white/[0.02]">
      <div className="container-max">
        <SectionReveal className="mb-14 max-w-2xl">
          <span className="eyebrow">Projects</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
            Selected work
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
