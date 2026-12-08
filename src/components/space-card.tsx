'use client';

import {motion} from 'motion/react';
import {useState} from 'react';
import {RotateCw} from 'lucide-react';
import type {Space} from '@/data/appendix';

/** 공간소개 카드(앞면 · 뒷면)를 눌러서 3D로 뒤집어 보는 카드 */
export function FlipSpaceCard({space, className}: {space: Space; className?: string}) {
  const [flip, setFlip] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        setFlip((f) => !f);
      }}
      className={`group relative block aspect-[434/1018] w-full [perspective:1400px] ${className ?? ''}`}
      aria-label={`${space.name} 공간소개 카드 뒤집기`}
    >
      <motion.div
        className="relative size-full [transform-style:preserve-3d]"
        animate={{rotateY: flip ? 180 : 0}}
        transition={{type: 'spring', stiffness: 120, damping: 16}}
      >
        <img src={`/img/space/${space.id}-card.webp`} alt={`${space.name} 공간소개 앞면`} className="absolute inset-0 size-full rounded-xl object-cover shadow-xl [backface-visibility:hidden]" />
        <img src={`/img/space/${space.id}-back.webp`} alt={`${space.name} 공간소개 뒷면`} className="absolute inset-0 size-full rounded-xl object-cover shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]" />
      </motion.div>
      <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-xs text-cream opacity-80 transition group-hover:opacity-100">
        <RotateCw size={12} /> 뒤집기
      </span>
    </button>
  );
}

export function SpaceDetail({space}: {space: Space}) {
  return (
    <div className="grid gap-8 p-6 md:grid-cols-[220px_1fr] md:p-10">
      <FlipSpaceCard space={space} />
      <div>
        <p className="eyebrow">{space.where}</p>
        <h3 className="mt-2 text-3xl font-bold">{space.name}</h3>
        <p className="mt-1 text-lg" style={{color: space.color}}>{space.sense}</p>
        <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
          <div><dt className="text-xs font-semibold text-muted">공간의 역할</dt><dd>{space.role}</dd></div>
          <div><dt className="text-xs font-semibold text-muted">연결 모듈 · 주요 프로그램</dt><dd>{space.modules}</dd></div>
          <div><dt className="text-xs font-semibold text-muted">이용 유형</dt><dd>{space.type}</dd></div>
          {space.quote && <div><dt className="text-xs font-semibold text-muted">공간 카드의 한 문장</dt><dd className="italic">{space.quote}</dd></div>}
          {space.practice && <div><dt className="text-xs font-semibold text-muted">나의 감각 실천(예)</dt><dd>{space.practice}</dd></div>}
        </dl>
      </div>
    </div>
  );
}
