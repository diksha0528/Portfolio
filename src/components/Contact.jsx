import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from "framer-motion";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter, Terminal, CheckCircle, Loader2 } from "lucide-react";

const Contact = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // --- SPOTLIGHT EFFECT LOGIC ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  return (
    <section className="relative w-full min-h-screen bg-[#030014] text-white overflow-hidden flex items-center justify-center py-24 px-6 font-sans">
      
      {/* --- ANIMATED BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
         <StarBackground />
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Decorative Blobs */}
      <motion.div 
        animate={{ x: [0, 50, 0], y: [0, -30, 0], opacity: [0.3, 0.5, 0.3] }} 
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-[20%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ x: [0, -50, 0], y: [0, 30, 0], opacity: [0.3, 0.5, 0.3] }} 
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-[10%] w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[100px] pointer-events-none" 
      />

      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* --- LEFT SIDE: INFO & TEXT --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            
            {/* Spinning Badge */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.5 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.2 }}
               className="relative inline-flex overflow-hidden rounded-full p-[1px]"
            >
                <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#1e1b4b_50%,#06b6d4_100%)]" />
                <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-[#030014] px-4 py-1.5 text-xs font-bold tracking-wider text-cyan-400 uppercase backdrop-blur-3xl z-10 gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    System Online
                </span>
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Let's Build the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 animate-gradient-x">
                Future Together
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-md border-l-2 border-purple-500/50 pl-4">
              Have a project in mind? My neural networks are ready to process new opportunities.
            </p>
          </div>

          <div className="space-y-4">
            {/* Updated Email Here */}
            <ContactItem icon={Mail} title="Email" value="dikshamishraa112@gmail.com" color="text-purple-400" delay={0.1} />
            <ContactItem icon={Phone} title="Phone" value="+91 9616133416" color="text-cyan-400" delay={0.2} />
            <ContactItem icon={MapPin} title="Location" value="Varanasi, India" color="text-pink-400" delay={0.3} />
          </div>

          <div className="flex gap-4 pt-4">
            <SocialBtn icon={Github} link="#" delay={0.4} />
            <SocialBtn icon={Linkedin} link="#" delay={0.5} />
            <SocialBtn icon={Twitter} link="#" delay={0.6} />
          </div>
        </motion.div>


        {/* --- RIGHT SIDE: ROBOT & FORM --- */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative group pt-12"
        >
          {/* === CUTE 3D ROBOT COMPONENT === */}
          <div className="absolute -top-12 right-10 z-50">
            <CuteRobot />
          </div>


          {/* --- THE ELECTRIC BORDER CONTAINER --- */}
          <div className="absolute -inset-[2px] rounded-2xl overflow-hidden pointer-events-none">
             <motion.div
                className="absolute inset-0 opacity-100"
                style={{
                   background: "linear-gradient(90deg, #9333ea, #06b6d4, #9333ea)",
                   backgroundSize: "200% 100%"
                }}
                animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             />
          </div>

          {/* Actual Form Container */}
          <div 
             onMouseMove={handleMouseMove}
             className="relative bg-[#0a0f1c] rounded-2xl p-1 h-full shadow-2xl"
          >
             <div className="relative h-full bg-[#0a0f1c] rounded-xl overflow-hidden p-8">
                
                {/* Spotlight Overlay */}
                <motion.div
                    className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-10"
                    style={{
                    background: useMotionTemplate`
                        radial-gradient(
                        600px circle at ${mouseX}px ${mouseY}px,
                        rgba(124, 58, 237, 0.1),
                        transparent 80%
                        )
                    `,
                    }}
                />

                <div className="relative z-20">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                        </div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs font-mono bg-black/30 px-2 py-1 rounded">
                            <Terminal size={12} />
                            <span>secure_line.enc</span>
                        </div>
                    </div>

                    {/* Form Logic */}
                    <div className="min-h-[400px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            {!isSuccess ? (
                                <motion.form 
                                    key="contact-form"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
                                    onSubmit={handleSubmit} 
                                    className="space-y-6"
                                >
                                <InputField 
                                    label="Identity (Name)" 
                                    name="name" 
                                    value={formState.name} 
                                    onChange={handleChange} 
                                    type="text" 
                                    placeholder="Ex. John Doe"
                                />
                                <InputField 
                                    label="Comms Channel (Email)" 
                                    name="email" 
                                    value={formState.email} 
                                    onChange={handleChange} 
                                    type="email" 
                                    placeholder="Ex. john@universe.io"
                                />
                                
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">Transmission (Message)</label>
                                    <textarea 
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none placeholder-gray-600 z-30 relative"
                                    placeholder="Initiate communication protocol..."
                                    required
                                    />
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(88, 28, 135, 0.5)" }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={isSubmitting}
                                    className="w-full relative overflow-hidden group bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 shadow-lg disabled:opacity-70 z-30"
                                >
                                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <span className="relative flex items-center gap-2">
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="animate-spin" size={18} />
                                                Transmitting...
                                            </>
                                        ) : (
                                            <>
                                                Initialize Sequence <Send size={18} />
                                            </>
                                        )}
                                    </span>
                                </motion.button>
                                </motion.form>
                            ) : (
                                <SuccessMessage />
                            )}
                        </AnimatePresence>
                    </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// --- CUTE ROBOT COMPONENT (UPDATED WITH CHANGING TEXT) ---
