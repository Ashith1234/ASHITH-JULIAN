import React, { useRef, useCallback, useEffect, useState } from 'react';

// ── WhatsApp & contact constants ─────────────────────────────────
const WA_LINK  = 'https://wa.me/918778460062';
const EMAIL    = 'ashith.juln@gmail.com';
const GITHUB   = 'https://github.com/Ashith1234';
const LINKEDIN = 'https://www.linkedin.com/in/ashith-julian-lr';

// ── Contact links data (no mobile — only email, GitHub, LinkedIn) ─
const contactLinks = [
  {
    id: 'email',
    icon: '✉',
    label: 'Email',
    value: 'ashith.juln@gmail.com',
    href: `mailto:${EMAIL}?subject=Hello%20Ashith&body=Hi%20Ashith%2C%0A%0A`,
    accent: '#BEDBEE',
    newTab: false,
  },
  {
    id: 'github',
    icon: '⌥',
    label: 'GitHub',
    value: 'github.com/Ashith1234',
    href: GITHUB,
    accent: '#D1BEEE',
    newTab: true,
  },
  {
    id: 'linkedin',
    icon: 'in',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ashith-julian-lr',
    href: LINKEDIN,
    accent: '#BEE0EE',
    newTab: true,
  },
];

export default function Contact() {
  const containerRef = useRef(null);
  const [pos, setPos]         = useState(50); // percent
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered]   = useState(null); // link id

  // ── drag logic ───────────────────────────────────────────────
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const applyPos = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = clamp(((clientX - rect.left) / rect.width) * 100, 3, 97);
    setPos(pct);
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging) return;
      applyPos(e.touches ? e.touches[0].clientX : e.clientX);
    };
    const onUp = () => setDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup',   onUp);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend',  onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup',   onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend',  onUp);
    };
  }, [dragging, applyPos]);

  const startDrag = (e) => {
    if (e.cancelable) {
      e.preventDefault();
    }
    setDragging(true);
  };

  return (
    <section
      id="contact"
      style={{
        minHeight: '100vh',
        background: '#080a0b',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 5vw',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Section header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem',
        position: 'relative',
        zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
          <div style={{ width: '32px', height: '1px', background: 'var(--pastel-blue)' }} />
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.58rem', letterSpacing: '0.4em',
            color: 'var(--pastel-blue)', textTransform: 'uppercase',
          }}>
            End Protocol // Communication
          </p>
          <div style={{ width: '32px', height: '1px', background: 'var(--pastel-blue)' }} />
        </div>
        <h2 style={{
          fontFamily: 'Cinzel Decorative, serif',
          fontSize: 'clamp(2.4rem, 5vw, 4rem)',
          color: 'var(--ghost)',
          letterSpacing: '0.04em',
          lineHeight: 1,
        }}>
          Let's <span style={{ color: 'var(--pastel-purple)' }}>Connect</span>
        </h2>
        <p style={{
          fontFamily: 'Shippori Mincho, serif',
          fontSize: '0.88rem',
          color: 'rgba(255,255,255,0.28)',
          marginTop: '0.75rem',
          fontStyle: 'italic',
          letterSpacing: '0.08em',
        }}>
          Drag the handle to reveal — or just reach out directly.
        </p>
      </div>

      {/* ── Split-panel card ── */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: 'min(750px, 95vw)',
          height: 'clamp(420px, 55vh, 520px)',
          borderRadius: '28px',
          overflow: 'hidden',
          boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
          touchAction: 'none',
          userSelect: 'none',
          cursor: dragging ? 'col-resize' : 'default',
        }}
      >
        {/* ────────────── LEFT — dark contact details ────────────── */}
        <div className="contact-details-panel" style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, #0d0f10 0%, #111316 100%)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '3rem',
          gap: '0',
          zIndex: 1,  // sits BELOW the white panel
        }}>
          {/* Label */}
          <p style={{
            position: 'absolute', top: '2rem', left: '50%', transform: 'translateX(-50%)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.52rem', letterSpacing: '0.38em',
            color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}>
            Contact Details
          </p>

          {/* Ambient glow */}
          <div style={{
            position: 'absolute', top: '30%', left: '35%',
            width: '260px', height: '260px',
            background: 'radial-gradient(circle, rgba(190,219,238,0.1) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />

          {/* Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', width: '100%', maxWidth: '320px' }}>
            {contactLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.newTab ? '_blank' : undefined}
                rel="noreferrer"
                onMouseEnter={() => setHovered(link.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  textDecoration: 'none',
                  padding: '0.9rem 1.2rem',
                  borderRadius: '14px',
                  background: hovered === link.id ? `${link.accent}0d` : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${hovered === link.id ? link.accent + '30' : 'rgba(255,255,255,0.05)'}`,
                  transition: 'all 0.3s ease',
                  position: 'relative', zIndex: 2,
                  cursor: 'pointer',
                }}
              >
                {/* Icon bubble */}
                <div style={{
                  width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
                  background: `${link.accent}12`,
                  border: `1px solid ${link.accent}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem', color: link.accent,
                  transition: 'transform 0.25s ease',
                  transform: hovered === link.id ? 'scale(1.08)' : 'scale(1)',
                }}>
                  {link.icon}
                </div>
                {/* Text */}
                <div>
                  <p style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.5rem', letterSpacing: '0.3em',
                    color: link.accent, textTransform: 'uppercase',
                    marginBottom: '2px',
                  }}>
                    {link.label}
                  </p>
                  <p style={{
                    fontFamily: 'Shippori Mincho, serif',
                    fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)',
                    fontStyle: 'italic',
                  }}>
                    {link.value}
                  </p>
                </div>
                {/* Arrow indicator */}
                <div style={{
                  marginLeft: 'auto',
                  color: link.accent,
                  opacity: hovered === link.id ? 1 : 0,
                  transform: hovered === link.id ? 'translateX(0)' : 'translateX(-6px)',
                  transition: 'all 0.3s ease',
                  fontSize: '0.85rem',
                }}>↗</div>
              </a>
            ))}
          </div>
        </div>

        {/* ────────────── RIGHT — white WhatsApp panel ────────────── */}
        <div className="whatsapp-panel" style={{
          position: 'absolute', inset: 0,
          background: '#f5f5f7',
          clipPath: `inset(0 0 0 ${pos}%)`,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          padding: '3rem',
          gap: '1.5rem',
          zIndex: 2,           // always paints on top of left panel content
          pointerEvents: pos < 98 ? 'all' : 'none',  // allow clicks when visible
        }}>
          {/* Label */}
          <p style={{
            position: 'absolute', top: '2rem', left: '50%', transform: 'translateX(-50%)',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.52rem', letterSpacing: '0.38em',
            color: 'rgba(0,0,0,0.25)', textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}>
            Message Me
          </p>

          {/* WhatsApp icon big */}
          <div style={{
            width: '72px', height: '72px', borderRadius: '20px',
            background: 'linear-gradient(135deg, #25D366, #128C7E)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 12px 40px rgba(37,211,102,0.3)',
            fontSize: '2.2rem',
          }}>
            💬
          </div>

          <div style={{ textAlign: 'center', maxWidth: '260px' }}>
            <h3 style={{
              fontFamily: 'Cinzel Decorative, serif',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
              color: '#1d1d1f', marginBottom: '0.6rem',
            }}>
              Quick Chat
            </h3>
            <p style={{
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif',
              fontSize: '0.82rem', color: '#86868b',
              lineHeight: 1.6,
            }}>
              Have a question or want to collaborate? Drop me a message on WhatsApp — I reply fast.
            </p>
          </div>

          {/* WhatsApp button with hover modal */}
          <div style={{ position: 'relative' }} className="wa-wrapper">
            {/* Hover modal */}
            <div className="wa-modal" style={{
              position: 'absolute', bottom: '120%', left: '50%',
              width: '210px', padding: '12px 14px',
              background: 'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              border: '1px solid rgba(255,255,255,0.6)',
              transform: 'translate(-50%, 12px) scale(0.85)',
              opacity: 0,
              pointerEvents: 'none',
              transition: 'all 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              zIndex: 20,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
                <span style={{ fontSize: '22px' }}>📲</span>
                <div>
                  <strong style={{ display: 'block', color: '#1d1d1f', fontSize: '0.8rem' }}>
                    Opens WhatsApp
                  </strong>
                  <p style={{ margin: 0, color: '#86868b', fontSize: '0.72rem' }}>
                    +91 87784 60062
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="wa-btn"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                color: 'white', textDecoration: 'none',
                padding: '14px 32px',
                borderRadius: '980px',
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif',
                fontWeight: 600, fontSize: '1rem',
                boxShadow: '0 8px 24px rgba(37,211,102,0.35)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                position: 'relative', zIndex: 2,
                cursor: 'pointer',
              }}
            >
              <span>Message on WhatsApp</span>
              <span style={{ transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)' }} className="wa-arrow">→</span>
            </a>
          </div>

          {/* Sub-note */}
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.5rem', letterSpacing: '0.25em',
            color: 'rgba(0,0,0,0.25)', textTransform: 'uppercase',
          }}>
            Typically replies within an hour
          </p>
        </div>

        {/* ────────────── DRAG HANDLE ────────────── */}
        <div
          className="contact-drag-handle"
          onMouseDown={startDrag}
          onTouchStart={startDrag}
          style={{
            position: 'absolute',
            top: 0, bottom: 0,
            left: `${pos}%`,
            width: '56px',
            transform: 'translateX(-50%)',
            cursor: 'col-resize',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Track line */}
          <div style={{
            position: 'absolute',
            width: '2px', height: '100%',
            background: 'rgba(0,0,0,0.08)',
          }} />

          {/* Pill handle */}
          <div style={{
            width: '44px', height: '44px',
            background: 'white',
            borderRadius: '50%',
            boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: dragging ? 'scale(0.92)' : 'scale(1)',
            transition: dragging ? 'none' : 'transform 0.2s ease',
            zIndex: 2,
            fontSize: '1.1rem',
            color: '#1d1d1f',
            fontWeight: 700,
            userSelect: 'none',
          }}>
            ⇋
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: '4rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '2rem',
        width: 'min(750px, 95vw)',
        display: 'flex', flexWrap: 'wrap',
        justifyContent: 'space-between', alignItems: 'center', gap: '1rem',
        opacity: 0.28,
      }}>
        <p style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.52rem', letterSpacing: '0.38em',
          color: 'white', textTransform: 'uppercase',
        }}>
          © 2025 Ashith Julian // Laboratory Grade
        </p>
        <p style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.52rem', letterSpacing: '0.3em',
          color: 'white', textTransform: 'uppercase',
        }}>
          Status: Online · Sequence: Finished
        </p>
      </div>

      {/* Hover / button styles via internal CSS */}
      <style>{`
        .wa-wrapper:hover .wa-modal {
          opacity: 1 !important;
          transform: translate(-50%, 0) scale(1) !important;
        }
        .wa-btn:hover {
          transform: scale(1.04);
          box-shadow: 0 12px 32px rgba(37,211,102,0.45) !important;
        }
        .wa-btn:hover .wa-arrow {
          transform: translateX(5px);
        }
        @media (max-width: 900px) {
          #contact { padding: 4rem 5vw !important; }
          /* Reduce the overall size of the contact card slider for mobile */
          #contact > div:nth-child(2) { 
            transform: scale(0.85);
            transform-origin: center center;
            margin: -2rem 0;
          }
          .contact-details-panel,
          .whatsapp-panel {
            padding: 1.5rem !important;
          }
          .contact-details-panel p:first-child,
          .whatsapp-panel p:first-child {
            display: none; /* Hide top labels on mobile to save space */
          }
          .wa-btn {
            padding: 10px 20px !important;
            font-size: 0.85rem !important;
          }
          .wa-arrow { display: none; }
        }
      `}</style>
    </section>
  );
}
