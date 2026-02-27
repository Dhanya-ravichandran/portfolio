import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Award, Coffee } from "lucide-react";

const stats = [
  { icon: Code2, label: "Projects Completed", value: "50+" },
  { icon: Rocket, label: "Years Experience", value: "5+" },
  { icon: Award, label: "Awards Won", value: "12" },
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
              I'm a passionate developer who loves building things that live on the internet. 
              My interest in web development started back in 2018 when I decided to try customizing 
              a Tumblr theme — turns out hacking together a custom reblog button taught me a lot 
              about HTML & CSS!
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Fast-forward to today, I've had the privilege of working at a start-up, a large 
              corporation, and a student-led design studio. My main focus these days is building 
              accessible, inclusive products and digital experiences.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or writing articles about web development.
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
