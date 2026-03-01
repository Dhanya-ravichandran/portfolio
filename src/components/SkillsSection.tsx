import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "Python", level: 95 },
  { name: "SQL", level: 90 },
  { name: "Statistical Analysis", level: 88 },
  { name: "Machine Learning", level: 82 },
  { name: "Deep Learning", level: 78 },
  { name: "Azure Data Engineering", level: 70 },
  { name: "RAG", level: 85 },
  { name: "LLMs", level: 79 },
  { name: "NLP", level: 83 },
  { name: "Tableau", level: 85 },
  { name: "Git", level: 86 },
  { name: "GitHub", level: 87 },
  { name: "Linux", level: 83 },
  { name: "Excel", level: 80 }
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">03. Skills</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            My <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-mono text-foreground">{skill.name}</span>
                <motion.span
                  className="text-sm font-mono text-primary"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.08 }}
                >
                  {skill.level}%
                </motion.span>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
