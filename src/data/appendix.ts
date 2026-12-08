export const APPENDICES = [
  { n: 1, title: "교육과정 · 운영모델 가이드", desc: "학습 4단계와 4개 모듈, 1회 방문 흐름, 운영조직과 협업체계", color: "#2F78A8", art: "/img/space/stage-art.webp", stats: ["부표 66개", "4개 모듈", "7단계 여정"] },
  { n: 2, title: "공간 운영매뉴얼", desc: "웰컴존과 8개 감각 공간, 동선, 공간별 운영 기준과 위기 대응", color: "#3A6E2C", art: "/img/space/garden-art.webp", stats: ["8개 공간", "9단계 동선", "위기 대응 6단계"] },
  { n: 3, title: "제작물", desc: "여정을 따라 손에 쥐어지는 안내물의 구성 · 사양 · 배포 기준", color: "#B5432C", art: "/img/space/shared-art.webp", stats: ["안내물 5종", "공간소개 8종", "감각 스티커 5종"] },
  { n: 4, title: "현장 응대 시나리오", desc: "맞이 · 안내 · 배웅 대본과 상황별 응대", color: "#6B4E3D", art: "/img/space/sound-art.webp", stats: ["공통 응대", "산책 도슨트", "상황별 11종"] },
  { n: 5, title: "시범운영 결과자료", desc: "2026. 11. 9. ~ 12. 5. 운영 값, 참여 현황, 만족도 조사", color: "#8F6410", art: "/img/space/cafe-art.webp", stats: ["453회 운영", "1,089명 승인", "체크인 627건"] },
] as const;

export const LEARNING_STEPS = [
  { step: "감각 깨우기", q: "지금 내 몸은 어떻지?", out: "오늘의 상태 확인(체크인 · 감각 열기)" },
  { step: "감각 경험하기", q: "무엇이 느껴지지?", out: "몸에 남은 감각" },
  { step: "감각 돌아보기", q: "무엇이었고, 무슨 뜻이지?", out: "나만의 감각 언어" },
  { step: "감각 실천하기", q: "일상에서 무엇을 해 볼까?", out: "감각일지 · 실천 선언문" },
];

export const MODULES = [
  { t: "TARGET 1", name: "다감산책", verb: "깨우기", goal: "다감을 둘러보며 무뎌진 감각 하나를 깨움", who: "처음 다감을 찾는 시민", out: "감각 체크 · 감각 한 줄", color: "#2F78A8", record: "체크" },
  { t: "TARGET 2", name: "다감탐색", verb: "탐색하기", goal: "내 감각의 반응을 알아차리고 자신의 말로 표현함", who: "다감산책 경험자, 특정 감각에 관심 있는 시민", out: "감각 연상 · 감각 표현(글 · 그림)", color: "#3A6E2C", record: "연상 · 표현" },
  { t: "TARGET 3", name: "다감몰입", verb: "몰입하기", goal: "오늘 느낀 감각을 자신만의 언어로 다시 정의함", who: "한 감각을 깊이 경험하고 싶은 시민", out: "감각 머물기 · 나의 감각 사전", color: "#B5432C", record: "감각 언어" },
  { t: "TARGET 4", name: "다감체득", verb: "체화하기", goal: "자신의 감각을 꾸준히 돌보고 일상에서 실천함", who: "앞 모듈을 경험하고 꾸준한 참여를 원하는 시민", out: "감각일지 · 다감 건강 실천 선언문", color: "#6B4E3D", record: "일지 · 선언", note: "본운영부터 운영" },
];

