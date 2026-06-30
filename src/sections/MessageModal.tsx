import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const MESSAGE = `Alam kong nagkamali ako, at alam kong simpleng 'sorry' lang ang kaya kong sabihin ngayon. Pero gusto kong malaman mo na hindi kita sinadyang paghintayin o iparamdam na hindi ka mahalaga.

Nakatulog lang talaga ako nang hindi ko namalayan. Kung alam ko lang na aantukin ako, nagsabi sana ako. Naiintindihan ko kung bakit ka nagtampo, at hindi kita masisisi.

Hindi kita pipilitin na patawarin agad ako. Gusto ko lang ipakita na sincere ang paghingi ko ng tawad at sana, kapag handa ka na, mabigyan mo pa ako ng pagkakataong bumawi.

Salamat sa oras at sa bawat pag-uusap natin. Sana hindi pa ito ang huli. ❤️`;

export default function MessageModal() {
  const [isOpen, setIsOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    if (!modalRef.current || !overlayRef.current) return;

    gsap.to(modalRef.current, {
      opacity: 0,
      scale: 0.95,
      filter: 'blur(10px)',
      duration: 0.5,
      ease: 'power2.inOut',
    });

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => setIsOpen(false),
    });
  };

  useEffect(() => {
    if (isOpen && modalRef.current && overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out' }
      );

      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.9, filter: 'blur(15px)' },
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.8,
          delay: 0.2,
          ease: 'power3.out',
        }
      );
    }
  }, [isOpen]);

  return (
    <section
      ref={mainRef}
      className="relative w-full py-24 md:py-32"
      style={{ backgroundColor: '#0D0D0D' }}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 400,
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
            color: '#F5F5F5',
            marginBottom: '2rem',
          }}
        >
          💌 Isang Mensahe Mula sa Puso Ko
        </h2>

        <button onClick={openModal} className="glass-btn">
          Buksan ang Mensahe
        </button>
      </div>

      {isOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[90] flex items-center justify-center p-6"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(10px)',
          }}
          onClick={closeModal}
        >
          <div
            ref={modalRef}
            className="relative max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            style={{
              background: 'rgba(13, 13, 13, 0.95)',
              border: '1px solid rgba(255, 182, 193, 0.3)',
              borderRadius: '24px',
              padding: 'clamp(2rem, 5vw, 3.5rem)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:bg-white/10"
              style={{ color: '#FFB6C1' }}
              aria-label="Close modal"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            <div className="text-center mb-8">
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  fontWeight: 400,
                  color: '#FFB6C1',
                  marginBottom: '0.5rem',
                }}
              >
                Para Sa'yo
              </h3>
              <div
                className="mx-auto h-[1px] w-16"
                style={{ backgroundColor: 'rgba(255, 182, 193, 0.4)' }}
              />
            </div>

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
              {MESSAGE}
            </p>

            <div className="mt-8 text-center">
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  fontStyle: 'italic',
                  color: 'rgba(255, 182, 193, 0.7)',
                }}
              >
                Mula sa puso ko, para sa puso mo ❤️
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
