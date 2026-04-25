import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Activity, Code2, Terminal, Power } from 'lucide-react';

const Slide5 = () => {
  const [sessionEnded, setSessionEnded] = useState(false);

  const handleEndSession = () => {
    setSessionEnded(true);
  };

  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-[#02050A] z-10 px-12 py-8 overflow-hidden font-mono">
      
      {/* End Session CRT Effect Overlay */}
      {sessionEnded && (
        <motion.div 
          className="absolute inset-0 z-50 bg-white pointer-events-none"
          initial={{ opacity: 0, scaleY: 1 }}
          animate={{ 
            opacity: [0, 1, 1, 0, 1, 0],
            scaleY: [1, 0.01, 0.01, 0.005, 0],
            backgroundColor: ["#ffffff", "#ffffff", "#000000", "#000000"]
          }}
          transition={{ duration: 0.6, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: "easeInOut" }}
          onAnimationComplete={() => {
            // Usually we might navigate away or freeze. Here it just leaves the screen black
          }}
        />
      )}
      
      {sessionEnded && (
         <div className="absolute inset-0 z-40 bg-black" />
      )}

      {/* Background Matrix/Warning Data Stream */}
      <div className="absolute inset-0 z-0 opacity-10 font-mono text-xs text-warning overflow-hidden leading-none tracking-tighter mix-blend-screen" style={{ whiteSpace: 'pre' }}>
         {Array.from({ length: 50 }).map((_, i) => (
            <motion.div 
              key={i} 
              initial={{ y: -1000 }}
              animate={{ y: 2000 }}
              transition={{ repeat: Infinity, duration: Math.random() * 20 + 10, ease: "linear", delay: Math.random() * -20 }}
              className="absolute whitespace-nowrap"
              style={{ left: `${Math.random() * 100}%`, opacity: Math.random() * 0.5 + 0.1 }}
            >
              {Array.from({ length: 40 }).map(() => Math.random() > 0.5 ? '1' : '0').join('')}<br/>
              0x00{Math.floor(Math.random()*9999).toString(16).toUpperCase()} ERR_SEGFAULT<br/>
              {Array.from({ length: 40 }).map(() => Math.random() > 0.5 ? 'A' : 'F').join('')}
            </motion.div>
         ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl h-full flex flex-col pt-4">
        
        {/* Header Alert */}
        <motion.div 
          className="w-full border-t-2 border-b-2 border-warning/50 bg-warning/10 py-4 flex items-center justify-between px-8 mb-8 shadow-[0_0_20px_rgba(255,42,109,0.2)]"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-4 text-warning">
            <motion.div
               animate={{ opacity: [1, 0, 1] }}
               transition={{ repeat: Infinity, duration: 1 }}
            >
              <AlertTriangle className="w-8 h-8" />
            </motion.div>
            <h2 className="text-2xl md:text-4xl font-heading font-bold uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,42,109,0.8)]">
               Debugging Forense
            </h2>
          </div>
          <div className="text-warning/70 font-mono text-xl tracking-widest animate-pulse">
            SYSTEM_ALERT // 0xDEADBEEF
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
           
           {/* Terminal Output */}
           <motion.div 
             className="glass-panel border-warning/30 bg-[#0B050A] border rounded-lg p-6 shadow-[0_0_30px_rgba(255,42,109,0.05)] relative overflow-hidden"
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
           >
              <div className="absolute top-0 left-0 right-0 h-8 bg-warning/10 border-b border-warning/20 flex items-center px-4 gap-2">
                 <Terminal className="w-4 h-4 text-warning" />
                 <span className="text-warning/80 text-xs">stack_trace.log</span>
              </div>
              <div className="mt-8 font-mono text-sm leading-relaxed">
                 <span className="text-warning font-bold">ERROR:</span> Unhandled Exception in AI Agent Lifecycle<br/><br/>
                 <span className="text-text/50">at ContextPruner.execute (src/core/pruner.ts:142)<br/>
                 at ModelRouter.route (src/router.ts:89)<br/>
                 at main (src/index.ts:22)</span><br/><br/>
                 
                 <div className="bg-warning/10 border-l-4 border-warning p-3 mt-4 text-text/80 text-xs">
                    <span className="text-warning mr-2">&gt;</span> Enfocarse en el <span className="text-white font-bold bg-warning/30 px-1">Delta</span> (el cambio).<br/>
                    <span className="text-warning mr-2">&gt;</span> No preguntar "¿por qué falla?". Entregar el estado PRE y POST fallo.
                 </div>
              </div>
           </motion.div>

           {/* Principles Cards */}
           <div className="flex flex-col gap-6">
              
              <motion.div 
                 className="glass-panel border-cyan/30 bg-cyan/5 border rounded-lg p-6 flex items-start gap-4 hover:bg-cyan/10 transition-colors"
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: 0.3 }}
              >
                 <div className="p-3 rounded bg-cyan/10 border border-cyan/30">
                   <Activity className="w-6 h-6 text-cyan drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
                 </div>
                 <div>
                    <h3 className="font-heading font-bold text-lg text-cyan mb-2">Análisis de Estado</h3>
                    <p className="text-sm text-text/70">Comparar el estado de memoria/app justo antes de la ejecución agéntica, con el estado actual. Identificar la mutación defectuosa sin especulación.</p>
                 </div>
              </motion.div>

              <motion.div 
                 className="glass-panel border-cyan/30 bg-cyan/5 border rounded-lg p-6 flex items-start gap-4 hover:bg-cyan/10 transition-colors"
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: 0.4 }}
              >
                 <div className="p-3 rounded bg-cyan/10 border border-cyan/30">
                   <Code2 className="w-6 h-6 text-cyan drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
                 </div>
                 <div>
                    <h3 className="font-heading font-bold text-lg text-cyan mb-2">Scripts de Diagnóstico</h3>
                    <p className="text-sm text-text/70">Al encontrar un "hallucination error", no pedir código arreglado a ciegas. Solicitar primero un <span className="text-cyan bg-cyan/20 px-1 rounded">test unitario</span> comprobatorio del fallo.</p>
                 </div>
              </motion.div>

           </div>
        </div>

        {/* End Session Button */}
        <motion.button 
           className="absolute bottom-12 right-12 flex items-center gap-3 bg-void border border-warning/50 text-warning px-6 py-3 rounded hover:bg-warning/20 hover:shadow-[0_0_20px_rgba(255,42,109,0.5)] transition-all group z-20"
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.8 }}
           onClick={handleEndSession}
        >
           <span className="font-mono font-bold tracking-widest">[ END_SESSION ]</span>
           <Power className="w-5 h-5 group-hover:text-white transition-colors" />
        </motion.button>
        
      </div>
    </div>
  );
};

export default Slide5;
