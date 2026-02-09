import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const blobs = [
  {
    d: 'M44.7,-58.1C57.3,-50.3,66.4,-36.1,71.1,-20.3C75.8,-4.5,76.2,12.8,69.5,27.1C62.8,41.4,49.1,52.6,34.2,60.2C19.3,67.9,3.3,72,-13.8,70.5C-30.9,69,-49.1,61.8,-60.1,49.1C-71.2,36.3,-75.1,18.2,-73.1,1.1C-71.2,-15.9,-63.5,-31.8,-51.7,-39.8C-39.9,-47.8,-24.1,-47.8,-9.6,-51.7C4.9,-55.7,32.1,-65.9,44.7,-58.1Z',
    color: 'var(--peach)',
    x: '-5%',
    y: '-10%',
    scale: 1.3,
  },
  {
    d: 'M39.7,-51.2C52.7,-42.1,65.4,-31.7,69.5,-18.3C73.6,-4.9,69.2,11.5,61.2,25C53.2,38.5,41.7,49.2,28.3,55.6C14.9,62.1,-0.3,64.3,-15.5,61.1C-30.7,57.9,-45.8,49.3,-55.5,36.6C-65.2,23.8,-69.5,6.8,-67.5,-9.2C-65.5,-25.2,-57.3,-40.3,-45,-49.5C-32.7,-58.6,-16.3,-61.8,-1.1,-60.5C14.2,-59.1,26.7,-60.3,39.7,-51.2Z',
    color: 'var(--sky)',
    x: '70%',
    y: '20%',
    scale: 1.1,
  },
  {
    d: 'M41.2,-52.8C54,-44,65.6,-32.5,70.2,-18.5C74.8,-4.5,72.4,12,64.5,24.9C56.6,37.8,43.2,47.1,29,53.2C14.8,59.3,-0.2,62.3,-14.5,59.1C-28.8,55.9,-42.4,46.6,-52.3,34.2C-62.3,21.8,-68.6,6.3,-67.1,-8.5C-65.7,-23.3,-56.5,-37.4,-44.2,-46.3C-31.9,-55.3,-16,-59,-1.2,-57.5C13.6,-56,28.5,-61.6,41.2,-52.8Z',
    color: 'var(--lavender)',
    x: '20%',
    y: '60%',
    scale: 0.9,
  },
  {
    d: 'M35.8,-45.7C47.9,-38.8,60.2,-29.8,64.6,-17.6C69,-5.4,65.5,10,58.1,22.3C50.7,34.5,39.5,43.6,26.8,49.8C14.1,56,-0.1,59.3,-13.7,56.8C-27.3,54.3,-40.3,46,-49.7,34.5C-59.1,23,-64.9,8.2,-63.3,-5.5C-61.7,-19.2,-52.7,-31.8,-41.3,-38.9C-29.9,-46,-16,-47.5,-1.5,-45.7C13,-43.8,23.7,-52.5,35.8,-45.7Z',
    color: 'var(--mint)',
    x: '85%',
    y: '70%',
    scale: 0.7,
  },
];

export default function BackgroundBlobs() {
  const containerRef = useRef(null);
  const blobRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      blobRefs.current.forEach((blob, i) => {
        if (!blob) return;

        // Start blobs scaled down and transparent
        gsap.set(blob, { scale: 0.4, opacity: 0 });

        // Scroll-triggered entrance: blobs bloom in with stagger
        gsap.to(blob, {
          scale: 1,
          opacity: 0.25,
          duration: 1.2 + i * 0.2,
          ease: 'elastic.out(1, 0.6)',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 90%',
            once: true,
          },
        });

        // Scroll-linked parallax: blobs drift as user scrolls
        gsap.to(blob, {
          y: `+=${60 + i * 30}`,
          x: `+=${(i % 2 === 0 ? 1 : -1) * (20 + i * 10)}`,
          rotation: (i % 2 === 0 ? 1 : -1) * (10 + i * 5),
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        });

        // Gentle ambient float (plays on top of scroll movement)
        gsap.to(blob, {
          yPercent: `+=${6 + i * 2}`,
          xPercent: `+=${4 + i * 1.5}`,
          duration: 4 + i * 0.8,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
          delay: i * 0.5,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {blobs.map((blob, i) => (
        <svg
          key={i}
          ref={(el) => (blobRefs.current[i] = el)}
          viewBox="-100 -100 200 200"
          style={{
            position: 'absolute',
            left: blob.x,
            top: blob.y,
            width: `${blob.scale * 300}px`,
            height: `${blob.scale * 300}px`,
            opacity: 0,
            willChange: 'transform, opacity',
          }}
        >
          <path d={blob.d} fill={blob.color} />
        </svg>
      ))}
    </div>
  );
}
