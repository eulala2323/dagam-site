export const RESULT_KPIS = [
  { label: "운영 회차", value: 453, suffix: "회", note: "4주, 다감탐색은 공간별 타임" },
  { label: "예약 승인", value: 1089, suffix: "명", note: "신청 1,125명 · 정원 대비 57%" },
  { label: "체크인 응답", value: 627, suffix: "건", note: "체크아웃 536건 · 전후 연결 364건" },
  { label: "4영역 상승", value: 76, suffix: "%", note: "평균 3.40 → 4.13" },
  { label: "재방문 의향 긍정", value: 91.7, suffix: "%", note: "평균 4.63점", decimals: 1 },
  { label: "추천 의향 긍정", value: 90.1, suffix: "%", note: "평균 4.60점", decimals: 1 },
];

export const WEEKLY = [
  { week: "1주", count: 116 },
  { week: "2주", count: 119 },
  { week: "3주", count: 119 },
  { week: "4주", count: 100 },
];

export const BEFORE_AFTER = [
  { area: "몸", before: 3.27, after: 4.11, up: 65.1 },
  { area: "마음", before: 3.42, after: 4.28, up: 62.6 },
  { area: "관계", before: 3.38, after: 3.97, up: 47.0 },
  { area: "생각", before: 3.54, after: 4.17, up: 52.7 },
];

export const SATISFACTION = [
  { group: "이용과 운영", q: "오늘 참여한 프로그램에 전반적으로 만족한다", pos: 88, avg: 4.57 },
  { group: "이용과 운영", q: "이용 방법과 참여 절차가 이해하기 쉬웠다", pos: 88, avg: 4.55 },
  { group: "이용과 운영", q: "도움이 필요할 때 직원에게 쉽게 도움을 받을 수 있었다", pos: 94, avg: 4.71 },
  { group: "감각 경험", q: "프로그램 내용과 공간 분위기가 잘 어울렸다", pos: 87, avg: 4.52 },
  { group: "감각 경험", q: "평소 잘 느끼지 못하던 감각에 주의를 기울이게 되었다", pos: 86, avg: 4.46 },
  { group: "감각 경험", q: "내 몸과 마음 상태를 스스로 살펴볼 수 있었다", pos: 84, avg: 4.39 },
  { group: "감각 경험", q: "오늘 경험한 것 중 일상에서 해 보고 싶은 것이 생겼다", pos: 87, avg: 4.49 },
  { group: "공간", q: "밝기 · 온도 · 소리 등 실내 환경이 편안했다", pos: 84, avg: 4.38 },
  { group: "공간", q: "색채 · 재료 · 가구와 공간 디자인이 조화로웠다", pos: 90, avg: 4.52 },
  { group: "공간", q: "일반 쉼터와 다른 다감만의 분위기가 있었다", pos: 89, avg: 4.53 },
];

export const BOOKINGS = [
  { module: "다감산책", name: "맛보는 산책", cap: 100, ok: 70 },
  { module: "다감산책", name: "걷는 산책", cap: 648, ok: 186 },
  { module: "다감탐색", name: "웰 슬립 · 다감스테이지", cap: 202, ok: 187 },
  { module: "다감탐색", name: "LP 청음 · 다감사운드", cap: 453, ok: 236 },
  { module: "다감탐색", name: "사운드 오아시스 VR · 몰입살롱", cap: 127, ok: 112 },
  { module: "다감몰입", name: "오페라인문학", cap: 56, ok: 39 },
  { module: "다감몰입", name: "한국차 티클래스", cap: 36, ok: 26 },
  { module: "다감몰입", name: "향기로 깨우는 감각", cap: 32, ok: 24 },
  { module: "다감몰입", name: "사이의 식탁", cap: 30, ok: 26 },
  { module: "다감몰입", name: "다감 북토크", cap: 30, ok: 18 },
  { module: "다감몰입", name: "명상요가", cap: 24, ok: 15 },
  { module: "다감몰입", name: "제철 티클래스", cap: 18, ok: 13 },
  { module: "다감몰입", name: "책상 위 가드닝", cap: 12, ok: 9 },
  { module: "다감몰입", name: "힐링 가드닝(신규)", cap: 12, ok: 12 },
  { module: "명사세미나", name: "한소원(11. 26.)", cap: 35, ok: 24 },
  { module: "명사세미나", name: "김동주(12. 1.)", cap: 35, ok: 30 },
  { module: "명사세미나", name: "이인아(12. 2.)", cap: 35, ok: 33 },
  { module: "명사세미나", name: "박건우(12. 3.)", cap: 35, ok: 29 },
];

