import { useRef } from 'react';
import { gsap } from 'gsap';

const illustrations = {
  yarnball: (
    <g>
      <circle cx="50" cy="50" r="35" fill="currentColor" opacity="0.8" />
      <ellipse cx="42" cy="40" rx="12" ry="9" fill="white" opacity="0.25" />
      <path d="M25,45 Q40,25 55,35 Q70,45 65,60 Q58,78 42,75 Q25,70 25,45Z" stroke="white" strokeWidth="1.5" fill="none" opacity="0.3" />
      <path d="M75,65 Q82,72 85,82" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  ),
  hook: (
    <g>
      <path d="M50,15 L50,70 Q50,82 42,85 Q34,88 30,80" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="50" cy="15" r="6" fill="currentColor" opacity="0.5" />
    </g>
  ),
  heart: (
    <path
      d="M50,30 Q50,15 38,15 Q25,15 25,30 Q25,50 50,70 Q75,50 75,30 Q75,15 63,15 Q50,15 50,30Z"
      fill="currentColor"
      opacity="0.8"
    />
  ),
  flower: (
    <g>
      <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.9" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const px = 50 + Math.cos(rad) * 18;
        const py = 50 + Math.sin(rad) * 18;
        return <circle key={i} cx={px} cy={py} r="10" fill="currentColor" opacity="0.5" />;
      })}
    </g>
  ),
  star: (
    <path
      d="M50,18 L56,38 L77,38 L60,50 L67,70 L50,58 L33,70 L40,50 L23,38 L44,38Z"
      fill="currentColor"
      opacity="0.8"
    />
  ),
  bunny: (
    <g>
      <ellipse cx="50" cy="60" rx="20" ry="22" fill="currentColor" opacity="0.8" />
      <ellipse cx="42" cy="30" rx="7" ry="18" fill="currentColor" opacity="0.7" />
      <ellipse cx="58" cy="30" rx="7" ry="18" fill="currentColor" opacity="0.7" />
      <circle cx="44" cy="55" r="3" fill="white" opacity="0.6" />
      <circle cx="56" cy="55" r="3" fill="white" opacity="0.6" />
      <ellipse cx="50" cy="62" rx="3" ry="2" fill="white" opacity="0.4" />
    </g>
  ),
};

export default function CrochetCard({ title, description, illustration = 'yarnball', bgColor = 'var(--peach)', accentColor = 'var(--coral)' }) {
  const cardRef = useRef(null);
  const borderRef = useRef(null);
  const illustrationRef = useRef(null);
  const underlineRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -8,
      boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
      duration: 0.3,
      ease: 'power2.out',
    });
    // Wiggle illustration
    gsap.to(illustrationRef.current, {
      rotation: 5,
      duration: 0.1,
      repeat: 5,
      yoyo: true,
      ease: 'power1.inOut',
    });
    // Draw underline
    if (underlineRef.current) {
      gsap.to(underlineRef.current, {
        strokeDashoffset: 0,
        duration: 0.4,
        ease: 'power2.out',
      });
    }
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
      duration: 0.3,
      ease: 'power2.out',
    });
    gsap.to(illustrationRef.current, {
      rotation: 0,
      duration: 0.3,
    });
    if (underlineRef.current) {
      gsap.to(underlineRef.current, {
        strokeDashoffset: 200,
        duration: 0.3,
        ease: 'power2.in',
      });
    }
  };

  return (
    <div
      ref={cardRef}
      className="crochet-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        background: bgColor,
        borderRadius: 'var(--radius-round)',
        padding: '30px 24px',
        position: 'relative',
        boxShadow: 'var(--shadow-soft)',
        overflow: 'hidden',
        cursor: 'pointer',
        willChange: 'transform',
      }}
    >
      {/* Stitched border SVG */}
      <svg
        style={{
          position: 'absolute',
          inset: 4,
          width: 'calc(100% - 8px)',
          height: 'calc(100% - 8px)',
          pointerEvents: 'none',
        }}
      >
        <rect
          ref={borderRef}
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="26"
          ry="26"
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          strokeDasharray="8 6"
          opacity="0.4"
        />
      </svg>

      {/* Illustration */}
      <div
        ref={illustrationRef}
        style={{
          width: 100,
          height: 100,
          margin: '0 auto 16px',
          color: accentColor,
        }}
      >
        <svg viewBox="0 0 100 100" width="100" height="100">
          {illustrations[illustration]}
        </svg>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.2rem',
          color: 'var(--warm-brown)',
          textAlign: 'center',
          marginBottom: 8,
          position: 'relative',
        }}
      >
        {title}
        {/* Yarn underline */}
        <svg
          style={{
            display: 'block',
            margin: '4px auto 0',
            overflow: 'visible',
          }}
          width="120"
          height="8"
          viewBox="0 0 120 8"
        >
          <path
            ref={underlineRef}
            d="M0,4 Q30,0 60,4 Q90,8 120,4"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="200"
            strokeDashoffset="200"
          />
        </svg>
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          color: 'var(--warm-brown)',
          textAlign: 'center',
          opacity: 0.8,
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>
    </div>
  );
}

