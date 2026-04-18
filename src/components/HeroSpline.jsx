'use client'

import React from 'react';
import { SplineScene } from "./ui/splite";
import { Card } from "./ui/card";
import { Spotlight } from "./ui/spotlight";
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { useMagneticIcon } from '../hooks/useMagneticIcon';
import heroImage from '../assets/hero.png';
import resumePdf from '../assets/Ashith_julian_resume.pdf';

const socialLinks = [
  { icon: FiGithub,   href: 'https://github.com/Ashith1234',                label: 'GitHub'   },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/ashith-julian-lr',      label: 'LinkedIn' },
  { icon: FiMail,     href: 'mailto:ashith.juln@gmail.com',                  label: 'Email'    },
  { icon: FiDownload, href: resumePdf,                                       label: 'Resume',   download: 'Ashith_Julian_Resume.pdf' },
];

const headings = [
  "Platform Engineering",
  "Full Stack Engineering",
  "DevOps Engineering",
  "End to End Architecture Designer"
];

function MagneticIcon({ icon: Icon, href, label, download }) {
  const ref = useMagneticIcon(0.40);
  return (
    <div ref={ref} style={{ display: 'inline-block' }}>
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : '_self'}
        rel="noreferrer"
        aria-label={label}
        download={download}
        className="text-white/40 flex items-center justify-center w-10 h-10 border border-white/10 rounded-lg transition-all hover:text-white hover:border-white/30 hover:bg-white/5"
      >
        <Icon size={18} />
      </a>
    </div>
  );
}

export function HeroSpline() {
  const [headingIndex, setHeadingIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setHeadingIndex((prev) => (prev + 1) % headings.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center p-4 md:p-10 bg-[#050505]">
      <Card className="w-full max-w-7xl h-[850px] md:h-[750px] bg-black/[0.96] relative overflow-hidden border-white/5 ">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="white"
        />
        
        <div className="flex flex-col md:flex-row h-full ">
          {/* Left content */}
          <div className="flex-1 px-6 py-10 md:pl-12 md:pr-24 md:py-24 relative z-10 flex flex-col items-center text-center md:items-start md:text-left justify-center gap-10 md:gap-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative w-32 h-32 md:w-48 md:h-48 mb-2 md:mb-20"
            >
                <div className="absolute inset-0 rounded-full z-0" style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 60%)' }} />
                <img 
                    src={heroImage} 
                    alt="Ashith Julian Portrait"
                    className="relative z-10 w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl grayscale-[20%] contrast-[1.1]"
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center md:items-start w-full max-w-xl"
            >
                <div className="h-12 flex items-center justify-center md:justify-start mb-4">
                    <motion.div 
                        key={headingIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="inline-block px-5 py-2 text-xs font-mono tracking-[0.3em] text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded-md uppercase"
                    >
                        {headings[headingIndex]}
                    </motion.div>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-display text-white tracking-tight leading-none mb-8 md:mb-14 whitespace-nowrap">
                    ASHITH <span className="text-white/40">JULIAN</span>
                </h1>
                
                <p className="text-zinc-400 font-body text-xl md:text-3xl leading-relaxed italic mb-8 md:mb-10 text-center md:text-left">
                    "Architecting resilient systems from the kernel to the cloud."
                </p>
                
                <div className="space-y-4 mb-8 w-full">
                    <p className="text-zinc-500 text-base md:text-lg font-mono leading-relaxed text-center md:text-left">
                        Specializing in Cloud-Native Orchestration, Scalable Microservices, and AI-Driven Automation.
                    </p>
                </div>

                <div className="flex justify-center md:justify-start gap-4">
                    {socialLinks.map((link) => (
                        <MagneticIcon key={link.label} {...link} />
                    ))}
                </div>
            </motion.div>
          </div>

          {/* Right content */}
          <div className="flex-1 relative h-[350px] md:h-full border-t md:border-t-0 md:border-l border-white/5">
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>
      
      {/* Background Decorative Element */}
      <div className="absolute bottom-10 right-10 pointer-events-none opacity-20">
        <p className="font-mono text-[0.5rem] tracking-[1em] text-white uppercase italic">
            System Status: Connected // Node 0xAF4
        </p>
      </div>
    </section>
  )
}

export default HeroSpline;
