'use client';

import {motion} from 'motion/react';
import {APPENDICES} from '@/data/appendix';
import {PageEnter, ZoomLink} from './transition';
import {SplitText} from './ui';
import {Footer, SiteNav} from './site-nav';

export function AppendixShell({n, lead, children}: {n: 1 | 2 | 3 | 4 | 5; lead: string; children: React.ReactNode}) {
  const a = APPENDICES[n - 1];
  const next = APPENDICES[n % 5];
  return (
    <>
      <SiteNav back="/appendix" title={`부록 ${n}. ${a.title}`} color={a.color} />
      <PageEnter>
        <section className="relative overflow-hidden pb-16 pt-28 md:pt-36">
          <motion.img
            src={a.art}
            alt=""
            className="pointer-events-none absolute -right-24 top-10 size-[420px] rounded-full object-cover opacity-25 md:size-[560px]"
            initial={{scale: 0.6, rotate: -40, opacity: 0}}
            animate={{scale: 1, rotate: 0, opacity: 0.28}}
            transition={{duration: 1.4, ease: [0.22, 1, 0.36, 1]}}
          />
          <div className="section relative">
            <h1 className="h-display text-5xl md:text-7xl"><span className="mb-2 block text-2xl font-semibold md:text-3xl" style={{color: a.color}}>부록 {n}</span><SplitText text={a.title} delay={0.2} /></h1>
            <motion.p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.8}}>
              {lead}
            </motion.p>
          </div>
        </section>
        {children}
        <section className="section py-16">
          <ZoomLink href={n === 5 ? '/' : `/appendix/${next.n}`} color={n === 5 ? '#231F1E' : next.color} className="group block">
            <motion.div whileHover={{scale: 1.02}} className="flex items-center justify-between rounded-xl p-8 text-white" style={{background: n === 5 ? '#231F1E' : next.color}}>
              <span>
                <span className="text-sm text-white">{n === 5 ? '마지막 부록입니다' : `다음 부록 ${next.n}`}</span>
                <span className="mt-1 block text-3xl font-bold">{n === 5 ? '처음 화면으로' : next.title}</span>
              </span>
              <span className="border-b border-white pb-1 text-sm font-semibold transition group-hover:translate-x-2">넘어가기</span>
            </motion.div>
          </ZoomLink>
        </section>
        <Footer />
      </PageEnter>
    </>
  );
}
