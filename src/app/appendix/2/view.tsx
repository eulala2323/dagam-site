'use client';

import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {Pause, Play, RotateCcw} from 'lucide-react';
import {CRISIS, SPACES, SPACE_TYPES, VISION, WALK_ROUTE, type Space} from '@/data/appendix';
import {AppendixShell} from '@/components/appendix-shell';
import {Lightbox, Modal, Reveal, SectionHead} from '@/components/ui';
import {FlipSpaceCard, SpaceDetail} from '@/components/space-card';

export function Appendix2() {
  const [open, setOpen] = useState<Space | null>(null);
  return (
    <AppendixShell n={2} lead="다감의 웰컴존, 8개 감각 공간과 외부 정원을 본운영 기간 동안 일정한 기준으로 관리 · 운영하기 위한 공간 운영 기준과 절차. 다감은 다시가는 캠퍼스 별관 1층과 외부 정원에 조성된 웰니스 학습라운지(2026. 11. 9. 개관)">
      <Vision />
      <FloorPlan onPick={setOpen} />
      <Cards onPick={setOpen} />
      <Types />
      <Photos />
      <Crisis />
      <Modal open={!!open} onClose={() => setOpen(null)} accent={open?.color} wide>
        {open && <SpaceDetail space={open} />}
      </Modal>
    </AppendixShell>
  );
}