export const VISIT_FLOW = [
  { n: 1, name: "체크인", body: "방문 확인(처음 · 재방문), 예약 확인(이름 · 연락처), 개인정보 · 초상권 동의, 들어올 때의 4영역 상태 표시", who: "데스크 담당" },
  { n: 2, name: "서류홀더 지급", body: "프로그램에 맞는 여정가이드에 이름 · 예약 시간을 적어 서류홀더에 담아 지급", who: "데스크 담당" },
  { n: 3, name: "프로그램", body: "모듈별 진행 순서에 따름", who: "진행자" },
  { n: 4, name: "감각 기록", body: "여정가이드 뒷면 작성, 감각 스티커 활용", who: "진행자" },
  { n: 5, name: "체크아웃", body: "프로그램 만족도, 다음 여정(재방문 · 추천 의향, 희망 프로그램), 나갈 때의 4영역 상태 표시", who: "데스크 담당" },
  { n: 6, name: "안내", body: "다른 공간 자율 관람(10분 내외), 다음 프로그램 예약 안내", who: "데스크 담당" },
  { n: 7, name: "기록", body: "결과물 사진(동의자만), 운영일지 인원 기록, 서류 잠금 보관", who: "데스크 담당" },
];

export const ORG = {
  head: { role: "운영책임자", body: "운영 총괄, 발주기관 협의 · 보고, 인력 · 예산 관리, 위기 상황 최종 판단" },
  main: [
    { role: "현장 매니저", body: "웰컴존 데스크 총괄, 현장 지휘, 개관 · 마감, 예약 · 행정 · 안내 문자, 안전 · 민원 1차 대응, 운영일지" },
    { role: "프로그램 매니저", body: "시즌 · 월간 기획, 강사 · 파트너 섭외, 걷는 산책 도슨트, 만족도 조사 · 기록 · 아카이브, 보고서" },
  ],
  assist: { role: "현장 보조 (파트타임 2명)", body: "다감탐색 안내, 기기 충전 · 위생, 다감몰입 · 명사세미나 보조, 맛보는 산책 보조" },
  external: [
    { role: "강사 · 파트너", body: "다감몰입 · 명사세미나 · 맛보는 산책 진행", only: null as number | null },
    { role: "협력 업체", body: "체험 기기, 예약 · 체크인 시스템, 디자인 · 인쇄, 이벤트", only: null as number | null },
    { role: "카페 사업자", body: "다감카페 영업, 프로그램 진행 시 공간 · 티 협조, 소음 · 동선 기준 준수", only: 3 },
    { role: "협력 파트너", body: "월 단위 차 팝업, 시민 무료 시음 · 다도 클래스, 위생 · 안전 책임", only: 4 },
  ],
};

export const STAFFING = [
  { mode: "산책 또는 탐색 하나만 운영", people: 2, note: "데스크 1 + 진행 1" },
  { mode: "다감몰입 1개 운영", people: 3, note: "데스크 1 + 현장 보조 1 (+ 외부 강사)", guest: true },
  { mode: "다감몰입 + 탐색 병행", people: 3, note: "데스크 1 + 현장 보조 2" },
  { mode: "명사세미나(저녁)", people: 4, note: "데스크 2(2인 체크인) + 운영책임자 또는 지원 인력" },
];

export type Space = {
  id: string;
  name: string;
  en: string;
  sense: string;
  where: string;
  role: string;
  modules: string;
  type: string;
  quote?: string;
  practice?: string;
  color: string;
};

