import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const promises = [
  {
    text: 'Mas magiging maingat ako sa bawat oras na pinagsasamahan natin.',
    align: 'left',
  },
  {
    text: 'Magpapaalam ako kapag kailangan kong mawala — kahit na nakatulog lang.',
    align: 'right',
  },
  {
    text: 'Mas pahahalagahan ko ang bawat sandali at usapan natin.',
    align: 'left',
  },
];

export default function PromisesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      blocksRef.current.forEach((block, index) => {
        if (!block) return;
        const direction = index % 2 === 0 ? -100 : 100;
        gsap.from(block, {
          x: direction,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 85%',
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
      className="relative w-full py-24 md:py-40 overflow-hidden"
      style={{ backgroundColor: '#0D0D0D' }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400,
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              color: '#F5F5F5',
            }}
          >
            🌸 Pangako Ko
          </h2>
          <div
            className="mt-4 mx-auto h-[1px] w-24"
            style={{ backgroundColor: '#FFB6C1' }}
          />
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          {promises.map((promise, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) blocksRef.current[index] = el;
              }}
              className={`flex ${
                promise.align === 'right' ? 'md:justify-end' : 'md:justify-start'
              } justify-center`}
            >
              <div
                className="glass-card p-8 md:p-10 max-w-2xl w-full"
                style={{
                  borderLeft:
                    promise.align === 'left'
                      ? '3px solid #FFB6C1'
                      : '1px solid rgba(255, 255, 255, 0.15)',
                  borderRight:
                    promise.align === 'right'
                      ? '3px solid #FFB6C1'
                      : '1px solid rgba(255, 255, 255, 0.15)',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    lineHeight: 1.5,
                    color: '#F5F5F5',
                  }}
                >
                  {promise.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