const CuteRobot = () => {
    // 1. Messages ki list
    const messages = [
        "Hello Human! 👋",
        "How are you? 🤖",
        "Drop a message! 📨",
        "Thanks for visiting! 🚀",
        "I am online! 🟢",
        "Let's connect! 🤝"
    ];

    const [index, setIndex] = useState(0);

    // 2. Timer: Har 3 second (3000ms) me message change karega
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % messages.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div 
            className="relative"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
            {/* Dynamic Speech Bubble */}
            <AnimatePresence mode="wait">
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.8, y: 10, x: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="absolute -top-12 -left-24 bg-white text-black px-3 py-1 rounded-lg rounded-br-none text-xs font-bold shadow-[0_0_10px_rgba(255,255,255,0.5)] whitespace-nowrap"
                >
                    {messages[index]}
                </motion.div>
            </AnimatePresence>

            {/* Antenna */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <motion.div 
                    animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-3 h-3 bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)]" 
                />
                <div className="w-1 h-4 bg-gray-400" />
            </div>

            {/* Head */}
            <div className="w-16 h-12 bg-gradient-to-b from-slate-300 to-slate-400 rounded-xl border-2 border-slate-500 relative flex items-center justify-center shadow-lg overflow-hidden">
                {/* Screen Face */}
                <div className="w-12 h-8 bg-black rounded-lg flex items-center justify-center gap-2 relative overflow-hidden">
                    {/* Scanline */}
                    <motion.div 
                        animate={{ top: ["0%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute w-full h-[2px] bg-green-500/30 blur-[1px]" 
                    />
                    
                    {/* Eyes */}
                    <motion.div 
                        animate={{ height: [6, 1, 6] }}
                        transition={{ duration: 3, repeat: Infinity, times: [0, 0.9, 1] }}
                        className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_5px_rgba(34,211,238,1)]" 
                    />
                     <motion.div 
                        animate={{ height: [6, 1, 6] }}
                        transition={{ duration: 3, repeat: Infinity, times: [0, 0.9, 1] }}
                        className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_5px_rgba(34,211,238,1)]" 
                    />
                </div>
            </div>

            {/* Neck */}
            <div className="w-6 h-3 bg-gray-600 mx-auto -mt-1 relative z-[-1] rounded-b-md" />

             {/* Glow Behind */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-cyan-500/30 blur-2xl -z-10" />
        </motion.div>
    )
}

// --- HELPER COMPONENTS ---

const SuccessMessage = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex flex-col items-center justify-center text-center space-y-4 py-10"
    >
        <div className="relative">
            <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-4"
            >
                <CheckCircle size={40} />
            </motion.div>
            <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-green-500/20 rounded-full z-[-1]"
            />
        </div>
        <h3 className="text-2xl font-bold text-white">Transmission Received</h3>
        <p className="text-gray-400 max-w-xs">
            Your message has been successfully logged into the system. I will get back to you shortly.
        </p>
    </motion.div>
);

const StarBackground = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white rounded-full opacity-20"
                    initial={{
                        x: Math.random() * 100 + "%",
                        y: Math.random() * 100 + "%",
                        scale: Math.random() * 0.5 + 0.5,
                    }}
                    animate={{
                        y: [null, Math.random() * -100 + "%"],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    style={{
                        width: Math.random() * 3 + "px",
                        height: Math.random() * 3 + "px",
                    }}
                />
            ))}
        </div>
    );
};

const ContactItem = ({ icon: Icon, title, value, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.08)" }}
    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 transition-all cursor-default group"
  >
    <div className={`p-3 rounded-full bg-white/5 ${color} group-hover:scale-110 transition-transform`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">{title}</p>
      <p className="text-white font-medium tracking-wide">{value}</p>
    </div>
  </motion.div>
);

const SocialBtn = ({ icon: Icon, link, delay }) => (
  <motion.a 
    href={link}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.2)", scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="p-3 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all bg-white/5"
  >
    <Icon size={20} />
  </motion.a>
);

const InputField = ({ label, name, value, onChange, type, placeholder }) => (
  <div className="space-y-2 group relative z-30">
    <label className="text-sm font-medium text-gray-400 group-focus-within:text-cyan-400 transition-colors">{label}</label>
    <div className="relative">
      <input 
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required
        className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder-gray-600 relative z-10"
        placeholder={placeholder}
      />
      {/* Decorative Glow Line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-300 group-focus-within:w-full z-20" />
    </div>
  </div>
);

export default Contact;