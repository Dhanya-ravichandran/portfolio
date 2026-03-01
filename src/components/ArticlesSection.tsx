// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";
// import { ArrowUpRight, Calendar } from "lucide-react";

// const articles = [
//   {
//     title: "Building Performant Web Animations with Framer Motion",
//     date: "Dec 2025",
//     readTime: "8 min read",
//     tags: ["Animation", "React"],
//   },
//   {
//     title: "The Future of WebGL: A Deep Dive into Three.js",
//     date: "Nov 2025",
//     readTime: "12 min read",
//     tags: ["3D", "WebGL"],
//   },
//   {
//     title: "Microservices Architecture: Lessons from Production",
//     date: "Oct 2025",
//     readTime: "10 min read",
//     tags: ["Backend", "DevOps"],
//   },
//   {
//     title: "Designing Accessible UI Components from Scratch",
//     date: "Sep 2025",
//     readTime: "6 min read",
//     tags: ["A11y", "Design"],
//   },
// ];

// const ArticlesSection = () => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   return (
//     <section id="articles" className="relative section-padding" ref={ref}>
//       <div className="max-w-4xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           animate={isInView ? { opacity: 1, x: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="mb-16"
//         >
//           <p className="text-primary font-mono text-sm tracking-widest uppercase mb-2">04. Articles</p>
//           <h2 className="text-3xl md:text-5xl font-bold text-foreground">
//             Featured <span className="text-gradient">Writing</span>
//           </h2>
//         </motion.div>

//         <div className="space-y-4">
//           {articles.map((article, i) => (
//             <motion.a
//               key={article.title}
//               href="#"
//               initial={{ opacity: 0, y: 20 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ duration: 0.5, delay: i * 0.1 }}
//               whileHover={{ x: 8 }}
//               className="group flex items-center justify-between glass rounded-xl p-6 cursor-pointer"
//             >
//               <div className="flex-1">
//                 <h3 className="text-foreground font-semibold mb-2 group-hover:text-primary transition-colors">
//                   {article.title}
//                 </h3>
//                 <div className="flex items-center gap-4 text-xs text-muted-foreground">
//                   <span className="flex items-center gap-1">
//                     <Calendar size={12} />
//                     {article.date}
//                   </span>
//                   <span>{article.readTime}</span>
//                   <div className="flex gap-2">
//                     {article.tags.map((tag) => (
//                       <span key={tag} className="text-primary/60 font-mono">{tag}</span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//               <ArrowUpRight
//                 size={20}
//                 className="text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1 group-hover:-translate-y-1 ml-4 flex-shrink-0"
//               />
//             </motion.a>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ArticlesSection;
