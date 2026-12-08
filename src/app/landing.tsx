'use client';

import {motion, useScroll, useTransform} from 'motion/react';
import {useState} from 'react';
import {ArrowUpRight, BookOpen, Building2, MousePointerClick} from 'lucide-react';
import {Badge} from '@astryxdesign/core/Badge';
import {SPACES, type Space} from '@/data/appendix';
import {PageEnter, ZoomLink} from '@/components/transition';
import {CountUp, Magnetic, Marquee, Modal, Reveal, SplitText, TiltCard} from '@/components/ui';
import {SpaceDetail} from '@/components/space-card';
import {Footer, SiteNav} from '@/components/site-nav';

export function Landing() {
  const [open, setOpen] = useState<Space | null>(null);
  const [hover, setHover] = useState<Space | null>(null);
  const {scrollY} = useScroll();
  const orbitScale = useTransform(scrollY, [0, 600], [1, 0.75]);
  const orbitOpacity = useTransform(scrollY, [0, 500], [1, 0.2]);

  return (
    <>
      <SiteNav />
      <PageEnter>
        {/* HERO */}
        <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-16">
          <motion.div style={{scale: orbitScale, opacity: orbitOpacity}} className="absolute inset-0 flex items-center justify-center">
            <Orbit onPick={setOpen} onHover={setHover} paused={!!hover} />
          </motion.div>
          <div className="pointer-events-none relative z-10 text-center">
            <motion.p initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.2}} className="eyebrow mx-auto max-w-[200px] sm:max-w-none">
              웰니스 학습라운지 · 본운영 매뉴얼
            </motion.p>
            <h1 className="h-display mt-4 text-[22vw] leading-none md:text-[11rem]">
              <SplitText text="다감" delay={0.3} />
            </h1>
            <motion.p initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.9}} className="mx-auto mt-4 max-w-[230px] text-base text-muted sm:max-w-none md:text-2xl">
              오감을 넘어 다감으로, 다시 감각하는 삶
            </motion.p>
            <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1.2}} className="mt-6 h-6">
              {hover ? (
                <motion.span key={hover.id} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}} className="text-base font-semibold" style={{color: hover.color}}>
                  {hover.name} · {hover.sense}
                </motion.span>
              ) : (
                <span className="inline-flex max-w-[230px] items-center gap-2 text-xs text-muted sm:max-w-none sm:text-sm">
                  <MousePointerClick size={15} /> 주위를 도는 8개 감각 공간을 눌러 보세요
                </span>
              )}
            </motion.div>
          </div>
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted"
            animate={{y: [0, 8, 0]}}
            transition={{repeat: Infinity, duration: 2}}
          >
            아래로 스크롤
          </motion.div>
        </section>

        {/* ENTRY CARDS */}
        <section className="section relative z-10 -mt-10 pb-20">
          <div className="grid gap-6 md:grid-cols-2">
            <Entry
              href="/operation"
              color="#2F78A8"
              icon={<Building2 size={22} />}
              kicker="최종보고서 제Ⅴ장 2. 다."
              title="운영형태 1 ~ 4안"
              body="시범운영 뒤 다감을 누가 운영하고, 카페를 어떻게 다룰지. 직영 · 민간 통합 · 혼합형 · 협력형의 계약 · 수익 구조와 사례, 장단점, 로드맵"
              chips={['1안 직영', '2안 민간 통합', '3안 혼합형', '4안 협력형']}
              img="/img/space/table-art.webp"
            />
            <Entry
              href="/appendix"
              color="#D2553E"
              icon={<BookOpen size={22} />}
              kicker="본운영 매뉴얼(초안)"
              title="부록 1 ~ 5"
              body="교육과정 · 운영모델, 공간 운영매뉴얼, 제작물, 현장 응대 시나리오, 시범운영 결과자료를 한눈에"
              chips={['운영모델', '공간', '제작물', '응대', '시범운영 결과']}
              img="/img/space/library-art.webp"
            />
          </div>
        </section>

        {/* NUMBERS */}
        <section className="section relative z-10 pb-20">
          <Reveal>
            <div className="card-surface grid grid-cols-2 gap-y-8 p-8 md:grid-cols-4 md:p-10">
              {[
                {v: 453, s: '회', l: '시범운영 4주 운영 회차'},
                {v: 1089, s: '명', l: '예약 승인 인원'},
                {v: 76, s: '%', l: '체크인 → 체크아웃 4영역 상승'},
                {v: 91.7, s: '%', l: '재방문 의향 긍정', d: 1},
              ].map((k) => (
                <div key={k.l} className="px-2">
                  <CountUp value={k.v} suffix={k.s} decimals={k.d ?? 0} className="text-4xl font-bold tracking-tight md:text-5xl" />
                  <p className="mt-2 text-sm text-muted">{k.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">2026. 11. 9. ~ 12. 5. 시범운영, 응답 수치는 11. 30. 08시 기준</p>
          </Reveal>
        </section>

        <Marquee className="relative z-10 border-y border-line py-6" items={SPACES.map((s) => `${s.name} · ${s.sense}`)} />

        <section className="section relative z-10 py-24 text-center">
          <Reveal>
            <p className="eyebrow">발표 안내</p>
            <p className="mx-auto mt-4 max-w-2xl text-xl leading-relaxed md:text-2xl">
              키보드 <kbd className="rounded border border-line bg-paper px-2">→</kbd> 로 다음 화면,{' '}
              <kbd className="rounded border border-line bg-paper px-2">←</kbd> 로 이전 화면,{' '}
              <kbd className="rounded border border-line bg-paper px-2">F</kbd> 로 전체화면
            </p>
          </Reveal>
        </section>
        <Footer />
      </PageEnter>
      <Modal open={!!open} onClose={() => setOpen(null)} accent={open?.color} wide>
        {open && <SpaceDetail space={open} />}
      </Modal>
    </>
  );
}

function Orbit({onPick, onHover, paused}: {onPick: (s: Space) => void; onHover: (s: Space | null) => void; paused: boolean}) {
  const R = 'min(43vw, 330px)';
  return (
    <div className="relative size-[min(92vw,760px)]">
      {[1, 0.78, 0.56].map((k, i) => (
        <motion.div
          key={k}
          className="absolute rounded-full border border-dashed border-ink/15"
          style={{inset: `${(1 - k) * 50}%`}}
          initial={{scale: 0.6, opacity: 0}}
          animate={{scale: 1, opacity: 1, rotate: i % 2 ? -360 : 360}}
          transition={{scale: {delay: 0.1 * i, duration: 1}, opacity: {delay: 0.1 * i}, rotate: {duration: 120, repeat: Infinity, ease: 'linear'}}}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{animation: 'spin-slow 60s linear infinite', animationPlayState: paused ? 'paused' : 'running'}}
      >
        {SPACES.map((s, i) => {
          const a = (i / SPACES.length) * 360;
          return (
            <div
              key={s.id}
              className="absolute left-1/2 top-1/2"
              style={{transform: `rotate(${a}deg) translate(${R}) rotate(${-a}deg)`}}
            >
              <div style={{animation: 'spin-slow 60s linear infinite reverse', animationPlayState: paused ? 'paused' : 'running'}}>
                <motion.button
                  aria-label={`${s.name} 보기`}
                  className="relative -ml-[26px] -mt-[26px] block size-[52px] overflow-hidden rounded-full shadow-lg ring-2 ring-cream sm:-ml-[44px] sm:-mt-[44px] sm:size-[88px] sm:ring-4 md:-ml-[56px] md:-mt-[56px] md:size-[112px]"
                  initial={{scale: 0, opacity: 0}}
                  animate={{scale: 1, opacity: 1}}
                  transition={{delay: 0.5 + i * 0.08, type: 'spring', stiffness: 200, damping: 14}}
                  whileHover={{scale: 1.25, zIndex: 20}}
                  whileTap={{scale: 0.9}}
                  onHoverStart={() => onHover(s)}
                  onHoverEnd={() => onHover(null)}
                  onClick={() => onPick(s)}
                >
                  <img src={`/img/space/${s.id}-art.webp`} alt="" className="size-full object-cover" />
                </motion.button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Entry({href, color, icon, kicker, title, body, chips, img}: {
  href: string; color: string; icon: React.ReactNode; kicker: string; title: string; body: string; chips: string[]; img: string;
}) {
  return (
    <Reveal>
      <ZoomLink href={href} color={color} className="block" label={title}>
        <TiltCard className="group relative overflow-hidden rounded-[32px] p-8 text-white shadow-[0_40px_80px_-40px_#231f1e88] md:p-10" style={{background: color}} max={7}>
          <motion.img
            src={img}
            alt=""
            className="absolute -right-16 -top-16 size-72 rounded-full object-cover opacity-30 mix-blend-luminosity transition duration-700 group-hover:scale-125 group-hover:rotate-12 group-hover:opacity-60"
          />
          <div className="relative" style={{transform: 'translateZ(40px)'}}>
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-white/20 backdrop-blur">{icon}</span>
              <span className="text-sm text-white/80">{kicker}</span>
            </div>
            <h2 className="mt-10 text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/85">{body}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c} className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">{c}</span>
              ))}
            </div>
            <Magnetic className="mt-8 inline-block">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold" style={{color}}>
                들어가기 <ArrowUpRight size={16} className="transition group-hover:rotate-45" />
              </span>
            </Magnetic>
          </div>
          <div className="absolute right-6 top-6 hidden md:block"><Badge label="클릭하면 확대" variant="neutral" /></div>
        </TiltCard>
      </ZoomLink>
    </Reveal>
  );
}