export const SPACES: Space[] = [
  { id: "stage", name: "다감스테이지", en: "stage", sense: "촉각 : 만지다", where: "라운지", role: "웰니스 기기 · 재료를 직접 착용 · 경험하며 몸의 반응을 살핌", modules: "다감탐색(함께 하는 탐색) · 다감몰입", type: "예약 체험 공간", quote: "“발로 대지에 입 맞추듯 걸으세요.” — 틱낫한", practice: "아침 산책길, 발바닥에 집중하며 열 걸음", color: "#47707F" },
  { id: "immersive", name: "몰입살롱", en: "salon", sense: "시각 : 보다", where: "다감살롱 별실(커튼 안쪽)", role: "1인 몰입 공간. VR · 영상 · 조명 · 음향으로 휴식 · 수면 · 집중 콘텐츠를 경험함", modules: "다감탐색(혼자 하는 탐색) · 다감몰입", type: "예약 체험 공간", quote: "“진정한 발견의 여정은 새로운 풍경을 찾는 데 있지 않고, 새로운 눈을 갖는 데 있다.” — 마르셀 프루스트", practice: "매일 지나는 길에서 처음 보는 것 하나 찾기", color: "#556E45" },
  { id: "shared", name: "공유살롱", en: "salon", sense: "관계 : 나누다", where: "다감살롱 별실(커튼 바깥쪽)", role: "둘러앉아 감각과 생각을 나눔", modules: "다감몰입(북토크) · 경험 공유회 · 소모임 · 모듈 뒤 나눔", type: "강사 프로그램 공간", color: "#B3533F" },
  { id: "sound", name: "다감사운드", en: "sound", sense: "청각 : 듣다", where: "라운지(라이브러리 쪽 창가)", role: "LP를 직접 골라 턴테이블과 헤드폰으로 청음함", modules: "다감탐색(혼자 하는 탐색) · 음악 계열 다감몰입", type: "예약 체험 공간", quote: "“소음을 외면하면 방해가 되지만, 귀 기울이면 매혹이 된다.” — 존 케이지", practice: "하루 1분, 눈 감고 들리는 소리 세어 보기", color: "#6B4E3D" },
  { id: "cafe", name: "다감카페", en: "cafe", sense: "미각 : 맛보다", where: "라운지 중앙", role: "차와 먹거리로 맛과 향을 천천히 음미함", modules: "걷는 산책 감각 열기 · 맛보는 산책 · 차 · 식탁 계열 다감몰입", type: "강사 프로그램 공간", quote: "“당신이 무엇을 먹는지 말해 달라. 당신이 어떤 사람인지 말해 주겠다.” — 브리야사바랭", practice: "한 끼의 첫 숟가락은 천천히, 맛에 이름 붙여 보기", color: "#6B4E3D" },
  { id: "table", name: "다감테이블", en: "table", sense: "인지 : 생각하다", where: "라운지 창가(대형 테이블)", role: "긴 테이블에 둘러앉아 명사 · 강사의 이야기를 듣고 질문함", modules: "명사세미나 · 향 · 가드닝 계열 다감몰입 · 다감체득 5회차", type: "강사 프로그램 공간", color: "#B3533F" },
  { id: "library", name: "다감라이브러리", en: "library", sense: "인지 : 읽다", where: "라운지(곡면 서가)", role: "감각 · 웰니스 도서를 골라 읽고 문장을 옮겨 적음", modules: "상시 열람 · 혼자 하는 탐색", type: "상시 이용 공간", color: "#556E45" },
  { id: "garden", name: "다감가든", en: "garden", sense: "후각 : 맡다", where: "외부 정원 · 온실", role: "식물과 계절 풍경으로 계절의 변화를 느낌", modules: "걷는 산책 마무리 · 가든 탐색 · 가드닝 계열 다감몰입", type: "강사 프로그램 · 상시 이용", quote: "“냄새는 수천 마일과 살아온 모든 세월을 건너 우리를 데려가는 마법사다.” — 헬렌 켈러", practice: "차 한 잔, 마시기 전에 세 번 향 맡기", color: "#47707F" },
];

export const SPACE_TYPES = [
  { type: "안내 공간", spaces: "웰컴존", how: "모든 이용자가 방문 시작과 끝에 이용", staff: "데스크 담당 1인 이상 상시" },
  { type: "예약 체험 공간", spaces: "다감스테이지 · 몰입살롱 · 다감사운드", how: "다감탐색 회차 예약(잔여석 현장 접수), 회차별 정원", staff: "현장 보조가 체험 안내 · 착용 보조" },
  { type: "강사 프로그램 공간", spaces: "다감카페 · 다감테이블 · 공유살롱 · 다감가든", how: "다감몰입 · 명사세미나 · 맛보는 산책 회차 예약", staff: "외부 강사 · 파트너 진행, 현장 보조 지원" },
  { type: "상시 이용 공간", spaces: "다감라이브러리 · 라운지 좌석 · 다감가든", how: "프로그램이 없는 시간에 예약 없이 이용", staff: "데스크 담당이 안내, 순회 확인" },
];

