'use client';

import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {Table} from '@astryxdesign/core/Table';
import {GALLERY, MATERIALS} from '@/data/appendix';
import {AppendixShell} from '@/components/appendix-shell';
import {Lightbox, Reveal, SectionHead} from '@/components/ui';

export function Appendix3() {
  return (
    <AppendixShell n={3} lead="다감 이용자가 여정 중에 받는 안내물과 공간 게시물의 구성 · 사양 · 배포 기준. 2026년 시범운영을 위해 제작한 것으로, 본운영에서는 같은 틀을 유지하고 시즌 · 운영 정보만 바꿈">
      <Journey />
      <Specs />
      <Principles />
      <Gallery />
    </AppendixShell>
  );
}

const STEPS = [
  {t: '웰컴존 체크인', items: ['체크인 · 체크아웃지 앞면', '서류홀더 지급'], c: '#2F78A8'},
  {t: '서류홀더 안에', items: ['예약한 프로그램의 여정가이드 1종', '감각 스티커 5종', '(탐색 · 몰입) 진행 공간 공간소개 1장'], c: '#B5432C'},
  {t: '공간마다', items: ['공간소개 8종 비치', 'A2 포스터 · 웰컴 티 설명 카드'], c: '#8F6410'},
  {t: '웰컴존 체크아웃', items: ['체크인 · 체크아웃지 뒷면', '나의 감각 실천 적어 가기'], c: '#3A6E2C'},
];

function Journey() {
  const [open, setOpen] = useState(false);
  return (
    <section className="section py-20">
      <SectionHead num="01" eyebrow="가. 기획 방향" title="여정을 따라 손에 쥐어지는 안내물" desc="앞면에는 여정과 이용 안내, 뒷면에는 감각 기록과 일상의 실천. 서류홀더를 눌러 열어 보세요" />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.3fr]">
        <motion.button onClick={() => setOpen((o) => !o)} className="relative mx-auto h-[340px] w-[280px] [perspective:1200px]" whileHover={{scale: 1.03}} aria-label="서류홀더 열기">
          {['/img/print/img22.webp', '/img/print/img16.webp', '/img/print/img23.webp'].map((src, i) => (
            <motion.img key={src} src={src} alt="" className="absolute inset-x-4 top-4 h-[300px] w-[248px] rounded-lg bg-white object-cover shadow-lg"
              animate={open ? {x: (i - 1) * 150, y: -40 - i * 10, rotate: (i - 1) * 14, scale: 0.9} : {x: 0, y: 0, rotate: 0, scale: 0.95}}
              transition={{type: 'spring', stiffness: 140, damping: 14, delay: open ? i * 0.08 : 0}} />
          ))}
          <motion.div className="absolute inset-0 rounded-xl bg-[#e9e2d6] shadow-2xl [transform-origin:left] [transform-style:preserve-3d]" animate={{rotateY: open ? -120 : 0}} transition={{type: 'spring', stiffness: 90, damping: 15}}>
            <img src="/img/print/img24.webp" alt="서류홀더" className="size-full rounded-xl object-cover object-top" />
          </motion.div>
          <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-muted">{open ? '다시 눌러 닫기' : '눌러서 열기'}</span>
        </motion.button>
        <div className="space-y-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.1}>
              <motion.div whileHover={{x: 8}} className="flex gap-4 rounded-2xl border border-line bg-paper p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full font-bold text-white" style={{background: s.c}}>{i + 1}</span>
                <div>
                  <p className="font-bold">{s.t}</p>
                  <p className="text-[14px] text-muted">{s.items.join(' · ')}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
          <p className="text-xs text-muted">다감산책은 모든 공간을 둘러보므로 공간소개를 넣지 않음</p>
        </div>
      </div>
    </section>
  );
}

