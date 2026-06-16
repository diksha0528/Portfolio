import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${isScrolled ? "pt-4" : "pt-8"}`}>
        
        {/* --- MAIN CONTAINER --- */}
        <div className={`relative inline-flex overflow-hidden rounded-full p-[2px] transition-all duration-300 ${isScrolled ? "scale-90" : "scale-100"}`}>
          
          {/* 1. THE GLOWING BEAM (Background Blur) */}
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_70%,#8b5cf6_85%,#06b6d4_100%)] opacity-60 blur-md" />

          {/* 2. THE SHARP BEAM (Main Light) */}
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_75%,#8b5cf6_90%,#06b6d4_100%)]" />

          {/* 3. INNER BLACK CONTENT (Mask) */}
          <div className="inline-flex h-full w-full items-center justify-center rounded-full bg-[#030014] px-8 py-3 text-sm font-medium text-white backdrop-blur-3xl">
            
            {/* DESKTOP LINKS */}
            <ul className="hidden md:flex items-center gap-10">
              {navLinks.map((link, index) => (
                <li key={index} className="relative group">
                  <a href={link.href} className="text-gray-300 transition-colors duration-300 group-hover:text-white text-base tracking-wide">
                    {link.name}
                  </a>
                  {/* Hover Dot */}
                  <span className="absolute -bottom-1 left-1/2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 -translate-x-1/2 group-hover:w-full box-shadow-[0_0_10px_cyan]"></span>
                </li>
              ))}
            </ul>

            {/* RESUME BUTTON (Desktop) */}
           {/* RESUME BUTTON (Desktop) */}
<div className="hidden md:block ml-10">
   <a 
     href="/images/resume.jpeg" 
     download="Diksha_Mishra_Resume.jpeg" 
     className="px-6 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all text-xs font-bold uppercase tracking-widest text-white"
   >
     Resume
   </a>
</div>

            {/* MOBILE TOGGLE */}
            <div className="md:hidden flex items-center justify-between w-[200px]">
              <span className="text-gray-400 font-bold">MENU</span>
              <button onClick={() => setMobileMenuOpen(true)} className="text-white hover:text-cyan-400 transition-colors">
                <Menu size={24} />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button 
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-8 right-8 text-white p-2 border border-white/20 rounded-full hover:bg-white/10"
            >
                <X size={24} />
            </button>

            <ul className="flex flex-col items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.li 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-bold text-gray-300 hover:text-cyan-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}

              {/* RESUME BUTTON (Mobile) */}
              <motion.li
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: navLinks.length * 0.1 }}
                 className="mt-6"
              >
               <a
      href="/images/resume.jpeg"
      download="Diksha_Mishra_Resume.jpeg"
      onClick={() => setMobileMenuOpen(false)}
      className="px-8 py-3 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold tracking-widest hover:bg-cyan-500 hover:text-white transition-all uppercase"
    >
      Download Resume
   </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;