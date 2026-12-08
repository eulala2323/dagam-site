'use client';

import {motion, useScroll, useTransform} from 'motion/react';
import {useState} from 'react';
import {ArrowUpRight, BookOpen, Building2} from 'lucide-react';
import {SPACES, type Space} from '@/data/appendix';
import {PageEnter, ZoomLink} from '@/components/transition';
import {CountUp, Modal, Reveal, SplitText, TiltCard} from '@/components/ui';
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
            <h1 className="h-display text-[22vw] leading-none md:text-[11rem]">
              <SplitText text="다감" delay={0.3} />
            </h1>
            <motion.p initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.9}} className="mx-auto mt-4 max-w-[230px] text-base text-muted sm:max-w-none md:text-2xl">
              오감을 넘어 다감으로, 다시 감각하는 삶
            </motion.p>
            <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1.1}} className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3 text-sm">
              <ZoomLink href="/operation" color="#2F78A8" className="rounded-md bg-ink px-4 py-2.5 font-semibold text-cream">운영형태 보기</ZoomLink>
              <ZoomLink href="/appendix" color="#B5432C" className="rounded-md border border-ink px-4 py-2.5 font-semibold">부록 보기</ZoomLink>
            </motion.div>
            <p className="mt-5 h-5 text-sm" style={{color: hover?.color}}>{hover ? `${hover.name} · ${hover.sense}` : ''}</p>
          </div>
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted">둘레의 원을 누르면 공간 카드가 열립니다</p>
        </section>

        {/* ENTRY CARDS */}
        <section className="section relative z-10 pb-20 pt-6">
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
              color="#B5432C"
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
            <div className="grid grid-cols-2 gap-y-8 border-y border-ink/20 py-8 md:grid-cols-4">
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


        <section className="section relative z-10 pb-16">
          <p className="text-sm text-muted">발표할 때는 키보드 → 로 다음 화면, ← 로 이전 화면, F 로 전체화면</p>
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
    <Reveal className="h-full">
      <ZoomLink href={href} color={color} className="block h-full" label={title}>
        <TiltCard className="group relative h-full overflow-hidden rounded-xl p-8 text-white md:p-10" style={{background: color}} max={7}>
          <motion.img
            src={img}
            alt=""
            className="absolute -right-12 -top-12 size-44 rounded-full object-cover opacity-90 transition duration-700 group-hover:scale-110 group-hover:rotate-12 max-md:hidden"
          />
          <div className="relative flex h-full flex-col" style={{transform: 'translateZ(40px)'}}>
            <div className="flex items-center gap-3">
              <span aria-hidden>{icon}</span>
              <span className="text-sm text-white">{kicker}</span>
            </div>
            <h2 className="mt-10 text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
            <p className="mt-4 max-w-[19rem] text-[15px] leading-relaxed text-white">{body}</p>
            <div className="mb-8 mt-6 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c} className="rounded-md border border-white/50 px-3 py-1 text-xs">{c}</span>
              ))}
            </div>
            <span className="mt-auto inline-flex w-fit items-center gap-2 border-b border-white pb-1 text-sm font-semibold">
              열어 보기 <ArrowUpRight size={16} aria-hidden className="transition group-hover:rotate-45" />
            </span>
          </div>
        </TiltCard>
      </ZoomLink>
    </Reveal>
  );
}
