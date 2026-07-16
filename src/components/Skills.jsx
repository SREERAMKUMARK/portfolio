import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionReveal from "./SectionReveal";
import { skillCategories } from "../data/portfolioData";

function SkillBar({ skill }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-secondary-700 dark:text-secondary-200">{skill.name}</span>
        <span className="text-secondary-400 dark:text-secondary-500">{skill.level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary-900/8 dark:bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding py-24 sm:py-32 bg-secondary-50/50 dark:bg-white/[0.02]">
      <div className="container-max">
        <SectionReveal className="mb-14 max-w-2xl">
          <span className="eyebrow">Skills</span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-4xl">
            A well-rounded, practical toolkit
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <SectionReveal key={category.title} delay={(i % 3) * 0.08} className="card p-7">
              <h3 className="mb-6 font-heading text-lg font-semibold text-secondary-900 dark:text-white">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} />
                ))}
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
