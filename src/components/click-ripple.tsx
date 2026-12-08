'use client';

import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';

const COLORS = ['#2F78A8', '#D2553E', '#C9952B', '#4E8A3E', '#6B4E3D'];
type R = {id: number; x: number; y: number; c: string};

/** 화면 어디를 눌러도 감각 색의 물결과 작은 점들이 퍼지는 효과 */
export function ClickRipple() {
  const [items, setItems] = useState<R[]>([]);
  useEffect(() => {
    const on = (e: PointerEvent) => {
      const r = {id: performance.now(), x: e.clientX, y: e.clientY, c: COLORS[Math.floor(Math.random() * COLORS.length)]};
      setItems((s) => [...s.slice(-6), r]);
      setTimeout(() => setItems((s) => s.filter((i) => i.id !== r.id)), 900);
    };
    window.addEventListener('pointerdown', on);
    return () => window.removeEventListener('pointerdown', on);
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden>
      <AnimatePresence>
        {items.map((r) => (
          <div key={r.id} style={{position: 'absolute', left: r.x, top: r.y}}>
            <motion.span
              className="absolute rounded-full border-2"
              style={{borderColor: r.c, left: -6, top: -6, width: 12, height: 12}}
              initial={{scale: 0.2, opacity: 0.9}}
              animate={{scale: 6, opacity: 0}}
              transition={{duration: 0.7, ease: 'easeOut'}}
            />
            {Array.from({length: 6}).map((_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="absolute size-1.5 rounded-full"
                  style={{background: COLORS[(i + 1) % COLORS.length], left: -3, top: -3}}
                  initial={{x: 0, y: 0, opacity: 1, scale: 1}}
                  animate={{x: Math.cos(a) * 34, y: Math.sin(a) * 34, opacity: 0, scale: 0.4}}
                  transition={{duration: 0.65, ease: 'easeOut'}}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