function Specs() {
  const [sel, setSel] = useState(0);
  type M = (typeof MATERIALS)[number];
  return (
    <section className="section py-20">
      <SectionHead num="02" eyebrow="부표 3-1 이용자 안내물 구성과 사양" title="안내물 5종" desc="행을 누르면 오른쪽 미리보기가 바뀝니다" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="card-surface overflow-x-auto p-2 md:p-4">
          <Table<M>
            data={[...MATERIALS]}
            idKey="name"
            hasHover
            verticalAlign="top"
            columns={[
              {key: 'name', header: '안내물', renderCell: (m) => (
                <button onClick={() => setSel(MATERIALS.indexOf(m))} className={`text-left font-bold underline-offset-4 hover:underline ${MATERIALS[sel] === m ? 'text-o2' : ''}`}>{m.name}</button>
              )},
              {key: 'spec', header: '규격'},
              {key: 'front', header: '구성', renderCell: (m) => <span className="text-[13px]">앞 · {m.front}<br />뒤 · {m.back}</span>},
              {key: 'when', header: '배포'},
            ]}
          />
        </div>
        <div className="card-surface grid place-items-center p-6">
          <AnimatePresence mode="wait">
            <motion.img key={sel} src={MATERIALS[sel].img} alt={MATERIALS[sel].name} className="max-h-[380px] rounded-xl shadow-xl"
              initial={{opacity: 0, rotateY: 70, scale: 0.8}} animate={{opacity: 1, rotateY: 0, scale: 1}} exit={{opacity: 0, rotateY: -70, scale: 0.8}} transition={{duration: 0.45}} style={{transformPerspective: 900}} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Principles() {
  const ps = [
    '큰 글씨와 짧은 문장, 이용 순서에는 번호',
    '프로그램 · 공간 명칭은 공식 명칭만',
    '같은 정보는 공간소개 · 예약 페이지 · 게시물 · 대본에서 같게, 한 곳을 고치면 모두 고침',
    '효능 · 효과를 약속하는 표현을 쓰지 않음',
  ];
  const senses = [
    {k: '시각', c: '#556E45'}, {k: '청각', c: '#6B4E3D'}, {k: '후각', c: '#47707F'}, {k: '미각', c: '#B3533F'}, {k: '촉각', c: '#2F78A8'},
  ];
  return (
    <section className="section py-20">
      <SectionHead num="03" eyebrow="나. 제작 원칙 · 감각 스티커 5종" title="중장년이 읽기 쉽게" />
      <div className="grid gap-8 md:grid-cols-2">
        <ul className="space-y-3">
          {ps.map((p, i) => (
            <Reveal key={p} delay={i * 0.08}>
              <li className="flex gap-3 rounded-2xl bg-paper p-4 text-[15px]"><span className="font-mono text-muted">0{i + 1}</span>{p}</li>
            </Reveal>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {senses.map((s, i) => (
            <motion.button key={s.k} className="grid size-24 place-items-center rounded-full text-lg font-bold text-white shadow-lg md:size-28"
              style={{background: s.c}}
              initial={{y: -120, opacity: 0, rotate: -180}} whileInView={{y: 0, opacity: 1, rotate: 0}} viewport={{once: true}}
              transition={{type: 'spring', stiffness: 160, damping: 10, delay: i * 0.12}}
              whileHover={{scale: 1.15, rotate: 12}} whileTap={{scale: 0.8, rotate: -20}} drag dragSnapToOrigin>
              {s.k}
            </motion.button>
          ))}
          <p className="w-full text-center text-xs text-muted">스티커는 끌어서 던져 볼 수 있어요 · 75×75mm 유포지, 서류홀더와 함께 지급</p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [z, setZ] = useState<string | null>(null);
  return (
    <section className="section py-20">
      <SectionHead num="04" eyebrow="부그림 3-1 ~ 3-12 · 5-3" title="제작물 갤러리" desc="그림을 누르면 크게 볼 수 있습니다" />
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {GALLERY.map((g, i) => (
          <Reveal key={g.src} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid">
            <motion.button onClick={() => setZ(g.src)} className="group block w-full overflow-hidden rounded-2xl border border-line bg-white text-left" whileHover={{y: -6}}>
              <motion.img layoutId={g.src} src={g.src} alt={g.cap} className="w-full transition duration-700 group-hover:scale-105" />
              <span className="block p-3 text-sm">{g.cap}</span>
            </motion.button>
          </Reveal>
        ))}
      </div>
      <Lightbox src={z} caption={GALLERY.find((g) => g.src === z)?.cap} onClose={() => setZ(null)} />
    </section>
  );
}
