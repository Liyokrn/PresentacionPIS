import React from 'react';
import { motion } from 'framer-motion';
import { Network, Fingerprint, Box, Target, ShieldAlert, Code2 } from 'lucide-react';

const Slide1 = () => {
  // Common motion variants for glass panels
  const panelVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="w-full h-full relative flex items-center justify-center bg-void z-10 px-12 py-8 overflow-hidden">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(#00E5FF 1px, transparent 1px), linear-gradient(90deg, #00E5FF 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="w-full max-w-7xl h-full max-h-[900px] flex gap-8 z-10">
        
        {/* Left Side (40%) - El Radar/Plano Esquemático */}
        <motion.div 
          className="w-[40%] h-full flex flex-col justify-center items-center relative glass-panel backdrop-blur-md border border-cyan/40 bg-void/60 rounded-2xl p-8 shadow-[0_0_40px_rgba(0,229,255,0.05)]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute top-4 left-4 font-mono text-cyan/70 text-xs tracking-widest">
            [ DIAGRAMA DE FLUJO AGÉNICO :: SECTOR 1 ]
          </div>
          
          <h2 className="text-3xl font-heading font-bold text-text mb-12 uppercase tracking-wide self-start border-l-4 border-cyan pl-4">
            El Blueprint
          </h2>

          {/* Radar UI Approximation */}
          <div className="relative w-64 h-64 border border-cyan/30 rounded-full flex items-center justify-center p-8 bg-[radial-gradient(circle,_rgba(0,229,255,0.1)_0%,_transparent_70%)] group mt-10">
            <div className="absolute inset-0 border border-cyan/20 rounded-full scale-[1.3]"></div>
            <div className="absolute inset-0 border border-cyan/10 rounded-full scale-[1.6]"></div>
            
            {/* Spinning crosshair */}
            <motion.div 
              className="absolute w-[200%] h-[1px] bg-cyan/20 origin-center"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            />
            <motion.div 
              className="absolute h-[200%] w-[1px] bg-cyan/20 origin-center"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            />

            <Network className="w-16 h-16 text-cyan drop-shadow-[0_0_15px_rgba(0,229,255,0.8)]" />
            
            {/* Blinking Dots */}
            <motion.div 
              className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-warning"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            />
            <motion.div 
              className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-cyan"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1 }}
            />
          </div>

          <div className="mt-auto w-full space-y-2">
             <div className="flex justify-between font-mono text-xs text-text/60 border-b border-text/10 pb-1">
               <span>ESTADO DEL NODO</span>
               <span className="text-cyan">OPTIMIZADO</span>
             </div>
             <div className="flex justify-between font-mono text-xs text-text/60 border-b border-text/10 pb-1">
               <span>DENSIDAD DE CONTEXTO</span>
               <span className="text-cyan">ALTA</span>
             </div>
          </div>
        </motion.div>

        {/* Right Side (60%) - Paneles Modulares */}
        <div className="w-[60%] h-full flex flex-col justify-center gap-4">
          
          <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, amount: 0.3 }}
             transition={{ staggerChildren: 0.15 }}
             className="w-full flex flex-col gap-4"
          >
            {/* Identidad */}
            <motion.div variants={panelVariants} className="flex items-center bg-void/80 border border-text/20 backdrop-blur-md rounded-xl p-4 hover:border-cyan/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-all group">
              <div className="bg-cyan/10 p-3 rounded-lg mr-4 border border-cyan/20 group-hover:bg-cyan/20 transition-colors">
                <Fingerprint className="text-cyan w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-bold text-lg text-text">1. Identidad</h3>
                <p className="font-mono text-sm text-text/70 mt-1">Definición de rol, especialidad técnica y sesgo cognitivo del modelo.</p>
              </div>
            </motion.div>

            {/* Contexto */}
            <motion.div variants={panelVariants} className="flex items-center bg-void/80 border border-text/20 backdrop-blur-md rounded-xl p-4 hover:border-cyan/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-all group">
              <div className="bg-cyan/10 p-3 rounded-lg mr-4 border border-cyan/20 group-hover:bg-cyan/20 transition-colors">
                <Box className="text-cyan w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-bold text-lg text-text">2. Contexto</h3>
                <p className="font-mono text-sm text-text/70 mt-1">Información crucial: Arquitectura base, estado del sistema y dependencias.</p>
              </div>
            </motion.div>

            {/* Tarea */}
            <motion.div variants={panelVariants} className="flex items-center bg-void/80 border border-text/20 backdrop-blur-md rounded-xl p-4 hover:border-warning/50 hover:shadow-[0_0_20px_rgba(255,42,109,0.1)] transition-all group">
              <div className="bg-warning/10 p-3 rounded-lg mr-4 border border-warning/20 group-hover:bg-warning/20 transition-colors">
                <Target className="text-warning w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-bold text-lg text-text">3. Tarea</h3>
                <p className="font-mono text-sm text-text/70 mt-1">Instrucción atómica y determinista. Sin ambigüedades, enfocada a un solo objetivo.</p>
              </div>
            </motion.div>

            {/* Limitadores */}
            <motion.div variants={panelVariants} className="flex items-center bg-void/80 border border-text/20 backdrop-blur-md rounded-xl p-4 hover:border-warning/50 hover:shadow-[0_0_20px_rgba(255,42,109,0.1)] transition-all group">
              <div className="bg-warning/10 p-3 rounded-lg mr-4 border border-warning/20 group-hover:bg-warning/20 transition-colors">
                <ShieldAlert className="text-warning w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-bold text-lg text-text">4. Limitadores</h3>
                <p className="font-mono text-sm text-text/70 mt-1">Fronteras de seguridad, restricciones de formato y "reglas de oro".</p>
              </div>
            </motion.div>

            {/* Resultado */}
            <motion.div variants={panelVariants} className="flex items-center bg-void/80 border border-text/20 backdrop-blur-md rounded-xl p-4 hover:border-cyan/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)] transition-all group">
              <div className="bg-cyan/10 p-3 rounded-lg mr-4 border border-cyan/20 group-hover:bg-cyan/20 transition-colors">
                <Code2 className="text-cyan w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-bold text-lg text-text">5. Resultado</h3>
                <p className="font-mono text-sm text-text/70 mt-1">Contrato de salida esperado (JSON, schema estricto, markdown format o bloques de código).</p>
              </div>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Slide1;
