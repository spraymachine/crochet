import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function YarnDivider({ color = 'var(--coral)', flip = false }) {
  const pathRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: path,
        start: 'top 90%',
        once: true,
      },
    });
  }, []);

  return (
    <div
      style={{
        width: '100%',
        padding: '20px 0',
        display: 'flex',
        justifyContent: 'center',
        transform: flip ? 'scaleY(-1)' : 'none',
      }}
    >
      <svg
        width="100%"
        height="30"
        viewBox="0 0 800 30"
        preserveAspectRatio="none"
        style={{ maxWidth: 900, overflow: 'visible' }}
      >
        <path
          ref={pathRef}
          d="M0,15 Q50,0 100,15 Q150,30 200,15 Q250,0 300,15 Q350,30 400,15 Q450,0 500,15 Q550,30 600,15 Q650,0 700,15 Q750,30 800,15"
          stroke={color}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        {/* Stitch dots along the wave */}
        {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((x, i) => (
          <circle key={i} cx={x} cy="15" r="3" fill={color} opacity="0.4" />
        ))}
      </svg>
    </div>
  );
}

