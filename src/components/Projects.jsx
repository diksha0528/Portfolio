import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projectsData = [
  {
    title: "URBANCART",
    description: "A smart multi-category marketplace featuring an integrated AI chatbot for real-time customer support.",
    techStack: ["HTML", "JavaScript", "Tailwind", ],
    image: "/images/P1.png",
    githubLink: "#",
    liveLink: " https://harshu-78.github.io/URBANCART-Project/",
  },
  {
    title: "CLOTHERA",
    description: "A modern fashion storefront delivering a sleek, intuitive, and seamless online shopping experience.",
    techStack: ["HTML", "JavaScript", "Tailwind"],
    image: "/images/P2.png.png",
    githubLink: "#",
    liveLink: "https://harshu-78.github.io/e-commerce-site/",
  },
];

const Projects = () => {
  return (
    <div className="w-full py-24 bg-[#020617] text-white overflow-hidden" id="projects">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-20 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600"
        >
          Featured Projects
        </motion.h2>

        {/* Grid Container with Stagger Effect */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } },
            hidden: {}
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16"
        >
          {projectsData.map((project, index) => (
            <ThreeDCard key={index} project={project} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

// --- Optimized Smooth 3D Card ---
const ThreeDCard = ({ project }) => {
  return (
    <div className="relative group w-full h-[450px]" style={{ perspective: "1500px" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
        }}
        className="w-full h-full relative rounded-2xl bg-[#0f0f16] border border-white/10 shadow-2xl"
        style={{ transformStyle: "preserve-3d" }}
        whileHover={{
          rotateX: 25, // Thoda kam angle rakha hai taaki readable rahe aur smooth lage
          rotateY: 0,
          scale: 0.98,
          boxShadow: "0 25px 50px -12px rgba(168, 85, 247, 0.25)" // Purple glow shadow
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20, mass: 1 }} // Heavy smooth feel
      >
        
        {/* === Background Image Layer === */}
        <div 
            className="absolute inset-0 rounded-2xl overflow-hidden bg-black"
            style={{ transform: "translateZ(0px)" }} 
        >
          <motion.img
            src={project.image}
            alt="project"
            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
          />
          {/* Gradient Overlay for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          {/* Glossy Reflection Effect (Shine) */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-tr from-transparent via-white to-transparent -translate-x-full group-hover:animate-shine transition-all duration-700 pointer-events-none" />
        </div>

        {/* === Floating Content Layers === */}
        
        {/* Layer 1: Title & Description */}
        <div
          className="absolute top-8 left-6 right-6"
          style={{ transform: "translateZ(50px)" }} 
        >
          <h3 className="text-3xl font-bold text-white mb-3 drop-shadow-lg tracking-wide">
            {project.title}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed drop-shadow-md">
            {project.description}
          </p>
        </div>

        {/* Layer 2: Tech Stack & Line */}
        <div 
            className="absolute bottom-24 left-6 right-6"
            style={{ transform: "translateZ(40px)" }}
        >
             {/* Glowing Line */}
             <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-6 shadow-[0_0_10px_rgba(236,72,153,0.5)]"></div>
             
             {/* Tech Stack Pills */}
             <div className="flex flex-wrap gap-2">
                {project.techStack.map((t, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-semibold rounded-full bg-white/5 border border-white/10 text-gray-200 backdrop-blur-sm group-hover:bg-purple-500/20 group-hover:border-purple-500/50 transition-colors duration-300">
                        {t}
                    </span>
                ))}
             </div>
        </div>

        {/* Layer 3: Buttons (Highest Float) */}
        <div
          className="absolute bottom-6 w-full px-6 flex items-center justify-between"
          style={{ transform: "translateZ(80px)" }} 
        >
          {/* Github Button */}
          <a 
            href={project.githubLink} 
            className="p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
          >
             <Github size={20} />
          </a>

          {/* Visit Button */}
          <a
            href={project.liveLink}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
          >
            Visit Live <ExternalLink size={16} />
          </a>
        </div>

      </motion.div>
    </div>
  );
};

export default Projects;