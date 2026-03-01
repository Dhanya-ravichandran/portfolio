import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Youtube, Instagram } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/Dhanya-ravichandran" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/dhanya-ravichandran-57b706294/" },
  { icon: Twitter, label: "Twitter", href: "https://x.com/DhanyaDhan4499" },
  { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@dhanyadhanya6178" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

const SocialLinks = () => (
  <footer className="relative py-16 px-6 border-t border-border">
    <div className="max-w-4xl mx-auto text-center">
      <div className="flex justify-center gap-6 mb-8">
        {socials.map((s, i) => (
          <motion.a
            key={s.label}
            href={s.href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6, scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-border transition-all"
            aria-label={s.label}
          >
            <s.icon size={20} />
          </motion.a>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs text-muted-foreground font-mono"
      >
        Designed & Built with 💙
      </motion.p>
    </div>
  </footer>
);

export default SocialLinks;
