import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, FileCode2, Terminal, Code2, Shield, FolderOpen } from 'lucide-react';

const Slide3 = () => {
  const [typedCode, setTypedCode] = useState('');
  
  const codeSnippet = `<rules>
  1. No utilizar ANY en TypeScript.
  2. Implementar inyección quirúrgica.
  3. Evitar archivos monolíticos.
</rules>

<inyeccion_quirurgica>
// Pasando solo la interfaz (Abstracción)
export interface DataDTO {
  id: string;
  payload: object;
}
</inyeccion_quirurgica>

<tarea>
Implementa el procesador de datos siguiendo el DTO.
</tarea>

> Generando código agéntico...
class DataProcessor implements DataDTO {
  // Implementación segura y confinada
  id = crypto.randomUUID();
  payload = {};
}`;

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i <= codeSnippet.length) {
        setTypedCode(codeSnippet.substring(0, i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 20); // typing speed fast enough to not be annoying but visible
    
    return () => clearInterval(typingInterval);
  }, [codeSnippet]);

  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-void z-10 px-12 py-8 overflow-hidden">
      
      {/* Background Matrix/Terminal overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(0,229,255,0.08)_0%,_transparent_60%)]"></div>

      <div className="relative z-10 w-full max-w-7xl h-full max-h-[850px] flex flex-col pt-8">
        
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-text mb-8 uppercase tracking-widest self-start border-l-4 border-cyan pl-6 shadow-cyan/50 drop-shadow-[0_0_15px_rgba(0,229,255,0.5)]">
           Ingeniería de Contexto y Abstracción
        </h2>

        {/* Split Screen Terminal */}
        <div className="flex-1 w-full flex gap-8 mt-4 overflow-hidden mb-8">
          
          {/* LEFT: File Tree */}
          <motion.div 
            className="w-[35%] h-full glass-panel border border-cyan/30 rounded-xl overflow-hidden flex flex-col bg-void/80 shadow-[0_0_30px_rgba(0,229,255,0.05)]"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            {/* Window Handle */}
            <div className="h-12 border-b border-cyan/30 bg-cyan/5 flex items-center px-4 gap-2">
               <div className="w-3 h-3 rounded-full bg-warning/80"></div>
               <div className="w-3 h-3 rounded-full bg-text/50"></div>
               <div className="w-3 h-3 rounded-full bg-cyan/80"></div>
               <span className="ml-4 font-mono text-xs text-text/60">~/workspace/project</span>
            </div>
            
            <div className="p-8 font-mono text-sm flex flex-col gap-4 text-text/80 h-full overflow-y-auto">
               
               {/* AI Rules */}
               <div className="flex items-center gap-3 text-warning font-bold bg-warning/10 p-3 rounded border border-warning/20">
                 <FileCode2 className="w-5 h-5" />
                 <span>.ai-rules</span>
                 <span className="text-[10px] bg-warning/20 px-2 py-0.5 rounded text-warning border border-warning/30 ml-auto tracking-widest">CRITICAL</span>
               </div>
               <p className="pl-12 text-xs text-text/50 mb-2 border-l border-text/10 ml-2.5">
                 La constitución del repositorio. Anti-patrones y reglas de oro.
               </p>

               {/* src/ folders */}
               <div className="flex items-center gap-3 hover:text-cyan transition-colors mt-4">
                 <FolderGit2 className="w-5 h-5 text-cyan" />
                 <span className="text-base font-bold">src/</span>
               </div>

               <div className="pl-8 flex flex-col gap-4 border-l border-text/10 ml-2.5 mt-2">
                 
                 {/* AI.md Fencing */}
                 <div className="flex items-center gap-3 hover:bg-cyan/10 p-2 rounded cursor-pointer transition-colors text-cyan border border-cyan/20 bg-cyan/5 -ml-2">
                   <Code2 className="w-5 h-5" />
                   <span className="font-bold">AI.md</span>
                 </div>
                 <p className="pl-9 text-xs text-text/50 mb-2">
                   Directrices de abstracción (Fencing) y delimitadores XML integrados en el contexto.
                 </p>

                 {/* DTO Injection */}
                 <div className="flex items-center gap-3 hover:text-cyan transition-colors mt-2">
                   <FolderOpen className="w-5 h-5 text-cyan/70" />
                   <span>interfaces/</span>
                 </div>
                 
                 <div className="pl-8 flex items-center gap-3 text-cyan/90 border-l border-cyan/20 ml-2.5 my-2 p-1 bg-cyan/5 rounded border border-cyan/10 text-xs">
                   <FileCode2 className="w-4 h-4" />
                   <span>DTOs (Inyección Quirúrgica)</span>
                 </div>

                 <div className="pl-8 flex items-center gap-3 text-text/40 line-through mt-2">
                   <FileCode2 className="w-4 h-4" />
                   <span>monolith_1000lines.ts</span>
                 </div>
                 
                 <div className="flex items-center gap-2 text-cyan mt-auto border-t border-text/10 pt-6">
                   <Shield className="w-5 h-5 text-cyan" />
                   <span className="text-xs font-bold tracking-wide">Payload: 1.2K Tokens // OPTIMIZED</span>
                 </div>
               </div>
            </div>
          </motion.div>


          {/* RIGHT: Code Editor */}
          <motion.div 
            className="w-[65%] h-full glass-panel border border-cyan/30 rounded-xl overflow-hidden flex flex-col bg-[#0B0E14] shadow-[0_0_40px_rgba(0,229,255,0.08)]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
             {/* Terminal Header */}
             <div className="h-12 border-b border-cyan/20 bg-[#0F141C] flex items-center px-6 justify-between">
               <div className="flex items-center gap-3">
                 <Terminal className="w-5 h-5 text-cyan" />
                 <span className="font-mono text-sm text-text/60">agent-runtime.sh</span>
               </div>
               <div className="font-mono text-[#00E5FF] text-xs font-bold tracking-widest flex items-center gap-2">
                 <motion.div 
                   className="w-2 h-2 rounded-full bg-cyan"
                   animate={{ opacity: [1, 0.2, 1] }}
                   transition={{ repeat: Infinity, duration: 1 }}
                 />
                 EJECUTANDO
               </div>
             </div>

             {/* Code Area */}
             <div className="p-8 font-mono text-base leading-relaxed overflow-y-auto h-full relative">
                <pre className="text-[#a5b2c1]">
                  <code dangerouslySetInnerHTML={{
                     // Simple syntax highlighting approximation for the typed code
                     __html: typedCode
                        .replace(/<rules>/g, '<span class="text-warning">&lt;rules&gt;</span>')
                        .replace(/<\/rules>/g, '<span class="text-warning">&lt;/rules&gt;</span>')
                        .replace(/<inyeccion_quirurgica>/g, '<span class="text-cyan">&lt;inyeccion_quirurgica&gt;</span>')
                        .replace(/<\/inyeccion_quirurgica>/g, '<span class="text-cyan">&lt;/inyeccion_quirurgica&gt;</span>')
                        .replace(/<tarea>/g, '<span class="text-[#FF2A6D]">&lt;tarea&gt;</span>')
                        .replace(/<\/tarea>/g, '<span class="text-[#FF2A6D]">&lt;/tarea&gt;</span>')
                        .replace(/\/\/.*/g, '<span class="text-text/40">$&</span>')
                        .replace(/class |interface |export |implements /g, '<span class="text-[#b48ead]">$&</span>')
                  }}>
                  </code>
                  {/* Blinking cursor */}
                  <motion.span 
                    className="inline-block w-2.5 h-5 bg-cyan ml-1 align-middle"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  />
                </pre>
             </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Slide3;
