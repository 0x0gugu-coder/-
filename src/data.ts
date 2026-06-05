import { PremiumNailColor, SavedDesign, HealthCheckResult } from './types';

export const SHAPE_LABELS = {
  round: { kr: '라운드 (Round)', desc: '자연스럽고 부드러운 하프 서클 라인' },
  square: { kr: '스퀘어 (Square)', desc: '단단하고 세련된 직각 커팅 스타일' },
  oval: { kr: '오발 (Oval)', desc: '손가락이 가장 길고 슬림해 보이는 타원' },
  almond: { kr: '아몬드 (Almond)', desc: '세련되고 여성스러운 아몬드 씨앗 형상' },
  stiletto: { kr: '스틸레토 (Stiletto)', desc: '화려하고 아방가르드한 포인트 끝 모양' },
  ballerina: { kr: '발레리나 (Ballerina)', desc: '세련된 토슈즈 모양의 코핀 실루엣' }
};

export const LENGTH_LABELS = {
  short: '숏 (Short/오피스)',
  medium: '미디엄 (Medium/데일리)',
  long: '롱 (Long/스페셜)'
};

export const THEME_LABELS = {
  daily: '오피스 데일리 (Daily)',
  glam: '화려한 글리터 (Glam Glitter)',
  y2k: 'Retro Y2K 테크',
  minimal: '모던 프리미엄 미니멀 (Minimal)',
  seasonal: '계절 감성 시럽 (Seasonal)',
  special: '웨딩 & 스페셜 웨이브 (Special)'
};

export const PRESET_DESIGNS: SavedDesign[] = [
  {
    id: 'preset-1',
    name: '여름 바다 조개 (Summer Ocean Pearl)',
    userPrompt: '투명하고 청량한 민트 시럽과 진주 파츠가 올라간 조개 네일아트',
    shape: 'almond',
    length: 'medium',
    theme: 'seasonal',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop',
    createdAt: '2026-06-05',
    notes: '은은한 펄감과 투명 시럽 그라데이션이 어우러져 청량한 느낌을 자아냅니다.',
    isFavorite: true
  },
  {
    id: 'preset-2',
    name: '글리터 시그니처 (Y2K Cyber Hologram)',
    userPrompt: '실버 그라데이션 글리터와 메탈릭 별 부자재 데코',
    shape: 'ballerina',
    length: 'long',
    theme: 'y2k',
    imageUrl: 'https://images.unsplash.com/photo-1610992015732-2449b76344cb?q=80&w=600&auto=format&fit=crop',
    createdAt: '2026-06-04',
    notes: '사이버 펑크 무드와 트렌디한 메탈 파츠 조합으로 화려함의 극치를 보여줍니다.',
    isFavorite: false
  },
  {
    id: 'preset-3',
    name: '누드 대리석 오라 (Nude Marble Luxury)',
    userPrompt: '밀키한 스킨톤 베이스에 정교한 골드 라인 대리석 마블 네일',
    shape: 'oval',
    length: 'medium',
    theme: 'minimal',
    imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=600&auto=format&fit=crop',
    createdAt: '2026-06-03',
    notes: '고급스러운 베이지 톤과 잔잔한 금박 라이닝으로 포멀한 수트에도 잘 매치됩니다.',
    isFavorite: true
  },
  {
    id: 'preset-4',
    name: '체리 블러썸 그라데이션 (Cherry Blossom Syrup)',
    userPrompt: '살포시 물든 진한 핑크 시럽 꽃잎 생화 네일',
    shape: 'round',
    length: 'short',
    theme: 'daily',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
    createdAt: '2026-06-02',
    notes: '손가락 끝을 건강하게 물들여주는 시럽 제형으로 부담 없이 우아하게 빛납니다.',
    isFavorite: false
  },
  {
    id: 'preset-5',
    name: '오로라 드림 (Aurora Champagne)',
    userPrompt: '자석 네일과 화이트 파우더 광택, 반투명 크리스탈 파츠 데코',
    shape: 'stiletto',
    length: 'long',
    theme: 'glam',
    imageUrl: 'https://images.unsplash.com/photo-1632345031435-8797b2d58045?q=80&w=600&auto=format&fit=crop',
    createdAt: '2026-06-01',
    notes: '각도에 따라 다르게 빛나는 자석 입자와 입체 보석 연출로 파티룩의 주인공이 됩니다.',
    isFavorite: true
  }
];

