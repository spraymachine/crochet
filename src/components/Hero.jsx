import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import AnimatedYarn from './AnimatedYarn';
import StitchedText from './StitchedText';
import BackgroundBlobs from './BackgroundBlobs';

export default function Hero() {
  const sectionRef = useRef(null);
  const threadRef = useRef(null);
  const ctaRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const thread = threadRef.current;
      if (thread) {
        const length = thread.getTotalLength();
        gsap.set(thread, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(thread, {
          strokeDashoffset: 0,
          duration: 2,
          delay: 0.3,
          ease: 'power2.out',
        });
      }

      // CTA button entrance
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: 1.2,
          ease: 'elastic.out(1, 0.5)',
        }
      );

      // Subtitle entrance
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 0.7,
          y: 0,
          duration: 0.8,
          delay: 0.9,
          ease: 'power2.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCtaEnter = () => {
    gsap.to(ctaRef.current, {
      scaleX: 1.08,
      scaleY: 0.94,
      duration: 0.2,
      ease: 'power2.out',
    });
  };

  const handleCtaLeave = () => {
    gsap.to(ctaRef.current, {
      scaleX: 1,
      scaleY: 1,
      duration: 0.4,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        padding: '60px 20px',
      }}
    >
      <BackgroundBlobs />

      {/* Thread drawing across the hero */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
        viewBox="0 0 1000 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          ref={threadRef}
          d="M-50,200 Q200,100 350,250 Q500,400 650,200 Q800,50 1050,300"
          stroke="var(--coral)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.35"
        />
      </svg>

      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Yarn ball */}
        <div style={{ marginBottom: 24 }}>
          <AnimatedYarn size={100} color="var(--coral)" />
        </div>

        {/* Main heading */}
        <StitchedText
          text="Cute Crochet"
          tag="h1"
          color="var(--coral)"
          delay={0.2}
          className="hero-title"
        />
        <div style={{ height: 8 }} />
        <StitchedText
          text="Creations"
          tag="h1"
          color="var(--lavender)"
          delay={0.6}
          className="hero-title"
        />

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.15rem',
            color: 'var(--warm-brown)',
            opacity: 0,
            marginTop: 20,
            maxWidth: 420,
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.6,
          }}
        >
          Handmade with love — adorable amigurumi, cozy blankets, and whimsical yarn art.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          onMouseEnter={handleCtaEnter}
          onMouseLeave={handleCtaLeave}
          onClick={() => {
            document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
          }}
          style={{
            marginTop: 32,
            padding: '16px 40px',
            fontSize: '1.1rem',
            fontWeight: 600,
            color: 'white',
            background: 'linear-gradient(135deg, var(--coral), #ff8e8e)',
            borderRadius: 'var(--radius-pill)',
            boxShadow: '0 6px 25px rgba(255,107,107,0.35)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            transition: 'background 0.3s ease',
            willChange: 'transform',
            opacity: 0,
          }}
        >
          <span>Browse Creations</span>
          {/* Small yarn ball icon */}
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" fill="white" opacity="0.3" />
            <path d="M6,8 Q10,4 14,8 Q18,12 14,14 Q10,16 6,12Z" stroke="white" strokeWidth="1" fill="none" opacity="0.6" />
          </svg>
        </button>
      </div>

      {/* Decorative bottom wave stitch */}
      <svg
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          zIndex: 1,
        }}
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0,30 Q100,0 200,30 Q300,60 400,30 Q500,0 600,30 Q700,60 800,30 Q900,0 1000,30 Q1100,60 1200,30"
          stroke="var(--peach)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>

      <style>{`
        .hero-title {
          font-size: clamp(2.2rem, 8vw, 4.5rem);
          font-weight: 700;
          letter-spacing: -0.02em;
        }
      `}</style>
    </section>
  );
}
