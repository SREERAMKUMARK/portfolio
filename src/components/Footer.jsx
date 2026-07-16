import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="section-padding border-t border-secondary-900/5 dark:border-white/10 py-10">
      <div className="container-max flex flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="text-sm text-secondary-500 dark:text-secondary-400">
          Built with React + Tailwind + Framer Motion
        </p>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-secondary-500 transition-colors hover:text-primary-500 dark:text-secondary-400 dark:hover:text-accent-400"
          >
            <FaGithub className="h-5 w-5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-secondary-500 transition-colors hover:text-primary-500 dark:text-secondary-400 dark:hover:text-accent-400"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-secondary-500 transition-colors hover:text-primary-500 dark:text-secondary-400 dark:hover:text-accent-400"
          >
            <HiOutlineEnvelope className="h-5 w-5" />
          </a>
        </div>

        <p className="text-sm text-secondary-500 dark:text-secondary-400">
          © 2026 {profile.name.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
