import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const photos = [
  { src: '/photo1.jpg', alt: 'Sweet memory 1' },
  { src: '/photo2.jpg', alt: 'Sweet memory 2' },
  { src: '/photo3.jpg', alt: 'Sweet memory 3' },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      imagesRef.current.forEach((img, index) => {
        if (!img) return;
        gsap.from(img, {
          y: 40,
          opacity: 0,
          scale: 0.95,
          duration: 0.8,
          ease: 'power3.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: img,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#FFF9F5' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400,
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              color: '#1A1A1A',
            }}
          >
            📷 Mga Alaala Natin
          </h2>
          <div
            className="mt-4 mx-auto h-[1px] w-24"
            style={{ backgroundColor: '#FFB6C1' }}
          />
          <p
            className="mt-4"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              fontWeight: 300,
              color: '#666',
            }}
          >
            Mga sandaling bumubuo sa kwento natin (example pics palang, wala pang actual photo ahahah).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) imagesRef.current[index] = el;
              }}
              className="group relative overflow-hidden rounded-3xl transition-all duration-500 hover:shadow-2xl"
              style={{
                aspectRatio: '3/4',
                cursor: 'pointer',
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div
                className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)',
                }}
              />
              <div
                className="absolute bottom-4 left-4 right-4 transition-all duration-500 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0"
              >
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.2rem',
                    fontStyle: 'italic',
                    color: '#fff',
                  }}
                >
                  Alaala #{index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
