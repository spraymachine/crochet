import { useRef } from 'react';
import useScrollTrigger from '../hooks/useScrollTrigger';
import StitchedText from './StitchedText';
import YarnDivider from './YarnDivider';

export default function About() {
  const sectionRef = useRef(null);
  const hookRef = useRef(null);
  const threadRef = useRef(null);
  const textBlockRef = useRef(null);

  useScrollTrigger((gsap) => {
    // Crochet hook stroke draw
    const hookPath = hookRef.current;
    if (hookPath) {
      const hookLength = hookPath.getTotalLength();
      gsap.set(hookPath, {
        strokeDasharray: hookLength,
        strokeDashoffset: hookLength,
      });
      gsap.to(hookPath, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }

    // Thread connector draw
    const threadPath = threadRef.current;
    if (threadPath) {
      const threadLength = threadPath.getTotalLength();
      gsap.set(threadPath, {
        strokeDasharray: threadLength,
        strokeDashoffset: threadLength,
      });
      gsap.to(threadPath, {
        strokeDashoffset: 0,
        duration: 2,
        delay: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });
    }

    // Text block slide in
    gsap.fromTo(
      textBlockRef.current,
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section"
      style={{
        background: 'linear-gradient(180deg, var(--cream) 0%, #FFF0EB 100%)',
        position: 'relative',
      }}
    >
      {/* Thread connector SVG */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          ref={threadRef}
          d="M-50,100 Q150,50 300,150 Q450,250 600,100 Q750,0 1050,200"
          stroke="var(--mint)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 40,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <StitchedText
            text="About Crochet"
            tag="h2"
            color="var(--coral)"
            scrollTrigger
            className="about-heading"
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 40,
            width: '100%',
            maxWidth: 900,
          }}
          className="about-content"
        >
          {/* Crochet Hook SVG */}
          <div
            style={{
              width: '100%',
              maxWidth: 260,
              flexShrink: 0,
            }}
          >
            <svg viewBox="0 0 200 300" fill="none" style={{ width: '100%', height: 'auto' }}>
              {/* Hook handle */}
              <path
                ref={hookRef}
                d="M100,280 L100,80 Q100,40 80,25 Q60,10 50,25 Q40,40 55,50 Q70,60 80,45"
                stroke="var(--coral)"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
              {/* Decorative grip lines */}
              <line x1="92" y1="180" x2="108" y2="180" stroke="var(--peach)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              <line x1="92" y1="200" x2="108" y2="200" stroke="var(--mint)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              <line x1="92" y1="220" x2="108" y2="220" stroke="var(--lavender)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              <line x1="92" y1="240" x2="108" y2="240" stroke="var(--sky)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              <line x1="92" y1="260" x2="108" y2="260" stroke="var(--butter)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
              {/* Handle end */}
              <circle cx="100" cy="280" r="8" fill="var(--peach)" opacity="0.5" />
            </svg>
          </div>

          {/* Text block */}
          <div
            ref={textBlockRef}
            style={{
              maxWidth: 520,
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                color: 'var(--warm-brown)',
                marginBottom: 20,
              }}
            >
              Crochet is more than a craft — it's a way to weave warmth, love, and creativity into
              every stitch. From tiny amigurumi animals to cozy blankets, each piece tells a story
              made one loop at a time.
            </p>
            <p
              style={{
                fontSize: '1.05rem',
                lineHeight: 1.8,
                color: 'var(--warm-brown)',
                opacity: 0.75,
              }}
            >
              We believe in slow making, soft colors, and the magic that happens when yarn meets a
              hook. Every creation here is handmade with patience, care, and a sprinkle of whimsy.
            </p>

            {/* Decorative yarn dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 28 }}>
              {['var(--coral)', 'var(--mint)', 'var(--lavender)', 'var(--sky)', 'var(--peach)'].map(
                (color, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14">
                    <circle cx="7" cy="7" r="6" fill={color} />
                    <path d="M4,5 Q7,3 10,5 Q12,8 9,10 Q6,12 4,9Z" stroke="white" strokeWidth="0.8" fill="none" opacity="0.4" />
                  </svg>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 50 }}>
        <YarnDivider color="var(--peach)" flip />
      </div>

      <style>{`
        .about-heading {
          font-size: clamp(1.8rem, 5vw, 3rem);
        }
        @media (min-width: 768px) {
          .about-content {
            flex-direction: row !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}