export const PERSONAL_COLORS: PremiumNailColor[] = [
  // WARM TONE RECOMMENDATIONS
  {
    id: 'c-warm-1',
    name: '선셋 코랄 시럽 (Sunset Coral Syrup)',
    hex: '#F08B73',
    matchRate: 98,
    description: '노란 피부 언더톤을 단숨에 건강하고 생기있게 밝혀주는 따뜻한 오렌지빛 분홍 컬러입니다.',
    tone: 'warm',
    category: '시럽 / 글로우'
  },
  {
    id: 'c-warm-2',
    name: '피넛 블렌디드 베이지 (Peanut Blended)',
    hex: '#D7BA9D',
    matchRate: 94,
    description: '크리미한 견과류 에스테틱 무드로 차분한 데일리용 워킹스페이스 컬러로 안성맞춤입니다.',
    tone: 'warm',
    category: '솔리드 / 매트'
  },
  {
    id: 'c-warm-3',
    name: '버니쉬 골드 더스트 (Burnished Gold Dust)',
    hex: '#C8A061',
    matchRate: 92,
    description: '잔잔하고 얇은 황금빛 잔모래 펄을 얹어 우아하고 깊이 있는 질감을 연출합니다.',
    tone: 'warm',
    category: '메탈릭 / 펄'
  },
  {
    id: 'c-warm-4',
    name: '올리브 스위티 가든 (Olive Garden)',
    hex: '#8D9B7B',
    matchRate: 89,
    description: '톤다운된 아보카도 빛으로 세련된 웜톤 계절 무드를 물씬 풍기는 포인트 정취를 안겨줍니다.',
    tone: 'warm',
    category: '솔리드'
  },

  // COOL TONE RECOMMENDATIONS
  {
    id: 'c-cool-1',
    name: '모브 시어 슈가 (Mauve Sheer)',
    hex: '#D4B5C7',
    matchRate: 99,
    description: '쿨한 라벤더 보라빛이 첨가되어 창백하거나 푸른 기 도는 피부를 화사하게 톤업해 줍니다.',
    tone: 'cool',
    category: '시럽 / 쉬어'
  },
  {
    id: 'c-cool-2',
    name: '글래시어 버블 블루 (Glacier Bubble Blue)',
    hex: '#AFCCD6',
    matchRate: 95,
    description: '얼음 계곡의 맑은 물처럼 청량한 색상으로, 여름쿨톤에게 극강의 투명함을 선사합니다.',
    tone: 'cool',
    category: '시럽'
  },
  {
    id: 'c-cool-3',
    name: '마젠타 블링 오로라 (Magenta Glow)',
    hex: '#B23A73',
    matchRate: 91,
    description: '겨울쿨톤의 선명하고 또렷한 대비감을 이끄는 시크하고 세련된 체리베리 마젠타입니다.',
    tone: 'cool',
    category: '글라스 자석'
  },
  {
    id: 'c-cool-4',
    name: '유니콘 화이트 플래시 (Unicorn Flash)',
    hex: '#E8E8FF',
    matchRate: 93,
    description: '푸른빛 쉬머 펄이 반사되는 투명 화이트 펄로 빛나는 홀로그램 분위기를 극대화합니다.',
    tone: 'cool',
    category: '쉬머 펄'
  },

  // NEUTRAL TONE RECOMMENDATIONS
  {
    id: 'c-neu-1',
    name: '멜로우 미니어처 스킨 (Mellow Skin Nude)',
    hex: '#E5C4C0',
    matchRate: 97,
    description: '어떤 손끝에도 어우러지는 뉴트럴 스킨 쉬폰 베이스로, 손가락이 1.5배 길어 보이는 착시를 줍니다.',
    tone: 'neutral',
    category: '누드 스킨'
  },
  {
    id: 'c-neu-2',
    name: '바닐라 휩 마블 (Vanilla Whip)',
    hex: '#EFECE1',
    matchRate: 93,
    description: '자연스러운 아이보리 컬러로 가을, 봄 어디에도 구애받지 않고 부드러운 중채도를 완성합니다.',
    tone: 'neutral',
    category: '포셀린'
  },
  {
    id: 'c-neu-3',
    name: '세이지 포레스트 티 (Sage Green Tea)',
    hex: '#BEC7BE',
    matchRate: 90,
    description: '싱그러우면서도 그레이쉬한 찻잎의 컬러로 피부의 미세 붉은기들을 시각적으로 잡아줍니다.',
    tone: 'neutral',
    category: '시럽 쉬어'
  },
  {
    id: 'c-neu-4',
    name: '더스티 토프 카카오 (Dusty Taupe)',
    hex: '#8C7D82',
    matchRate: 88,
    description: '모카 베이지와 회색빛 로즈가 교차하여 감각적이면서 부담스럽지 않은 아크릴릭 뉘앙스를 보장합니다.',
    tone: 'neutral',
    category: '매트 피니쉬'
  }
];

