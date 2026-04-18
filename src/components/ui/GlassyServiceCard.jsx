import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Container, Brain, Shield } from 'lucide-react';

const icons = {
  '01': Layers,
  '02': Container,
  '03': Brain,
  '04': Shield,
};

export const GlassyServiceCard = ({ service }) => {
  const Icon = icons[service.num] || Layers;

  return (
    <div className="w-full h-full p-6 md:p-8 relative flex flex-col justify-center items-center overflow-hidden rounded-[2rem] select-none group"
      style={{
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(60px)',
        border: '1px solid rgba(255, 255, 255, 0.2)', // Sharper white edge
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255,255,255,0.1)'
      }}
    >
      {/* Top Glow Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 transition-opacity duration-500 opacity-50 group-hover:opacity-100" 
        style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }} 
      />

      <div className="relative z-10 flex flex-col items-center text-center w-full">
        <div className="flex flex-col items-center mb-6">
           <div 
             className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 mb-3"
             style={{ background: 'rgba(255,255,255,0.03)' }}
           >
             <Icon size={28} style={{ color: service.color }} />
           </div>
           <span className="font-mono text-[0.65rem] tracking-[0.3em] text-white/20 uppercase">
             Node {service.num}
           </span>
        </div>
        
        <h3 className="font-display text-xl md:text-2xl text-white mb-3 uppercase tracking-tighter leading-tight">
          {service.panel}
        </h3>
        <p className="font-body text-xs md:text-sm text-white/50 leading-relaxed italic">
          "{service.body}"
        </p>
      </div>

      <div className="relative z-10 mt-6 space-y-4 flex flex-col items-center w-full">
         <div className="flex flex-wrap gap-2 justify-center">
            {service.focusPoints.slice(0, 3).map((point, i) => (
              <span key={i} className="font-mono text-[0.6rem] px-3 py-1 bg-white/5 border border-white/5 text-white/40 uppercase tracking-widest rounded-full">
                {point}
              </span>
            ))}
         </div>
         
         <div className="pt-6 border-t border-white/5 w-full text-center">
            <span className="font-mono text-[0.55rem] tracking-widest text-white/20 uppercase block mb-2">Stack Architecture</span>
            <p className="font-mono text-[0.7rem] text-white/80 tracking-wide">{service.coreStack}</p>
         </div>
      </div>

      {/* Decorative Background Node */}
      <div 
        className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full blur-[80px] opacity-[0.05] transition-opacity duration-700 group-hover:opacity-15" 
        style={{ backgroundColor: service.color }} 
      />
      
      {/* Shine Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-white/[0.03] via-transparent to-transparent rotate-12" />
      </div>
    </div>
  );
};
