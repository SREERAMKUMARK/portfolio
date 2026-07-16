import { HiOutlineSparkles } from "react-icons/hi2";
import SectionReveal from "./SectionReveal";
import { achievements } from "../data/portfolioData";

export default function Achievements() {
  return (
    <section className="section-padding py-24 sm:py-32 bg-secondary-50/50 dark:bg-white/[0.02]">
      <div className="container-max">
        <SectionReveal className="mb-14 max-w-2xl">
          <span className="eyebrow">Achievements</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
            Milestones along the way
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {achievements.map((item, i) => (
            <SectionReveal
              key={item}
              delay={(i % 6) * 0.06}
              className="card group flex flex-col items-center gap-3 p-6 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 transition-colors group-hover:bg-primary-500 group-hover:text-white dark:text-accent-400">
                <HiOutlineSparkles className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-secondary-700 dark:text-secondary-200">{item}</p>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
