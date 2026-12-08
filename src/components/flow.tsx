'use client';

import {motion} from 'motion/react';
import type {OperationOption} from '@/data/operation';

/** 진흥원 → 중간 주체 → 이용자 흐름도. 화살표 위로 돈 · 서비스 점이 계속 흘러감 */
export function FlowDiagram({opt, color}: {opt: OperationOption; color: string}) {
  const cols = [opt.flow.left, opt.flow.mid, opt.flow.right];
  return (
    <div className="relative">
      <svg viewBox="0 0 900 120" className="w-full" aria-hidden>
        {[0, 1].map((i) => {
          const x1 = 150 + i * 300 + 105, x2 = 150 + (i + 1) * 300 - 105;
          const d = `M ${x1} 60 C ${x1 + 40} 20, ${x2 - 40} 20, ${x2} 60`;
          return (
            <g key={i}>
              <motion.path d={d} fill="none" stroke={color} strokeWidth={2} strokeOpacity={0.35}
                initial={{pathLength: 0}} animate={{pathLength: 1}} transition={{delay: 0.4 + i * 0.3, duration: 0.8}} />
              <path d={d} fill="none" stroke={color} strokeWidth={2} className="flow-dash" />
              {[0, 1, 2].map((k) => (
                <circle key={k} r={5} fill={color}>
                  <animateMotion dur="2.4s" begin={`${k * 0.8}s`} repeatCount="indefinite" path={d} />
                </circle>
              ))}
              <path d={`M ${x2 - 8} 52 L ${x2} 60 L ${x2 - 10} 64`} fill="none" stroke={color} strokeWidth={2} />
            </g>
          );
        })}
        {opt.flow.nodes.map((n, i) => (
          <motion.g key={n} initial={{scale: 0, opacity: 0}} animate={{scale: 1, opacity: 1}} transition={{delay: 0.1 + i * 0.2, type: 'spring', stiffness: 220, damping: 14}} style={{transformOrigin: `${150 + i * 300}px 60px`}}>
            <rect x={150 + i * 300 - 105} y={30} width={210} height={60} rx={30} fill={i === 1 ? color : '#fff'} stroke={color} strokeWidth={2} />
            <text x={150 + i * 300} y={66} textAnchor="middle" fontSize={i === 1 && n.length > 12 ? 13 : 15} fontWeight={700} fill={i === 1 ? '#fff' : '#231F1E'}>
              {n.length > 16 ? n.slice(0, 15) + '…' : n}
            </text>
          </motion.g>
        ))}
      </svg>
      <div className="grid grid-cols-3 gap-3 text-[13px] leading-snug">
        {cols.map((c, i) => (
          <motion.ul key={i} className="space-y-1 rounded-2xl bg-cream p-3" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.7 + i * 0.15}}>
            {c.map((t) => <li key={t}>· {t}</li>)}
          </motion.ul>
        ))}
      </div>
    </div>
  );
}
