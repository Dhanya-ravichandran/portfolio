import { motion } from "framer-motion";

const GradientBlurs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <motion.div
      className="gradient-blur gradient-blur-primary w-[500px] h-[500px] -top-40 -right-40 absolute"
      animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="gradient-blur gradient-blur-accent w-[400px] h-[400px] top-1/2 -left-40 absolute"
      animate={{ x: [0, 20, 0], y: [0, 30, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="gradient-blur gradient-blur-warm w-[300px] h-[300px] bottom-20 right-1/4 absolute"
      animate={{ x: [0, -25, 0], y: [0, 15, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

export default GradientBlurs;
