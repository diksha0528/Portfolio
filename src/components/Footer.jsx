import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Instagram, ArrowUp, Heart, Mail } from "lucide-react";

const Footer = () => {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#030014] text-gray-300 overflow-hidden pt-20 pb-10">
      
      {/* --- DECORATIVE TOP DIVIDER --- */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent blur-sm" />

      {/* --- BACKGROUND GLOWS --- */}
      <div className="absolute -bottom-40 -left-20 w-80 h-80 bg-purple-900/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-20 w-80 h-80 bg-cyan-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* 1. BRAND & DESCRIPTION */}
          <div className="col-span-1 md:col-span-1 space-y-4">
         
            <p className="text-sm text-gray-400 leading-relaxed">
              Crafting digital experiences that merge art with technology. 
              Let's build the future, one line of code at a time.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialIcon icon={Github} href="#" color="hover:text-white" />
              <SocialIcon icon={Linkedin} href="#" color="hover:text-blue-400" />
           
              <SocialIcon icon={Instagram} href="#" color="hover:text-pink-500" />
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-purple-500 rounded-full" />
            </h3>
            <ul className="space-y-3 text-sm">
              <FooterLink text="About Me" />
              <FooterLink text="My Projects" />
              <FooterLink text="Skills & Tech" />
              <FooterLink text="Contact" />
            </ul>
          </div>

          {/* 3. SERVICES / RESOURCES */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6 relative inline-block">
              Resources
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-cyan-500 rounded-full" />
            </h3>
            <ul className="space-y-3 text-sm">
              <FooterLink text="Open Source" />
              <FooterLink text="Documentation" />
              <FooterLink text="Resume / CV" />
              <FooterLink text="System Status" />
            </ul>
          </div>

          {/* 4. NEWSLETTER / CONNECT */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6">Stay Connected</h3>
            <div className="bg-[#111827] border border-gray-800 p-1 rounded-lg flex items-center mb-4 focus-within:border-purple-500 transition-colors">
              <Mail size={18} className="text-gray-500 ml-3" />
              <input 
                type="text" 
                placeholder="Enter email..." 
                className="bg-transparent border-none text-sm text-white px-3 py-2 focus:outline-none w-full placeholder-gray-600"
              />
              <button className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-4 py-2 rounded-md text-xs font-bold hover:opacity-90 transition-opacity">
                JOIN
              </button>
            </div>
            <p className="text-xs text-gray-500">
              No spam. Only high-quality tech updates.
            </p>
          </div>
        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        

          {/* SCROLL TO TOP BUTTON */}
          <motion.button 
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            className="group flex items-center gap-2 text-sm font-bold text-white bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-all"
          >
            Back to Top
            <span className="bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full p-1 text-black group-hover:rotate-180 transition-transform duration-500">
              <ArrowUp size={14} />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

// --- HELPER COMPONENTS ---

const SocialIcon = ({ icon: Icon, href, color }) => (
  <a 
    href={href} 
    className={`p-2 rounded-full bg-white/5 border border-white/10 transition-all duration-300 hover:scale-110 hover:border-white/30 ${color}`}
  >
    <Icon size={18} />
  </a>
);

const FooterLink = ({ text }) => (
  <li>
    <a href="#" className="hover:text-cyan-400 transition-colors flex items-center gap-2 group">
      <span className="w-0 group-hover:w-2 h-[1px] bg-cyan-400 transition-all duration-300" />
      {text}
    </a>
  </li>
);

export default Footer;