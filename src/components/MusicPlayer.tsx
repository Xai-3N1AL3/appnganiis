import { useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/music.mp3');
      audioRef.current.loop = true;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <button
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-50 glass-btn flex items-center gap-3"
      style={{ padding: '14px 24px' }}
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
    >
      {isPlaying ? (
        <Pause size={18} className="text-[#FFB6C1]" />
      ) : (
        <Play size={18} className="text-[#FFB6C1]" />
      )}
      <span className="text-sm font-light tracking-wider">
        {isPlaying ? 'Pause' : 'Music'}
      </span>
    </button>
  );
}
