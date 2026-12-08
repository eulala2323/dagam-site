'use client';

import {AnimatePresence, LayoutGroup, motion} from 'motion/react';
import {useState} from 'react';
import {Coffee, Scale, Users, Check, Minus, Sparkles, CalendarDays} from 'lucide-react';
import {Bar, BarChart, CartesianGrid, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis} from 'recharts';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {Table, pixel} from '@astryxdesign/core/Table';
import {Badge} from '@astryxdesign/core/Badge';
import {
  BACKGROUND, COMPARE_ROWS, FAIRNESS, KEEP_KPIS, OPTIONS, OPTION_COLORS, PRIORITIES, RFP_ITEMS, ROADMAP, ROLE_MATRIX, TIMETABLE,
  type OperationOption, type OptionId,
} from '@/data/operation';
import {PageEnter} from '@/components/transition';
import {CountUp, Modal, Reveal, SectionHead, SplitText, TiltCard} from '@/components/ui';
import {FlowDiagram} from '@/components/flow';
import {Footer, SiteNav} from '@/components/site-nav';

const ICONS = {coffee: Coffee, users: Users, scale: Scale};

export function OperationView() {
  const [open, setOpen] = useState<OperationOption | null>(null);
  return (
    <>
      <SiteNav back="/" title="운영형태 1 ~ 4안" color="#2F78A8" />
      <PageEnter>
        <LayoutGroup>
          <Hero onPick={setOpen} />
          <Background />
          <OptionCards onPick={setOpen} openId={open?.id} />
          <Compare />
          <Priority onPick={setOpen} />
          <Roles />
          <Timetable />
          <Partner />
          <Fairness />
          <Roadmap />
          <Kpis />
          <Footer />
          <Modal open={!!open} onClose={() => setOpen(null)} layoutId={open ? `opt-${open.id}` : undefined} accent={open ? OPTION_COLORS[open.id] : undefined} wide>
            {open && <OptionDetail opt={open} />}
          </Modal>
        </LayoutGroup>
      </PageEnter>
    </>
  );
}