export const WALK_ROUTE = [
  { id: "welcome", name: "웰컴존", body: "체크인, 여정가이드 지급, 다감 소개" },
  { id: "cafe", name: "다감카페", body: "웰컴 티로 감각 열기, 미각 · 후각 소개" },
  { id: "stage", name: "다감스테이지", body: "이번 시즌 체험 기기 소개(착용 시연 없음)" },
  { id: "table", name: "다감테이블", body: "명사세미나 · 다감몰입 일정 안내" },
  { id: "sound", name: "다감사운드", body: "LP 큐레이션 · 헤드폰 소개, 청음 체험" },
  { id: "library", name: "다감라이브러리", body: "도서 큐레이션 소개, 관내 열람 안내" },
  { id: "salon", name: "다감살롱", body: "공유살롱 프로그램 소개, 몰입살롱 기기 소개" },
  { id: "garden", name: "다감가든", body: "계절 식물 · 온실 감상, 감각 한 줄 기록" },
  { id: "welcome2", name: "웰컴존", body: "체크아웃, 자율 관람 10분 · 다음 예약 안내" },
];

export const CRISIS = [
  { s: "발견", b: "상황을 발견한 근무자는 이용자의 안전을 먼저 확보함" },
  { s: "보고", b: "현장 매니저에게 즉시 보고. 부재 시 운영책임자에게 보고" },
  { s: "조치", b: "필요하면 119에 신고하고 캠퍼스 시설팀 · 보안팀에 연락" },
  { s: "대피", b: "대피가 필요하면 프로그램을 중단하고 주출입구(방풍실) 등 대피 경로로 안내" },
  { s: "전파", b: "운영책임자가 발주기관에 보고" },
  { s: "기록", b: "상황 종료 후 운영일지와 사고 · 민원 기록지에 일시 · 장소 · 경위 · 조치 기록" },
];

export const VISION = [
  { k: "슬로건", v: "오감을 넘어 다감으로, 다시 감각하는 삶" },
  { k: "목적", v: "시민이 몸으로 느끼고, 감각으로 읽으며, 스스로 돌보는 삶으로 나아가는 것" },
  { k: "핵심가치", v: "체화적 주체성 · 감각적 민감성 · 건강의 일상화" },
  { k: "학습 목표", v: "웰니스 리터러시" },
  { k: "학습 모듈", v: "깨우기 · 탐색하기 · 몰입하기 · 체화하기" },
  { k: "웰니스 영역", v: "신체 · 정서 · 사회 · 지적 웰니스" },
];

export const IDENTITY = [
  { k: "공간의 성격", v: "치료나 효과를 약속하는 공간이 아니라, 스스로 알아차리도록 돕는 학습 공간" },
  { k: "학습 방식", v: "강의보다 체험 · 기록 · 나눔. 정답보다 스스로 알아차림" },
  { k: "학습 결과물", v: "감각 기록, 자신만의 감각 언어, 일상에서 실천할 작은 행동 하나" },
  { k: "하지 않는 것", v: "효능 · 효과 · 진단을 말하지 않음. 비교하거나 기록을 평가하지 않음" },
];

export const MATERIALS = [
  { name: "다감 체크인 · 체크아웃", spec: "1종 · 양면 · 176×250mm", front: "방문 · 예약 확인 · 동의 · 들어올 때의 나", back: "만족도 · 나갈 때의 나", when: "방문할 때마다 · 웰컴존", img: "/img/print/img22.webp" },
  { name: "여정가이드", spec: "3종 · 양면 · 176×250mm", front: "프로그램 소개 · 오늘의 여정", back: "감각 기록 · 오른쪽 프로그램 인덱스", when: "체크인 후 · 예약한 프로그램에 맞게", img: "/img/print/img15.webp" },
  { name: "공간소개", spec: "8종 · 양면 · 100×235mm", front: "공간 이름 · 감각 · 이용 안내", back: "문장 · 나의 감각 실천", when: "각 공간 비치", img: "/img/print/img19.webp" },
  { name: "서류홀더", spec: "1종 · 230×270mm · 접지", front: "겉면 : 로고", back: "안쪽면 : 다감 소개 · 프로그램 인덱스", when: "웰컴존", img: "/img/print/img24.webp" },
  { name: "감각 스티커", spec: "5종 1세트 · 75×75mm · 유포지", front: "시각 · 청각 · 후각 · 미각 · 촉각", back: "OPP 봉투 1세트 포장 · 로고 스티커 30×30mm", when: "서류홀더와 함께 · 웰컴존", img: "/img/print/img23.webp" },
];

