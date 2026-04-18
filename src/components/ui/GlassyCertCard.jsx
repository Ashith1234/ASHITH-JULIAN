import React, { useState } from 'react';

export const GlassyCertCard = ({ data: cert }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="w-full h-full relative overflow-hidden rounded-[2rem] select-none group"
      style={{
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* Top Glow Accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] z-10 transition-opacity duration-500 opacity-60 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }}
      />

      {/* ── Pure Certificate Image — no text overlay ── */}
      {!imgError && cert.certImage ? (
        <img
          src={cert.certImage}
          alt={`${cert.title} Certificate`}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          onError={() => setImgError(true)}
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ background: `${cert.color}08` }}
        >
          <span className="font-mono text-sm tracking-widest uppercase" style={{ color: cert.color }}>
            {cert.badge}
          </span>
        </div>
      )}

      {/* Corner glow */}
      <div
        className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full blur-[70px] opacity-[0.04] transition-opacity duration-700 group-hover:opacity-12 pointer-events-none"
        style={{ backgroundColor: cert.color }}
      />
    </div>
  );
};
