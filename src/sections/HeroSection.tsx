import { useEffect, useRef, useState } from 'react';
import FloatingHearts from '../components/FloatingHearts';

const APOLOGY_LETTER = `Alam kong nagkamali ako, at alam kong simpleng 'sorry' lang ang kaya kong sabihin ngayon. Pero gusto kong malaman mo na hindi kita sinadyang paghintayin o iparamdam na hindi ka mahalaga.

Nakatulog lang talaga ako nang hindi ko namalayan. Kung alam ko lang na aantukin ako, nagsabi sana ako. Naiintindihan ko kung bakit ka nagtampo, at hindi kita masisisi.

Hindi kita pipilitin na patawarin agad ako. Gusto ko lang ipakita na sincere ang paghingi ko ng tawad at sana, kapag handa ka na, mabigyan mo pa ako ng pagkakataong bumawi.

Salamat sa oras at sa bawat pag-uusap natin. Sana hindi pa ito ang huli. ❤️`;

export default function HeroSection() {
  const [displayedText, setDisplayedText] = useState('');
  const [showScrollHint, setShowScrollHint] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const typingStarted = useRef(false);

  useEffect(() => {
    if (typingStarted.current) return;
    typingStarted.current = true;

    const startDelay = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < APOLOGY_LETTER.length) {
          setDisplayedText(APOLOGY_LETTER.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowScrollHint(true), 800);
        }
      }, 45);

      return () => clearInterval(interval);
    }, 500);

    return () => clearTimeout(startDelay);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      <FloatingHearts />

      <div
        className="relative z-10 w-full max-w-[700px] mx-auto px-6 py-16"
        style={{ minHeight: '500px' }}
      >
        <div className="glass-card p-8 md:p-12">
          <h1
            className="text-center mb-8"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 300,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: 'var(--color-text-light)',
            }}
          >
            Sorry... ❤️
          </h1>

          <p
            className="text-center mb-10"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: 'var(--color-accent-pink)',
              letterSpacing: '-0.01em',
            }}
          >
            Hindi kita sinadyang paghintayin.
          </p>

          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)',
              fontWeight: 300,
              letterSpacing: '0.02em',
              lineHeight: 1.7,
              color: 'var(--color-text-light)',
              whiteSpace: 'pre-wrap',
            }}
          >
            {displayedText}
            <span className="cursor-blink" />
          </div>

          {showScrollHint && (
            <div
              className="mt-10 flex flex-col items-center gap-2"
              style={{
                animation: 'fade-in-up 1s ease-out forwards',
                opacity: 0,
              }}
            >
              <span
                className="text-xs uppercase tracking-[0.15em]"
                style={{ color: 'var(--color-accent-pink)', fontFamily: 'var(--font-body)' }}
              >
                Scroll down
              </span>
              <div
                className="w-6 h-10 rounded-full flex justify-center pt-2"
                style={{
                  border: '1px solid rgba(255, 182, 193, 0.4)',
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: 'var(--color-accent-pink)',
                    animation: 'bounce 2s infinite',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(8px); }
          60% { transform: translateY(4px); }
        }
      `}</style>
    </section>
  );
}
