'use client';

import {AnimatePresence, motion, useInView} from 'motion/react';
import {useMemo, useRef, useState} from 'react';
import {Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, LabelList, Tooltip, XAxis, YAxis} from 'recharts';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {AGES, BEFORE_AFTER, BOOKINGS, ISSUES, MEMORABLE, RESULT_KPIS, RETURN_RATE, SATISFACTION, SEMINARS, WANT_MORE, WEEKLY} from '@/data/results';
import {AppendixShell} from '@/components/appendix-shell';
import {CountUp, Modal, Reveal, SectionHead, InViewChart} from '@/components/ui';

const THEMES = ['마음', '잠', '기억', '돌봄'];
const tip = {borderRadius: 12, border: '1px solid #e3dacd', fontSize: 13};

export function Appendix5() {
  return (
    <AppendixShell n={5} lead="2026년 시범운영(11. 9. ~ 12. 5., 4주, 가을 시즌 「계절과 떼루아」)의 운영 값과 사례, 참여 현황, 만족도 조사 결과. 응답 수치는 11. 9. ~ 11. 28. 운영일 18일분을 11. 30. 08시 기준으로 집계한 것">
      <Kpis />
      <Change />
      <Satisfaction />
      <Bookings />
      <People />
      <Voices />
      <Seminars />
    </AppendixShell>
  );
}

