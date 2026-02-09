import { useRef } from 'react';
import useScrollTrigger from '../hooks/useScrollTrigger';
import CrochetCard from './CrochetCard';
import StitchedText from './StitchedText';
import YarnDivider from './YarnDivider';

const items = [
  {
    title: 'Cozy Yarn Ball',
    description: 'Soft, squishy yarn balls in every color of the rainbow.',
    illustration: 'yarnball',
    bgColor: 'var(--peach)',
    accentColor: 'var(--coral)',
  },
  {
    title: 'Crochet Hook',
    description: 'The magic wand that turns yarn into art.',
    illustration: 'hook',
    bgColor: 'var(--sky)',
    accentColor: '#5BA4CF',
  },
  {
    title: 'Amigurumi Heart',
    description: 'Tiny crocheted hearts made with love and care.',
    illustration: 'heart',
    bgColor: '#FFE0E6',
    accentColor: 'var(--coral)',
  },
  {
    title: 'Yarn Flower',
    description: 'Delicate crochet flowers that never wilt.',
    illustration: 'flower',
    bgColor: 'var(--mint)',
    accentColor: '#5CB88A',
  },
  {
    title: 'Star Charm',
    description: 'Sparkly little stars to decorate anything.',
    illustration: 'star',
    bgColor: 'var(--butter)',
    accentColor: '#D4A843',
  },
  {
    title: 'Bunny Friend',
    description: 'An adorable amigurumi bunny companion.',
    illustration: 'bunny',
    bgColor: 'var(--lavender)',
    accentColor: '#9B7FB8',
  },
];

export default function Gallery() {
  const gridRef = useRef(null);
  const sectionRef = useRef(null);

  useScrollTrigger((gsap) => {
    const cards = gridRef.current?.querySelectorAll('.crochet-card');
    if (!cards?.length) return;

    gsap.set(cards, { opacity: 1, y: 0, scale: 1 });

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="section"
      style={{
        background: 'var(--cream)',
        position: 'relative',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <StitchedText
            text="Our Creations"
            tag="h2"
            color="var(--coral)"
            scrollTrigger
            className="gallery-heading"
          />
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.05rem',
              color: 'var(--warm-brown)',
              opacity: 0.65,
              marginTop: 16,
              maxWidth: 500,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Each piece is handcrafted with the softest yarn and lots of love.
          </p>
        </div>

        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 24,
            maxWidth: 960,
            margin: '0 auto',
          }}
        >
          {items.map((item, i) => (
            <CrochetCard key={i} {...item} />
          ))}
        </div>
      </div>

      <div style={{ marginTop: 60 }}>
        <YarnDivider color="var(--lavender)" />
      </div>

      <style>{`
        .gallery-heading {
          font-size: clamp(1.8rem, 5vw, 3rem);
        }
      `}</style>
    </section>
  );
}

