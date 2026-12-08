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
            <motion.span className="inline-block rounded-full px-3 py-1 text-sm font-semibold text-white" style={{background: a.color}} initial={{scale: 0}} animate={{scale: 1}} transition={{type: 'spring', delay: 0.2}}>
              부록 {n}
            </motion.span>
            <h1 className="h-display mt-5 text-5xl md:text-7xl"><SplitText text={a.title} delay={0.2} /></h1>
            <motion.p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.8}}>
              {lead}
            </motion.p>
          </div>
        </section>
        {children}
        <section className="section py-16">
          <ZoomLink href={`/appendix/${next.n}`} color={next.color} className="group block">
            <motion.div whileHover={{scale: 1.02}} className="flex items-center justify-between rounded-[28px] p-8 text-white" style={{background: next.color}}>
              <span>
                <span className="text-sm text-white/75">다음 · 부록 {next.n}</span>
                <span className="mt-1 block text-3xl font-bold">{next.title}</span>
              </span>
              <span className="text-4xl transition group-hover:translate-x-2">→</span>
            </motion.div>
          </ZoomLink>
        </section>
        <Footer />
      </PageEnter>
    </>
  );
}