/* ---------- HERO : 운영 주체 × 카페 처리 매트릭스 ---------- */
function Hero({onPick}: {onPick: (o: OperationOption) => void}) {
  const xs = {none: 0, profit: 1, partner: 2} as const;
  const ys = {public: 0, private: 1} as const;
  return (
    <section className="section pb-20 pt-28 md:pt-36">
      <p className="eyebrow">최종보고서 제Ⅴ장 2. 다. 운영형태</p>
      <h1 className="h-display mt-4 text-5xl md:text-7xl">
        <SplitText text="누가 운영하고," />
        <br />
        <SplitText text="카페는 어떻게 할까" delay={0.4} />
      </h1>
      <motion.p className="mt-6 max-w-2xl text-lg text-muted" initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1}}>
        시범운영(용역)이 끝난 뒤 다감을 이어갈 네 가지 운영형태. 운영 주체(진흥원 직영 · 민간)와 카페를 다루는 방식(수익사업 또는 외부 브랜드와의 협력)에 따라 나눔
      </motion.p>

      <Reveal className="mt-14">
        <div className="card-surface relative p-5 md:p-10">
          <div className="grid grid-cols-[52px_repeat(3,minmax(0,1fr))] gap-1.5 md:grid-cols-[120px_repeat(3,1fr)] md:gap-4">
            <div />
            {['카페 판매 없음', '카페 수익사업 · 수익허가', '카페는 월간 협력 팝업'].map((t) => (
              <div key={t} className="pb-2 text-center text-xs font-semibold text-muted md:text-sm">{t}</div>
            ))}
            {(['public', 'private'] as const).map((row) => (
              <FragmentRow key={row} label={row === 'public' ? '진흥원이 운영' : '민간이 운영'}>
                {[0, 1, 2].map((col) => {
                  const o = OPTIONS.find((x) => ys[x.matrix.operator] === ys[row] && xs[x.matrix.cafe] === col);
                  return (
                    <div key={col} className="relative grid min-h-[90px] min-w-0 place-items-center rounded-2xl border border-dashed border-line md:min-h-[150px]">
                      {o && (
                        <motion.button
                          layoutId={`dot-${o.id}`}
                          onClick={() => onPick(o)}
                          initial={{scale: 0, rotate: -90}}
                          whileInView={{scale: 1, rotate: 0}}
                          viewport={{once: true}}
                          transition={{type: 'spring', stiffness: 180, damping: 12, delay: 0.2 + o.id * 0.12}}
                          whileHover={{scale: 1.12}}
                          whileTap={{scale: 0.9}}
                          className="relative grid size-16 place-items-center rounded-full text-white shadow-xl sm:size-24 md:size-32"
                          style={{background: OPTION_COLORS[o.id]}}
                        >
                          <span className="absolute inset-0 animate-ping rounded-full opacity-20" style={{background: OPTION_COLORS[o.id]}} />
                          <span className="relative text-center leading-tight">
                            <span className="block text-lg font-bold sm:text-2xl md:text-3xl">{o.id}안</span>
                            <span className="text-[10px] sm:text-xs md:text-sm">{o.short}</span>
                          </span>
                        </motion.button>
                      )}
                    </div>
                  );
                })}
              </FragmentRow>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-muted">원을 누르면 그 안의 계약 · 수익 구조가 열립니다</p>
        </div>
      </Reveal>
    </section>
  );
}

function FragmentRow({label, children}: {label: string; children: React.ReactNode}) {
  return (
    <>
      <div className="flex items-center text-xs font-semibold text-muted md:text-sm">{label}</div>
      {children}
    </>
  );
}

/* ---------- 검토 배경 ---------- */
function Background() {
  return (
    <section className="section py-20">
      <SectionHead num="01" eyebrow="검토 배경" title="세 가지를 함께 풀어야 함" />
      <div className="grid gap-5 md:grid-cols-3">
        {BACKGROUND.map((b, i) => {
          const Icon = ICONS[b.icon];
          return (
            <Reveal key={b.title} delay={i * 0.1}>
              <TiltCard className="card-surface relative h-full p-7">
                <motion.span className="grid size-12 place-items-center rounded-2xl bg-ink text-cream" whileHover={{rotate: 360}} transition={{duration: 0.6}}>
                  <Icon size={22} />
                </motion.span>
                <h3 className="mt-6 text-xl font-bold">{b.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.body}</p>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- 1~4안 카드 ---------- */
function OptionCards({onPick, openId}: {onPick: (o: OperationOption) => void; openId?: OptionId}) {
  return (
    <section className="section py-20">
      <SectionHead num="02" eyebrow="운영형태 1안 ~ 4안" title="네 가지 운영형태" desc="카드를 누르면 계약 · 수익 흐름, 장단점, 실제 사례, 근거 조문이 팝업으로 펼쳐집니다" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {OPTIONS.map((o, i) => (
          <Reveal key={o.id} delay={i * 0.08}>
            <motion.button
              layoutId={`opt-${o.id}`}
              onClick={() => onPick(o)}
              className="group relative flex h-[360px] w-full flex-col overflow-hidden rounded-[28px] p-6 text-left text-white"
              style={{background: OPTION_COLORS[o.id], visibility: openId === o.id ? 'hidden' : 'visible'}}
              whileHover={{y: -10, rotate: i % 2 ? 1.2 : -1.2}}
              whileTap={{scale: 0.96}}
            >
              <motion.span
                className="absolute -bottom-10 -right-10 text-[11rem] font-black leading-none text-white/15"
                whileHover={{scale: 1.1}}
              >
                {o.id}
              </motion.span>
              <span className="text-sm text-white/80">{o.id}안</span>
              <span className="mt-2 text-3xl font-bold">{o.name}</span>
              <span className="mt-3 text-[15px] leading-snug text-white/90">{o.tagline}</span>
              <span className="mt-auto inline-flex w-fit items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs backdrop-blur transition group-hover:bg-white group-hover:text-ink">
                자세히 보기 <Sparkles size={12} />
              </span>
            </motion.button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function OptionDetail({opt}: {opt: OperationOption}) {
  const [tab, setTab] = useState('flow');
  const color = OPTION_COLORS[opt.id];
  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center gap-3">
        <span className="grid size-14 place-items-center rounded-2xl text-2xl font-black text-white" style={{background: color}}>{opt.id}</span>
        <div>
          <p className="text-sm text-muted">{opt.id}안</p>
          <h3 className="text-3xl font-bold">{opt.name}</h3>
        </div>
      </div>
      <p className="mt-5 text-[15px] leading-relaxed">{opt.summary}</p>
      <div className="mt-6">
        <TabList value={tab} onChange={setTab} hasDivider>
          <Tab value="flow" label="계약 · 수익 구조" />
          <Tab value="pc" label="장단점" />
          <Tab value="case" label={`사례 ${opt.cases.length}`} />
          <Tab value="law" label="근거" />
        </TabList>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{opacity: 0, x: 30}} animate={{opacity: 1, x: 0}} exit={{opacity: 0, x: -30}} transition={{duration: 0.25}} className="mt-6">
          {tab === 'flow' && (
            <div>
              <FlowDiagram opt={opt} color={color} />
              <div className="mt-5 rounded-2xl border p-4 text-[14px]" style={{borderColor: color}}>
                <b>재원 · 수입 구조 : </b>{opt.money}
              </div>
            </div>
          )}
          {tab === 'pc' && (
            <div className="grid gap-4 md:grid-cols-2">
              {[{t: '장점', items: opt.pros, good: true}, {t: '단점', items: opt.cons, good: false}].map((g) => (
                <div key={g.t} className="rounded-2xl bg-cream p-5">
                  <p className="font-bold">{g.t}</p>
                  <ul className="mt-3 space-y-2">
                    {g.items.map((x, i) => (
                      <motion.li key={x} className="flex gap-2 text-[15px]" initial={{opacity: 0, x: -10}} animate={{opacity: 1, x: 0}} transition={{delay: i * 0.08}}>
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white" style={{background: g.good ? color : '#8a7f76'}}>
                          {g.good ? <Check size={12} /> : <Minus size={12} />}
                        </span>
                        {x}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {tab === 'case' && (
            <div className="space-y-3">
              {opt.cases.map((c, i) => (
                <motion.div key={c.title} className="rounded-2xl border border-line p-5" initial={{opacity: 0, y: 14}} animate={{opacity: 1, y: 0}} transition={{delay: i * 0.08}}>
                  <p className="font-bold">{c.title}</p>
                  <p className="mt-2 text-[14px] text-muted">{c.body}</p>
                  <p className="mt-3 text-[14px]"><span className="font-semibold" style={{color}}>다감 시사점 · </span>{c.insight}</p>
                </motion.div>
              ))}
            </div>
          )}
          {tab === 'law' && (
            <ul className="space-y-3">
              {opt.laws.map((l) => <li key={l} className="rounded-2xl bg-cream p-4 text-[14px] leading-relaxed">{l}</li>)}
              <li className="text-xs text-muted">출처: 국가법령정보센터 각 법령을 바탕으로 연구진 작성. 캠퍼스 건물의 재산 구분과 진흥원의 관리 권한에 따라 적용 조문이 달라지므로 발주기관 확인 필요</li>
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- 장단점 비교 ---------- */
function Compare() {
  const [row, setRow] = useState(COMPARE_ROWS[0].key);
  const r = COMPARE_ROWS.find((x) => x.key === row)!;
  return (
    <section className="section py-20">
      <SectionHead num="03" eyebrow="표 Ⅴ-6 운영형태별 장단점 비교" title="항목을 바꿔 가며 비교" desc="비교할 항목을 고르면 네 안의 내용이 한꺼번에 바뀝니다" />
      <div className="overflow-x-auto pb-2">
        <SegmentedControl value={row} onChange={setRow} label="비교 항목" size="lg">
          {COMPARE_ROWS.map((c) => <SegmentedControlItem key={c.key} value={c.key} label={c.label} />)}
        </SegmentedControl>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {OPTIONS.map((o, i) => (
          <motion.div key={o.id} layout className="card-surface relative min-h-[210px] overflow-hidden p-6">
            <div className="absolute inset-x-0 top-0 h-1.5" style={{background: OPTION_COLORS[o.id]}} />
            <p className="text-sm font-bold" style={{color: OPTION_COLORS[o.id]}}>{o.id}안 {o.name}</p>
            <AnimatePresence mode="wait">
              <motion.div key={row} initial={{opacity: 0, rotateX: -70, y: 20}} animate={{opacity: 1, rotateX: 0, y: 0}} exit={{opacity: 0, rotateX: 70, y: -20}} transition={{duration: 0.35, delay: i * 0.05}} style={{transformPerspective: 600}}>
                <p className="mt-4 text-[15px] leading-relaxed">{r.values[i]}</p>
                {r.level && (
                  <div className="mt-5">
                    <div className="flex gap-1">
                      {[1, 2, 3].map((k) => (
                        <motion.span key={k} className="h-2 flex-1 rounded-full" initial={{scaleX: 0}} animate={{scaleX: 1}} transition={{delay: 0.2 + k * 0.1}}
                          style={{originX: 0, background: r.level![i] >= k ? OPTION_COLORS[o.id] : r.level![i] >= k - 0.5 ? `${OPTION_COLORS[o.id]}66` : '#e3dacd'}} />
                      ))}
                    </div>
                    <p className="mt-1 text-[11px] text-muted">부담 정도(표의 낮음 · 중간 · 높음을 막대로 표시)</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">주: 운영형태는 디렉팅 제안으로 발주기관 협의 후 확정 / 출처: 연구진 작성</p>
    </section>
  );
}

/* ---------- 주안점별 선택 ---------- */
function Priority({onPick}: {onPick: (o: OperationOption) => void}) {
  const [p, setP] = useState(0);
  const cur = PRIORITIES[p];
  const opt = OPTIONS.find((o) => o.id === cur.option)!;
  return (
    <section className="section py-20">
      <SectionHead num="04" eyebrow="제언 ① 주안점별 운영형태 검토" title="무엇을 우선하느냐에 따라" desc="진흥원이 우선하는 가치를 고르면 맞는 운영형태가 앞으로 나옵니다" />
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-3">
          {PRIORITIES.map((x, i) => (
            <motion.button
              key={x.label}
              onClick={() => setP(i)}
              whileHover={{x: 6}}
              whileTap={{scale: 0.97}}
              className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left text-lg font-semibold transition ${p === i ? 'border-ink bg-ink text-cream' : 'border-line bg-paper'}`}
            >
              {x.label}
              <span className="text-sm opacity-70">{x.option}안</span>
            </motion.button>
          ))}
        </div>
        <div className="relative grid min-h-[320px] place-items-center overflow-hidden">
          {OPTIONS.map((o, i) => {
            const active = o.id === cur.option;
            const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
            return (
              <motion.button
                key={o.id}
                onClick={() => onPick(o)}
                className="absolute grid place-items-center rounded-full font-bold text-white shadow-lg"
                style={{background: OPTION_COLORS[o.id]}}
                animate={active
                  ? {x: 0, y: 0, width: 220, height: 220, zIndex: 5, opacity: 1}
                  : {x: Math.cos(ang) * 170, y: Math.sin(ang) * 130, width: 74, height: 74, zIndex: 1, opacity: 0.55}}
                transition={{type: 'spring', stiffness: 170, damping: 17}}
              >
                <span className={active ? 'text-center' : 'text-sm'}>
                  {o.id}안{active && <span className="mt-1 block text-xl">{o.name}</span>}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={p} initial={{opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="card-surface mt-8 p-6">
          <p className="text-sm font-semibold" style={{color: OPTION_COLORS[opt.id]}}>함께 고려할 사항</p>
          <p className="mt-2 text-[16px] leading-relaxed">{cur.note}</p>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* ---------- 운영형태별 역할 배치 (부록 1 부표 1-64) ---------- */
function Roles() {
  const [sel, setSel] = useState('4');
  const idx = Number(sel) - 1;
  type Row = {role: string; v: string[]};
  return (
    <section className="section py-20">
      <SectionHead num="05" eyebrow="부록 1 부표 1-64 운영형태별 역할 배치(안)" title="역할은 같고, 맡는 사람만 바뀜" desc="어떤 운영형태든 매뉴얼의 역할과 기준을 그대로 적용함. 안을 고르면 그 열이 강조됩니다" />
      <SegmentedControl value={sel} onChange={setSel} label="운영형태 선택">
        {OPTIONS.map((o) => <SegmentedControlItem key={o.id} value={String(o.id)} label={`${o.id}안 ${o.short}`} />)}
      </SegmentedControl>
      <div className="card-surface mt-6 overflow-x-auto p-2 md:p-4">
        <Table<Row>
          data={ROLE_MATRIX}
          idKey="role"
          hasHover
          verticalAlign="top"
          columns={[
            {key: 'role', header: '구분', width: pixel(140), renderCell: (r) => <b>{r.role}</b>},
            ...OPTIONS.map((o, i) => ({
              key: `o${o.id}`,
              header: `${o.id}안 ${o.short}`,
              renderCell: (r: Row) => (
                <motion.span
                  animate={{opacity: i === idx ? 1 : 0.35, scale: i === idx ? 1.02 : 1}}
                  className="block rounded-lg px-2 py-1 text-[14px]"
                  style={{background: i === idx ? `${OPTION_COLORS[o.id]}1c` : 'transparent', color: i === idx ? '#231F1E' : undefined}}
                >
                  {r.v[i]}
                </motion.span>
              ),
            })),
          ]}
        />
      </div>
    </section>
  );
}

/* ---------- 대안 시간표 ---------- */
function Timetable() {
  return (
    <section className="section py-20">
      <SectionHead num="06" eyebrow="표 Ⅴ-3 대안 시간표 비교" title={<>직원 회차는 줄이고, 강사 프로그램은 유지</>} desc="시범운영은 최대 편성이었으므로 일상 운영은 시간당 1개 프로그램, 저녁 · 토요일 중심의 최소 편성에서 시작함" />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <div className="card-surface h-[380px] p-5">
            <p className="mb-2 text-sm font-semibold">한 달 회차</p>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={TIMETABLE} margin={{top: 20, right: 10, left: -10, bottom: 0}} barCategoryGap="28%">
                <CartesianGrid vertical={false} stroke="#e3dacd" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={13} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip cursor={{fill: '#00000008'}} contentStyle={{borderRadius: 12, border: '1px solid #e3dacd'}} formatter={(v, n) => [`${v}회`, n]} />
                <Legend iconType="circle" wrapperStyle={{fontSize: 13}} />
                <Bar dataKey="docent" name="상시 · 도슨트(직원)" stackId="a" fill="#2F78A8" animationDuration={1400} />
                <Bar dataKey="lecturer" name="강사 프로그램" stackId="a" fill="#D2553E" radius={[6, 6, 0, 0]} animationDuration={1400} animationBegin={600}>
                  <LabelList dataKey={(d: unknown) => (d as {docent: number; lecturer: number}).docent + (d as {lecturer: number}).lecturer} position="top" fontSize={12} formatter={(v: unknown) => `${v}회`} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card-surface h-full p-6">
            <p className="text-sm font-semibold">강사 비중</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {[...TIMETABLE, {name: '다시가는 캠퍼스', share: 100}].map((t) => (
                <Ring key={t.name} label={t.name} value={t.share} />
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">대안 C가 직원 진행 회차가 가장 적고 저녁 운영이 주 2일로 가장 짧아 다시가는 캠퍼스(강사 비중 100%)와 가장 유사함</p>
          </div>
        </Reveal>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {TIMETABLE.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06}>
            <div className="rounded-2xl border border-line bg-paper p-4 text-sm">
              <p className="font-bold">{t.name}</p>
              <p className="mt-2 text-muted">운영일 {t.days} · 저녁 {t.evening}</p>
              <p className="mt-1">한 주 <CountUp value={t.week} suffix="회" className="font-bold" /></p>
              {i > 0 && <p className="mt-1 text-o1">상시 · 도슨트 −{Math.round((1 - t.docent / 185) * 100)}%</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Ring({label, value}: {label: string; value: number}) {
  const r = 34, c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-3">
      <svg width="84" height="84" viewBox="0 0 84 84" className="-rotate-90">
        <circle cx="42" cy="42" r={r} fill="none" stroke="#e3dacd" strokeWidth="9" />
        <motion.circle cx="42" cy="42" r={r} fill="none" stroke="#D2553E" strokeWidth="9" strokeLinecap="round" strokeDasharray={c}
          initial={{strokeDashoffset: c}} whileInView={{strokeDashoffset: c * (1 - value / 100)}} viewport={{once: true}} transition={{duration: 1.4, ease: 'easeOut'}} />
      </svg>
      <div>
        <CountUp value={value} suffix="%" className="text-xl font-bold" />
        <p className="text-xs text-muted">{label}</p>
      </div>
    </div>
  );
}

/* ---------- 4안 협력형 상세 ---------- */
function Partner() {
  const months = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  const kinds = ['차 브랜드', '지역 찻집', '차 농가', '다도 강사'];
  const [m, setM] = useState(0);
  return (
    <section className="section py-20">
      <SectionHead num="07" eyebrow="4안 협력형 설계" title="매달 바뀌는 다감카페" desc="진흥원은 공간 · 행정 · 홍보를, 공개모집으로 선정한 파트너는 월 단위 팝업과 시민 무료 시음 · 예약제 다도 클래스를 맡음(노들서가 모델의 플랫폼형 민관협력)" />
      <Reveal>
        <div className="card-surface p-6 md:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold"><CalendarDays size={16} /> 월별 교대 운영 예시 — 달을 눌러 보세요</div>
          <div className="mt-5 grid grid-cols-6 gap-2 md:grid-cols-12">
            {months.map((mm, i) => (
              <motion.button key={mm} onClick={() => setM(i)} whileHover={{y: -4}} whileTap={{scale: 0.9}}
                className={`rounded-xl py-3 text-sm font-semibold ${m === i ? 'text-white' : 'bg-cream'}`}
                style={{background: m === i ? '#4E8A3E' : undefined}}>
                {mm}
              </motion.button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={m} initial={{opacity: 0, rotateY: -60}} animate={{opacity: 1, rotateY: 0}} exit={{opacity: 0, rotateY: 60}} transition={{duration: 0.4}} style={{transformPerspective: 900}}
              className="mt-6 grid gap-4 rounded-2xl bg-[#4E8A3E] p-6 text-white md:grid-cols-3">
              <div>
                <p className="text-xs text-white/70">{months[m]}의 파트너(예시)</p>
                <p className="mt-1 text-2xl font-bold">{kinds[m % 4]} 팝업</p>
              </div>
              <div className="text-sm">
                <p className="text-white/70">시민 공익 프로그램(협약 명시)</p>
                <p className="mt-1">주 1 ~ 2회 무료 시음회 · 예약제 다도 클래스</p>
              </div>
              <div className="text-sm">
                <p className="text-white/70">진흥원</p>
                <p className="mt-1">공간 · 행정 · 홍보, 예약 관리, 월간 결과보고서 점검</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <p className="mt-3 text-xs text-muted">1개월을 2 ~ 4주로 나눠 지역 찻집 · 차 농가 · 다도 강사가 교대로 참여하는 공개모집형 로테이션(로컬로 카페트립 사례 적용). 월별 파트너 구성은 설명을 위한 예시임</p>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="mb-4 font-bold">벤치마킹 사례 3</p>
          <div className="space-y-3">
            {OPTIONS[3].cases.map((c, i) => (
              <motion.div key={c.title} className="flex gap-4 rounded-2xl border border-line bg-paper p-4" whileHover={{scale: 1.02, x: 4}}>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#4E8A3E] text-sm font-bold text-white">{i + 1}</span>
                <div>
                  <p className="text-[15px] font-semibold">{c.title}</p>
                  <p className="mt-1 text-[13px] text-muted">{c.insight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-4 font-bold">공고문(RFP) · 모집공고 필수 5항목 <span className="text-sm font-normal text-muted">표 Ⅴ-8</span></p>
          <div className="card-surface p-2">
            <CollapsibleGroup type="single" defaultValue="0">
              {RFP_ITEMS.map((r, i) => (
                <Collapsible key={r.item} value={String(i)} trigger={<span className="flex items-center gap-2 font-semibold">{r.item} <Badge label={r.who} variant="green" /></span>}>
                  <p className="px-1 pb-3 text-[14px] leading-relaxed text-muted">{r.body}</p>
                </Collapsible>
              ))}
            </CollapsibleGroup>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 공정성 장치 ---------- */
function Fairness() {
  const [flip, setFlip] = useState<number | null>(null);
  return (
    <section className="section py-20">
      <SectionHead num="08" eyebrow="제언 ② 공정성 · 형평성 확보 장치(2안 ~ 4안 공통)" title="특정 사업자에 기회가 몰리지 않게" desc="카드를 눌러 내용을 확인하세요" />
      <div className="grid gap-4 md:grid-cols-4">
        {FAIRNESS.map((f, i) => (
          <button key={f.title} onClick={() => setFlip(flip === i ? null : i)} className="h-56 [perspective:1000px]">
            <motion.div className="relative size-full [transform-style:preserve-3d]" animate={{rotateY: flip === i ? 180 : 0}} transition={{type: 'spring', stiffness: 140, damping: 15}}>
              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-ink p-6 text-left text-cream [backface-visibility:hidden]">
                <span className="font-mono text-sm text-cream/50">0{i + 1}</span>
                <span className="text-2xl font-bold">{f.title}</span>
              </div>
              <div className="absolute inset-0 flex items-center rounded-3xl border border-line bg-paper p-6 text-left text-[15px] leading-relaxed [backface-visibility:hidden] [transform:rotateY(180deg)]">
                {f.body}
              </div>
            </motion.div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------- 추진 로드맵 ---------- */
function Roadmap() {
  const pts = ROADMAP.filter((r) => r.index !== null);
  const W = 800, H = 220, pad = 50;
  const x = (i: number) => pad + (i / (ROADMAP.length - 1)) * (W - pad * 2);
  const y = (v: number) => H - 30 - ((v - 80) / (180 - 80)) * (H - 60);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${x(ROADMAP.indexOf(p))} ${y(p.index!)}`).join(' ');
  const [sel, setSel] = useState(1);
  return (
    <section className="section py-20">
      <SectionHead num="09" eyebrow="표 Ⅴ-9 추진 로드맵(2026 ~ 2030)" title="2027년 기준선, 이후 해마다 20%" desc="첫해(2027년)는 운영 안정기로 두어 대안 시간표를 적용하고 그 실적을 성과 기준선으로 삼음. 2028년부터 확대 지표를 전년 대비 20%씩 늘림" />
      <Reveal>
        <div className="card-surface p-5 md:p-8">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
            {[100, 120, 144, 173].map((v) => (
              <g key={v}>
                <line x1={pad} x2={W - pad} y1={y(v)} y2={y(v)} stroke="#e3dacd" strokeDasharray="3 5" />
                <text x={W - pad + 6} y={y(v) + 4} fontSize={11} fill="#6b625b">{v}</text>
              </g>
            ))}
            <motion.path d={`${d} L ${x(4)} ${H - 30} L ${x(1)} ${H - 30} Z`} fill="#2F78A814" initial={{opacity: 0}} whileInView={{opacity: 1}} viewport={{once: true}} transition={{delay: 1.2}} />
            <motion.path d={d} fill="none" stroke="#2F78A8" strokeWidth={3} strokeLinecap="round" initial={{pathLength: 0}} whileInView={{pathLength: 1}} viewport={{once: true}} transition={{duration: 1.6, ease: 'easeInOut'}} />
            {ROADMAP.map((r, i) => (
              <g key={r.year} onClick={() => setSel(i)} className="cursor-pointer">
                <motion.circle cx={x(i)} cy={r.index ? y(r.index) : H - 30} r={sel === i ? 11 : 8} fill={r.index ? '#2F78A8' : '#fff'} stroke="#2F78A8" strokeWidth={3}
                  initial={{scale: 0}} whileInView={{scale: 1}} viewport={{once: true}} transition={{delay: 0.3 + i * 0.25, type: 'spring'}} whileHover={{scale: 1.4}} />
                <text x={x(i)} y={H - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill="#231F1E">{r.year}</text>
              </g>
            ))}
          </svg>
          <p className="text-xs text-muted">2027년 실적 = 100으로 둔 확대 지표 지수(전년 대비 20% 가정). 실제 기준선 · 증가율 · 지표는 발주기관과 협의하여 확정</p>
        </div>
      </Reveal>
      <div className="mt-6 grid gap-3 md:grid-cols-5">
        {ROADMAP.map((r, i) => (
          <motion.button key={r.year} onClick={() => setSel(i)} whileHover={{y: -6}} animate={{scale: sel === i ? 1.03 : 1}}
            className={`rounded-2xl border p-4 text-left ${sel === i ? 'border-o1 bg-o1 text-white' : 'border-line bg-paper'}`}>
            <p className="text-xs opacity-70">{r.year}</p>
            <p className="mt-1 text-lg font-bold">{r.stage}</p>
            <p className="text-xs opacity-80">{r.sub}</p>
            <AnimatePresence>
              {sel === i && (
                <motion.p initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}} className="mt-3 overflow-hidden text-[13px] leading-relaxed">
                  {r.body}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

/* ---------- 유지 지표 ---------- */
function Kpis() {
  return (
    <section className="section py-20">
      <SectionHead num="10" eyebrow="표 Ⅴ-10 성과 지표(제안)" title="유지 지표는 시범운영 수준 이상으로" desc="확대 지표(강사 프로그램 회차 · 연인원 · 회원 수 · 다감체득 수료자)는 2027년 실적 기준 전년 대비 20%, 유지 지표는 아래 기준 이상" />
      <div className="grid gap-5 md:grid-cols-3">
        {KEEP_KPIS.map((k, i) => (
          <Reveal key={k.label} delay={i * 0.1}>
            <div className="card-surface p-6">
              <p className="text-sm text-muted">{k.label}</p>
              <div className="mt-3 flex items-baseline gap-2">
                <CountUp value={k.actual} decimals={k.unit === '점' ? 2 : 1} suffix={k.unit} className="text-4xl font-bold" />
                <span className="text-sm text-muted">시범운영</span>
              </div>
              <div className="relative mt-5 h-3 rounded-full bg-line">
                <motion.div className="h-full rounded-full bg-o4" initial={{width: 0}} whileInView={{width: `${(k.actual / k.max) * 100}%`}} viewport={{once: true}} transition={{duration: 1.3, ease: 'easeOut'}} />
                <div className="absolute -top-1.5 h-6 w-0.5 bg-ink" style={{left: `${(k.target / k.max) * 100}%`}} />
              </div>
              <p className="mt-2 text-xs text-muted">검은 선 = 기준 {k.target}{k.unit} 이상</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
