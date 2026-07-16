import { HiOutlineAcademicCap } from "react-icons/hi2";
import SectionReveal from "./SectionReveal";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section-padding py-24 sm:py-32">
      <div className="container-max">
        <SectionReveal className="mb-14 max-w-2xl">
          <span className="eyebrow">Education</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
            Academic foundation
          </h2>
        </SectionReveal>

        <div className="mx-auto max-w-3xl space-y-6">
          {education.map((item) => (
            <SectionReveal key={item.school} className="card flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-accent-400">
                  <HiOutlineAcademicCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-secondary-900 dark:text-white">
                    {item.school}
                  </h3>
                  <p className="mt-1 text-sm text-secondary-500 dark:text-secondary-400">
                    {item.degree} · {item.field}
                  </p>
                  <p className="mt-1 text-sm font-medium text-primary-600 dark:text-accent-400">{item.period}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-secondary-900/5 dark:bg-white/5 px-5 py-3 sm:flex-col sm:items-end sm:gap-0">
                <span className="text-xs uppercase tracking-wide text-secondary-500 dark:text-secondary-400">
                  CGPA
                </span>
                <span className="font-heading text-2xl font-bold text-secondary-900 dark:text-white">
                  {item.cgpa}
                </span>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
