import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const TARGET = 'PORTFOLIO';

export function Preloader({ onDone }: { onDone: () => void }) {
  const [text, setText] = useState('SANJEEV');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 22;
    const interval = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * TARGET.length);

      const next = TARGET.split('')
        .map((char, idx) => {
          if (idx < resolvedCount) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      setText(next);

      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setText(TARGET);
        window.setTimeout(() => {
          setVisible(false);
          onDone();
        }, 280);
      }
    }, 38);

    return () => window.clearInterval(interval);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
        >
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8e4dc] animate-pulse" />
            <span className="font-mono text-sm tracking-[0.42em] text-white/90 sm:text-base">
              {text}
            </span>
          </div>
          <p className="mt-4 text-[10px] uppercase tracking-[0.34em] text-zinc-500">
            Sanjeev Gurung · Initializing 3D Space
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