export const MOCK_HEALTH_REPORTS: Record<string, HealthCheckResult> = {
  healthy: {
    colorStatus: {
      status: 'good',
      title: '맑고 선명한 연분홍빛',
      description: '손톱 밑의 모세혈관 순환이 우수한 건강한状態입니다.',
      details: '황색화, 백색 스팟 등 산소공급 방해 요인 없음.'
    },
    shapeStatus: {
      status: 'good',
      title: '매끄럽고 대칭적인 아치',
      description: '좌우 흔들림이 없으며 고르고 완만한 곡면을 잘 유지하고 있습니다.',
      details: '함몰 부위나 가로 파임 요인 미검출.'
    },
    textureStatus: {
      status: 'good',
      title: '수분 가득 윤기 투명 표면',
      description: '세로 균열이나 과각화 현상 없이 각질층이 단단히 결합되어 있습니다.',
      details: '세로 가로 실금 없음, 탈수 증세 현저히 낮음.'
    },
    careTips: [
      {
        productName: '데일리 유스 실크 큐티클 오일 (Nourishing Silk Oil)',
        usage: '손톱 주변 베드와 루눌라 영역에 둥글리듯 도포 후 부드럽게 마사지',
        frequency: '하루 2회 (업무 시작 전 및 취침 전)',
        description: '건강한 수준의 생기를 오랫동안 결속하고 네일 광택을 오래 지속해 줍니다.'
      }
    ]
  },
  dry: {
    colorStatus: {
      status: 'good',
      title: '정상 핑크빛 (부분 백화 징조)',
      description: '전반적으로 연한 분홍이나 건조한 실금이 생기며 백색 불투명 광택으로 바래 가고 있습니다.',
      details: '화학 유기용제(아세톤) 잦은 사용에 의한 유분 탈실 의심.'
    },
    shapeStatus: {
      status: 'warning',
      title: '끝부분 층상 갈라짐 (Double Layering)',
      description: '손톱 앞 끝자락의 표피 단층이 하얗게 뜨며 조갑박릿증 초입 단계로 분리되고 있습니다.',
      details: '물 접촉 후 완전 건조 부재 및 물리적 충격 누적.'
    },
    textureStatus: {
      status: 'warning',
      title: '조갑 종렬증 (세로줄 극건성 선)',
      description: '건조함이 누적되며 선명한 수직 세로 홈줄들이 도드라져 자라나기 시작했습니다.',
      details: '케라틴 단백질 결속 구조 약화, 수분 장벽 보수 시급.'
    },
    careTips: [
      {
        productName: '리페어 밤 케라틴 스트렝스너 (Keratin Hardener Balm)',
        usage: '1주일에 한 기수씩 젤네일 오프 상태에서 고르게 매니큐어 처럼 발라 흡수',
        frequency: '격일로 레이어링 도포 후 5일째 리무버 없이 아세톤 프리 세정',
        description: '부족해진 수용성 단백질 사슬을 빠르게 자석처럼 결합시켜 손톱 갈라짐을 방지합니다.'
      },
      {
        productName: '비오틴 & 콜라겐 뷰티 타블렛 수분 보충제',
        usage: '신선한 물 한 컵과 함께 하루 정량 섭취',
        frequency: '일 1회 식후 복용',
        description: '내부 전신 케라틴 합성 프로세스를 도우며 안쪽에서부터 매끄러운 영양을 채워 올립니다.'
      }
    ]
  },
  stressed: {
    colorStatus: {
      status: 'warning',
      title: '미세 다크 서클 및 얼룩',
      description: '손톱 바닥면 일부에 칙칙한 얼룩이나 미세 백색 가로 반점이 점점이 퍼져 있습니다.',
      details: '체내 피로도 급증 및 원활하지 못한 혈류 순환이 원인.'
    },
    shapeStatus: {
      status: 'alert',
      title: '보 가로 파임수축선 (Beau Line)',
      description: '손톱 성장 주기 도중 강한 스트레스나 면역 중단 시점이 생겨 가로로 옴폭 팬 홈이 선명히 보입니다.',
      details: '면역 체계의 일시적 격감 혹은 국소 염증 이력 잔흔.'
    },
    textureStatus: {
      status: 'warning',
      title: '울퉁불퉁한 오목 굴곡 표면',
      description: '일정한 면질을 이루지 못하고 파도가 치듯 자잘한 올록볼록 물결 무늬가 펼쳐져 있습니다.',
      details: '영양 부족 및 만성 스트레스 상태로 인한 건강 분포 난조.'
    },
    careTips: [
      {
        productName: '안티 메탈 코퍼 파워 인텐시브 앰플',
        usage: '손톱 아래 조모(Matrix) 주머니에 아주 가볍게 스포이드 액을 떨어트려 밀착 흡수',
        frequency: '매일 취침 직전 집중 도프',
        description: '스트레스성 흔적들을 항염 및 활력 구리로 완충하여 매끄러운 신규 세포 형성을 유도합니다.'
      },
      {
        productName: '자연 치유 마일드 허브 실마 가드 밤',
        usage: '두 세 손가락 끝으로 고르게 펴 발라 네일 벽면에 보호 수분막 수축 형성',
        frequency: '손 세정 직후 수시 도포',
        description: '외부 자극으로부터 조조를 차단하여 변성된 발톱과 손톱 표면을 세심하게 조율해 줍니다.'
      }
    ]
  }
};
