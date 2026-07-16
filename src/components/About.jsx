import SectionReveal from "./SectionReveal";
import { aboutContent } from "../data/portfolioData";
import useCountUp from "../hooks/useCountUp";

function StatCard({ stat, index }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    <SectionReveal delay={index * 0.08} className="card p-6 text-center">
      <div ref={ref} className="font-heading text-3xl font-bold text-secondary-900 dark:text-white sm:text-4xl">
        {value}
        <span className="text-primary-500 dark:text-accent-400">{stat.suffix}</span>
      </div>
      <p className="mt-2 text-sm text-secondary-500 dark:text-secondary-400">{stat.label}</p>
    </SectionReveal>
  );
}

export default function About() {
  return (
    <section id="about" className="section-padding py-24 sm:py-32">
      <div className="container-max">
        <SectionReveal className="mb-14 max-w-2xl">
          <span className="eyebrow">About Me</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
            Engineering thoughtful software, end to end
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <SectionReveal className="card lg:col-span-3 p-8 sm:p-10" delay={0.05}>
            <div className="space-y-5">
              {aboutContent.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-secondary-600 dark:text-secondary-300 sm:text-lg">
                  {p}
                </p>
              ))}
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 gap-5 lg:col-span-2">
            {aboutContent.stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
