// App.jsx
import React, { useEffect, useRef, useState, useCallback } from 'react';
import Slide from './Slide';
import ContactSlide from './ContactSlide';
import './App.css';

const SLIDE_TRANSITION_MS = 700;
const SLIDE_PAUSE_MS = 400;
const PROGRESS_SENSITIVITY = 0.09;

const slidesData = [
  {
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    alt: "Event Setup",
    title: "Welcome to Magenta Events",
    text: "We bring your vision to life with creativity, precision, and style. From corporate functions to dream weddings — we handle it all with elegance."
  },
  {
    img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    alt: "Corporate Event",
    title: "Corporate & Conferences",
    text: "From grand launches to intimate business meets, Magenta Events ensures every corporate event shines with professionalism and impact."
  },
  {
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    alt: "Wedding Event",
    title: "Weddings & Celebrations",
    text: "We design unforgettable weddings that reflect your story. From décor to music, every detail is perfectly curated for your big day."
  },
  {
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    alt: "Concert Event",
    title: "Concerts & Festivals",
    text: "Experience the energy and excitement! Our expert team handles stage setup, lighting, and crowd experience with flawless execution."
  }
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [pauseActive, setPauseActive] = useState(false);

  const imgRefs = useRef([]);
  const wordRefs = useRef([]);

  const wrapWords = useCallback((text, slideIndex) => {
    const words = text.split(/\s+/);
    return words.map((w, i) => (
      <span
        key={`${slideIndex}-${i}`}
        ref={(el) => { wordRefs.current[slideIndex * 100 + i] = el; }}
        className="word"
      >
        {w}{i < words.length - 1 ? '\u00A0' : ''}
      </span>
    ));
  }, []);

  const updateImage = (pct) => {
    const img = imgRefs.current[current];
    if (!img) return;
    img.style.opacity = String(Math.max(0.03, pct / 100));
    img.style.transform = `scale(${1 + 0.02 * (pct / 100)})`;
  };

  const updateWords = (pct) => {
    const base = current * 100;
    let count = 0;
    while (wordRefs.current[base + count]) count++;
    const reveal = Math.round((pct / 100) * count);
    for (let i = 0; i < count; i++) {
      const el = wordRefs.current[base + i];
      if (!el) continue;
      el.style.opacity = i < reveal ? '1' : '0';
    }
  };

  const nextSlide = useCallback(() => {
    if (isAnimating || pauseActive) return;

    setPauseActive(true);
    setCurrent(prev =>
      prev < slidesData.length - 1 ? prev + 1 : slidesData.length
    );
    setProgress(0);

    setTimeout(() => {
      setPauseActive(false);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), SLIDE_TRANSITION_MS);
    }, SLIDE_PAUSE_MS);
  }, [isAnimating, pauseActive]);

  const prevSlide = useCallback(() => {
    if (isAnimating || pauseActive) return;

    setPauseActive(true);
    setCurrent(prev =>
      prev === slidesData.length ? slidesData.length - 1 :
      prev > 0 ? prev - 1 : 0
    );
    setProgress(0);

    setTimeout(() => {
      setPauseActive(false);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), SLIDE_TRANSITION_MS);
    }, SLIDE_PAUSE_MS);
  }, [isAnimating, pauseActive]);

  const onWheel = useCallback((e) => {
    if (isAnimating || pauseActive) return;

    const delta = Math.max(-150, Math.min(150, e.deltaY));

    if (delta > 0) {
      setProgress(p => {
        const next = Math.min(100, p + delta * PROGRESS_SENSITIVITY);
        updateImage(next);
        updateWords(next);
        if (next >= 100) nextSlide();
        return next;
      });
    } else {
      setProgress(p => {
        const next = Math.max(0, p + delta * PROGRESS_SENSITIVITY);
        updateImage(next);
        updateWords(next);
        if (next <= 0) prevSlide();
        return next;
      });
    }

    e.preventDefault();
  }, [isAnimating, pauseActive, nextSlide, prevSlide]);

  useEffect(() => {
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [onWheel]);

  return (
    <div className="viewport">
      {slidesData.map((slide, i) => (
        <Slide
          key={i}
          slide={slide}
          index={i}
          current={current}
          progress={progress}
          wrapWords={wrapWords}
          imgRefs={imgRefs}
        />
      ))}

      <ContactSlide
        current={current}
        slidesLength={slidesData.length}
      />
    </div>
  );
}
