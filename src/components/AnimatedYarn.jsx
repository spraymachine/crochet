import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function AnimatedYarn({ size = 120, color = '#FF6B6B', className = '' }) {
  const yarnRef = useRef(null);
  const spiralRef = useRef(null);

  useEffect(() => {
    const el = yarnRef.current;
    const spiral = spiralRef.current;

    // Gentle floating animation
    gsap.to(el, {
      y: -12,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });

    // Slow rotation of the spiral detail
    gsap.to(spiral, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    });
  }, []);

  return (
    <svg
      ref={yarnRef}
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main ball */}
      <circle cx="60" cy="60" r="48" fill={color} opacity="0.9" />

      {/* Highlight */}
      <ellipse cx="45" cy="42" rx="18" ry="14" fill="white" opacity="0.25" />

      {/* Yarn texture lines */}
      <g ref={spiralRef}>
        <path
          d="M25 55 Q40 30, 60 35 Q80 40, 85 60 Q90 80, 70 90 Q50 100, 35 85 Q20 70, 25 55Z"
          stroke="white"
          strokeWidth="2"
          fill="none"
          opacity="0.3"
        />
        <path
          d="M30 65 Q45 45, 65 48 Q82 52, 80 70 Q78 88, 58 92 Q38 95, 30 75Z"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
          opacity="0.25"
        />
        <path
          d="M40 50 Q55 38, 72 45 Q85 55, 78 72 Q68 88, 50 82 Q35 75, 40 50Z"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
          opacity="0.2"
        />
      </g>

      {/* Yarn tail */}
      <path
        d="M95 75 Q105 80, 110 90 Q115 100, 108 108"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

