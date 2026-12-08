'use client';

import {motion, useScroll, useSpring} from 'motion/react';
import {usePathname, useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Minimize2} from 'lucide-react';
import {useZoom} from './transition';

export const SEQUENCE = [
  {href: '/', label: '표지'},
  {href: '/operation', label: '운영형태'},
  {href: '/appendix', label: '부록'},
  {href: '/appendix/1', label: '부록 1'},
  {href: '/appendix/2', label: '부록 2'},
  {href: '/appendix/3', label: '부록 3'},
  {href: '/appendix/4', label: '부록 4'},
  {href: '/appendix/5', label: '부록 5'},
];

export function SiteNav({back, title, color = '#231F1E'}: {back?: string; title?: string; color?: string}) {
  const pathname = usePathname();
  const router = useRouter();
  const {zoomOut, zoomIn} = useZoom();
  const {scrollYProgress} = useScroll();
  const progress = useSpring(scrollYProgress, {stiffness: 120, damping: 24});
  const [fs, setFs] = useState(false);
  const idx = SEQUENCE.findIndex((s) => s.href === pathname);

  const go = (d: 1 | -1) => {
    const next = SEQUENCE[idx + d];
    if (!next) return;
    if (d === 1) {
      const w = window.innerWidth, h = window.innerHeight;
      zoomIn(next.href, {top: h / 2 - 30, left: w - 120, width: 60, height: 60}, color);
    } else zoomOut(next.href);
  };

  useEffect(() => {
    SEQUENCE.forEach((s) => router.prefetch(s.href));
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,textarea,[role=dialog]')) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'f' || e.key === 'F') toggleFs();
    };
    window.addEventListener('keydown', k);
    const f = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', f);
    return () => {
      window.removeEventListener('keydown', k);
      document.removeEventListener('fullscreenchange', f);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  return (
    <>
      <motion.div className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left" style={{scaleX: progress, background: color}} />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="flex items-center gap-2">
            {back ? (
              <motion.button
                whileHover={{x: -3}}
                whileTap={{scale: 0.9}}
                onClick={() => zoomOut(back)}
                className="flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3 py-2 text-sm backdrop-blur-md"
              >
                <ArrowLeft size={16} /> 뒤로
              </motion.button>
            ) : (
              <span className="rounded-full border border-line bg-paper/80 px-3 py-2 text-sm font-bold backdrop-blur-md">다감</span>
            )}
            {title && <span className="hidden rounded-full bg-ink px-3 py-2 text-sm font-semibold text-cream md:inline">{title}</span>}
          </div>
          <div className="flex items-center gap-1 rounded-full border border-line bg-paper/80 p-1 backdrop-blur-md">
            <button aria-label="이전 화면" onClick={() => go(-1)} disabled={idx <= 0} className="grid size-8 place-items-center rounded-full transition hover:bg-line disabled:opacity-30">
              <ChevronLeft size={16} />
            </button>
            <div className="hidden items-center gap-1 px-1 sm:flex">
              {SEQUENCE.map((s, i) => (
                <span key={s.href} title={s.label} className="h-1.5 rounded-full transition-all" style={{width: i === idx ? 18 : 6, background: i === idx ? color : '#cfc4b4'}} />
              ))}
            </div>
            <button aria-label="다음 화면" onClick={() => go(1)} disabled={idx >= SEQUENCE.length - 1} className="grid size-8 place-items-center rounded-full transition hover:bg-line disabled:opacity-30">
              <ChevronRight size={16} />
            </button>
            <button aria-label="전체화면" onClick={toggleFs} className="grid size-8 place-items-center rounded-full transition hover:bg-line" title="전체화면 (F)">
              {fs ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="section relative z-[2] border-t border-line py-10 text-sm text-muted">
      <p>웰니스 학습라운지 다감 · 본운영 매뉴얼(초안) 부록 1 ~ 5 및 운영형태 1 ~ 4안</p>
      <p className="mt-1">출처: 다감 최종보고서 제Ⅴ장, 부록(2026. 12.) · 운영형태는 디렉팅 제안으로 발주기관 협의 후 확정 · 키보드 ← → 로 화면 이동, F 전체화면</p>
    </footer>
  );
}
