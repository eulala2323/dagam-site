'use client';

import {AnimatePresence, motion} from 'motion/react';
import {usePathname, useRouter} from 'next/navigation';
import {createContext, useCallback, useContext, useEffect, useRef, useState} from 'react';

type Rect = {top: number; left: number; width: number; height: number};
type Dir = 'in' | 'out' | 'none';
type Ctx = {
  zoomIn: (href: string, rect: Rect, color: string) => void;
  zoomOut: (href: string) => void;
  dir: Dir;
};

const TransitionCtx = createContext<Ctx>({zoomIn: () => {}, zoomOut: () => {}, dir: 'none'});
export const useZoom = () => useContext(TransitionCtx);

type Overlay = {rect: Rect; color: string; key: number; mode: 'in' | 'out'} | null;

export function TransitionProvider({children}: {children: React.ReactNode}) {
  const router = useRouter();
  const pathname = usePathname();
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [dir, setDir] = useState<Dir>('none');
  const target = useRef<string | null>(null);

  const zoomIn = useCallback((href: string, rect: Rect, color: string) => {
    target.current = href;
    setDir('in');
    router.prefetch(href);
    setOverlay({rect, color, key: Date.now(), mode: 'in'});
  }, [router]);

  const zoomOut = useCallback((href: string) => {
    target.current = href;
    setDir('out');
    router.prefetch(href);
    const w = window.innerWidth, h = window.innerHeight;
    setOverlay({rect: {top: h / 2 - 40, left: w / 2 - 40, width: 80, height: 80}, color: '#f5f0e8', key: Date.now(), mode: 'out'});
  }, [router]);

  useEffect(() => {
    if (overlay && target.current === pathname) {
      const t = setTimeout(() => setOverlay(null), 60);
      target.current = null;
      return () => clearTimeout(t);
    }
  }, [pathname, overlay]);

  return (
    <TransitionCtx.Provider value={{zoomIn, zoomOut, dir}}>
      <motion.div
        animate={overlay?.mode === 'out' ? {scale: 0.86, opacity: 0.15} : {scale: 1, opacity: 1}}
        transition={{duration: overlay ? 0.45 : 0, ease: [0.65, 0, 0.35, 1]}}
        style={{transformOrigin: '50% 40vh'}}
      >
        {children}
      </motion.div>
      <AnimatePresence>
        {overlay && (
          <motion.div
            key={overlay.key}
            className="fixed z-[100] pointer-events-auto"
            style={{background: overlay.color}}
            initial={overlay.mode === 'in'
              ? {top: overlay.rect.top, left: overlay.rect.left, width: overlay.rect.width, height: overlay.rect.height, borderRadius: 28, opacity: 1}
              : {top: overlay.rect.top, left: overlay.rect.left, width: overlay.rect.width, height: overlay.rect.height, borderRadius: 999, opacity: 0}}
            animate={{top: 0, left: 0, width: '100vw', height: '100vh', borderRadius: 0, opacity: 1}}
            exit={{opacity: 0, scale: 1.08, transition: {duration: 0.55, ease: 'easeOut'}}}
            transition={{duration: overlay.mode === 'in' ? 0.6 : 0.45, ease: [0.76, 0, 0.24, 1]}}
            onAnimationComplete={() => {
              if (target.current) router.push(target.current);
            }}
          >
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{opacity: 0, scale: 0.6}}
              animate={{opacity: 1, scale: 1}}
              transition={{delay: 0.25}}
            >
              <span className="size-3 rounded-full bg-white/80 animate-ping" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionCtx.Provider>
  );
}

export function ZoomLink({href, color, className, children, style, label}: {
  href: string; color: string; className?: string; children: React.ReactNode; style?: React.CSSProperties; label?: string;
}) {
  const {zoomIn} = useZoom();
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      href={href}
      aria-label={label}
      className={className}
      style={style}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const r = ref.current!.getBoundingClientRect();
        zoomIn(href, {top: r.top, left: r.left, width: r.width, height: r.height}, color);
      }}
    >
      {children}
    </a>
  );
}

export function PageEnter({children}: {children: React.ReactNode}) {
  const {dir} = useZoom();
  const initial = dir === 'out'
    ? {opacity: 0, scale: 1.12, filter: 'blur(10px)'}
    : {opacity: 0, scale: 0.94, filter: 'blur(10px)'};
  return (
    <motion.main
      initial={dir === 'none' ? {opacity: 0, y: 12} : initial}
      animate={{opacity: 1, scale: 1, y: 0, filter: 'blur(0px)'}}
      transition={{duration: 0.8, ease: [0.22, 1, 0.36, 1]}}
      className="relative z-[2]"
    >
      {children}
    </motion.main>
  );
}
