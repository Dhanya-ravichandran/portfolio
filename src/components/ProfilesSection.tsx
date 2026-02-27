import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";

const profiles = [
  { name: "GitHub", handle: "@yourname", url: "#", emoji: "🐙" },
  { name: "LeetCode", handle: "@yourname", url: "#", emoji: "🧩" },
  { name: "SkillRack", handle: "@yourname", url: "#", emoji: "🏆" },
  { name: "HackerRank", handle: "@yourname", url: "#", emoji: "💻" },
  { name: "CodeForces", handle: "@yourname", url: "#", emoji: "⚡" },
  { name: "Stack Overflow", handle: "@yourname", url: "#", emoji: "📚" },
];

const ProfilesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="profiles" className="relative section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">05. Profiles</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Coding <span className="text-gradient">Profiles</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profiles.map((profile, i) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="group glass rounded-xl p-5 flex items-center gap-4 cursor-pointer"
            >
              <span className="text-3xl">{profile.emoji}</span>
              <div className="flex-1">
                <p className="text-foreground font-semibold group-hover:text-primary transition-colors">
                  {profile.name}
                </p>
                <p className="text-xs text-muted-foreground font-mono">{profile.handle}</p>
              </div>
              <ExternalLink size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfilesSection;
