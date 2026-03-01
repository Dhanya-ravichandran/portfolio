import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Brain, Coffee } from "lucide-react";

const stats = [
  { icon: Code2, label: "Projects Completed", value: "20+" },
  { icon: Rocket, label: "Internships", value: "2+" },
  { icon: Brain, label: "Skills", value: "12+" },
  { icon: Coffee, label: "Cups of Coffee", value: "∞" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">01. About Me</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Crafting <span className="text-gradient">Digital</span> Experiences
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              I’m a Computer Science graduate passionate about data science and artificial intelligence. 
              My interest in technology started with curiosity about how data can influence decisions — 
              and that curiosity quickly turned into building machine learning models, ETL pipelines, 
              and AI-powered applications that solve real-world problems.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Fast-forward to today, I’ve had the opportunity to work as a Data Science Intern, 
              where I built an LSTM-based stock forecasting model, developed an NLP-powered resume screening system, 
              and worked on cloud-based data engineering projects using Azure. 
              My main focus these days is designing scalable AI systems and
              transforming raw data into meaningful insights that create measurable impact.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I’m not working with data, you’ll find me exploring advancements in Generative AI,
              experimenting with new ML tools, or strengthening my problem-solving skills. 
              Beyond tech, I’m also a state-level hockey player — 
              an experience that has shaped my discipline, resilience, and team mindset both on and off the field.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-xl p-6 text-center group cursor-default"
              >
                <stat.icon className="mx-auto mb-3 text-primary group-hover:text-glow-accent transition-colors" size={28} />
                <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
