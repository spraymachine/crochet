import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StitchedText({
  text,
  tag: Tag = 'h1',
  className = '',
  color = 'var(--coral)',
  scrollTrigger = false,
  delay = 0,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = containerRef.current.querySelectorAll('.stitch-letter');

      // Reset all letters to visible first, then animate
      gsap.set(letters, { opacity: 1, y: 0, rotation: 0, scale: 1 });

      const fromVars = {
        opacity: 0,
        y: 30,
        rotation: -8,
        scale: 0.6,
      };

      const toVars = {
        opacity: 1,
        y: 0,
        rotation: 0,
        scale: 1,
        stagger: 0.05,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
        delay,
      };

      if (scrollTrigger) {
        gsap.fromTo(letters, fromVars, {
          ...toVars,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      } else {
        gsap.fromTo(letters, fromVars, toVars);
      }
    }, containerRef);

    return () => ctx.revert();
  }, [scrollTrigger, delay]);

  const letters = text.split('').map((char, i) => (
    <span
      key={i}
      className="stitch-letter"
      style={{
        display: char === ' ' ? 'inline' : 'inline-block',
        minWidth: char === ' ' ? '0.3em' : 'auto',
        willChange: 'transform, opacity',
      }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <Tag
      ref={containerRef}
      className={className}
      style={{
        color,
        position: 'relative',
        display: 'inline-block',
      }}
    >
      {letters}
      {/* Decorative stitch dots under text */}
      <svg
        style={{
          position: 'absolute',
          bottom: -8,
          left: 0,
          width: '100%',
          height: '6px',
        }}
        preserveAspectRatio="none"
        viewBox="0 0 200 6"
      >
        <line
          x1="0" y1="3" x2="200" y2="3"
          stroke={color}
          strokeWidth="2"
          strokeDasharray="4 6"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </Tag>
  );
}
