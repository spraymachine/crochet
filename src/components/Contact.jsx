import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import useScrollTrigger from '../hooks/useScrollTrigger';
import StitchedText from './StitchedText';
import YarnDivider from './YarnDivider';

function StitchedInput({ label, type = 'text', isTextarea = false }) {
  const borderRef = useRef(null);
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    setFocused(true);
    if (borderRef.current) {
      const length = borderRef.current.getTotalLength();
      gsap.fromTo(
        borderRef.current,
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  };

  const handleBlur = () => {
    setFocused(false);
    if (borderRef.current) {
      const length = borderRef.current.getTotalLength();
      gsap.to(borderRef.current, {
        strokeDashoffset: length,
        duration: 0.4,
        ease: 'power2.in',
      });
    }
  };

  const InputTag = isTextarea ? 'textarea' : 'input';

  return (
    <div style={{ position: 'relative', marginBottom: 20 }}>
      <label
        style={{
          display: 'block',
          fontFamily: 'var(--font-heading)',
          fontSize: '0.95rem',
          color: 'var(--warm-brown)',
          marginBottom: 8,
          opacity: 0.8,
        }}
      >
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <InputTag
          type={type}
          onFocus={handleFocus}
          onBlur={handleBlur}
          rows={isTextarea ? 4 : undefined}
          style={{
            width: '100%',
            padding: '14px 18px',
            fontSize: '1rem',
            fontFamily: 'var(--font-body)',
            color: 'var(--warm-brown)',
            background: 'white',
            borderRadius: 'var(--radius-soft)',
            border: '2px solid transparent',
            boxShadow: focused
              ? '0 4px 20px rgba(255,107,107,0.15)'
              : 'var(--shadow-soft)',
            transition: 'box-shadow 0.3s ease',
            resize: isTextarea ? 'vertical' : 'none',
          }}
        />
        {/* Thread-draw border overlay */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            borderRadius: 'var(--radius-soft)',
          }}
        >
          <rect
            ref={borderRef}
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="20"
            ry="20"
            fill="none"
            stroke="var(--coral)"
            strokeWidth="2"
            strokeDasharray="0"
            strokeDashoffset="0"
            opacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const btnRef = useRef(null);
  const yarnRollRef = useRef(null);
  const btnTextRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useScrollTrigger((gsapInstance) => {
    gsapInstance.fromTo(
      formRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      }
    );
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitted) return;

    const tl = gsap.timeline();

    // Yarn ball rolls across button
    tl.to(yarnRollRef.current, {
      x: 180,
      rotation: 720,
      duration: 0.8,
      ease: 'power2.inOut',
    })
      .to(
        btnTextRef.current,
        {
          opacity: 0,
          duration: 0.2,
        },
        0.3
      )
      .call(() => {
        setSubmitted(true);
      })
      .to(yarnRollRef.current, {
        opacity: 0,
        duration: 0.3,
      });
  };

  const handleBtnEnter = () => {
    if (submitted) return;
    gsap.to(btnRef.current, {
      scaleX: 1.06,
      scaleY: 0.95,
      duration: 0.2,
      ease: 'power2.out',
    });
  };

  const handleBtnLeave = () => {
    gsap.to(btnRef.current, {
      scaleX: 1,
      scaleY: 1,
      duration: 0.4,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section"
      style={{
        background: 'linear-gradient(180deg, #FFF0EB 0%, var(--cream) 100%)',
        position: 'relative',
      }}
    >
      <YarnDivider color="var(--mint)" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <StitchedText
            text="Say Hello!"
            tag="h2"
            color="var(--coral)"
            scrollTrigger
            className="contact-heading"
          />
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.05rem',
              color: 'var(--warm-brown)',
              opacity: 0.65,
              marginTop: 16,
              maxWidth: 420,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Have a custom crochet request? Drop us a yarn!
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          style={{
            maxWidth: 500,
            margin: '0 auto',
            background: 'white',
            borderRadius: 'var(--radius-round)',
            padding: '36px 28px',
            boxShadow: 'var(--shadow-medium)',
            position: 'relative',
          }}
        >
          {/* Decorative stitched corner */}
          <svg
            style={{
              position: 'absolute',
              top: 8,
              left: 8,
              width: 'calc(100% - 16px)',
              height: 'calc(100% - 16px)',
              pointerEvents: 'none',
            }}
          >
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              rx="26"
              ry="26"
              fill="none"
              stroke="var(--peach)"
              strokeWidth="2"
              strokeDasharray="10 8"
              opacity="0.35"
            />
          </svg>

          <StitchedInput label="Your Name" type="text" />
          <StitchedInput label="Email" type="email" />
          <StitchedInput label="Message" isTextarea />

          {/* Submit button */}
          <button
            ref={btnRef}
            type="submit"
            onMouseEnter={handleBtnEnter}
            onMouseLeave={handleBtnLeave}
            style={{
              width: '100%',
              padding: '16px 24px',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: 'white',
              background: submitted
                ? 'linear-gradient(135deg, var(--mint), #7DD3A8)'
                : 'linear-gradient(135deg, var(--coral), #ff8e8e)',
              borderRadius: 'var(--radius-pill)',
              boxShadow: submitted
                ? '0 6px 25px rgba(168,230,207,0.4)'
                : '0 6px 25px rgba(255,107,107,0.3)',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'transform',
              marginTop: 8,
              transition: 'background 0.4s ease, box-shadow 0.4s ease',
            }}
          >
            {/* Rolling yarn ball */}
            <svg
              ref={yarnRollRef}
              width="22"
              height="22"
              viewBox="0 0 22 22"
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: submitted ? 0 : 1,
              }}
            >
              <circle cx="11" cy="11" r="9" fill="white" opacity="0.4" />
              <path d="M5,9 Q11,5 17,9 Q19,14 13,16 Q7,18 5,13Z" stroke="white" strokeWidth="1" fill="none" opacity="0.6" />
            </svg>

            <span ref={btnTextRef}>{submitted ? 'Sent! 🧶' : 'Send Message'}</span>
          </button>
        </form>

        {/* Footer yarn dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            marginTop: 40,
            opacity: 0.5,
          }}
        >
          {['var(--coral)', 'var(--peach)', 'var(--mint)', 'var(--lavender)', 'var(--sky)', 'var(--butter)'].map(
            (color, i) => (
              <svg key={i} width="10" height="10" viewBox="0 0 10 10">
                <circle cx="5" cy="5" r="4" fill={color} />
              </svg>
            )
          )}
        </div>

        <p
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            color: 'var(--warm-brown)',
            opacity: 0.4,
            marginTop: 30,
            paddingBottom: 10,
          }}
        >
          Made with yarn & love
        </p>
      </div>

      <style>{`
        .contact-heading {
          font-size: clamp(1.8rem, 5vw, 3rem);
        }
      `}</style>
    </section>
  );
}