export const AGES = [
  { age: "20대 이하", n: 21 },
  { age: "30대", n: 36 },
  { age: "40대", n: 74 },
  { age: "50대", n: 86 },
  { age: "60대", n: 45 },
  { age: "70대 이상", n: 17 },
];

export const RETURN_RATE = [
  { week: "1주", rate: 22 },
  { week: "2주", rate: 36 },
  { week: "3주", rate: 44 },
];

export const WANT_MORE = [
  { name: "다감몰입", pct: 58 },
  { name: "명사세미나", pct: 47 },
  { name: "다감탐색", pct: 40 },
  { name: "다감산책", pct: 36 },
];

export const MEMORABLE = [
  { name: "다감카페 · 차", n: 39, quote: "웰컴티, 처음 와서부터 부드럽게 몸을 깨우는 느낌", color: "#B5432C" },
  { name: "다감사운드 · LP 청음", n: 28, quote: "LP 음악 오랜만에 듣고 집중할 수 있었습니다. 음악감상실 같았습니다", color: "#6B4E3D" },
  { name: "다감가든 · 향", n: 18, quote: "가든에 들어갔을 때 허브향기가 진하게 감돌았고 따뜻한 느낌이 들었다", color: "#3A6E2C" },
  { name: "창밖 풍경 · 쉬는 자리", n: 16, quote: "통유리창 너머 낙성대공원 단풍이 아름다웠습니다", color: "#8F6410" },
  { name: "다감스테이지 · 수면", n: 16, quote: "웰슬립.. 조용. 몸이 편함", color: "#2F78A8" },
  { name: "강연 · 클래스 · 요가", n: 15, quote: "교수님이 마지막 불러주신 가곡, 눈물났어요", color: "#8A5A9E" },
  { name: "몰입살롱 · 사운드 오아시스", n: 10, quote: "아늑하고 혼자 즐길 수 있는 공간이라서 좋습니다", color: "#47707F" },
  { name: "흙 · 식물 만지기", n: 4, quote: "분갈이할 때 흙을 만져본 게 오랜만인데 너무 좋았어요", color: "#556E45" },
];

export const ISSUES = [
  { name: "소리 섞임 · 공간 분리", n: 45, fix: "강의 · 요가와 청음 · 수면 회차 시간 분리 · 의자 다리 소음 방지 패드 · 이동식 파티션 검토" },
  { name: "냄새 · 환기 · 온도 · 빛", n: 19, fix: "운영 전후 환기 시간 고정 · 실내 온도 매일 기록 · 몰입살롱 영상 뒤 조명 조정" },
  { name: "기기 · 비품 조작과 관리", n: 17, fix: "조작 순서 그림 안내 · LP · 헤드셋 관리 주기 · 기기 착용 전 안내와 중단 기준" },
  { name: "예약 없이 · 더 오래 이용 요청", n: 15, fix: "빈 시간대 상시 이용(대안 시간표) · 공간별 사용법 비치 · 웰컴존 안내" },
  { name: "예약번호 입력 · 확인 절차", n: 14, fix: "전화번호 뒷자리 조회 · 직원 대리 조회 · 확인 문자에 예약번호 크게 표시" },
  { name: "의자 소음 · 좌석 배치", n: 13, fix: "의자 소음 방지 패드 · 마주 보는 좌석 배치" },
  { name: "프로그램 시간 · 안내", n: 11, fix: "상품 페이지 · 문자 · 현장 안내 시간 통일 · 강사 진행안 · 준비물 사전 공유" },
  { name: "프로그램 다양화 · 내용 보강", n: 8, fix: "분기 테마 「계절과 떼루아」로 프로그램 교체" },
  { name: "입구 · 길 찾기", n: 5, fix: "입구 운영시간 · 안내 게시물 보강" },
  { name: "편의 · 식음(물 · 담요 · 다과)", n: 5, fix: "웰컴존 편의 물품 비치" },
];

export const SEMINARS = [
  { date: "11. 26.(목) 19:00", who: "한소원 교수", topic: "느끼는 마음은 나이 들지 않는다" },
  { date: "12. 1.(화) 14:00", who: "김동주 교수", topic: "자는 동안 결정되는 삶" },
  { date: "12. 2.(수) 10:30", who: "이인아 교수", topic: "세상의 맛과 향이 내 것이 되는 순간" },
  { date: "12. 3.(목) 15:00", who: "박건우 교수", topic: "휴먼터치 : 기술 시대, 몸과 마음을 함께 돌본다는 것" },
];
