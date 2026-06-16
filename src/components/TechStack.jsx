import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TechStack = () => {
  // --- Clean, Mature, and Professional Copy (No Emojis) ---
  const categories = [
    {
      id: 1,
      num: "01",
      title: "Frontend Engineering",
      desc: "Architecting scalable, interactive, and pixel-perfect user interfaces.",
      theme: "from-zinc-800/40 to-black",
      border: "border-zinc-700/50",
      accent: "text-white",
      skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "Redux Toolkit"]
    },
    {
      id: 2,
      num: "02",
      title: "Performance & SEO",
      desc: "Delivering lightning-fast, search-engine optimized web experiences.",
      theme: "from-zinc-800/40 to-black",
      border: "border-zinc-700/50",
      accent: "text-white",
      skills: ["SEO Optimization", "Core Web Vitals", "Lighthouse 100", "Semantic HTML", "Lazy Loading", "Accessibility (a11y)"]
    },
    {
      id: 3,
      num: "03",
      title: "Professional Skills",
      desc: "The critical soft skills required to drive projects to successful completion.",
      theme: "from-zinc-800/40 to-black",
      border: "border-zinc-700/50",
      accent: "text-white",
      skills: ["Effective Communication", "Problem Solving", "Client Interaction", "Agile/Scrum", "Team Collaboration"]
    },
    {
      id: 4,
      num: "04",
      title: "Workflow & Tools",
      desc: "The modern instruments used to deploy, test, and manage production code.",
      theme: "from-zinc-800/40 to-black",
      border: "border-zinc-700/50",
      accent: "text-white",
      skills: ["Git & GitHub", "Vite", "Figma", "Vercel / Netlify", "Postman", "DevTools"]
    }
  ];

  const [activeId, setActiveId] = useState(1);

  // Ultra-smooth easing curve (Makkhan effect)
  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section className="w-full min-h-screen bg-[#050505] flex flex-col items-center justify-center py-24 px-4 relative overflow-hidden font-sans">
      
      {/* Subtle Noise/Texture Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 via-[#050505] to-[#050505]" />

      {/* --- Section Header --- */}
      <div className="text-center mb-16 z-10 w-full max-w-7xl px-4 flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="text-left">
          <h2 className="text-4xl md:text-6xl font-medium text-white tracking-tight mb-4">
            Capabilities.
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl font-light">
            A focused approach to modern web development, prioritizing clean code, performance, and user experience.
          </p>
        </div>
        
        {/* Decorative Element */}
        <div className="hidden md:flex items-center gap-2 text-zinc-600 font-mono text-sm">
          <span>// 2026</span>
          <div className="w-12 h-[1px] bg-zinc-700"></div>
        </div>
      </div>

      {/* --- The Expanding Interactive Accordion --- */}
      <div className="w-full max-w-7xl h-[750px] lg:h-[480px] flex flex-col lg:flex-row gap-3 z-10">
        {categories.map((category) => {
          const isActive = activeId === category.id;

          return (
            <motion.div
              key={category.id}
              layout
              transition={{ duration: 0.7, ease: smoothEase }}
              onMouseEnter={() => setActiveId(category.id)}
              onClick={() => setActiveId(category.id)}
              className={`relative cursor-pointer rounded-2xl overflow-hidden backdrop-blur-sm transition-colors duration-500 flex items-center justify-center
                ${isActive ? "lg:flex-[3.5] flex-[3.5] bg-zinc-900/40" : "lg:flex-[1] flex-[1] bg-zinc-900/10 hover:bg-zinc-900/30"}
                border ${isActive ? "border-zinc-600/50" : "border-white/5"}
              `}
            >
              {/* Massive Background Number for active state */}
              <motion.div 
                layout
                className={`absolute -right-4 -bottom-8 text-[180px] font-bold text-white/[0.02] pointer-events-none select-none transition-opacity duration-700`}
              >
                {category.num}
              </motion.div>

              {/* Content Container */}
              <div className="w-full h-full p-6 md:p-8 flex flex-col justify-between relative z-10">
                
                {/* Header Section */}
                <div className="flex items-start lg:items-center gap-6">
                  <motion.span 
                    layout
                    className={`font-mono text-lg md:text-xl transition-colors duration-300 ${isActive ? 'text-zinc-300' : 'text-zinc-600'}`}
                  >
                    {category.num}
                  </motion.span>
                  
                  {/* Title: Hides when collapsed on desktop, stays visible on active */}
                  <motion.h3 
                    layout="position"
                    className={`font-medium text-2xl md:text-3xl whitespace-nowrap transition-all duration-300
                      ${isActive ? "text-white" : "text-zinc-500 lg:opacity-0 lg:hidden"}
                    `}
                  >
                    {category.title}
                  </motion.h3>

                  {/* Vertical Text when collapsed (Desktop only) */}
                  {!isActive && (
                    <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap text-xl font-medium text-zinc-500 tracking-wide">
                      {category.title}
                    </div>
                  )}
                </div>

                {/* Body Details (Only shows when active) */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, filter: "blur(10px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(10px)" }}
                      transition={{ delay: 0.2, duration: 0.5, ease: smoothEase }}
                      className="mt-8 flex flex-col gap-8 h-full justify-end"
                    >
                      <p className="text-zinc-400 text-lg max-w-md font-light leading-relaxed">
                        {category.desc}
                      </p>

                      {/* Clean Minimalist Skills Tags */}
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {category.skills.map((skill, index) => (
                          <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.04, ease: smoothEase }}
                            key={index}
                            className={`px-4 py-2 rounded-full text-sm font-medium bg-black/50 border border-zinc-700/50 text-zinc-300 hover:text-white hover:border-zinc-500 transition-colors cursor-default`}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default TechStack;