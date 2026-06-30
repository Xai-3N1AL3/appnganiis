import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Frown, Clock, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: Frown,
    title: 'Nagtampo Ka',
    description:
      'Naiintindihan ko kung bakit ka nasaktan. Hindi ko sinadya na mawala nang biglaan habang nag-uusap pa tayo. Alam kong hindi maganda ang feeling ng iniwan sa ere.',
  },
  {
    icon: Clock,
    title: 'Pinaghintay Kita',
    description:
      'Pinaghintay kita nang hindi ko sinasadya. Hindi ko napansin na inaantok na pala ako. Sana nagsabi ako bago ako nakatulog.',
  },
  {
    icon: Heart,
    title: 'Minahalaga Kita',
    description:
      'Hindi dahil nakatulog ako ay hindi kita mahalaga. Sobrang importante ka sa akin, at ayokong isipin mo na bale-wala lang ako sa bawat usapan natin.',
  },
];

export default function ReasonsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: card,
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
            ❤️ Bakit Ako Humihingi ng Sorry
          </h2>
          <div
            className="mt-4 mx-auto h-[1px] w-24"
            style={{ backgroundColor: '#FFB6C1' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className="rounded-3xl p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                style={{
                  background: `linear-gradient(135deg, rgba(255, 182, 193, 0.25) 0%, rgba(255, 255, 255, 0.9) 100%)`,
                  border: '1px solid rgba(255, 182, 193, 0.3)',
                }}
              >
                <div
                  className="mx-auto mb-6 flex items-center justify-center rounded-full"
                  style={{
                    width: 64,
                    height: 64,
                    backgroundColor: 'rgba(255, 182, 193, 0.3)',
                  }}
                >
                  <Icon size={28} color="#FF69B4" strokeWidth={1.5} />
                </div>
                <h3
                  className="mb-4"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                    fontWeight: 500,
                    color: '#1A1A1A',
                  }}
                >
                  {reason.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9rem',
                    fontWeight: 300,
                    letterSpacing: '0.02em',
                    lineHeight: 1.7,
                    color: '#444',
                  }}
                >
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
