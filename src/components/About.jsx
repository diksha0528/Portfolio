import React from "react";
// 'useMotionValue' aur 'useTransform' ko import karein
import { motion, useMotionValue, useTransform } from "framer-motion";
// BorderBeam component import karein
import { BorderBeam } from "../components/lightswind/border-beam";

const About = () => {
  // --- (Variants - Koi Badlav Nahi) ---
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    show: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15,
      },
    },
  };

  // --- Card 3 ke Spotlight ke liye Logic ---
  const card3X = useMotionValue(0);
  const card3Y = useMotionValue(0);

  // Mouse move handler
  function handleCard3MouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    card3X.set(e.clientX - rect.left);
    card3Y.set(e.clientY - rect.top);
  }
  // --- End Spotlight Logic ---


  // --- Card 4 ke "Glitch & Reveal" ke liye Variants ---
  const glitchTextVariants = {
    initial: {
      opacity: 1,
      filter: "blur(0px)"
    },
    hover: {
      opacity: [1, 0.2, 1, 0.5, 0.8, 0.3, 1, 0.1, 0.7, 0],
      x: [0, -2, 2, -5, 3, -3, 1, 4, -2, 0],
      filter: ["blur(0px)", "blur(1px)", "blur(0px)", "blur(2px)", "blur(0px)"],
      transition: {
        duration: 0.4,
        times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1],
      }
    }
  };

  const revealTextVariants = {
    initial: {
      opacity: 0,
      filter: "blur(5px)"
    },
    hover: {
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: 0.3,
        duration: 0.3,
      }
    }
  };
  // --- End Card 4 Variants ---

  


  return (
    <section className="relative min-h-screen bg-[#050816] py-20 overflow-hidden">
      {/* ... (background grid animation - koi badlav nahi) ... */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0a0a1a_0%,_#050816_100%)]">
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px] animate-[movegrid_20s_linear_infinite]" />
      </div>
      <style>
        {`
          @keyframes movegrid {
            0% { background-position: 0 0, 0 0; }
            100% { background-position: 100px 100px, 100px 100px; }
          }
        `}
      </style>

      {/* content wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid gap-6 auto-rows-[200px] md:grid-cols-4 md:auto-rows-[250px] lg:auto-rows-[300px]">

        {/* ... (Card 1, 2, 3, 4 - koi badlav nahi) ... */}
        {/* Card 1 */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#050816] border border-white/5 hover:border-cyan-400/30 hover:shadow-cyan-500/30 shadow-md"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          >
            <source src="/videos/interconnected-loop.mp4" type="video/mp4" />
            Aapka browser video tag support nahi karta.
          </video>

          <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white font-semibold text-2xl leading-snug">
            I prioritize client collaboration, fostering open communication
          </div>
        </motion.div>
        {/* Card 2 */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-2 md:row-span-1 relative rounded-2xl overflow-hidden bg-[#0c0c18]/80 border border-white/5 hover:border-cyan-400/30 flex items-end justify-start p-6 shadow-md hover:shadow-cyan-500/30"
        >
           <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          >
            <source src="/videos/earth-globe-loop.mp4" type="video/mp4" />
            Aapka browser video tag support nahi karta.
          </video>

          <div className="relative z-10 text-white font-semibold text-2xl leading-snug">
            I'm very flexible with time zone communications
          </div>
        </motion.div>
        {/* Card 3 */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          onMouseMove={handleCard3MouseMove}
          onMouseLeave={() => {
            card3X.set(-100);
            card3Y.set(-100);
          }}
          className="md:col-span-2 md:row-span-1 relative rounded-2xl overflow-hidden bg-[#0c0c18]/80 border border-white/5 hover:border-cyan-400/30 flex flex-col justify-end p-6 shadow-md hover:shadow-cyan-500/30"
        >
          <motion.div
            className="absolute inset-0 z-0"
            style={{
              background: useTransform(
                [card3X, card3Y],
                ([x, y]) => `radial-gradient(circle at ${x}px ${y}px, rgba(34, 211, 238, 0.25), transparent 40%)`
              ),
              transition: 'background 0.1s ease-out'
            }}
          />
          <p className="text-sm text-gray-400 mb-1 relative z-10">I constantly try to improve</p>
          <h3 className="text-xl text-white font-semibold mb-4 relative z-10">My tech stack</h3>
          <motion.div
            className="flex flex-wrap gap-2 relative z-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {["HTML5", "Tailwind CSS", "Bootstrap", "JavaScript", "Vue.js", "TypeScript", "AWS", "Framer Motion"].map(
              (tag, index) => (
                <motion.span
                  key={tag}
                  variants={itemVariants}
                  animate={{
                    y: [0, -4, 0, 2, 0],
                  }}
                  transition={{
                    duration: 2 + index * 0.1,
                    delay: index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    scale: 1.15,
                    y: -5,
                    backgroundColor: "rgba(34, 211, 238, 0.2)",
                    borderColor: "rgba(34, 211, 238, 0.5)",
                    transition: { type: 'spring', stiffness: 400, damping: 10 }
                  }}
                  className="px-3 py-1 bg-[#1a1a2e]/60 rounded-full text-xs text-gray-300 border border-gray-700 cursor-pointer"
                >
                  {tag}
                </motion.span>
              )
            )}
          </motion.div>
        </motion.div>
        {/* Card 4 */}
        <motion.div
          whileHover="hover"
          initial="initial"
          transition={{ duration: 0.3 }}
          className="relative rounded-2xl overflow-hidden bg-[#0f0f1f]/80 border border-white/5 hover:border-cyan-400/30 p-6 shadow-md hover:shadow-cyan-500/30"
        >
          <motion.div
            className="absolute bottom-6 left-6 right-6 text-white font-semibold text-xl leading-snug"
            variants={glitchTextVariants}
          >
            Tech enthusiast with a passion for development.
          </motion.div>
          <motion.div
            className="absolute bottom-6 left-6 right-6 text-cyan-400 font-semibold text-xl leading-snug"
            variants={revealTextVariants}
          >
            Passionate about building the future.
          </motion.div>
        </motion.div>


        {/* Card 5 - 👈 BADLAV YAHAN SHURU */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="md:col-span-2 relative rounded-2xl overflow-hidden bg-[#0f0f1f]/80 border border-white/5 hover:border-cyan-400/30 p-6 shadow-md hover:shadow-cyan-500/30
                     grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
        >
          {/* Left Column (Text) */}
          <div className="relative z-10">
            <p className="text-sm text-gray-400 mb-2">The Inside Scoop</p>
            <h3 className="text-3xl lg:text-4xl font-semibold text-white">
              Currently building a JS Animation library
            </h3>
          </div>

          {/* Right Column (Glassmorphism Code Block) */}
          <pre
            // 'overflow-hidden' hata diya gaya hai
            className="relative text-xs text-gray-400 font-mono rounded-lg p-4
                       bg-white/5 backdrop-blur-md border border-white/10"
          >
            {/* --- BORDER BEAM (Bright Colors & Thicker) --- */}
            <BorderBeam
              size={150}
              duration={4}
              delay={1}
              colorFrom="#3b82f6" // 👈 Electric Blue
              colorTo="#34d399"   // 👈 Emerald Green
              borderWidth={3}     // 👈 Motai badhai (default 2 hai)
            />
            {/* --- END BORDER BEAM --- */}

            {/* Code content 'relative z-10' */}
            <div className="relative z-10"><span className="text-gray-600">1 </span> <span className="text-gray-500">// Importing a single module</span></div>
            <div className="relative z-10"><span className="text-gray-600">2 </span> <span className="text-pink-400">import</span> moduleName <span className="text-pink-400">from</span> <span className="text-cyan-400">'modulePath'</span></div>
            <div className="relative z-10"><span className="text-gray-600">3 </span> </div>
            <div className="relative z-10"><span className="text-gray-600">4 </span> <span className="text-gray-500">// Importing multiple modules</span></div>
            <div className="relative z-10"><span className="text-gray-600">5 </span> <span className="text-pink-400">import</span> {'{'} module1, module2 {'}'} <span className="text-pink-400">from</span> </div>
            <div className="relative z-10"><span className="text-gray-600">6 </span> </div>
            <div className="relative z-10"><span className="text-gray-600">7 </span> <span className="text-gray-500">// Importing an entire module...</span></div>
          </pre>
        </motion.div>
        {/* --- END BADLAV --- */}

          {/* Card 6 - Smoother, Taller, Frosted Glass Effect */}
<motion.div
  whileHover={{ scale: 1.02 }}
  // 1. Animation ko smooth kiya (0.3s -> 0.5s)
  transition={{ duration: 0.5 }}
  // 2. Card ki height badhai (h-64 -> h-72)
  className="group relative rounded-2xl overflow-hidden 
             bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400 
             border border-transparent shadow-md hover:shadow-cyan-500/30
             h-75" // <-- Height badha di
>
  {/* 1. Icon Layer (Default mein dikhega) */}
  <div
    className="
      absolute inset-0 
      flex justify-center items-center 
      
      /* Default state */
      opacity-75 
      
      /* Hover state */
      group-hover:opacity-0 
      group-hover:scale-75
      
      /* 1. Animation ko smooth kiya (duration-300 -> duration-500) */
      transition-all duration-500 ease-out
    "
  >
    {/* Mail Icon SVG */}
    <svg
      className="w-16 h-16 text-white"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      ></path>
    </svg>
  </div>

  {/* 2. Content Layer (Hover par slide up hoga) */}
  <div
    className="
      absolute inset-0 p-6 
      flex flex-col justify-center items-center text-center 
      
      /* 3. 'Black effect' ko 'Frosted Glass' effect se badla */
      bg-black/25 backdrop-blur-lg /* <-- YEH CHANGE HUA HAI */
      
      /* Default state: Neeche chupa hua */
      opacity-0 
      translate-y-full 
      
      /* Hover state: Slide up aur fade in */
      group-hover:opacity-100 
      group-hover:translate-y-0 
      
      /* 1. Animation ko smooth kiya (duration-300 -> duration-500) */
      transition-all duration-500 ease-out
    "
  >
    <h3 className="text-xl text-white font-bold mb-4">
      Do you want to start a project together?
    </h3>
    <button className="px-5 py-2 bg-white/20 backdrop-blur-md text-white font-semibold rounded-full hover:bg-white/30 transition-all">
      Copy my email
    </button>
  </div>
</motion.div>
      </div>
    </section>
  );
};

export default About;