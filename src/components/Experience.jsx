import { HiOutlineBriefcase } from "react-icons/hi2";
import SectionReveal from "./SectionReveal";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="section-padding py-24 sm:py-32">
      <div className="container-max">
        <SectionReveal className="mb-14 max-w-2xl">
          <span className="eyebrow">Experience</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
            Where I've applied what I've learned
          </h2>
        </SectionReveal>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary-500/50 via-secondary-900/10 to-transparent dark:via-white/10 sm:left-6" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <SectionReveal key={item.company} delay={i * 0.1} className="relative pl-14 sm:pl-20">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-secondary-800 border border-primary-500/30 shadow-glass dark:shadow-glass-dark sm:h-12 sm:w-12">
                  <HiOutlineBriefcase className="h-4 w-4 text-primary-500 dark:text-accent-400 sm:h-5 sm:w-5" />
                </div>

                <div className="card p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-semibold text-secondary-900 dark:text-white">
                      {item.role}
                    </h3>
                    <span className="rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-600 dark:text-accent-400">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-secondary-500 dark:text-secondary-400">
                    {item.company}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-secondary-600 dark:text-secondary-300"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500 dark:bg-accent-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
