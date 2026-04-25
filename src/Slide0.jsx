import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const Slide0 = ({ onStart }) => {
  const [hover, setHover] = useState(false);

  // Text for typewriter effect
  const mainText = "Ingeniería de Flujos Agénticos & Prompting";
  
  // Split text for animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 1.5, // Start after logo flickers
      }
    }
  };

  const charVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-void z-10 overflow-hidden">
      
      {/* Background Matrix-like Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan/10 via-void to-void z-0"></div>

      {/* Main Content Frame */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl w-full p-12 glass-panel backdrop-blur-md border border-cyan/30 rounded-2xl shadow-[0_0_50px_rgba(0,229,255,0.1)]">
        
        {/* Logo with Flicker Effect */}
        <motion.div 
          className="mb-8 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.5, 1, 0.2, 1] }}
          transition={{ duration: 1.5, ease: "linear" }}
        >
          {/* Logo container space */}
          <div className="w-32 h-32 rounded-full border-2 border-cyan bg-void/80 flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.4)] relative overflow-hidden">
             {/* Optional reference to /ai-lurus.png */}
             <img 
               src="/ai-lurus.png" 
               alt="" 
               className="w-full h-full object-cover opacity-80 mix-blend-screen"
               onError={(e) => { e.currentTarget.style.display = 'none'; }}
             />
             <Terminal className="text-cyan absolute z-[-1] w-12 h-12" />
          </div>
        </motion.div>

        {/* Typewriter Text Heading */}
        <motion.h1 
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-text to-cyan/80 text-center mb-6 tracking-tight"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {mainText.split('').map((char, index) => (
            <motion.span key={index} variants={charVariants}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle / System Status */}
        <motion.div 
          className="font-mono text-cyan/70 text-sm md:text-base border-l-2 border-warning pl-4 py-1 mb-16"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 3.5, duration: 0.8 }}
        >
          <p>{">"} SYSTEM_READY</p>
          <p>{">"} AWAITING_RUNTIME_AUTHORIZATION...</p>
        </motion.div>

        {/* Interactive Button */}
        <motion.button
          className={`px-8 py-4 border-2 font-mono text-lg transition-all duration-300 relative group overflow-hidden ${
             hover ? 'border-warning text-void bg-warning' : 'border-cyan text-cyan hover:bg-cyan/10'
          }`}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={onStart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 0.5 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Button pulse effect (only when not hovering) */}
          <motion.div 
            className="absolute inset-0 bg-cyan opacity-20"
            animate={hover ? { opacity: 0 } : { opacity: [0, 0.2, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span className="relative z-10 flex items-center gap-2">
            [ INICIAR SECUENCIA <span className={hover ? 'text-void' : 'text-warning'}>-&gt;</span> ]
          </span>
        </motion.button>
      </div>

    </div>
  );
};

export default Slide0;