export const GALLERY = [
  { src: "/img/print/img14.webp", cap: "이용자 안내물 최종 구성" },
  { src: "/img/print/img16.webp", cap: "다감산책 여정가이드(앞 · 뒤)" },
  { src: "/img/print/img17.webp", cap: "다감탐색 여정가이드(앞 · 뒤)" },
  { src: "/img/print/img18.webp", cap: "다감몰입 여정가이드(앞 · 뒤)" },
  { src: "/img/print/img22.webp", cap: "체크인 · 체크아웃(앞 · 뒤)" },
  { src: "/img/print/img23.webp", cap: "감각 스티커 5종과 로고 스티커" },
  { src: "/img/print/img24.webp", cap: "서류홀더 전개도" },
  { src: "/img/print/img25.webp", cap: "웰컴 티 설명 카드 4종" },
  { src: "/img/print/img29.webp", cap: "시범운영 A2 포스터 8종" },
];

export type Line = { who: string; text: string; side: "staff" | "user" | "note" };

export const PRINCIPLES = [
  { no: "“좋아져요”", yes: "“~하도록 돕는 걸 목표로 해요”" },
  { no: "“이건 ○○ 향이에요”", yes: "“어떤 향이 떠오르세요?”" },
  { no: "“요즘 피곤하시죠?”", yes: "“지금 어떻게 느껴지세요?”" },
  { no: "답을 고치거나 평가하기", yes: "“그러셨구나, 그 말 좋네요”" },
  { no: "말로 길게 설명하기", yes: "기기 조작은 손으로 먼저 보여 주기" },
];

