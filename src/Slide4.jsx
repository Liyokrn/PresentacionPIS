import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Filter, Scissors, Database } from 'lucide-react';

const Slide4 = () => {
  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-void z-10 px-12 py-8 overflow-hidden">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_rgba(255,42,109,0.15)_0%,_transparent_70%)]"></div>
      
      <div className="relative z-10 w-full max-w-6xl h-full flex flex-col pt-12">
        
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-text mb-12 uppercase tracking-widest text-center shadow-warning/50 drop-shadow-[0_0_15px_rgba(255,42,109,0.5)] border-b-2 border-warning/30 pb-4">
           Economía de Tokens
        </h2>

        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-center mt-4">
          
          {/* LEFT: Modelos Pro Dial */}
          <motion.div 
            className="glass-panel border-warning/30 bg-warning/5 border rounded-2xl p-8 flex flex-col items-center justify-center relative shadow-[0_0_30px_rgba(255,42,109,0.1)] h-[400px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-4 left-4 font-mono text-xs text-warning/70 border border-warning/30 px-2 py-1 rounded">SYS.01</div>
            <h3 className="text-xl font-heading font-bold text-warning mb-8 uppercase tracking-widest flex items-center gap-2">
              <Brain className="w-6 h-6" /> Modelos Pro
            </h3>
            
            {/* Speedometer SVG */}
            <div className="relative w-48 h-48 mb-6">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                <motion.circle 
                  cx="50" cy="50" r="40" fill="none" stroke="#FF2A6D" strokeWidth="8"
                  strokeDasharray="251.2"
                  initial={{ strokeDashoffset: 251.2 }}
                  whileInView={{ strokeDashoffset: 251.2 - (251.2 * 0.2) }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  className="drop-shadow-[0_0_10px_rgba(255,42,109,0.8)]"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-3xl font-bold text-text">20%</span>
                <span className="font-mono text-xs text-text/50">USO</span>
              </div>
            </div>
            
            <p className="font-mono text-sm text-center text-text/80">
              Análisis, Planning y decisiones de arquitectura complejas.
            </p>
          </motion.div>

          {/* CENTER: Funnel & Pruning */}
          <motion.div 
            className="flex flex-col items-center justify-center h-full gap-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Funnel Visualization */}
            <div className="flex flex-col items-center w-full relative">
               <Filter className="w-10 h-10 text-text/60 mb-2" />
               <h4 className="font-heading font-bold text-text uppercase tracking-widest mb-4">Patrón Embudo</h4>
               
               <div className="relative w-full h-40 flex flex-col items-center justify-start mt-2">
                 {/* Top wide */}
                 <motion.div 
                    className="w-full h-12 bg-gradient-to-b from-warning/20 to-warning/5 border-t-2 border-warning/80 rounded-t-lg relative flex items-center justify-center"
                 >
                    <span className="font-mono text-xs text-warning/80 absolute -top-6">High Context</span>
                 </motion.div>
                 
                 {/* Middle transition */}
                 <div className="w-[60%] h-16 bg-gradient-to-b from-warning/5 to-cyan/5 border-x border-text/20" style={{ clipPath: 'polygon(0 0, 100% 0, 80% 100%, 20% 100%)', width: '100%' }}></div>
                 
                 {/* Bottom narrow */}
                 <motion.div 
                    className="w-[60%] h-12 bg-gradient-to-b from-cyan/5 to-cyan/20 border-b-2 border-cyan/80 rounded-b-lg relative flex items-center justify-center"
                 >
                    <span className="font-mono text-xs text-cyan/80 absolute -bottom-6">Low Context (Ejecución)</span>
                 </motion.div>
               </div>
            </div>

            {/* Context Pruning Node */}
            <div className="glass-panel border-text/20 bg-text/5 border rounded-xl p-4 w-full flex items-center gap-4 mt-8">
               <div className="p-3 rounded-full bg-void border border-text/30">
                 <Scissors className="w-6 h-6 text-text/80" />
               </div>
               <div>
                 <h4 className="font-bold font-heading text-sm text-text">Context Pruning</h4>
                 <p className="font-mono text-xs text-text/60 mt-1">
                   Poda de historial activo. Reinicio de hilos preventivo para mantener coherencia.
                 </p>
               </div>
            </div>
          </motion.div>

          {/* RIGHT: Modelos Flash Dial */}
          <motion.div 
            className="glass-panel border-cyan/30 bg-cyan/5 border rounded-2xl p-8 flex flex-col items-center justify-center relative shadow-[0_0_30px_rgba(0,229,255,0.1)] h-[400px]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="absolute top-4 right-4 font-mono text-xs text-cyan/70 border border-cyan/30 px-2 py-1 rounded">SYS.02</div>
            <h3 className="text-xl font-heading font-bold text-cyan mb-8 uppercase tracking-widest flex items-center gap-2">
              <Zap className="w-6 h-6" /> Modelos Flash
            </h3>
            
            {/* Speedometer SVG */}
            <div className="relative w-48 h-48 mb-6">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                <motion.circle 
                  cx="50" cy="50" r="40" fill="none" stroke="#00E5FF" strokeWidth="8"
                  strokeDasharray="251.2"
                  initial={{ strokeDashoffset: 251.2 }}
                  whileInView={{ strokeDashoffset: 251.2 - (251.2 * 0.8) }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.6 }}
                  className="drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-3xl font-bold text-text">80%</span>
                <span className="font-mono text-xs text-text/50">USO</span>
              </div>
            </div>
            
            <p className="font-mono text-sm text-center text-text/80">
              Ejecución de código, tareas atómicas y autocompletado rápido.
            </p>
          </motion.div>

        </div>
        
        {/* Memory status footer */}
        <div className="mt-auto w-full flex justify-between items-center border-t border-text/10 pt-4 pb-2">
           <div className="flex items-center gap-2 font-mono text-xs text-text/50">
             <Database className="w-4 h-4" /> TOKEN_BUFFER: OPTIMAL
           </div>
           <div className="font-mono text-xs text-cyan tracking-widest">
             [ ECONOMICS_ENFORCED ]
           </div>
        </div>

      </div>
    </div>
  );
};

export default Slide4;
