'use client';

import { createContext, useContext, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export const reels = [
  { name: 'Business insights', duration: '0:08', file: 'samplereel1' },
  { name: 'Bold typography', duration: '0:08', file: 'samplereel2' },
  { name: 'Creator stories', duration: '0:13', file: 'samplereel3' },
];

const ReelContext = createContext<(index: number) => void>(() => {});
export const usePlayReel = () => useContext(ReelContext);

export function ReelProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const muted = useRef(false);
  function open(i: number) {
    muted.current = false;
    setIndex(i);
    dialog.current?.showModal();
  }
  return (
    <ReelContext.Provider value={open}>
      {children}
      <dialog ref={dialog} className="modal reel-modal" aria-label="Yukti Media showreel"
        onClose={() => setIndex(null)}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        {index !== null && (
          <div className="player">
            <button className="icon-button close" aria-label="Close showreel" onClick={() => dialog.current?.close()}><X /></button>
            <video key={index} autoPlay playsInline controls muted={muted.current}
              aria-label={reels[index].name}
              src={`/assets/videos/${reels[index].file}.mp4`}
              onVolumeChange={e => { muted.current = e.currentTarget.muted; }}
              onEnded={() => { if (index < reels.length - 1) setIndex(index + 1); }} />
            <div className="player-bar">
              <button className="icon-button" aria-label="Previous video" onClick={() => setIndex((index + reels.length - 1) % reels.length)}><ArrowLeft /></button>
              <span aria-live="polite">0{index + 1} &nbsp; / &nbsp; {reels[index].name}</span>
              <button className="icon-button" aria-label="Next video" onClick={() => setIndex((index + 1) % reels.length)}><ArrowRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </ReelContext.Provider>
  );
}
