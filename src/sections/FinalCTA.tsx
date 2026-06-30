import { useEffect, useRef, useState } from 'react';
import FloatingHearts from '../components/FloatingHearts';
import { Heart } from 'lucide-react';

const FINAL_MESSAGE = `Nakatulog ako, at alam kong simpleng 'sorry' lang ang kaya kong sabihin ngayon. Pero gusto kong malaman mo na hindi kita sinadya pramis. Nakatulog lang talaga ako nang hindi ko namalayan. Kung alam ko lang na aantukin ako or makakatulog nako, nagsabi sana ako. Naiintindihan ko kung bakit ka nagtampo (if nagtampo ka man ahahah), at hindi kita masisisi. Hindi kita pipilitin na patawarin agad ako. Gusto ko lang ipakita na sincere ang paghingi ko ng sorry at sana, kapag handa ka na, mabigyan mo pa ako ng pagkakataong bumawi. ty sa oras at sa bawat pag-uusap natin.❤️`;

export default function FinalCTA() {
  const [showHeartbeat, setShowHeartbeat] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [buttonClicked, setButtonClicked] = useState(false);
  const heartbeatRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    if (buttonClicked) return;
    setButtonClicked(true);
    setShowHeartbeat(true);

    setTimeout(() => {
      setShowHeartbeat(false);
      setShowMessage(true);
    }, 1500);
  };

  useEffect(() => {
    if (showMessage && messageRef.current) {
      messageRef.current.style.opacity = '0';
      messageRef.current.style.transform = 'translateY(30px)';

      const timeout = setTimeout(() => {
        if (messageRef.current) {
          messageRef.current.style.transition = 'all 1.5s ease-out';
          messageRef.current.style.opacity = '1';
          messageRef.current.style.transform = 'translateY(0)';
        }
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, [showMessage]);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <FloatingHearts />

      {/* Heartbeat overlay effect */}
      {showHeartbeat && (
        <div
          ref={heartbeatRef}
          className="fixed inset-0 z-[80]"
          style={{
            background: 'radial-gradient(circle, rgba(255, 182, 193, 0.6) 0%, rgba(255, 105, 180, 0.3) 40%, transparent 70%)',
            animation: 'heartPulse 1.5s ease-in-out forwards',
          }}
        />
      )}

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 py-16 text-center">
        {!showMessage ? (
          <div className="flex flex-col items-center gap-8">
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                fontWeight: 400,
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
                color: '#F5F5F5',
                marginBottom: '1rem',
              }}
            >
              Isa pang tanong...
            </h2>

            <button
              onClick={handleClick}
              disabled={buttonClicked}
              className="group relative flex items-center gap-4 transition-all duration-500 hover:scale-105 disabled:opacity-70"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 182, 193, 0.3) 0%, rgba(255, 105, 180, 0.3) 100%)',
                border: '2px solid rgba(255, 182, 193, 0.5)',
                borderRadius: '50px',
                padding: '20px 48px',
                backdropFilter: 'blur(20px)',
                cursor: buttonClicked ? 'default' : 'pointer',
                boxShadow: '0 0 60px rgba(255, 182, 193, 0.2)',
              }}
            >
              <Heart
                size={24}
                fill="#FFB6C1"
                color="#FFB6C1"
                className="transition-transform duration-500 group-hover:scale-125"
                style={{
                  animation: buttonClicked ? 'none' : 'pulse-heart 2s ease-in-out infinite',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                  fontWeight: 500,
                  color: '#F5F5F5',
                  letterSpacing: '0.02em',
                }}
              >
                Pwede pa ba akong bumawi? ❤️
              </span>
            </button>

            {!buttonClicked && (
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  fontWeight: 300,
                  color: 'rgba(255, 182, 193, 0.6)',
                  letterSpacing: '0.05em',
                }}
              >
                Pindutin mo ang puso
              </p>
            )}
          </div>
        ) : (
          <div
            ref={messageRef}
            className="glass-card p-8 md:p-12 max-w-3xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <Heart size={40} fill="#FFB6C1" color="#FFB6C1" />
            </div>

            <h2
              className="mb-8"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 400,
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
                color: '#F5F5F5',
              }}
            >
              Mula sa Puso Ko
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)',
                fontWeight: 300,
                letterSpacing: '0.02em',
                lineHeight: 1.9,
                color: '#F5F5F5',
                whiteSpace: 'pre-wrap',
              }}
            >
              {FINAL_MESSAGE}
            </p>

            <div className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(255, 182, 193, 0.2)' }}>
              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  fontStyle: 'italic',
                  color: 'rgba(255, 182, 193, 0.8)',
                }}
              >
                Hihintayin kita, kahit gaano pa katagal. ❤️
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
