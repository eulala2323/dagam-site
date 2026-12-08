'use client';

import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {Pause, Play, User} from 'lucide-react';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {LEARNING_STEPS, MODULES, ORG, STAFFING, VISIT_FLOW} from '@/data/appendix';
import {OPTIONS, OPTION_COLORS, ROLE_MATRIX} from '@/data/operation';
import {AppendixShell} from '@/components/appendix-shell';
import {Modal, Reveal, SectionHead} from '@/components/ui';

export function Appendix1() {
  return (
    <AppendixShell n={1} lead="프로그램 운영(기획 및 준비 → 현장 운영 → 운영 결과 관리)과 운영조직 및 협업체계. 운영 흐름은 예약 → 체크인 → 여정 → 체크아웃 → 기록, 모든 이용자는 웰컴존에서 시작해 웰컴존에서 마침">
      <FourSteps />
      <Modules />
      <Visit />
      <Org />
      <Staffing />
    </AppendixShell>
  );
}

function FourSteps() {
  const [i, setI] = useState(0);
  const colors = ['#2F78A8', '#4E8A3E', '#D2553E', '#6B4E3D'];
  return (
    <section className="section py-20">
      <SectionHead num="01" eyebrow="부표 2-3 다감 학습 4단계" title="모든 프로그램은 같은 네 걸음" desc="체크인으로 시작해 체크아웃으로 마치며, 그 사이를 4단계로 진행함. 단계를 눌러 보세요" />
      <div className="relative grid gap-3 md:grid-cols-4">
        <svg className="pointer-events-none absolute left-0 top-1/2 hidden h-2 w-full -translate-y-1/2 md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
          <motion.line x1="0" y1="1" x2="100" y2="1" stroke="#231F1E" strokeOpacity={0.2} strokeWidth={0.4} strokeDasharray="1 1" initial={{pathLength: 0}} whileInView={{pathLength: 1}} viewport={{once: true}} transition={{duration: 1.5}} />
        </svg>
        {LEARNING_STEPS.map((s, k) => (
          <motion.button
            key={s.step}
            onClick={() => setI(k)}
            layout
            className="relative z-10 rounded-3xl p-6 text-left"
            animate={{background: i === k ? colors[k] : '#fbf8f3', color: i === k ? '#fff' : '#231F1E', scale: i === k ? 1.04 : 1}}
            whileHover={{y: -6}}
            transition={{type: 'spring', stiffness: 260, damping: 22}}
            style={{border: '1px solid #e3dacd'}}
          >
            <span className="font-mono text-sm opacity-60">STEP {k + 1}</span>
            <span className="mt-2 block text-2xl font-bold">{s.step}</span>
            <span className="mt-3 block text-lg">“{s.q}”</span>
            <AnimatePresence>
              {i === k && (
                <motion.span initial={{opacity: 0, height: 0}} animate={{opacity: 1, height: 'auto'}} exit={{opacity: 0, height: 0}} className="mt-4 block overflow-hidden rounded-2xl bg-white/20 p-3 text-sm">
                  남는 것 · {s.out}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

function Modules() {
  const [open, setOpen] = useState<number | null>(null);
  const m = open !== null ? MODULES[open] : null;
  return (
    <section className="section py-20">
      <SectionHead num="02" eyebrow="부표 2-4 모듈별 학습 여정" title="깨우기 → 탐색하기 → 몰입하기 → 체화하기" desc="모듈 간 위계는 없고 어느 모듈에서든 시작할 수 있음. 처음 방문한 이용자에게는 다감산책을 먼저 권함. 모듈의 여정은 고정하고 시즌과 소재에 따라 프로그램을 교체함" />
      <div className="relative">
        <svg viewBox="0 0 1000 260" className="absolute inset-0 hidden size-full md:block" preserveAspectRatio="none" aria-hidden>
          <motion.path d="M 120 200 C 250 200, 250 60, 375 60 S 500 200, 625 200 S 750 60, 880 60" fill="none" stroke="#231F1E" strokeOpacity={0.25} strokeWidth={2} strokeDasharray="6 8"
            initial={{pathLength: 0}} whileInView={{pathLength: 1}} viewport={{once: true}} transition={{duration: 2}} />
          <circle r="7" fill="#D2553E">
            <animateMotion dur="6s" repeatCount="indefinite" path="M 120 200 C 250 200, 250 60, 375 60 S 500 200, 625 200 S 750 60, 880 60" />
          </circle>
        </svg>
        <div className="relative grid gap-4 md:h-[340px] md:grid-cols-4">
          {MODULES.map((mod, k) => (
            <Reveal key={mod.name} delay={k * 0.12} className={k % 2 ? 'md:mt-0' : 'md:mt-28'}>
              <motion.button
                layoutId={`mod-${k}`}
                onClick={() => setOpen(k)}
                whileHover={{scale: 1.06, rotate: k % 2 ? 2 : -2}}
                whileTap={{scale: 0.95}}
                className="w-full rounded-[26px] p-5 text-left text-white shadow-xl"
                style={{background: mod.color}}
              >
                <span className="text-xs text-white/75">{mod.t}</span>
                <span className="mt-1 block text-2xl font-bold">{mod.name}</span>
                <span className="block text-white/85">{mod.verb}</span>
                <span className="mt-3 block text-xs text-white/70">기록 방식 · {mod.record}</span>
                {mod.note && <span className="mt-2 inline-block rounded-full bg-white/25 px-2 py-0.5 text-[11px]">{mod.note}</span>}
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>
      <Modal open={open !== null} onClose={() => setOpen(null)} layoutId={open !== null ? `mod-${open}` : undefined} accent={m?.color}>
        {m && (
          <div className="p-8 md:p-10">
            <p className="text-sm text-muted">{m.t}</p>
            <h3 className="mt-1 text-4xl font-bold" style={{color: m.color}}>{m.name}</h3>
            <dl className="mt-6 grid gap-4 md:grid-cols-3">
              {[['목표', `${m.verb} : ${m.goal}`], ['대상', m.who], ['결과물', m.out]].map(([k, v], i) => (
                <motion.div key={k} initial={{opacity: 0, y: 16}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2 + i * 0.1}} className="rounded-2xl bg-cream p-4">
                  <dt className="text-xs font-semibold text-muted">{k}</dt>
                  <dd className="mt-1 text-[15px]">{v}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        )}
      </Modal>
    </section>
  );
}

function Visit() {
  const [step, setStep] = useState(0);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setStep((s) => (s + 1) % VISIT_FLOW.length), 2200);
    return () => clearInterval(t);
  }, [play]);
  const cur = VISIT_FLOW[step];
  return (
    <section className="section py-20">
      <SectionHead num="03" eyebrow="부표 1-30 체크인부터 체크아웃까지" title="1회 방문의 일곱 단계" desc="웰컴존에서 시작해 웰컴존에서 마침. 체크인과 체크아웃에서 같은 문항(몸 · 마음 · 관계 · 생각)에 답해 방문 전후 변화를 스스로 확인함" />
      <div className="card-surface p-6 md:p-10">
        <div className="relative">
          <div className="absolute left-0 right-0 top-6 h-1 rounded-full bg-line" />
          <motion.div className="absolute left-0 top-6 h-1 rounded-full bg-o1" animate={{width: `${(step / (VISIT_FLOW.length - 1)) * 100}%`}} transition={{type: 'spring', stiffness: 80, damping: 18}} />
          <motion.div className="absolute top-0 z-10 grid size-13 place-items-center rounded-full bg-o2 text-white shadow-lg" style={{width: 52, height: 52}}
            animate={{left: `calc(${(step / (VISIT_FLOW.length - 1)) * 100}% - 26px)`, rotate: step * 360}} transition={{type: 'spring', stiffness: 90, damping: 15}}>
            <User size={22} />
          </motion.div>
          <div className="relative grid grid-cols-7 pt-16">
            {VISIT_FLOW.map((v, k) => (
              <button key={v.n} onClick={() => { setStep(k); setPlay(false); }} className="flex flex-col items-center gap-2 text-center">
                <motion.span className="grid size-8 place-items-center rounded-full text-sm font-bold" animate={{background: k <= step ? '#2F78A8' : '#e3dacd', color: k <= step ? '#fff' : '#6b625b', scale: k === step ? 1.25 : 1}}>
                  {v.n}
                </motion.span>
                <span className={`text-[12px] md:text-sm ${k === step ? 'font-bold' : 'text-muted'}`}>{v.name}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{opacity: 0, y: 20, scale: 0.97}} animate={{opacity: 1, y: 0, scale: 1}} exit={{opacity: 0, y: -20}} className="mt-10 grid gap-4 rounded-2xl bg-cream p-6 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-2xl font-bold">{cur.n}. {cur.name}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{cur.body}</p>
            </div>
            <span className="self-start rounded-full bg-ink px-4 py-2 text-sm text-cream">담당 · {cur.who}</span>
          </motion.div>
        </AnimatePresence>
        <button onClick={() => setPlay((p) => !p)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
          {play ? <Pause size={14} /> : <Play size={14} />} {play ? '멈춤' : '자동 재생'}
        </button>
      </div>
    </section>
  );
}

function Org() {
  const [sel, setSel] = useState('1');
  const id = Number(sel);
  const who = (role: string) => ROLE_MATRIX.find((r) => r.role === role)?.v[id - 1];
  const color = OPTION_COLORS[id as 1 | 2 | 3 | 4];
  const ext = ORG.external.filter((e) => e.only === null || e.only === id);
  return (
    <section className="section py-20">
      <SectionHead num="04" eyebrow="부그림 1-1 본운영 운영조직도(안) · 부표 1-64" title="역할 단위 조직, 운영형태별로 맡는 사람만 바뀜" desc="운영시간 동안 2인 이상 상주, 웰컴존 데스크에는 항상 1인 이상. 보고는 현장 근무자 → 현장 매니저 → 운영책임자 → 발주기관의 한 경로" />
      <SegmentedControl value={sel} onChange={setSel} label="운영형태">
        {OPTIONS.map((o) => <SegmentedControlItem key={o.id} value={String(o.id)} label={`${o.id}안 ${o.short}`} />)}
      </SegmentedControl>
      <div className="card-surface relative mt-6 overflow-hidden p-6 md:p-10">
        <div className="flex flex-col items-center gap-6">
          <OrgNode title="발주기관" sub="서울시평생교육진흥원" dark />
          <Line />
          <OrgNode title={ORG.head.role} sub={who('운영책임자') ?? ''} body={ORG.head.body} color={color} k={`h${sel}`} />
          <Line />
          <div className="grid w-full gap-4 md:grid-cols-2">
            {ORG.main.map((m) => <OrgNode key={m.role} title={m.role} sub={who('현장 인력') ?? ''} body={m.body} color={color} k={`${m.role}${sel}`} />)}
          </div>
          <Line />
          <OrgNode title={ORG.assist.role} body={ORG.assist.body} color={color} k={`a${sel}`} />
          <div className="mt-4 w-full border-t border-dashed border-line pt-6">
            <p className="mb-3 text-center text-sm font-semibold text-muted">외부 협업</p>
            <div className="grid gap-3 md:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {ext.map((e) => (
                  <motion.div key={e.role} layout initial={{opacity: 0, scale: 0.5, y: 30}} animate={{opacity: 1, scale: 1, y: 0}} exit={{opacity: 0, scale: 0.5}} transition={{type: 'spring', stiffness: 200, damping: 18}}
                    className="rounded-2xl border-2 border-dashed p-4" style={{borderColor: e.only ? color : '#e3dacd'}}>
                    <p className="font-bold">{e.role}{e.only && <span className="ml-2 text-xs" style={{color}}>{e.only}안에서만</span>}</p>
                    <p className="mt-1 text-[13px] text-muted">{e.body}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={sel} initial={{opacity: 0}} animate={{opacity: 1}} className="mt-6 rounded-2xl p-4 text-[14px]" style={{background: `${color}14`}}>
            <b style={{color}}>{id}안 다감카페 · </b>{who('다감카페')} / <b>데이터 · </b>{who('예약 · 참여 데이터')}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Line() {
  return <motion.span className="h-8 w-0.5 bg-ink/25" initial={{scaleY: 0}} whileInView={{scaleY: 1}} viewport={{once: true}} style={{originY: 0}} />;
}

function OrgNode({title, sub, body, color, dark, k}: {title: string; sub?: string; body?: string; color?: string; dark?: boolean; k?: string}) {
  return (
    <motion.div whileHover={{scale: 1.03}} className={`w-full max-w-md rounded-2xl p-5 text-center ${dark ? 'bg-ink text-cream' : 'border border-line bg-paper'}`}>
      <p className="text-lg font-bold">{title}</p>
      {sub && (
        <AnimatePresence mode="wait">
          <motion.p key={k} initial={{opacity: 0, y: -8}} animate={{opacity: 1, y: 0}} exit={{opacity: 0, y: 8}} className="mt-1 text-sm font-semibold" style={{color: dark ? undefined : color}}>
            {sub}
          </motion.p>
        </AnimatePresence>
      )}
      {body && <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>}
    </motion.div>
  );
}

function Staffing() {
  const [i, setI] = useState(0);
  const s = STAFFING[i];
  return (
    <section className="section py-20">
      <SectionHead num="05" eyebrow="부표 1-60 운영 형태별 현장 인원 기준(안)" title="데스크 1인 + 동시에 열리는 프로그램마다 1인" desc="본운영 기본 편성은 운영책임자 1, 현장 매니저 1, 프로그램 매니저 1(상근)과 현장 보조 2(파트타임)" />
      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-2">
          {STAFFING.map((x, k) => (
            <motion.button key={x.mode} onClick={() => setI(k)} whileHover={{x: 6}} className={`flex w-full justify-between rounded-2xl border px-5 py-4 text-left ${i === k ? 'border-ink bg-ink text-cream' : 'border-line bg-paper'}`}>
              <span className="font-semibold">{x.mode}</span>
              <span className="opacity-70">{x.people === 4 ? '3인 이상' : x.guest ? '2 ~ 3인' : `${x.people}인`}</span>
            </motion.button>
          ))}
        </div>
        <div className="card-surface flex flex-col items-center justify-center p-8">
          <div className="flex min-h-[120px] items-end gap-4">
            <AnimatePresence mode="popLayout">
              {Array.from({length: s.people}).map((_, k) => (
                <motion.div key={`${i}-${k}`} layout initial={{y: -80, opacity: 0, rotate: -30}} animate={{y: 0, opacity: 1, rotate: 0}} exit={{y: 40, opacity: 0}} transition={{type: 'spring', stiffness: 260, damping: 14, delay: k * 0.08}}
                  className="flex flex-col items-center">
                  <span className="size-9 rounded-full" style={{background: k === 0 ? '#2F78A8' : k === s.people - 1 && s.guest ? '#C9952B' : '#D2553E'}} />
                  <span className="mt-1 h-14 w-12 rounded-t-3xl" style={{background: k === 0 ? '#2F78A8' : k === s.people - 1 && s.guest ? '#C9952B' : '#D2553E'}} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <p className="mt-6 text-center text-lg font-semibold">{s.note}</p>
          <div className="mt-3 flex gap-4 text-xs text-muted">
            <span className="flex items-center gap-1"><span className="size-2.5 rounded-full bg-o1" />데스크</span>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded-full bg-o2" />진행 · 보조 · 지원</span>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded-full bg-o3" />외부 강사</span>
          </div>
        </div>
      </div>
    </section>
  );
}
