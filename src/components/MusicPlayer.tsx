import React, { useEffect, useRef, useState } from 'react';
import { useAssets } from '../context/AssetsContext';
import { WEDDING_SONG_URL } from '../data/weddingData';
import { GramophoneSvg } from './WeddingMotifs';

interface MusicPlayerProps {
  autoPlayTrigger?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlayTrigger }) => {
  const { getAnimationClass } = useAssets();
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // When autoPlayTrigger (e.g. curtain opened by user tap) becomes true, attempt play
  useEffect(() => {
    if (autoPlayTrigger && audioRef.current && !playing) {
      audioRef.current
        .play()
        .then(() => {
          setPlaying(true);
        })
        .catch(() => {
          // Browser prevented autoplay or required additional interaction
        });
    }
  }, [autoPlayTrigger]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (err) {
        console.warn('Audio playback error:', err);
      }
    }
  };

  const gramophoneAnim = playing ? getAnimationClass('gramophone', 'anim-bob') : 'opacity-85';

  return (
    <div
      id="musicPlayerWrap"
      className={`fixed bottom-5 left-5 z-40 flex items-center gap-gutter-sm ${
        playing ? '' : 'music-paused'
      }`}
    >
      {/* Hidden Native Audio Element */}
      <audio
        ref={audioRef}
        id="weddingAudio"
        src={WEDDING_SONG_URL}
        loop
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={(e) => {
          console.warn('Audio element error:', e);
          setPlaying(false);
        }}
      />

      <div className="relative">
        {/* Floating Musical Notes */}
        <span
          className="note-1 absolute -top-5 left-1 text-turmeric font-title text-title-lg pointer-events-none select-none"
          aria-hidden="true"
        >
          ♪
        </span>
        <span
          className="note-2 absolute -top-7 left-5 text-gold-lt font-title text-title-lg pointer-events-none select-none"
          aria-hidden="true"
        >
          ♫
        </span>
        <span
          className="note-3 absolute -top-4 left-9 text-turmeric font-title text-label-lg pointer-events-none select-none"
          aria-hidden="true"
        >
          ♪
        </span>

        {/* Gramophone Toggle Button */}
        <button
          id="musicBtn"
          type="button"
          onClick={toggleMusic}
          aria-label={playing ? 'Pause wedding music' : 'Play wedding music'}
          aria-pressed={playing}
          className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-deep text-gold-lt border-2 border-turmeric shadow-xl hover:bg-light-primary transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turmeric"
        >
          <GramophoneSvg className={`w-9 h-9 drop-shadow-sm ${gramophoneAnim}`} />
        </button>
      </div>
    </div>
  );
};
