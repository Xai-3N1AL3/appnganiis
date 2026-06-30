import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 1500);
    }, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{
        backgroundColor: '#0D0D0D',
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 1.5s ease-out',
        pointerEvents: fadeOut ? 'none' : 'auto',
      }}
    >
      <div
        className="flex flex-col items-center gap-6"
        style={{
          animation: 'pulse-heart 2s ease-in-out infinite',
        }}
      >
        <Heart
          size={48}
          fill="#FFB6C1"
          color="#FFB6C1"
          strokeWidth={1.5}
        />
      </div>
      <p
        className="mt-8 text-center tracking-[0.15em] uppercase"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.8rem',
          fontWeight: 400,
          color: '#FFB6C1',
          letterSpacing: '0.05em',
          lineHeight: 1.5,
        }}
      >
        May inihanda akong mensahe para sa'yo... ❤️
      </p>
    </div>
  );
}
