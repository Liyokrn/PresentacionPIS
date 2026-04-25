import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Layers, ShieldCheck } from 'lucide-react';

const Slide2 = () => {
  const [activeNode, setActiveNode] = useState(0);

  const nodes = [
    {
      id: 0,
      title: "Planning (TDD Prompting)",
      icon: <PenTool className="w-8 h-8" />,
      content: "Pedir documento de diseño antes que código. Análisis de impacto, casos borde y arquitectura de la solución.",
      color: "cyan"
    },
    {
      id: 1,
      title: "Ejecución Modular",
      icon: <Layers className="w-8 h-8" />,
      content: "Desarrollo por hitos atómicos. Mantiene el control del flujo, evita alucinaciones y optimiza el consumo de tokens.",
      color: "cyan"
    },
    {
      id: 2,
      title: "Hardening",
      icon: <ShieldCheck className="w-8 h-8" />,
      content: "Auditoría técnica post-generación. Búsqueda de vulnerabilidades (CWE) y validación de estándares de seguridad.",
      color: "warning" // Using warning color for security emphasis
    }
  ];

  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-void z-10 px-12 py-8 overflow-hidden">
      
      {/* Background cyber grid */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ backgroundImage: 'linear-gradient(rgba(0,229,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      </div>

      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
        
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-text mb-16 uppercase tracking-widest text-center shadow-cyan/50 drop-shadow-[0_0_15px_rgba(0,229,255,0.5)] border-b-2 border-cyan/30 pb-4">
           Ciclo de Vida Agéntico
        </h2>

        {/* Holographic Display Area */}
        <div className="h-64 w-full max-w-4xl mb-16 relative" style={{ perspective: '1000px' }}>
           <AnimatePresence mode="wait">
             <motion.div
               key={activeNode}
               initial={{ opacity: 0, y: 50, rotateX: 20 }}
               animate={{ opacity: 1, y: 0, rotateX: 0 }}
               exit={{ opacity: 0, y: -50, rotateX: -20 }}
               transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
               className={`w-full h-full glass-panel backdrop-blur-xl border flex flex-col justify-center items-center p-8 rounded-2xl ${
                 nodes[activeNode].color === 'cyan' 
                    ? 'border-cyan/50 shadow-[0_0_50px_rgba(0,229,255,0.2)] bg-cyan/5' 
                    : 'border-warning/50 shadow-[0_0_50px_rgba(255,42,109,0.2)] bg-warning/5'
               }`}
             >
               <div className={`mb-4 ${nodes[activeNode].color === 'cyan' ? 'text-cyan' : 'text-warning'} drop-shadow-[0_0_10px_currentColor]`}>
                 {nodes[activeNode].icon}
               </div>
               <h3 className="text-2xl font-bold font-heading text-text mb-4">
                 {nodes[activeNode].title}
               </h3>
               <p className="font-mono text-center text-text/80 text-lg max-w-2xl leading-relaxed">
                 {nodes[activeNode].content}
               </p>
             </motion.div>
           </AnimatePresence>
        </div>

        {/* Timeline / Fiber Optic */}
        <div className="w-full max-w-4xl relative h-32 flex items-center justify-between">
          
          {/* Main Fiber Cable */}
          <div className="absolute left-0 right-0 h-1 bg-cyan/20 top-1/2 -translate-y-[2px]">
             {/* Data pulse returning */}
             <motion.div 
               className="h-full bg-cyan w-1/3 absolute left-0 shadow-[0_0_20px_rgba(0,229,255,1)]"
               animate={{ left: ["-33%", "100%", "-33%"] }}
               transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
             />
          </div>

          {/* Nodes */}
          {nodes.map((node, i) => (
             <div 
               key={node.id} 
               className="relative z-10 flex flex-col items-center group cursor-pointer" 
               onMouseEnter={() => setActiveNode(node.id)}
             >
                {/* Visual Node Dot */}
                <motion.div 
                  className={`w-8 h-8 rounded-full border-2 bg-void flex items-center justify-center transition-all duration-300 ${
                    activeNode === node.id 
                    ? (node.color === 'cyan' ? 'border-cyan shadow-[0_0_30px_rgba(0,229,255,0.8)] scale-125' : 'border-warning shadow-[0_0_30px_rgba(255,42,109,0.8)] scale-125')
                    : 'border-cyan/50 hover:border-cyan'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                     activeNode === node.id 
                     ? (node.color === 'cyan' ? 'bg-cyan shadow-[0_0_10px_rgba(0,229,255,1)]' : 'bg-warning shadow-[0_0_10px_rgba(255,42,109,1)]') 
                     : 'bg-cyan/30 group-hover:bg-cyan/80'
                  }`} />
                </motion.div>

                {/* Node Label */}
                <div className={`absolute top-12 font-mono text-xs whitespace-nowrap transition-colors duration-300 ${
                   activeNode === node.id 
                   ? (node.color === 'cyan' ? 'text-cyan shadow-text' : 'text-warning shadow-text') 
                   : 'text-text/50'
                }`}>
                   [ 0{i + 1} :: {node.title.split(' ')[0]} ]
                </div>
             </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Slide2;
