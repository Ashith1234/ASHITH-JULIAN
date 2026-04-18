"use client";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function CardsSlider({ cards = [] }) {
  const containerRef = useRef(null);
  const controls = useAnimationControls();
  const [isHovered, setIsHovered] = useState(false);

  // Duplicating cards multiple times to ensure a smooth infinite scroll loop
  const duplicatedCards = [...cards, ...cards, ...cards, ...cards];

  useEffect(() => {
    if (!isHovered) {
      controls.start({
        x: [0, -1000], // This will be dynamic based on width, but we can animate CSS x percentage
        transition: {
          ease: "linear",
          duration: 20, // Adjust speed
          repeat: Infinity,
        },
      });
    } else {
      controls.stop();
    }
  }, [isHovered, controls]);

  return (
    <div className="w-full max-w-7xl mx-auto p-4 relative overflow-hidden group/slider">
      {/* Edge Gradients for smooth fade out */}
      <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-[#040404] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-[#040404] to-transparent z-10 pointer-events-none" />

      <div
        className="flex gap-6 py-8"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          animate={isHovered ? "paused" : "animate"}
          variants={{
            animate: {
              x: [0, -1032 * cards.length], // calculate width of one set of cards approx
              transition: {
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: cards.length * 8, // Speed based on number of items
                  ease: "linear",
                },
              },
            },
            paused: {
              x: "var(--x)", // tricky to pause framer motion this way simply, let's use an alternative approach below
            },
          }}
          className="flex gap-6 shrink-0 w-fit"
          style={{ '--container-items': cards.length }}
        >
           {/* Using a simpler CSS animation for continuous scroll, which can be paused on hover */}
        </motion.div>
      </div>
    </div>
  );
}
