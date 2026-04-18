import { useState, useEffect, useRef } from 'react';

const links = ['Home', 'Services', 'Skills', 'Projects', 'Certifications', 'Experience', 'Contact'];

const handleScrollTo = (e, targetId) => {
  e.preventDefault();
  if (window.lenis) {
    window.lenis.scrollTo(targetId, { offset: -64, duration: 1.2 });
  } else {
    const el = document.querySelector(targetId);
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 64,
        behavior: 'smooth'
      });
    } else if (targetId === '#home' || targetId === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
};

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0,
    height: '64px', zIndex: 1000,
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 5vw',
    background: scrolled
      ? 'rgba(8,10,11,0.92)'
      : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled
      ? '1px solid rgba(190, 219, 238, 0.25)' // Sky blue border active
      : '1px solid transparent',
    boxShadow: scrolled ? '0 4px 30px rgba(190, 219, 238, 0.1)' : 'none',
    transition: 'all 0.4s ease',
  };

  const logoStyle = {
    fontFamily: 'JetBrains Mono, monospace', 
    fontSize: '0.75rem',
    letterSpacing: '0.3em',
    padding: '8px 0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--pastel-blue)', // Sky blue color
    textShadow: '0 0 12px rgba(190, 219, 238, 0.5)', // Increased visibility
    cursor: 'pointer',
    flexShrink: 0,
  };

  return (
    <>
      <style>{`
        /* Guarantee mobile/desktop layout reliably without depending on Tailwind */
        .desktop-links { display: none; gap: 2.5rem; align-items: center; }
        .mobile-hamburger { display: flex; flex-direction: column; gap: 5px; padding: 4px; background: none; border: none; cursor: pointer; }
        
        @media (min-width: 900px) {
          .desktop-links { display: flex !important; }
          .mobile-hamburger { display: none !important; }
        }

        .nav-link:hover .nav-splash {
          clip-path: circle(150% at var(--x) var(--y)) !important;
        }
      `}</style>
      
      <nav style={navStyle}>
        {/* Logo */}
        <div style={logoStyle} onClick={(e) => handleScrollTo(e, '#home')}>
          SINCE 2005
        </div>

        {/* Desktop links */}
        <div className="desktop-links">
          {links.map((link) => (
            <NavLink key={link} label={link} />
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-hamburger"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              width: '24px', height: '2px',
              /* Sky blue hamburger menu lines */
              background: 'var(--pastel-blue)',
              display: 'block',
              transition: 'transform 0.3s, opacity 0.3s',
              transform: menuOpen
                ? i === 1 ? 'scaleX(0)' 
                : i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                : 'rotate(-45deg) translate(5px, -5px)'
                : 'none',
              opacity: menuOpen && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0,
        width: '280px', height: '100vh',
        background: 'rgba(8,10,11,0.97)',
        backdropFilter: 'blur(24px)',
        borderLeft: '1px solid rgba(190, 219, 238, 0.15)', // Sky blue border
        zIndex: 999,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'flex-start',
        padding: '0 2.5rem',
        gap: '2rem',
        transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {links.map((link) => (
          <a key={link}
            href={`#${link.toLowerCase()}`}
            onClick={(e) => {
              setMenuOpen(false);
              handleScrollTo(e, `#${link.toLowerCase()}`);
            }}
            style={{
              fontFamily: 'Cinzel Decorative, serif',
              fontSize: '1rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--pastel-blue)',
              textDecoration: 'none',
              transition: 'color 0.2s, text-shadow 0.2s',
            }}
            onMouseEnter={e => {
              e.target.style.color = '#ffffff';
              e.target.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
            }} 
            onMouseLeave={e => {
              e.target.style.color = 'var(--pastel-blue)';
              e.target.style.textShadow = 'none';
            }}
          >
            {link}
          </a>
        ))}
      </div>
    </>
  );
}

function NavLink({ label }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <a
      ref={ref}
      href={`#${label.toLowerCase()}`}
      className="nav-link"
      onClick={(e) => handleScrollTo(e, `#${label.toLowerCase()}`)}
      onMouseMove={handleMove}
      onMouseEnter={(e) => {
         e.currentTarget.style.color = '#ffffff'; // Hover pop to bright white
         e.currentTarget.style.textShadow = '0 0 15px rgba(255, 255, 255, 0.8)'; // Bright glow
      }}
      onMouseLeave={(e) => {
         e.currentTarget.style.color = 'var(--pastel-blue)';
         e.currentTarget.style.textShadow = '0 0 8px rgba(190, 219, 238, 0.4)'; // Reset to elevated base visibility
      }}
      style={{
        fontFamily: 'Cinzel Decorative, serif',
        fontSize: '0.75rem', /* Increased base font size for visibility */
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--pastel-blue)', /* High visibility sky blue by default */
        textShadow: '0 0 8px rgba(190, 219, 238, 0.4)', /* Default glow */
        textDecoration: 'none',
        position: 'relative',
        padding: '6px 10px',
        transition: 'color 0.3s, text-shadow 0.3s',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        '--x': '50%',
        '--y': '50%',
      }}
    >
      <span>
          {label}
      </span>

      {/* Sky Blue ink splash pseudo — done via inline span overlay */}
      <span style={{
        position: 'absolute', inset: 0, borderRadius: '4px',
        background: 'rgba(190, 219, 238, 0.12)',
        clipPath: 'circle(0% at var(--x) var(--y))',
        transition: 'clip-path 0.4s ease-out',
        pointerEvents: 'none',
      }} className="nav-splash" />
    </a>
  );
}