export const SCENARIOS: { id: string; title: string; tag: string; lines: Line[] }[] = [
  {
    id: "welcome",
    title: "맞이 — 체크인",
    tag: "공통 응대",
    lines: [
      { who: "데스크 담당", side: "staff", text: "안녕하세요, 서울시민대학 웰니스학습라운지 다감이에요. 오늘 예약하고 오셨어요? 성함 여쭤봐도 될까요?" },
      { who: "참여자", side: "user", text: "○○○요." },
      { who: "데스크 담당", side: "staff", text: "○○○ 님, 오늘 ○시 ○○ 프로그램으로 예약하셨네요. 반가워요. 체크인은 이 종이에 적으셔도 되고, 휴대폰 QR로 하셔도 돼요." },
      { who: "데스크 담당", side: "staff", text: "마지막으로 지금 몸, 마음, 관계, 생각이 각각 어느 정도인지 숫자에 표시해 주세요. 맞고 틀린 건 없어요." },
      { who: "", side: "note", text: "차 · 음식을 다루는 프로그램이면 알레르기 · 카페인을, VR · 기기 체험이면 몸 상태를 한 번 더 확인" },
      { who: "데스크 담당", side: "staff", text: "이건 오늘 여정가이드예요. 뒷면은 체험하시면서 느낀 걸 적는 칸이에요." },
    ],
  },
  {
    id: "bye",
    title: "배웅 — 체크아웃",
    tag: "공통 응대",
    lines: [
      { who: "데스크 담당", side: "staff", text: "다녀오셨어요? 어땠어요? 오늘 가장 기억에 남는 순간이 있으셨어요?" },
      { who: "참여자", side: "user", text: "LP 듣는 게 오랜만이라 좋았어요." },
      { who: "데스크 담당", side: "staff", text: "그 순간이 좋으셨군요." },
      { who: "데스크 담당", side: "staff", text: "들어오실 때 표시하셨던 숫자 기억나세요? 지금 다시 한 번 표시해 보세요. … 두 개를 나란히 놓고 보시면 재밌어요." },
      { who: "데스크 담당", side: "staff", text: "공간 카드 뒷면에 ‘나의 감각 실천’ 칸이 있어요. 오늘 집에 가서 해 볼 작은 것 하나만 적어 가세요." },
    ],
  },
  {
    id: "walkin",
    title: "예약 없이 방문",
    tag: "상황별",
    lines: [
      { who: "근무자", side: "staff", text: "어서 오세요. 다감은 예약제로 운영되고 있어요. 지금 참여하실 수 있는 회차가 있는지 확인해 드릴게요." },
      { who: "근무자", side: "staff", text: "○○시 ○○ 프로그램에 좌석이 남아 있어요. 체크인지를 작성해 주시면 바로 도와드릴게요." },
      { who: "", side: "note", text: "현장 신청자도 체크인지를 작성하며 운영일지에 현장 신청으로 기록" },
    ],
  },
  {
    id: "late",
    title: "다감몰입에 늦게 도착",
    tag: "상황별",
    lines: [
      { who: "근무자", side: "staff", text: "죄송합니다. 다감몰입은 한 감각에 오래 머무는 프로그램이라, 시작한 뒤에는 입장이 어렵습니다." },
      { who: "이용자", side: "user", text: "조금만 늦었는데 들어갈 수 없나요?" },
      { who: "근무자", side: "staff", text: "예약 안내에서도 말씀드린 기준이라 양해 부탁드려요. 대신 지금 바로 참여하실 수 있는 다감탐색이나 다음 회차를 안내해 드릴게요." },
      { who: "", side: "note", text: "운영일지에 지각 미입장으로 기록" },
    ],
  },
  {
    id: "effect",
    title: "효과나 진단을 묻는 경우",
    tag: "상황별",
    lines: [
      { who: "이용자", side: "user", text: "이거 하면 잠이 잘 오나요?" },
      { who: "근무자", side: "staff", text: "다감은 치료나 효과를 목적으로 하기보다, 내 감각을 알아차리는 곳이에요. 체험해 보시고 어떻게 느껴지셨는지 들려주세요." },
      { who: "이용자", side: "user", text: "기기에 나온 숫자가 무슨 뜻인가요?" },
      { who: "근무자", side: "staff", text: "의료 진단이 아니라 오늘의 상태를 살펴보는 도구라, 수치를 해석해 드리기는 어렵습니다." },
    ],
  },
  {
    id: "vr",
    title: "VR 체험 중 어지러움",
    tag: "상황별",
    lines: [
      { who: "이용자", side: "user", text: "조금 어지러워요…" },
      { who: "근무자", side: "staff", text: "바로 벗으셔도 됩니다. 천천히 눈을 뜨고 잠시 앉아 계세요." },
      { who: "근무자", side: "staff", text: "조금 나아지셨으면 LP로 음악을 듣는 다른 탐색으로 안내해 드릴까요?" },
      { who: "", side: "note", text: "증상이 심하면 현장 매니저 보고 → 119 신고, 운영일지에 기록" },
    ],
  },
  {
    id: "allergy",
    title: "알레르기 · 카페인 문의",
    tag: "상황별",
    lines: [
      { who: "이용자", side: "user", text: "제가 견과류 알레르기가 있어요." },
      { who: "근무자", side: "staff", text: "미리 말씀해 주셔서 감사합니다. 오늘 사용하는 재료를 확인해서 강사님께 전달해 두겠습니다." },
      { who: "근무자", side: "staff", text: "카페인을 드시지 못하시면 카페인이 없는 차로 준비해 드릴게요." },
    ],
  },
  {
    id: "teacher",
    title: "강사가 늦어지는 경우",
    tag: "상황별",
    lines: [
      { who: "근무자", side: "staff", text: "강사님이 오시는 길에 조금 늦어지고 있어요. 준비한 차와 다과를 드시며 잠시 기다려 주세요." },
      { who: "", side: "note", text: "10분 경과" },
      { who: "근무자", side: "staff", text: "기다려 주셔서 감사합니다. 강사님이 오시기 전까지 저희가 감각 열기로 먼저 시작하겠습니다." },
      { who: "", side: "note", text: "취소 여부는 현장 매니저가 판단하며 운영일지에 기록" },
    ],
  },
];
