# 다감 — 부록 · 운영형태 발표 사이트

웰니스 학습라운지 다감 본운영 매뉴얼(부록 1 ~ 5)과 운영형태 1 ~ 4안을 발표용 인터랙티브 사이트로 정리한 것.

- 배포: https://dagam-site.vercel.app (main에 푸시하면 Vercel이 자동 배포)
- 스택: Next.js 16 · React 19 · Astryx(Meta 디자인 시스템) · Motion · Recharts · Tailwind
- 발표: 키보드 ← → 로 화면 이동, F 전체화면

## 구조
- `src/app/page.tsx` 메인(8개 감각 공간 궤도, 확대 전환 입구 카드)
- `src/app/operation` 운영형태 1 ~ 4안
- `src/app/appendix` 부록 목록, `appendix/1` ~ `appendix/5` 각 부록
- `src/data/*.ts` 보고서에서 옮긴 내용(문구 · 수치 수정은 여기서)

## 로컬 실행
npm install && npm run dev
