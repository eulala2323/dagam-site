'use client';

import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {APPENDICES, IDENTITY} from '@/data/appendix';
import {PageEnter, ZoomLink} from '@/components/transition';
import {Reveal, SectionHead, SplitText, TiltCard} from '@/components/ui';
import {Footer, SiteNav} from '@/components/site-nav';

export function AppendixHub() {
  return (
    <>
      <SiteNav back="/" title="부록 1 ~ 5" color="#B5432C" />
      <PageEnter>
        <section className="section pb-14 pt-28 md:pt-36">
          <p className="eyebrow">본운영 매뉴얼(초안)</p>
          <h1 className="h-display mt-4 text-5xl md:text-7xl">
            <SplitText text="운영형태가 바뀌어도" />
            <br />
            <SplitText text="같은 기준, 같은 절차로" delay={0.4} />
          </h1>
          <motion.p className="mt-6 max-w-3xl text-lg text-muted" initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1}}>
            2026년 시범운영(11. 9. ~ 12. 5.)의 운영 매뉴얼과 결과, 최종보고의 대안 운영안을 바탕으로 작성함. 부록 1 ~ 4는 본운영 기준, 부록 5는 그 근거가 된 시범운영 자료
          </motion.p>
        </section>

        <section className="section pb-20">
          <div className="grid auto-rows-[260px] gap-5 md:grid-cols-6">
            {APPENDICES.map((a, i) => (
              <Reveal key={a.n} delay={i * 0.07} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
                <ZoomLink href={`/appendix/${a.n}`} color={a.color} className="block h-full" label={`부록 ${a.n}`}>
                  <TiltCard className="group relative h-full overflow-hidden rounded-[28px] p-7 text-white" style={{background: a.color}} max={6}>
                    <motion.img src={a.art} alt="" className="absolute -bottom-16 -right-16 size-64 rounded-full object-cover opacity-40 transition duration-700 group-hover:-rotate-45 group-hover:scale-125 group-hover:opacity-70" />
                    <div className="relative flex h-full flex-col">
                      <span className="text-sm text-white/90">부록 {a.n}</span>
                      <span className="mt-2 text-2xl font-bold md:text-3xl">{a.title}</span>
                      <span className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">{a.desc}</span>
                      <span className="mt-auto flex flex-wrap gap-1.5">
                        {a.stats.map((s) => <span key={s} className="rounded-full bg-white/20 px-2.5 py-1 text-xs backdrop-blur">{s}</span>)}
                      </span>
                      <span className="absolute right-0 top-0 grid size-11 place-items-center rounded-full bg-white/20 backdrop-blur transition group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </TiltCard>
                </ZoomLink>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section py-20">
          <SectionHead eyebrow="부표 2-1 다감 운영의 정체성 기준" title="모든 부록이 지키는 네 가지" />
          <div className="grid gap-4 md:grid-cols-4">
            {IDENTITY.map((d, i) => (
              <Reveal key={d.k} delay={i * 0.08}>
                <motion.div whileHover={{y: -8, rotate: -1}} className={`h-full rounded-3xl p-6 ${i === 3 ? 'bg-ink text-cream' : 'card-surface'}`}>
                  <p className={`text-sm font-semibold ${i === 3 ? 'text-coral' : 'text-muted'}`}>{d.k}</p>
                  <p className="mt-3 text-[16px] leading-relaxed">{d.v}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>
        <Footer />
      </PageEnter>
    </>
  );
}
