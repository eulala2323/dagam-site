'use client';

import {AnimatePresence, animate, motion, useInView, useMotionValue, useSpring, useTransform} from 'motion/react';
import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {ResponsiveContainer} from 'recharts';
import {X} from 'lucide-react';

/** 스크롤로 화면에 들어올 때 아래에서 떠오르는 블록 */
export function Reveal({children, delay = 0, className, y = 28}: {children: React.ReactNode; delay?: number; className?: string; y?: number}) {
  return (
    <motion.div
      className={className}
      initial={{opacity: 0, y}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-60px'}}
      transition={{duration: 0.7, delay, ease: [0.22, 1, 0.36, 1]}}
    >
      {children}
    </motion.div>
  );
}

/** 숫자가 0에서 목표값까지 올라가는 카운터 */
export function CountUp({value, decimals = 0, suffix = '', className}: {value: number; decimals?: number; suffix?: string; className?: string}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true});
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, {duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setV});
    return () => c.stop();
  }, [inView, value]);
  return (
    <span ref={ref} className={className}>
      {v.toLocaleString('ko-KR', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}
      {suffix}
    </span>
  );
}

/** 마우스를 따라 기울어지고 빛이 따라오는 3D 카드 */
export function TiltCard({children, className, style, max = 4}: {children: React.ReactNode; className?: string; style?: React.CSSProperties; max?: number}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), {stiffness: 200, damping: 18});
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), {stiffness: 200, damping: 18});
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{...style, rotateX: rx, rotateY: ry, transformPerspective: 900, transformStyle: 'preserve-3d'}}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      whileTap={{scale: 0.97}}
    >
      {children}
    </motion.div>
  );
}

/** 팝업: 화면 중앙에서 튀어나오며 뒤 배경은 흐려짐. layoutId를 주면 누른 카드에서 그대로 커짐 */
export function Modal({open, onClose, children, layoutId, accent = 'var(--color-ink)', wide}: {
  open: boolean; onClose: () => void; children: React.ReactNode; layoutId?: string; accent?: string; wide?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[150] flex items-center justify-center p-3 md:p-8" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
          <motion.div
            className="absolute inset-0 bg-ink/45"
            onClick={onClose}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
          />
          <motion.div
            layoutId={layoutId}
            role="dialog"
            aria-modal
            className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-xl bg-paper shadow-2xl ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}
            initial={layoutId ? undefined : {scale: 0.7, opacity: 0, y: 40, rotateX: 18}}
            animate={layoutId ? undefined : {scale: 1, opacity: 1, y: 0, rotateX: 0}}
            exit={layoutId ? undefined : {scale: 0.85, opacity: 0, y: 30}}
            transition={{type: 'spring', stiffness: 260, damping: 26}}
            style={{transformPerspective: 1200}}
          >
            <div className="h-1.5 w-full" style={{background: accent}} />
            <button
              onClick={onClose}
              aria-label="닫기"
              className="absolute right-4 top-5 z-10 grid size-10 place-items-center rounded-full bg-cream transition hover:rotate-90 hover:bg-line"
            >
              <X size={18} />
            </button>
            <motion.div initial={{opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} transition={{delay: 0.15}}>
              {children}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function SectionHead({eyebrow, title, desc}: {eyebrow: string; title: React.ReactNode; desc?: React.ReactNode; num?: string}) {
  return (
    <Reveal className="mb-10 grid gap-3 border-t border-ink/20 pt-5 md:mb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-10">
      <p className="text-sm leading-relaxed text-muted">{eyebrow}</p>
      <div>
        <h2 className="text-3xl font-bold leading-tight md:text-[2.6rem]">{title}</h2>
        {desc && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-[17px]">{desc}</p>}
      </div>
    </Reveal>
  );
}

/** 텍스트가 한 글자씩 떠오르는 제목 */
export function SplitText({text, className, delay = 0}: {text: string; className?: string; delay?: number}) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className ?? ''}`}>
      <motion.span
        className="block"
        initial={{y: '105%'}}
        animate={{y: 0}}
        transition={{delay, duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
      >
        {text}
      </motion.span>
    </span>
  );
}

/** 끝없이 흐르는 띠 */
export function Marquee({items, className}: {items: string[]; className?: string}) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <motion.div className="flex w-max gap-10 whitespace-nowrap" animate={{x: ['0%', '-50%']}} transition={{duration: 40, ease: 'linear', repeat: Infinity}}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-2xl font-semibold text-ink/70 md:text-4xl">
            {t}
            <span className="size-2 rounded-full bg-coral" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** 누르면 자석처럼 커졌다가 되돌아오는 버튼 래퍼 */
export function Magnetic({children, className}: {children: React.ReactNode; className?: string}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, {stiffness: 220, damping: 14});
  const y = useSpring(0, {stiffness: 220, damping: 14});
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{x, y}}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.25);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{scale: 0.92}}
    >
      {children}
    </motion.div>
  );
}

/** 사진 확대 보기: 누른 사진이 그 자리에서 화면 가득 커짐 */
export function Lightbox({src, caption, onClose}: {src: string | null; caption?: string; onClose: () => void}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!src) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [src, onClose]);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {src && (
        <motion.div className="fixed inset-0 z-[150] grid cursor-zoom-out place-items-center bg-ink/85 p-4" onClick={onClose} initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
          <motion.img layoutId={src} src={src} alt={caption ?? ''} className="max-h-[86vh] max-w-full rounded-2xl shadow-2xl" />
          {caption && <motion.p initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} className="absolute bottom-6 rounded-md bg-ink px-4 py-2 text-sm text-cream">{caption}</motion.p>}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Mounts a Recharts chart only once it scrolls into view, so its draw-in animation is actually seen. */
export function InViewChart({width = '100%', height = '100%', children}: {width?: string | number; height?: string | number; children: React.ReactElement}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, {once: true, amount: 0.3});
  return (
    <div ref={ref} style={{width, height}}>
      {seen && <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>}
    </div>
  );
}
