// Slide.jsx
import React from 'react';
import { motion } from 'framer-motion';

const slideVariants = {
  inactive: { opacity: 0, y: 40, pointerEvents: "none" },
  active: { opacity: 1, y: 0, pointerEvents: "auto" },
};


const imageVariants = {
  inactive: {
  opacity: 0,
  y: 40,
  pointerEvents: "none",
  visibility: "hidden"    
},

  active: {
  opacity: 1,
  y: 0,
  pointerEvents: "auto",
  visibility: "visible"   // ensure active is fully shown
},

};

const headingVariants = {
  inactive: { opacity: 0, y: 8 },
  active: { opacity: 1, y: 0 },
};

export default function Slide({ slide, index, current, progress, wrapWords, imgRefs }) {
  const isActive = current === index;

  return (
    <motion.section
      className={`slide slide-${index}`}
      variants={slideVariants}
      initial="inactive"
      animate={isActive ? "active" : "inactive"}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="panel">
        <div className="left">
          <motion.img
            ref={(el) => { imgRefs.current[index] = el; }}
            src={slide.img}
            alt={slide.alt || `slide-${index}`}
            className="slide-image"
            variants={imageVariants}
            animate={isActive ? "active" : "inactive"}
            transition={{ duration: 0.6 }}
            style={{
              opacity: Math.max(0.03, progress / 100),
              transform: `scale(${1 + 0.02 * (progress / 100)})`
            }}
          />
        </div>

        <div className="right">
          <motion.h1
            variants={headingVariants}
            animate={isActive ? "active" : "inactive"}
            transition={{ duration: 0.4 }}
            className="title"
          >
            {slide.title}
          </motion.h1>

          <p className="reveal-text">
            {wrapWords(slide.text, index)}
          </p>

          <div className="progress-wrap" aria-hidden>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
