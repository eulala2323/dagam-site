'use client';

import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {RotateCcw, X, Check} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {PRINCIPLES, SCENARIOS} from '@/data/appendix';
import {AppendixShell} from '@/components/appendix-shell';
import {Reveal, SectionHead} from '@/components/ui';

export function Appendix4() {
  return (
    <AppendixShell n={4} lead="근무자 누구나 같은 방식으로 맞이 · 안내 · 배웅할 수 있도록 현장 응대 순서와 기준 대사를 정리함. 대사는 리허설용 기준 문안이며, 시즌 기기 · 일정이 바뀌면 ○○ 표시 부분만 바꾸어 씀">
      <Principles />
      <Player />
      <Walk />
    </AppendixShell>
  );
}

function Principles() {
  const [flip, setFlip] = useState<Set<number>>(new Set());
  return (
    <section className="section py-20">
      <SectionHead num="01" eyebrow="가. 응대 기본 원칙" title="안내 → 질문 → 기다림" desc="효능 · 정답 · 비교는 말하지 않음. 카드를 누르면 ‘이렇게 말해요’로 바뀝니다" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PRINCIPLES.map((p, i) => {
          const on = flip.has(i);
          return (
            <button key={p.no} onClick={() => setFlip((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })} className="h-48 [perspective:1000px]">
              <motion.div className="relative size-full [transform-style:preserve-3d]" animate={{rotateX: on ? 180 : 0}} transition={{type: 'spring', stiffness: 150, damping: 15}}>
                <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-line bg-paper p-5 text-left [backface-visibility:hidden]">
                  <span className="flex items-center gap-1 text-xs font-semibold text-o2"><X size={14} /> 이렇게 말하지 않아요</span>
                  <span className="text-lg font-semibold text-muted line-through decoration-o2/60">{p.no}</span>
                </div>
                <div className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-o4 p-5 text-left text-white [backface-visibility:hidden] [transform:rotateX(180deg)]">
                  <span className="flex items-center gap-1 text-xs font-semibold"><Check size={14} /> 이렇게 말해요</span>
                  <span className="text-lg font-bold">{p.yes}</span>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Player() {
  const [id, setId] = useState(SCENARIOS[0].id);
  const [shown, setShown] = useState(0);
  const sc = SCENARIOS.find((s) => s.id === id)!;
  useEffect(() => {
    setShown(0);
  }, [id]);
  useEffect(() => {
    if (shown >= sc.lines.length) return;
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : 1300);
    return () => clearTimeout(t);
  }, [shown, sc.lines.length]);
  return (
    <section className="section py-20">
      <SectionHead num="02" eyebrow="라. 맞이와 배웅 대본 · 3. 상황별 응대" title="대본을 대화로 재생" desc="상황을 고르면 대사가 한 줄씩 나옵니다. 리허설에서 역할을 나누어 연습하는 문안" />
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div className="flex gap-2 overflow-x-auto lg:flex-col">
          {SCENARIOS.map((s) => (
            <motion.button key={s.id} onClick={() => setId(s.id)} whileHover={{x: 4}} whileTap={{scale: 0.96}}
              className={`flex shrink-0 items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-[15px] ${id === s.id ? 'border-ink bg-ink text-cream' : 'border-line bg-paper'}`}>
              {s.title}
              <Badge label={s.tag} variant={s.tag === '상황별' ? 'orange' : 'blue'} />
            </motion.button>
          ))}
        </div>
        <div className="card-surface relative min-h-[460px] overflow-hidden p-5 md:p-8">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-bold">{sc.title}</p>
            <button onClick={() => setShown(0)} className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-sm"><RotateCcw size={13} /> 다시</button>
          </div>
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {sc.lines.slice(0, shown).map((l, i) => (
                <motion.div key={`${id}-${i}`} layout initial={{opacity: 0, y: 20, scale: 0.9}} animate={{opacity: 1, y: 0, scale: 1}} transition={{type: 'spring', stiffness: 260, damping: 22}}
                  className={`flex ${l.side === 'staff' ? 'justify-start' : l.side === 'user' ? 'justify-end' : 'justify-center'}`}>
                  {l.side === 'note' ? (
                    <span className="rounded-full bg-cream px-4 py-1.5 text-[13px] text-muted">{l.text}</span>
                  ) : (
                    <div className={`max-w-[80%] ${l.side === 'user' ? 'text-right' : ''}`}>
                      <p className="mb-1 text-xs text-muted">{l.who}</p>
                      <p className={`rounded-3xl px-5 py-3 text-[15px] leading-relaxed ${l.side === 'staff' ? 'rounded-tl-md bg-o1 text-white' : 'rounded-tr-md bg-line'}`}>{l.text}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            {shown < sc.lines.length && (
              <motion.div className="flex gap-1 px-2" initial={{opacity: 0}} animate={{opacity: 1}}>
                {[0, 1, 2].map((k) => (
                  <motion.span key={k} className="size-2 rounded-full bg-muted" animate={{y: [0, -6, 0]}} transition={{repeat: Infinity, duration: 0.8, delay: k * 0.15}} />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Walk() {
  const segs = [
    {t: '다감카페', d: '맞이 · 웰컴 티 · 오프닝', m: 6},
    {t: '스테이지', d: '체험 기기 소개', m: 2},
    {t: '테이블', d: '세미나 · 몰입 일정', m: 2},
    {t: '사운드', d: 'LP · 청음', m: 2},
    {t: '라이브러리', d: '도서 큐레이션', m: 2},
    {t: '살롱', d: '공유 · 몰입살롱', m: 2},
    {t: '가든', d: '감각 한 줄', m: 4},
    {t: '자율 시간', d: '둘러보기 · 체크아웃', m: 10},
  ];
  const colors = ['#D2553E', '#5F8A9C', '#D07560', '#6B4E3D', '#6E8A5C', '#C9952B', '#4E8A3E', '#231F1E'];
  return (
    <section className="section py-20">
      <SectionHead num="03" eyebrow="2. 걷는 산책 도슨트 시나리오" title="30분, 공간당 1분 내외" desc="함께 걷기 20분 + 자율 시간 10분, 도슨트 1명. 질문을 던진 뒤에는 답을 기다리며 고치거나 평가하지 않음. 구간별 분배는 대본 순서를 바탕으로 한 예시" />
      <Reveal>
        <div className="flex h-20 overflow-hidden rounded-2xl">
          {segs.map((s, i) => (
            <motion.div key={s.t} className="group relative flex flex-col justify-center overflow-hidden px-2 text-white"
              style={{background: colors[i]}}
              initial={{flexGrow: 0}} whileInView={{flexGrow: s.m}} viewport={{once: true}} transition={{duration: 1, delay: i * 0.1, ease: 'easeOut'}}
              whileHover={{flexGrow: s.m * 2.2}}>
              <span className="truncate text-sm font-bold">{s.t}</span>
              <span className="truncate text-[11px] opacity-0 transition group-hover:opacity-90">{s.d}</span>
            </motion.div>
          ))}
        </div>
        <div className="relative mt-2 h-4 text-xs text-muted"><span className="absolute left-0">0분</span><span className="absolute left-[66.7%] -translate-x-1/2">20분</span><span className="absolute right-0">30분</span></div>
      </Reveal>
    </section>
  );
}
