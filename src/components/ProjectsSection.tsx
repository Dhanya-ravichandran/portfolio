import { color, motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Factory, Github } from "lucide-react";

const projects = [
  {
    title: "Agentic AI Compliance Analysis System",
    description: "Multi-agent RAG system built with LangGraph and Pinecone to analyze GDPR and EU AI Act regulations. Reduced manual legal review time by 70–80% while improving response reliability through self-correcting agent workflows.",
    tags:  ["Python","LangGraph", "RAG", "Pinecone", "Groq LLM","Sentence-Transformers", "Tavily", "Streamlit"],
    color: "from-primary/20 to-glow-warm/20",
    github: "https://github.com/Dhanya-ravichandran/agentic-ai-compliance-checker",
    live: "#",
  },
  {
    title: "Data Science Toolkit",
    description: "Comprehensive collection of data science implementations including data preprocessing, exploratory analysis, statistical modeling, and machine learning algorithms built for hands-on experimentation and learning.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Jupyter"],
    color: "from-primary/20 to-accent/20",
    github: "https://github.com/Dhanya-ravichandran/Data-science",
    live: "#",
  },
  {
    title: "User-Driven RAG Application",
    description: " Conversational Retrieval-Augmented Generation (RAG) system that enables users to query custom knowledge sources like PDFs and YouTube transcripts. Ensures grounded, context-aware responses while minimizing hallucinations using vector search and LLMs.",
    tags: ["Python", "LangChain", "LLMs", "ChromaDB", "RAG", "Streamlit"],
    color: "from-glow-warm/20 to-primary/20",
    github: "https://github.com/Dhanya-ravichandran/Rag",
    live: "#",
  },
  {
    title: "AI-Powered Resume Screening System",
    description: "NLP-based automated resume classification system trained on 5,000+ resumes, achieving 92% accuracy and reducing manual shortlisting effort by 60% through optimized text preprocessing and model tuning.",
    tags: ["Python", "NLP", "Scikit-learn", "Machine Learning", "Text Classification", "Streamlit"],
    color: "from-accent/20 to-glow-warm/20",
    github: "",
    live: "#"
  },
  {
    title: "Production-Grade Azure ETL Pipeline",
    description: "Cloud-native ETL pipeline built using Azure Data Factory, Data Lake Gen2, and Azure SQL. Implemented scalable data transformations and star schema modeling, improving data quality by 40% and reducing query latency by 30%.",
    tags: ["Azure Data Factory", "Azure Data Lake", "Azure SQL", "Data Engineering", "ETL", "Python"],
    color: "from-glow-warm/20 to-accent/20",
    github: "#",
    live: "#",
  },
  {
    title: "Stock Price Forecasting System",
    description: "End-to-end time-series forecasting model using LSTM networks, improving prediction accuracy by 18% and reducing forecasting error by 22% through feature engineering and hyperparameter tuning.",
    tags: ["Python", "LSTM", "Time Series", "Sarima", "Streamlit"],
    color: "from-accent/20 to-primary/20",
    github: "#",
    live: "#",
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
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View source on GitHub"
                    >
                      <Github size={18} className="text-muted-foreground hover:text-primary transition-colors" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View live site"
                      >
                        <ExternalLink size={18} className="text-muted-foreground hover:text-primary transition-colors" />
                      </a>
                    )}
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