function Kpis() {
  return (
    <section className="section py-16">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {RESULT_KPIS.map((k, i) => (
          <Reveal key={k.label} delay={i * 0.07}>
            <motion.div whileHover={{y: -6, scale: 1.02}} className={`h-full rounded-xl p-6 ${i === 3 ? 'bg-o3 text-white' : 'card-surface'}`}>
              <p className={`text-sm ${i === 3 ? 'text-white' : 'text-muted'}`}>{k.label}</p>
              <CountUp value={k.value} decimals={k.decimals ?? 0} suffix={k.suffix} className="mt-2 block text-4xl font-bold tracking-tight md:text-5xl" />
              <p className={`mt-2 text-xs ${i === 3 ? 'text-white' : 'text-muted'}`}>{k.note}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6">
        <div className="card-surface h-56 p-5">
          <p className="text-sm font-semibold">주별 운영 횟수 <span className="font-normal text-muted">부표 5-1 · 합계 454</span></p>
          <InViewChart width="100%" height="85%">
            <BarChart data={WEEKLY} margin={{top: 24, right: 0, left: -24, bottom: 0}}>
              <XAxis dataKey="week" tickLine={false} axisLine={false} fontSize={13} />
              <YAxis hide />
              <Tooltip contentStyle={tip} formatter={(v) => [`${v}회`, '운영']} cursor={{fill: '#00000008'}} />
              <Bar dataKey="count" fill="#8F6410" radius={[8, 8, 0, 0]} animationDuration={1300}>
                <LabelList dataKey="count" position="top" fontSize={13} formatter={(v: unknown) => `${v}회`} />
              </Bar>
            </BarChart>
          </InViewChart>
        </div>
      </Reveal>
    </section>
  );
}

function Change() {
  const x = (v: number) => ((v - 3) / 1.5) * 100;
  return (
    <section className="section py-20">
      <SectionHead num="01" eyebrow="부표 5-14 지금 나의 상태 변화(전후 연결 364건)" title="들어올 때보다 나갈 때" desc="체크인과 체크아웃에서 같은 문항에 자기 평가(5점 척도). 4영역 평균 3.40 → 4.13, 76%가 올라감. 관계 영역의 상승 폭이 가장 작음" />
      <div className="card-surface p-6 md:p-10">
        <div className="mb-6 flex gap-5 text-sm">
          <span className="flex items-center gap-2"><span className="size-3 rounded-full border-2 border-muted bg-paper" />체크인</span>
          <span className="flex items-center gap-2"><span className="size-3 rounded-full bg-o2" />체크아웃</span>
        </div>
        <div className="space-y-8">
          {BEFORE_AFTER.map((b, i) => (
            <div key={b.area} className="grid grid-cols-[56px_1fr_150px] items-center gap-4">
              <span className="text-lg font-bold">{b.area}</span>
              <div className="relative h-8">
                <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
                <motion.div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-o2/40" style={{left: `${x(b.before)}%`}}
                  initial={{width: 0}} whileInView={{width: `${x(b.after) - x(b.before)}%`}} viewport={{once: true}} transition={{delay: 0.3 + i * 0.15, duration: 1}} />
                <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-muted bg-paper" style={{left: `${x(b.before)}%`}} />
                <motion.span className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-o2 shadow"
                  initial={{left: `${x(b.before)}%`}} whileInView={{left: `${x(b.after)}%`}} viewport={{once: true}} transition={{delay: 0.3 + i * 0.15, duration: 1, type: 'spring', bounce: 0.35}} />
                <span className="absolute -top-4 text-xs text-muted" style={{left: `${x(b.before)}%`, transform: 'translateX(-50%)'}}>{b.before}</span>
                <span className="absolute -top-4 text-xs font-bold" style={{left: `${x(b.after)}%`, transform: 'translateX(-50%)'}}>{b.after}</span>
              </div>
              <span className="text-sm">
                <b className="text-o2">+{(b.after - b.before).toFixed(2)}</b> · 올라감 {b.up}%
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[56px_1fr_150px] gap-4 text-xs text-muted">
          <span />
          <div className="flex justify-between"><span>3.0</span><span>3.5</span><span>4.0</span><span>4.5</span></div>
        </div>
      </div>
    </section>
  );
}

function Satisfaction() {
  const [mode, setMode] = useState<'pos' | 'avg'>('pos');
  const groups = ['이용과 운영', '감각 경험', '공간'];
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, {once: true, amount: 0.3});
  return (
    <section className="section py-20">
      <SectionHead num="02" eyebrow="부표 5-15 체크아웃 만족도(온라인 응답 430건)" title="10문항 모두 평균 4.38점 이상" desc="‘직원에게 쉽게 도움을 받을 수 있었다’가 가장 높고, 실내 환경이 가장 낮음" />
      <SegmentedControl value={mode} onChange={(v) => setMode(v as 'pos' | 'avg')} label="표시 기준">
        <SegmentedControlItem value="pos" label="긍정 비율(4 ~ 5점)" />
        <SegmentedControlItem value="avg" label="평균 점수" />
      </SegmentedControl>
      <div ref={ref} className="card-surface mt-6 space-y-6 p-6 md:p-8">
        {groups.map((g) => (
          <div key={g}>
            <p className="mb-2 text-xs font-semibold tracking-widest text-muted">{g}</p>
            <div className="space-y-2">
              {SATISFACTION.filter((s) => s.group === g).map((s, i) => {
                const v = mode === 'pos' ? s.pos : s.avg;
                const w = mode === 'pos' ? ((s.pos - 70) / 30) * 100 : ((s.avg - 4) / 1) * 100;
                const top = s.avg === 4.71, low = s.avg === 4.38;
                return (
                  <div key={s.q} className="grid items-center gap-2 md:grid-cols-[1fr_1.1fr]">
                    <span className="text-[14px]">{s.q}</span>
                    <div className="flex items-center gap-3">
                      <div className="h-6 flex-1 overflow-hidden rounded-full bg-line/60">
                        <motion.div className="h-full rounded-full" style={{background: top ? '#3A6E2C' : low ? '#B5432C' : '#2F78A8'}}
                          initial={{width: 0}} animate={{width: seen ? `${w}%` : 0}} transition={{type: 'spring', stiffness: 50, damping: 14, delay: seen ? 0.15 + groups.indexOf(g) * 0.25 + i * 0.08 : 0}} />
                      </div>
                      <motion.span key={mode + s.q} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}} className="w-14 text-right text-sm font-bold">
                        {mode === 'pos' ? `${v}%` : v.toFixed(2)}
                      </motion.span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <p className="text-xs text-muted">막대 기준선 · 긍정 비율은 70%, 평균은 4.0점에서 시작(차이를 보이도록 확대). 초록 = 가장 높음, 빨강 = 가장 낮음</p>
      </div>
    </section>
  );
}

function Bookings() {
  const mods = ['전체', '다감산책', '다감탐색', '다감몰입', '명사세미나'];
  const [m, setM] = useState('전체');
  const data = useMemo(() => BOOKINGS.filter((b) => m === '전체' || b.module === m).map((b) => ({...b, rate: Math.round((b.ok / b.cap) * 100)})).sort((a, b) => b.rate - a.rate), [m]);
  return (
    <section className="section py-20">
      <SectionHead num="03" eyebrow="부표 5-10 프로그램별 예약 현황" title="정원 대비 승인 비율" desc="예약 신청 1,125명, 승인 1,089명, 정원 대비 57%. 1인 · 소수 정원 체험(웰 슬립 93%, VR 88%)과 명사세미나의 비율이 높고, 걷는 산책(29%)이 가장 낮음" />
      <SegmentedControl value={m} onChange={setM} label="모듈">
        {mods.map((x) => <SegmentedControlItem key={x} value={x} label={x} />)}
      </SegmentedControl>
      <div className="card-surface mt-6 p-4 md:p-6" style={{height: 120 + data.length * 34}}>
        <InViewChart width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{left: 10, right: 50, top: 0, bottom: 0}}>
            <CartesianGrid horizontal={false} stroke="#e3dacd" />
            <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={12} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey="name" width={170} fontSize={13} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tip} cursor={{fill: '#00000008'}} formatter={(v, _n, p) => [`${v}% (승인 ${(p.payload as {ok: number}).ok} / 정원 ${(p.payload as {cap: number}).cap})`, '승인 / 정원']} />
            <Bar dataKey="rate" radius={[0, 6, 6, 0]} animationDuration={1400} animationEasing="ease-out" key={m}>
              {data.map((d) => <Cell key={d.name} fill={d.rate >= 80 ? '#3A6E2C' : d.rate >= 60 ? '#2F78A8' : '#B5432C'} />)}
              <LabelList dataKey="rate" position="right" fontSize={12} formatter={(v: unknown) => `${v}%`} />
            </Bar>
          </BarChart>
        </InViewChart>
      </div>
      <p className="mt-2 text-xs text-muted">색 · 초록 80% 이상, 파랑 60 ~ 79%, 빨강 60% 미만. 정원 = 최종 시간표 회차 × 회차당 정원</p>
    </section>
  );
}

function People() {
  return (
    <section className="section py-20">
      <SectionHead num="04" eyebrow="부표 5-13 체크아웃 응답자 특성(279명)" title="40 ~ 60대 73%, 여성 84%, 서울 91%" desc="관악구 · 동작구가 36%. 다시 온 비율은 1주 22%에서 3주 44%로 늘었음" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal>
          <div className="card-surface h-72 p-5">
            <p className="text-sm font-semibold">연령대</p>
            <InViewChart width="100%" height="88%">
              <BarChart data={AGES} margin={{top: 22, left: -26, right: 0, bottom: 0}}>
                <XAxis dataKey="age" fontSize={11} tickLine={false} axisLine={false} interval={0} />
                <YAxis hide />
                <Tooltip contentStyle={tip} cursor={{fill: '#00000008'}} formatter={(v) => [`${v}명`, '응답자']} />
                <Bar dataKey="n" radius={[6, 6, 0, 0]} animationDuration={1200}>
                  {AGES.map((a) => <Cell key={a.age} fill={['40대', '50대', '60대'].includes(a.age) ? '#B5432C' : '#cfc4b4'} />)}
                  <LabelList dataKey="n" position="top" fontSize={12} />
                </Bar>
              </BarChart>
            </InViewChart>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card-surface h-72 p-5">
            <p className="text-sm font-semibold">다시 온 비율(온라인 체크인)</p>
            <InViewChart width="100%" height="88%">
              <AreaChart data={RETURN_RATE} margin={{top: 24, left: -20, right: 20, bottom: 0}}>
                <defs>
                  <linearGradient id="rr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2F78A8" stopOpacity={0.35} /><stop offset="100%" stopColor="#2F78A8" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e3dacd" />
                <XAxis dataKey="week" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 50]} tickFormatter={(v) => `${v}%`} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tip} formatter={(v) => [`${v}%`, '다시 온 비율']} />
                <Area type="monotone" dataKey="rate" stroke="#2F78A8" strokeWidth={2} fill="url(#rr)" dot={{r: 5, fill: '#2F78A8'}} animationDuration={1500}>
                  <LabelList dataKey="rate" position="top" fontSize={12} formatter={(v: unknown) => `${v}%`} />
                </Area>
              </AreaChart>
            </InViewChart>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="card-surface h-72 p-5">
            <p className="text-sm font-semibold">더 해 보고 싶은 프로그램(복수 선택, 536건)</p>
            <div className="mt-5 space-y-4">
              {WANT_MORE.map((w, i) => (
                <div key={w.name}>
                  <div className="flex justify-between text-sm"><span>{w.name}</span><b>{w.pct}%</b></div>
                  <div className="mt-1 h-3 rounded-full bg-line/60">
                    <motion.div className="h-full rounded-full bg-o4" initial={{width: 0}} whileInView={{width: `${w.pct}%`}} viewport={{once: true}} transition={{delay: i * 0.12, duration: 1}} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Voices() {
  const [issue, setIssue] = useState<(typeof ISSUES)[number] | null>(null);
  const [q, setQ] = useState<(typeof MEMORABLE)[number] | null>(MEMORABLE[0]);
  const max = MEMORABLE[0].n;
  return (
    <section className="section py-20">
      <SectionHead num="05" eyebrow="부표 5-17 · 5-18 · 5-19 자유 응답과 조치" title="기억에 남은 순간, 바꾸고 싶은 점" desc="원을 누르면 실제 응답이, 막대를 누르면 조치(안)가 열립니다" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <p className="text-sm font-semibold">가장 기억에 남는 순간(133건, 중복 분류)</p>
          <div className="mt-4 flex min-h-[260px] flex-wrap items-center justify-center gap-3">
            {MEMORABLE.map((m, i) => {
              const size = 56 + (m.n / max) * 110;
              return (
                <motion.div key={m.name} animate={{y: [0, -6, 0]}} transition={{repeat: Infinity, duration: 3 + i * 0.3, ease: 'easeInOut'}}>
                  <motion.button onClick={() => setQ(m)}
                    className="grid place-items-center rounded-full p-2 text-center text-[11px] font-semibold leading-tight text-white shadow"
                    style={{width: size, height: size, background: m.color}}
                    initial={{scale: 0}} whileInView={{scale: 1}} viewport={{once: true}} transition={{type: 'spring', stiffness: 160, damping: 11, delay: i * 0.06}}
                    whileHover={{scale: 1.12}} whileTap={{scale: 0.9}}>
                    {m.name}<br />{m.n}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            {q && (
              <motion.blockquote key={q.name} initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="mt-4 rounded-2xl p-4 text-[15px]" style={{background: `${q.color}18`}}>
                “{q.quote}” <span className="text-xs text-muted">— {q.name}</span>
              </motion.blockquote>
            )}
          </AnimatePresence>
        </div>
        <div className="card-surface p-6">
          <p className="text-sm font-semibold">불편했거나 바뀌었으면 하는 점(134건, 중복 분류)</p>
          <div className="mt-4 space-y-2">
            {ISSUES.map((it, i) => (
              <motion.button key={it.name} onClick={() => setIssue(it)} whileHover={{x: 4}} className="grid w-full grid-cols-[150px_1fr_32px] items-center gap-3 text-left text-[13px] md:grid-cols-[190px_1fr_32px]">
                <span className="truncate">{it.name}</span>
                <span className="h-5 rounded-full bg-line/50">
                  <motion.span className="block h-full rounded-full" style={{background: i === 0 ? '#B5432C' : '#8a7f76'}} initial={{width: 0}} whileInView={{width: `${(it.n / 45) * 100}%`}} viewport={{once: true}} transition={{delay: i * 0.05, duration: 0.9}} />
                </span>
                <b className="text-right">{it.n}</b>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      <Modal open={!!issue} onClose={() => setIssue(null)} accent="#B5432C">
        {issue && (
          <div className="p-8">
            <p className="text-sm text-muted">개선 의견 {issue.n}건</p>
            <h3 className="mt-1 text-3xl font-bold">{issue.name}</h3>
            <p className="mt-6 text-xs font-semibold text-o2">조치(안)</p>
            <ul className="mt-2 space-y-2">
              {issue.fix.split(' · ').map((f, i) => (
                <motion.li key={f} initial={{opacity: 0, x: -14}} animate={{opacity: 1, x: 0}} transition={{delay: 0.2 + i * 0.1}} className="rounded-xl bg-cream p-3 text-[15px]">{f}</motion.li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">조치는 운영사와 협의 후 확정(11. 30. 기준)</p>
          </div>
        )}
      </Modal>
    </section>
  );
}

function Seminars() {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <section className="section py-20">
      <SectionHead num="06" eyebrow="부표 5-8 웰니스 명사세미나 ‘계절과 떼루아 시리즈’" title="마음 · 잠 · 기억 · 돌봄" desc="다감테이블, 회당 35명, 무료" />
      <div className="grid gap-4 md:grid-cols-4">
        {SEMINARS.map((s, i) => (
          <Reveal key={s.who} delay={i * 0.08}>
            <motion.button layoutId={`sem-${i}`} onClick={() => setSel(i)} whileHover={{rotate: i % 2 ? 2 : -2, y: -8}} whileTap={{scale: 0.96}} className="flex h-full w-full flex-col rounded-xl bg-ink p-6 text-left text-cream">
              <span className="flex w-full items-center justify-between text-xs text-cream/80"><span>{s.date}</span><span className="rounded border border-cream/40 px-1.5 py-0.5 text-cream">{THEMES[i]}</span></span>
              <span className="mt-6 block text-xl font-bold leading-snug">{s.topic}</span>
              <span className="mt-4 block text-sm font-semibold text-[#F0A08C]">{s.who}</span>
              <span className="mt-auto block pt-6 text-xs text-cream/80">눌러서 자세히</span>
            </motion.button>
          </Reveal>
        ))}
      </div>
      <Modal open={sel !== null} onClose={() => setSel(null)} layoutId={sel !== null ? `sem-${sel}` : undefined} accent="#B3533F">
        {sel !== null && (
          <div className="p-7 pr-16 text-ink md:p-10 md:pr-20">
            <p className="text-sm text-muted">웰니스 명사세미나 · 계절과 떼루아 시리즈 {sel + 1}회 · 주제 ‘{THEMES[sel]}’</p>
            <h3 className="mt-3 text-2xl font-bold leading-snug md:text-3xl">{SEMINARS[sel].topic}</h3>
            <p className="mt-2 text-lg font-semibold text-[#B3533F]">{SEMINARS[sel].who}</p>
            <dl className="mt-6 grid grid-cols-[5rem_1fr] gap-x-4 gap-y-2 border-t border-line pt-5 text-[15px]">
              <dt className="text-muted">일시</dt><dd>{SEMINARS[sel].date}</dd>
              <dt className="text-muted">장소</dt><dd>다감테이블</dd>
              <dt className="text-muted">정원</dt><dd>회당 35명(계획 30명), 무료</dd>
              <dt className="text-muted">모집</dt><dd>정원 대비 승인 76%(다감몰입 · 명사세미나 합산)</dd>
              <dt className="text-muted">반응</dt><dd>더 해 보고 싶은 프로그램 2위, 47%</dd>
            </dl>
            <div className="mt-6 flex gap-2">
              {SEMINARS.map((_, j) => (
                <button key={j} onClick={() => setSel(j)} className={`rounded-md px-3 py-1.5 text-sm ${j === sel ? 'bg-ink text-cream' : 'border border-line'}`}>{THEMES[j]}</button>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