function Vision() {
  return (
    <section className="section py-20">
      <SectionHead num="01" eyebrow="부표 2-2 다감 비전체계 요약" title="오감을 넘어 다감으로" desc="연간 운영계획 · 시즌 콘셉트와 성과 지표는 이 체계를 바탕으로 수립함" />
      <div className="flex flex-col items-center gap-2">
        {VISION.map((v, i) => (
          <motion.div
            key={v.k}
            initial={{opacity: 0, scaleX: 0.3}}
            whileInView={{opacity: 1, scaleX: 1}}
            viewport={{once: true}}
            transition={{delay: i * 0.12, type: 'spring', stiffness: 120, damping: 16}}
            whileHover={{scale: 1.03}}
            className="flex w-full flex-col items-center justify-center gap-1 rounded-2xl px-6 py-4 text-center"
            style={{maxWidth: `${50 + i * 10}%`, minWidth: 'min(100%, 320px)', background: i === 0 ? '#231F1E' : `hsl(${28 + i * 4} 35% ${92 - i * 3}%)`, color: i === 0 ? '#f5f0e8' : undefined}}
          >
            <span className="text-xs font-semibold opacity-70">{v.k}</span>
            {i === 0 ? (
              <span className="text-xl font-bold leading-snug md:text-2xl">
                {v.v.split(', ').map((line, j, arr) => <span key={j} className="block">{line}{j < arr.length - 1 ? ',' : ''}</span>)}
              </span>
            ) : (
              <span className="text-[15px] md:text-base">{v.v}</span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 평면도 ---------- */
type Zone = {id: string; label: string; x: number; y: number; w: number; h: number; color: string; space?: string};
const ZONES: Zone[] = [
  {id: 'salon-shared', label: '공유살롱', x: 570, y: 330, w: 215, h: 250, color: '#B3533F', space: 'shared'},
  {id: 'salon-imm', label: '몰입살롱', x: 790, y: 330, w: 210, h: 250, color: '#556E45', space: 'immersive'},
  {id: 'welcome', label: '웰컴존', x: 640, y: 800, w: 200, h: 110, color: '#231F1E'},
  {id: 'stage', label: '다감스테이지', x: 640, y: 1040, w: 190, h: 390, color: '#47707F', space: 'stage'},
  {id: 'library', label: '라이브러리', x: 850, y: 1060, w: 120, h: 260, color: '#556E45', space: 'library'},
  {id: 'sound', label: '사운드', x: 850, y: 1335, w: 140, h: 110, color: '#6B4E3D', space: 'sound'},
  {id: 'cafe', label: '다감카페', x: 210, y: 1290, w: 330, h: 250, color: '#6B4E3D', space: 'cafe'},
  {id: 'table', label: '다감테이블', x: 720, y: 1540, w: 250, h: 90, color: '#B3533F', space: 'table'},
  {id: 'garden', label: '다감가든', x: -300, y: 1080, w: 280, h: 520, color: '#3A6E2C', space: 'garden'},
];
const POINTS: Record<string, [number, number]> = {
  welcome: [740, 855], cafe: [375, 1415], stage: [735, 1235], table: [845, 1585], sound: [920, 1390], library: [910, 1190], salon: [785, 455], garden: [-160, 1340], welcome2: [740, 855],
};

function FloorPlan({onPick}: {onPick: (s: Space) => void}) {
  const [step, setStep] = useState(-1);
  const [play, setPlay] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setStep((s) => {
      if (s >= WALK_ROUTE.length - 1) { setPlay(false); return s; }
      return s + 1;
    }), 1500);
    return () => clearInterval(t);
  }, [play]);
  const pts = WALK_ROUTE.slice(0, Math.max(step + 1, 0)).map((r) => POINTS[r.id]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');
  const cur = step >= 0 ? WALK_ROUTE[step] : null;
  return (
    <section className="section py-20">
      <SectionHead num="02" eyebrow="부그림 2-3 · 2-5 공간 배치도와 걷는 산책 동선" title="지상 1층, 벽 없이 열린 라운지" desc="공간을 누르면 공간 카드가, ‘동선 재생’을 누르면 걷는 산책 30분(함께 걷기 20분 + 자율 10분)의 순서가 그려집니다. 도면을 단순화한 그림으로 실제 축척과 다름" />
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="card-surface relative overflow-hidden p-4">
          <svg viewBox="-330 0 1400 1790" className="mx-auto h-[640px] w-full" role="img" aria-label="다감 지상1층 공간 배치도">
            <defs>
              <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="14" stroke="#cfc4b4" strokeWidth="3" />
              </pattern>
            </defs>
            <motion.polygon points="290,40 1030,40 1030,1730 40,1730" fill="#fbf8f3" stroke="#231F1E" strokeWidth={10}
              initial={{pathLength: 0}} whileInView={{pathLength: 1}} viewport={{once: true}} transition={{duration: 1.6}} />
            <rect x={300} y={60} width={160} height={250} fill="url(#hatch)" />
            <text x={380} y={195} textAnchor="middle" fontSize={30} fill="#6b625b">운영사무실</text>
            <rect x={230} y={330} width={230} height={380} fill="url(#hatch)" />
            <text x={345} y={530} textAnchor="middle" fontSize={30} fill="#6b625b">화장실 · EV</text>
            <circle cx={310} cy={1060} r={120} fill="url(#hatch)" />
            <text x={310} y={1070} textAnchor="middle" fontSize={28} fill="#6b625b">원형계단</text>
            <rect x={220} y={770} width={130} height={120} fill="#e3dacd" />
            <text x={285} y={840} textAnchor="middle" fontSize={26} fill="#6b625b">방풍실</text>
            <text x={60} y={840} fontSize={30} fontWeight={700} fill="#231F1E">주출입구 ▶</text>
            <text x={-160} y={1050} textAnchor="middle" fontSize={26} fill="#6b625b">건물 밖</text>
            {ZONES.map((z, i) => {
              const sp = SPACES.find((s) => s.id === z.space);
              const active = hover === z.id || (cur && (cur.id === z.space || cur.id === z.id || (cur.id === 'salon' && z.id.startsWith('salon')) || (cur.id === 'welcome2' && z.id === 'welcome')));
              return (
                <motion.g key={z.id} className="cursor-pointer" onClick={() => sp && onPick(sp)} onHoverStart={() => setHover(z.id)} onHoverEnd={() => setHover(null)}
                  initial={{opacity: 0, scale: 0.6}} whileInView={{opacity: 1, scale: 1}} viewport={{once: true}} transition={{delay: 0.4 + i * 0.08, type: 'spring'}}
                  style={{transformOrigin: `${z.x + z.w / 2}px ${z.y + z.h / 2}px`, transformBox: 'view-box'}}>
                  <motion.rect x={z.x} y={z.y} width={z.w} height={z.h} rx={z.id === 'garden' ? 120 : 26} fill={z.color}
                    animate={{fillOpacity: active ? 1 : 0.85, scale: active ? 1.05 : 1}} style={{transformOrigin: `${z.x + z.w / 2}px ${z.y + z.h / 2}px`, transformBox: 'view-box'}} />
                  <text x={z.x + z.w / 2} y={z.y + z.h / 2 + 12} textAnchor="middle" fontSize={z.w < 150 ? 28 : 36} fontWeight={700} fill="#fff" style={{pointerEvents: 'none'}}>
                    {z.label}
                  </text>
                </motion.g>
              );
            })}
            {pts.length > 1 && (
              <motion.path key={step} d={d} fill="none" stroke="#B5432C" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 18"
                initial={{pathLength: 0.85}} animate={{pathLength: 1}} transition={{duration: 0.5}} />
            )}
            {WALK_ROUTE.slice(0, step + 1).map((r, i) => i < 8 && (
              <g key={r.id}>
                <circle cx={POINTS[r.id][0]} cy={POINTS[r.id][1] - 70} r={30} fill="#B5432C" />
                <text x={POINTS[r.id][0]} y={POINTS[r.id][1] - 60} textAnchor="middle" fontSize={30} fontWeight={800} fill="#fff">{i + 1}</text>
              </g>
            ))}
            {step >= 0 && (
              <motion.circle r={26} fill="#fff" stroke="#B5432C" strokeWidth={10} animate={{cx: POINTS[WALK_ROUTE[step].id][0], cy: POINTS[WALK_ROUTE[step].id][1]}} transition={{type: 'spring', stiffness: 60, damping: 14}} />
            )}
          </svg>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <button onClick={() => { if (step >= WALK_ROUTE.length - 1) setStep(-1); setPlay((p) => !p); }} className="inline-flex items-center gap-2 rounded-full bg-o2 px-5 py-3 font-semibold text-white">
              {play ? <Pause size={16} /> : <Play size={16} />} {play ? '멈춤' : '동선 재생'}
            </button>
            <button onClick={() => { setStep(-1); setPlay(false); }} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-3 text-sm"><RotateCcw size={14} /> 처음으로</button>
          </div>
          <ol className="space-y-2">
            {WALK_ROUTE.map((r, i) => (
              <motion.li key={r.id} onClick={() => { setStep(i); setPlay(false); }} animate={{opacity: step === -1 || i <= step ? 1 : 0.4, x: i === step ? 8 : 0}}
                className={`flex cursor-pointer gap-3 rounded-2xl border p-3 ${i === step ? 'border-o2 bg-paper shadow' : 'border-transparent'}`}>
                <span className="grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold" style={{background: i <= step ? '#B5432C' : '#e3dacd', color: i <= step ? '#fff' : '#231f1e'}}>{i + 1}</span>
                <span>
                  <span className="font-semibold">{r.name}</span>
                  <span className="block text-[13px] text-muted">{r.body}</span>
                </span>
              </motion.li>
            ))}
          </ol>
          <p className="text-xs text-muted">진행 중인 공간은 안으로 들어가지 않고 출입구에서 낮은 목소리로 소개함</p>
        </div>
      </div>
    </section>
  );
}

function Cards({onPick}: {onPick: (s: Space) => void}) {
  return (
    <section className="section py-20">
      <SectionHead num="03" eyebrow="부표 2-6 공간별 중심 감각과 역할 · 부록 3 공간소개 8종" title="여덟 공간, 여덟 감각" desc="공간마다 중심 감각이 있으며, 시즌이 바뀌어도 중심 감각은 유지하고 소재 · 기기 · 큐레이션만 교체함. 카드를 누르면 뒤집히고, 이름을 누르면 상세가 열립니다" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {SPACES.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.05} y={50}>
            <FlipSpaceCard space={s} />
            <button onClick={() => onPick(s)} className="mt-2 w-full text-left">
              <span className="block text-sm font-bold hover:underline">{s.name}</span>
              <span className="text-xs text-muted">{s.sense}</span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Types() {
  const colors = ['#231F1E', '#2F78A8', '#B5432C', '#3A6E2C'];
  return (
    <section className="section py-20">
      <SectionHead num="04" eyebrow="부표 2-8 공간 이용 유형" title="네 가지 이용 유형" desc="유형에 따라 예약 여부, 진행 인력, 운영 중 관리 방식이 달라짐. 프로그램이 없는 시간대는 상시 이용 시간으로 운영하고 라운지 체류도 이용 실적으로 기록함" />
      <div className="grid gap-4 md:grid-cols-4">
        {SPACE_TYPES.map((t, i) => (
          <Reveal key={t.type} delay={i * 0.08}>
            <motion.div whileHover={{y: -10}} className="group relative h-full overflow-hidden rounded-xl border border-line bg-paper p-6">
              <motion.span className="absolute -right-10 -top-10 size-32 rounded-full opacity-15 transition-transform duration-500 group-hover:scale-[3]" style={{background: colors[i]}} />
              <p className="relative text-xl font-bold" style={{color: colors[i]}}>{t.type}</p>
              <p className="relative mt-3 font-semibold">{t.spaces}</p>
              <p className="relative mt-3 text-[14px] text-muted">{t.how}</p>
              <p className="relative mt-3 text-[13px]">👤 {t.staff}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Photos() {
  const [z, setZ] = useState<string | null>(null);
  const photos = [
    {src: '/img/styling.webp', cap: '공간 스타일링(왼쪽 위부터 몰입살롱 · 다감카페 · 다감테이블 · 다감스테이지)'},
    {src: '/img/garden.webp', cap: '다감가든(외부 정원 · 체험 테이블 · 온실 식물)'},
  ];
  return (
    <section className="section py-20">
      <SectionHead num="05" eyebrow="부그림 2-4 · 2-10" title="공간 스타일링" desc="사진을 누르면 크게 볼 수 있습니다" />
      <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
        {photos.map((p) => (
          <motion.button key={p.src} layoutId={p.src} onClick={() => setZ(p.src)} whileHover={{scale: 1.02}} className="overflow-hidden rounded-xl">
            <motion.img src={p.src} alt={p.cap} className="h-72 w-full object-cover md:h-96" whileHover={{scale: 1.08}} transition={{duration: 0.8}} />
          </motion.button>
        ))}
      </div>
      <Lightbox src={z} caption={photos.find((p) => p.src === z)?.cap} onClose={() => setZ(null)} />
    </section>
  );
}

function Crisis() {
  const [i, setI] = useState(0);
  return (
    <section className="section py-20">
      <SectionHead num="06" eyebrow="부그림 2-11 · 부표 2-36 위기 대응 6단계" title="발견에서 기록까지" desc="단계를 눌러 내용을 확인하세요" />
      <div className="flex flex-wrap gap-1 md:flex-nowrap">
        {CRISIS.map((c, k) => (
          <motion.button key={c.s} onClick={() => setI(k)} whileHover={{y: -4}} whileTap={{scale: 0.95}}
            className="relative flex-1 py-5 text-center font-bold"
            style={{clipPath: 'polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%, 12% 50%)', background: k <= i ? `hsl(${8 + k * 2} 60% ${40 - k * 3}%)` : '#e3dacd', color: k <= i ? '#fff' : '#231F1E', minWidth: 110}}
            animate={{scale: k === i ? 1.06 : 1}}>
            <span className="block text-xs opacity-75">{k + 1}</span>{c.s}
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{opacity: 0, y: 14}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="card-surface mt-6 p-6 text-lg">
          <b>{i + 1}. {CRISIS[i].s}</b> — {CRISIS[i].b}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
