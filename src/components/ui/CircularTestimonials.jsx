"use client";
import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { GlassyServiceCard } from "./GlassyServiceCard";
import { GlassyCertCard } from "./GlassyCertCard";

function calculateGap(width) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 120;
  const maxGap = 200;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export const CircularTestimonials = ({
  testimonials: items,
  autoplay = true,
  colors = {},
  fontSizes = {},
  cardType = "service",
  showPagination = true,
}) => {
  // Color & font config
  const colorName = colors.name ?? "#fff";
  const colorDesignation = colors.designation ?? "rgba(255,255,255,0.4)";
  const colorTestimony = colors.testimony ?? "rgba(255,255,255,0.6)";
  const colorArrowBg = colors.arrowBackground ?? "rgba(255,255,255,0.05)";
  const colorArrowFg = colors.arrowForeground ?? "#fff";
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "#fff";
  
  const fontSizeName = fontSizes.name ?? "2.5rem";
  const fontSizeQuote = fontSizes.quote ?? "1.125rem";

  // State
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef(null);
  const autoplayIntervalRef = useRef(null);

  const itemsLength = useMemo(() => items.length, [items]);
  const activeItem = useMemo(
    () => items[activeIndex],
    [activeIndex, items]
  );

  // Responsive gap calculation
  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay
  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % itemsLength);
      }, 7000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, itemsLength]);

  // Navigation handlers
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % itemsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [itemsLength]);
  
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + itemsLength) % itemsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [itemsLength]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handlePrev, handleNext]);


  // Compute transforms for each card
  function getCardStyle(index) {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.4;
    const offset = (index - activeIndex + itemsLength) % itemsLength;
    
    const isActive = index === activeIndex;
    const isLeft = (itemsLength > 1) && (activeIndex - 1 + itemsLength) % itemsLength === index;
    const isRight = (itemsLength > 1) && (activeIndex + 1) % itemsLength === index;
    
    if (isActive) {
      return {
        zIndex: 10,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 5,
        opacity: 0.4,
        pointerEvents: "none",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.8) rotateY(25deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 5,
        opacity: 0.4,
        pointerEvents: "none",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.8) rotateY(-25deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transform: `scale(0.5) translateY(100px)`,
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
  }

  const contentVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
        {/* CARDS CONTAINER */}
        <div className="relative w-full h-[350px] md:h-[450px] perspective-[2000px]" ref={imageContainerRef}>
          {items.map((item, index) => (
            <div
              key={item.id || item.num}
              className="absolute inset-0 w-full h-full"
              style={getCardStyle(index)}
            >
              {cardType === "service" ? (
                <GlassyServiceCard service={item} />
              ) : (
                <GlassyCertCard data={item} />
              )}
            </div>
          ))}
        </div>

        {/* CONTENT */}
        <div className="flex flex-col justify-center space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={contentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-4"
            >
              <div>
                <motion.span 
                  className="font-mono text-[0.65rem] tracking-[0.5em] text-white/30 uppercase block mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {cardType === "service" ? "Deployment Node" : "Certification Record"}
                </motion.span>
                <h3
                  className="font-display leading-tight uppercase tracking-widest"
                  style={{ color: colorName, fontSize: fontSizeName }}
                >
                  {activeItem.title}
                </h3>
              </div>

              <div className="space-y-4">
                <p
                  className="font-body italic leading-relaxed text-white/60"
                  style={{ fontSize: fontSizeQuote }}
                >
                  {activeItem.description || activeItem.body}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3 pt-2">
                 {(activeItem.keywords || activeItem.tags.join(', ')).split(', ').map((kw, i) => (
                   <span key={i} className="font-mono text-[0.6rem] border border-white/10 px-3 py-1 text-white/40 uppercase tracking-[0.2em]">
                     {kw}
                   </span>
                 ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* CONTROLS */}
          <div className="flex items-center gap-6 pt-6">
            <div className="flex gap-4">
              <button
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
                onClick={handlePrev}
                style={{
                  backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
                  color: hoverPrev ? "#000" : colorArrowFg
                }}
                onMouseEnter={() => setHoverPrev(true)}
                onMouseLeave={() => setHoverPrev(false)}
                aria-label="Previous"
              >
                <FaArrowLeft size={16} />
              </button>
              <button
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
                onClick={handleNext}
                style={{
                  backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
                  color: hoverNext ? "#000" : colorArrowFg
                }}
                onMouseEnter={() => setHoverNext(true)}
                onMouseLeave={() => setHoverNext(false)}
                aria-label="Next"
              >
                <FaArrowRight size={16} />
              </button>
            </div>
            
            {showPagination && (
              <div className="ml-auto flex gap-2">
                 {items.map((_, i) => (
                   <div 
                     key={i} 
                     className={`h-1.5 transition-all duration-500 rounded-full ${activeIndex === i ? 'w-8 bg-white' : 'w-2 bg-white/20'}`}
                   />
                 ))}
              </div>
            )}
          </div>
        </div>
      </div>
      

    </div>
  );
};

export default CircularTestimonials;
