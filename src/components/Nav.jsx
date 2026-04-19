import { useState, useEffect, useRef } from 'react';

const links = ['Home', 'Services', 'Skills', 'Projects', 'Certifications', 'Experience', 'Contact'];

const handleScrollTo = (e, targetId) => {
  e.preventDefault();
  if (window.lenis) {
    window.lenis.scrollTo(targetId, { offset: -64, duration: 1.2 });
  } else {
    const el = document.querySelector(targetId);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' });
    } else if (targetId === '#home' || targetId === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
};

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0,
    height: '64px', zIndex: 1000,
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 5vw',
    background: scrolled ? 'rgba(8,10,11,0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(190,219,238,0.25)' : '1px solid transparent',
    boxShadow: scrolled ? '0 4px 30px rgba(190,219,238,0.1)' : 'none',
    transition: 'all 0.4s ease',
  };

  const logoStyle = {
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: '0.75rem',
    letterSpacing: '0.3em',
    padding: '8px 0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--pastel-blue)',
    textShadow: '0 0 12px rgba(190,219,238,0.5)',
    cursor: 'pointer',
    flexShrink: 0,
  };

  return (
    <>
      <style>{`
        .nav-link:hover .nav-splash {
          clip-path: circle(150% at var(--x) var(--y)) !important;
        }
        .mobile-drawer-link:hover {
          color: #ffffff !important;
          text-shadow: 0 0 10px rgba(255,255,255,0.5) !important;
        }
      `}</style>

      <nav style={navStyle}>
        {/* Logo */}
        <div style={logoStyle} onClick={(e) => handleScrollTo(e, '#home')}>
          SINCE 2005
        </div>

        {/* ── DESKTOP: show nav links ── */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {links.map((link) => (
              <NavLink key={link} label={link} />
            ))}
          </div>
        )}

        {/* ── MOBILE: show hamburger button only ── */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
              width: '44px',
              height: '44px',
              background: 'rgba(190,219,238,0.05)',
              border: '1px solid rgba(190,219,238,0.2)',
              borderRadius: '10px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: '20px',
                  height: '2px',
                  background: 'var(--pastel-blue)',
                  display: 'block',
                  borderRadius: '2px',
                  transition: 'transform 0.3s ease, opacity 0.3s ease',
                  transformOrigin: 'center',
                  transform: menuOpen
                    ? i === 1
                      ? 'scaleX(0)'
                      : i === 0
                      ? 'translateY(7px) rotate(45deg)'
                      : 'translateY(-7px) rotate(-45deg)'
                    : 'none',
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        )}
      </nav>

      {/* ── MOBILE DRAWER — full-screen slide-in, links centered ── */}
      {isMobile && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(5,5,5,0.97)',
            backdropFilter: 'blur(24px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2.5rem',
            transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Close button */}
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: '1px solid rgba(190,219,238,0.2)',
              borderRadius: '8px',
              width: '44px',
              height: '44px',
              cursor: 'pointer',
              color: 'var(--pastel-blue)',
              fontSize: '1.2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>

          {/* Nav links — centered */}
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="mobile-drawer-link"
              onClick={(e) => {
                setMenuOpen(false);
                handleScrollTo(e, `#${link.toLowerCase()}`);
              }}
              style={{
                fontFamily: 'Cinzel Decorative, serif',
                fontSize: '1.25rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--pastel-blue)',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'color 0.2s, text-shadow 0.2s',
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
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
        e.currentTarget.style.color = '#ffffff';
        e.currentTarget.style.textShadow = '0 0 15px rgba(255,255,255,0.8)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'var(--pastel-blue)';
        e.currentTarget.style.textShadow = '0 0 8px rgba(190,219,238,0.4)';
      }}
      style={{
        fontFamily: 'Cinzel Decorative, serif',
        fontSize: '0.75rem',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--pastel-blue)',
        textShadow: '0 0 8px rgba(190,219,238,0.4)',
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
      <span>{label}</span>
      <span
        style={{
          position: 'absolute', inset: 0, borderRadius: '4px',
          background: 'rgba(190,219,238,0.12)',
          clipPath: 'circle(0% at var(--x) var(--y))',
          transition: 'clip-path 0.4s ease-out',
          pointerEvents: 'none',
        }}
        className="nav-splash"
      />
    </a>
  );
}
