import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "AI Dashboard",
    description: "Real-time analytics dashboard with AI-powered insights and predictive modeling.",
    tags: ["React", "Python", "TensorFlow"],
    color: "from-primary/20 to-accent/20",
  },
  {
    title: "E-Commerce Platform",
    description: "Full-stack marketplace with payment integration, inventory management, and analytics.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    color: "from-glow-warm/20 to-primary/20",
  },
  {
    title: "Social Media App",
    description: "Real-time social platform with stories, live streaming, and AI content moderation.",
    tags: ["React Native", "Firebase", "Node.js"],
    color: "from-accent/20 to-glow-warm/20",
  },
  {
    title: "DevOps Pipeline",
    description: "Automated CI/CD pipeline with containerized microservices and monitoring.",
    tags: ["Docker", "Kubernetes", "Go"],
    color: "from-primary/20 to-glow-warm/20",
  },
  {
    title: "Blockchain Wallet",
    description: "Secure cryptocurrency wallet with multi-chain support and DeFi integration.",
    tags: ["Solidity", "Web3.js", "React"],
    color: "from-glow-warm/20 to-accent/20",
  },
  {
    title: "Portfolio CMS",
    description: "Headless CMS with drag-and-drop builder and theme customization engine.",
    tags: ["TypeScript", "GraphQL", "Prisma"],
    color: "from-accent/20 to-primary/20",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative section-padding" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">02. Projects</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Things I've <span className="text-gradient">Built</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
              className="group relative glass rounded-xl overflow-hidden cursor-pointer"
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-mono text-sm font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <Github size={18} className="text-muted-foreground hover:text-primary transition-colors" />
                    <ExternalLink size={18} className="text-muted-foreground hover:text-primary transition-colors" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono text-primary/70 bg-primary/5 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
