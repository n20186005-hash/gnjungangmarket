// 전역 다국어 사전. 기본 언어는 한국어(ko), en/zh/ja 로 전환합니다.
// 모든 사용자 노출 문구는 이 파일의 단일 출처에서 가져옵니다.

export const locales = ['ko', 'en', 'zh', 'ja'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ko';

export const htmlLang: Record<Locale, string> = {
  ko: 'ko-KR',
  en: 'en',
  zh: 'zh-CN',
  ja: 'ja',
};

export const ogLocale: Record<Locale, string> = {
  ko: 'ko_KR',
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
};

export const siteName: Record<Locale, string> = {
  ko: '강릉중앙시장 영업시간·위치·먹거리 안내',
  en: 'Gangneung Jungang Market: Hours, Map & Visitor Guide',
  zh: '江陵中央市场营业时间、地图与逛市场指南',
  ja: '江陵中央市場の営業時間・地図・訪問ガイド',
};

export function withSiteName(locale: Locale, suffix: string): string {
  return `${suffix} | ${siteName[locale]}`;
}

// 언어별 경로: 기본언어는 루트, 나머지는 /en/ /zh/ /ja/
export function localizedPath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

// hreflang 대상 맵 (x-default 는 기본언어로)
export function hreflangMap(): Record<string, string> {
  const m: Record<string, string> = {};
  for (const l of locales) m[l] = localizedPath(l);
  m['x-default'] = localizedPath(defaultLocale);
  return m;
}

export interface FoodItem {
  name: string;
  en: string;
  desc: string;
}
export interface FacilityItem {
  icon: string;
  name: string;
  desc: string;
}
export interface TransportCard {
  title: string;
  desc: string;
}
export interface FaqItem {
  q: string;
  a: string;
}

export const ui: Record<Locale, {
  nav: { intro: string; hours: string; food: string; transport: string; weather: string; map: string; faq: string; openMap: string };
  hero: {
    tag: string;
    sub: string;
    ctaHours: string;
    ctaMap: string;
    infoTitle: string;
    labelAddress: string;
    labelPhone: string;
    labelRating: string;
    labelHours: string;
    labelLocation: string;
  };
  hours: {
    title: string;
    lead: string;
    generalTitle: string;
    tipTitle: string;
    tips: string[];
    mapCta: string;
  };
  food: { title: string; lead: string };
  facilities: { title: string; lead: string };
  transport: { title: string; lead: string; note: string; cards: TransportCard[] };
  map: { title: string; lead: string; open: string };
  faq: { title: string; lead: string; items: FaqItem[] };
  sources: { title: string; lead: string; note: string };
  footer: {
    brandTitle: string;
    disclaimer: string;
    quickTitle: string;
    sourcesTitle: string;
    tagline: string;
    home: string;
  };
  weather: {
    title: string;
    lead: string;
    loading: string;
    note: string;
    risk: string;
    outfit: string;
    plan: string;
    items: string;
    today: string;
    plusDay: (n: number) => string;
    curFeels: string;
    curHumidity: string;
    curWind: string;
    curRain: string;
    metaRain: string;
    metaWind: string;
    metaUv: string;
    fallback: string;
  };
}> = {
  "ko": {
    "nav": {
      "intro": "소개",
      "hours": "영업시간",
      "food": "먹거리",
      "transport": "교통·주차",
      "weather": "날씨",
      "map": "지도",
      "faq": "FAQ",
      "openMap": "지도 열기"
    },
    "hero": {
      "tag": "강원 강릉 · 전통시장",
      "sub": "금성로 21의 상설시장과 주변 골목을 함께 둘러보되, 시장 안내 시간과 개별 점포 시간을 구분하세요.",
      "ctaHours": "영업시간 보기",
      "ctaMap": "지도 열기",
      "infoTitle": "기본 정보",
      "labelAddress": "주소",
      "labelPhone": "문의 (시·KTO)",
      "labelRating": "구글 평점",
      "labelHours": "관광공사 참고 시간",
      "labelLocation": "위치"
    },
    "hours": {
      "title": "영업시간",
      "lead": "금성로 21의 상설시장과 주변 골목을 함께 둘러보되, 시장 안내 시간과 개별 점포 시간을 구분하세요.",
      "generalTitle": "관광공사 참고 시간",
      "tipTitle": "방문 팁",
      "tips": [
        "식당·수산물점·노점의 영업시간이 같다고 가정하지 마세요.",
        "명절·정기 휴무와 재료 소진 여부는 원하는 점포에 문의하세요.",
        "야간 방문은 모든 점포가 열려 있다는 뜻이 아닙니다."
      ],
      "mapCta": "지도에서 위치 확인"
    },
    "food": {
      "title": "장보기·먹거리",
      "lead": "수산물부터 생활용품까지 둘러보는 시장입니다. 음식은 각 점포의 메뉴와 주문 가능 시간을 따로 확인하세요."
    },
    "facilities": {
      "title": "시설·편의",
      "lead": "시장을 편하게 둘러보기 위한 기본 편의 정보입니다."
    },
    "transport": {
      "title": "교통·주차",
      "lead": "강릉역 또는 버스터미널에서 금성로 21까지의 실제 경로를 확인하세요. 출구·교통 상황·목적 점포에 따라 소요 시간이 달라집니다.",
      "note": "정확한 노선·배차·주차 요금은 방문 시 공식 안내를 확인하세요.",
      "cards": [
        {
          "title": "열차",
          "desc": "KORAIL에서 강릉역 열차를 확인하고, 도착 후 지도에서 시장까지 버스·택시·도보 경로를 비교하세요."
        },
        {
          "title": "시외버스",
          "desc": "출발 터미널에서 강릉행 운행 여부와 시간을 확인하세요. 강릉 도착 후 금성로 21까지의 연결편을 계획하세요."
        },
        {
          "title": "시내 이동",
          "desc": "현재 정류장·배차는 강릉시 교통정보에서 확인하세요. 지도상의 시장 지점은 개별 점포나 승하차 위치를 보장하지 않습니다."
        },
        {
          "title": "주차",
          "desc": "공식 관광안내에 주차 가능으로 표시되어 있습니다. 실제 주차장 진입로·요금·운영 상태는 강릉시 교통정보와 현장 표지판을 확인하세요."
        }
      ]
    },
    "map": {
      "title": "위치 지도",
      "lead": "",
      "open": "Google 지도에서 크게 보기"
    },
    "faq": {
      "title": "자주 묻는 질문",
      "lead": "영업시간·주차·교통 등 방문 전 자주 묻는 질문을 모았습니다.",
      "items": [
        {
          "q": "강릉중앙시장 영업시간은 언제인가요?",
          "a": "한국관광공사 영문 안내는 08:30–21:00를 제시하지만 점포마다 다르다고 명시합니다. 최근 한국어 안내도 영업시간·휴무가 점포별로 다르다고 설명합니다. 특정 식당이나 노점을 찾는다면 해당 점포에 당일 영업과 마지막 주문 시간을 확인하세요."
        },
        {
          "q": "주소와 문의 전화는 무엇인가요?",
          "a": "21 Geumseong-ro, Gangneung-si · +82-33-648-2285 (KTO / city)"
        },
        {
          "q": "강릉역에서 어떻게 가나요?",
          "a": "KORAIL에서 강릉역 열차를 확인하고, 도착 후 지도에서 시장까지 버스·택시·도보 경로를 비교하세요."
        },
        {
          "q": "주차할 수 있나요?",
          "a": "공식 관광안내에 주차 가능으로 표시되어 있습니다. 실제 주차장 진입로·요금·운영 상태는 강릉시 교통정보와 현장 표지판을 확인하세요."
        },
        {
          "q": "무엇을 살 수 있나요?",
          "a": "한국관광공사는 생선·건어물 등 판매 품목을 안내합니다. 당일 품목·가격과 보관 방법은 판매점에 확인하세요. 먹거리 외에도 의류와 한복, 생활잡화를 둘러볼 수 있는 상설시장입니다."
        }
      ]
    },
    "sources": {
      "title": "정보 출처",
      "lead": "이 가이드는 아래 공공·공식 자료를 참고하여 작성한 비공식 페이지입니다.",
      "note": "공식 관광안내와 지도는 2026-10-29에 검토했습니다. Google Maps 평점 4.0/5·후기 17,130개는 같은 날짜의 제3자 정보이며 본 가이드가 수집한 평가가 아닙니다. 전화 033-648-2285는 시청·관광공사 영문 안내의 문의 번호이며, 최근 관광공사 한국어 안내의 상인회 번호는 033-648-4447입니다."
    },
    "footer": {
      "brandTitle": "강릉중앙시장",
      "disclaimer": "본 사이트는 비공식 안내 페이지이며, 영업시간·가격·휴무 등은 현장 사정에 따라 바뀔 수 있습니다. 방문 전 공식 안내를 확인하세요.",
      "quickTitle": "바로가기",
      "sourcesTitle": "정보 출처",
      "tagline": "비공식 여행 가이드 · 강릉시 향토 전통시장",
      "home": "홈"
    },
    "weather": {
      "title": "날씨 예보",
      "lead": "강릉 중앙시장 인근의 현재 날씨와 7일 예보·방문 조언입니다. 노상 먹거리 골목 둘러보기 전에 확인하세요.",
      "loading": "날씨를 불러오는 중…",
      "note": "시장 인근의 모델 기반 예보이며 현장 관측이나 공식 경보가 아닙니다. 시간은 한국 표준시입니다.",
      "risk": "주의",
      "outfit": "옷차림",
      "plan": "방문 계획",
      "items": "챙길 물건",
      "today": "오늘",
      "plusDay": (n: number) => `+${n}`,
      "curFeels": "체감",
      "curHumidity": "습도",
      "curWind": "바람",
      "curRain": "강수",
      "metaRain": "강수",
      "metaWind": "바람",
      "metaUv": "자외선",
      "fallback": "현재 날씨를 일시적으로 불러오지 못했습니다. 잠시 후 다시 확인해 주세요."
    }
  },
  "en": {
    "nav": {
      "intro": "Intro",
      "hours": "Hours",
      "food": "Food",
      "transport": "Transport",
      "weather": "Weather",
      "map": "Map",
      "faq": "FAQ",
      "openMap": "Open map"
    },
    "hero": {
      "tag": "Gangneung, Gangwon · Traditional Market",
      "sub": "Explore the permanent market at 21 Geumseong-ro and surrounding lanes. Separate the tourism listing’s reference hours from each vendor’s schedule.",
      "ctaHours": "View hours",
      "ctaMap": "Open map",
      "infoTitle": "Quick info",
      "labelAddress": "Address",
      "labelPhone": "City/KTO inquiry",
      "labelRating": "Google rating",
      "labelHours": "KTO reference hours",
      "labelLocation": "Location"
    },
    "hours": {
      "title": "Opening Hours",
      "lead": "Explore the permanent market at 21 Geumseong-ro and surrounding lanes. Separate the tourism listing’s reference hours from each vendor’s schedule.",
      "generalTitle": "KTO reference hours",
      "tipTitle": "Visiting tips",
      "tips": [
        "Fish shops, restaurants and street stalls need not share one timetable.",
        "Ask your chosen shop about holidays, regular closures and sold-out items.",
        "An evening visit does not mean every vendor will be open."
      ],
      "mapCta": "Check location on map"
    },
    "food": {
      "title": "Shopping and food",
      "lead": "Browse fish, clothing and everyday goods; check individual restaurant menus and serving hours before planning a meal."
    },
    "facilities": {
      "title": "Facilities",
      "lead": "Basic conveniences for an easy stroll through the market."
    },
    "transport": {
      "title": "Transport & Parking",
      "lead": "Plan the actual route from Gangneung Station or the bus terminal to 21 Geumseong-ro. Travel time depends on your exit, traffic and chosen shop.",
      "note": "Confirm exact routes, schedules, and parking fees with official info when visiting.",
      "cards": [
        {
          "title": "Train",
          "desc": "Check trains to Gangneung Station with KORAIL, then compare current bus, taxi and walking routes to the market."
        },
        {
          "title": "Intercity bus",
          "desc": "Check current Gangneung services with your departure terminal. Plan the onward connection to 21 Geumseong-ro after arrival."
        },
        {
          "title": "Local route",
          "desc": "Use Gangneung transport information for current stops and departures. The market map point does not identify every shop or a guaranteed drop-off point."
        },
        {
          "title": "Parking",
          "desc": "The official tourism listing indicates parking is available. Check the actual entrance, fee and operating status through city transport information and local signs."
        }
      ]
    },
    "map": {
      "title": "Location Map",
      "lead": "",
      "open": "View on Google Maps"
    },
    "faq": {
      "title": "Frequently Asked Questions",
      "lead": "Common questions before visiting — hours, parking, transport and more.",
      "items": [
        {
          "q": "What are Gangneung Jungang Market’s opening hours?",
          "a": "Korea Tourism Organization’s English listing gives 08:30–21:00 with shop-to-shop variation. Its recent Korean listing also says hours and rest days vary by shop. Confirm same-day opening and last orders with the specific stall or restaurant you want to visit."
        },
        {
          "q": "What is the address and inquiry number?",
          "a": "21 Geumseong-ro, Gangneung-si · +82-33-648-2285 (KTO / city)"
        },
        {
          "q": "How do I get there from Gangneung Station?",
          "a": "Check trains to Gangneung Station with KORAIL, then compare current bus, taxi and walking routes to the market."
        },
        {
          "q": "Is parking available?",
          "a": "The official tourism listing indicates parking is available. Check the actual entrance, fee and operating status through city transport information and local signs."
        },
        {
          "q": "What can I buy?",
          "a": "KTO lists fresh fish and dried fish among the market’s products. Ask vendors about today’s stock, prices and safe storage. Beyond food shopping, the permanent market includes clothing, traditional clothing and general merchandise."
        }
      ]
    },
    "sources": {
      "title": "Sources",
      "lead": "This guide is an unofficial page written with reference to the public and official sources below.",
      "note": "Official tourism information and Maps were reviewed on 29 October 2026. Google Maps 4.0/5 from 17,130 reviews is a dated third-party snapshot, not reviews collected by this guide. 033-648-2285 is the inquiry number listed by the city and KTO English page; the recent KTO Korean page lists 033-648-4447 for the market association."
    },
    "footer": {
      "brandTitle": "Gangneung Jungang Market",
      "disclaimer": "This is an unofficial guide; hours, prices, and closures may change on site. Check official info before visiting.",
      "quickTitle": "Quick links",
      "sourcesTitle": "Sources",
      "tagline": "Unofficial travel guide · Gangneung local traditional market",
      "home": "Home"
    },
    "weather": {
      "title": "Weather forecast",
      "lead": "Current conditions and a 7-day forecast with visit advice near Gangneung Jungang Market. Check before exploring the street-food alleys.",
      "loading": "Loading weather…",
      "note": "Model-based forecast near the market, not an on-site observation or official warning. Times use Korea Standard Time.",
      "risk": "Caution",
      "outfit": "What to wear",
      "plan": "Visit plan",
      "items": "What to bring",
      "today": "Today",
      "plusDay": (n: number) => `+${n}`,
      "curFeels": "Feels like",
      "curHumidity": "Humidity",
      "curWind": "Wind",
      "curRain": "Rain",
      "metaRain": "Rain",
      "metaWind": "Wind",
      "metaUv": "UV",
      "fallback": "Weather is temporarily unavailable. Please check again later."
    }
  },
  "zh": {
    "nav": {
      "intro": "简介",
      "hours": "营业时间",
      "food": "美食",
      "transport": "交通·停车",
      "weather": "天气",
      "map": "地图",
      "faq": "常见问题",
      "openMap": "打开地图"
    },
    "hero": {
      "tag": "江原 江陵 · 传统市场",
      "sub": "从金城路21号的常设市场逛到周边巷道；旅游资料的参考时段与各店实际营业时间应分开看。",
      "ctaHours": "查看营业时间",
      "ctaMap": "打开地图",
      "infoTitle": "基本信息",
      "labelAddress": "地址",
      "labelPhone": "市/KTO咨询",
      "labelRating": "Google 评分",
      "labelHours": "观光公社参考时段",
      "labelLocation": "位置"
    },
    "hours": {
      "title": "营业时间",
      "lead": "从金城路21号的常设市场逛到周边巷道；旅游资料的参考时段与各店实际营业时间应分开看。",
      "generalTitle": "观光公社参考时段",
      "tipTitle": "参观小贴士",
      "tips": [
        "鱼店、餐馆与路边摊不一定采用同一时间表。",
        "请向目标店铺确认节假日、固定休息日和售罄情况。",
        "夜间到访不代表每个摊位都营业。"
      ],
      "mapCta": "在地图上查看位置"
    },
    "food": {
      "title": "购物与饮食",
      "lead": "从鱼货到服装、日用品均可逛购；用餐前请单独确认餐馆菜单与供餐时间。"
    },
    "facilities": {
      "title": "设施·便利",
      "lead": "方便逛市场的各项基础便利信息。"
    },
    "transport": {
      "title": "交通·停车",
      "lead": "请查询江陵站或客运站至金城路21号的实际路线。车站出口、路况和目标店铺会影响用时。",
      "note": "确切的路线、班次与停车费请以访问时的官方信息为准。",
      "cards": [
        {
          "title": "列车",
          "desc": "通过KORAIL查询前往江陵站的列车，再比较市场方向的公交、出租车与步行路线。"
        },
        {
          "title": "长途客运",
          "desc": "请向出发客运站查询目前开往江陵的班次，再安排到金城路21号的接驳。"
        },
        {
          "title": "市内接驳",
          "desc": "当前站点与发车信息请查江陵交通信息。地图上的市场坐标不代表每个摊位或保证可上下车的位置。"
        },
        {
          "title": "停车",
          "desc": "官方旅游资料标示有停车设施。入口、收费与运营状态请查市交通信息及现场标牌。"
        }
      ]
    },
    "map": {
      "title": "位置地图",
      "lead": "",
      "open": "在 Google 地图上查看"
    },
    "faq": {
      "title": "常见问题",
      "lead": "整理了访问前最常问的问题——营业时间、停车、交通等。",
      "items": [
        {
          "q": "江陵中央市场几点营业？",
          "a": "韩国观光公社英文资料列出08:30–21:00，并注明因店铺而异。近期韩文资料也说明营业时间和休息日各店不同。前往指定餐馆或摊位前，请确认当天营业和最后点单时间。"
        },
        {
          "q": "地址与咨询电话是什么？",
          "a": "21 Geumseong-ro, Gangneung-si · +82-33-648-2285 (KTO / city)"
        },
        {
          "q": "从江陵站怎么去？",
          "a": "通过KORAIL查询前往江陵站的列车，再比较市场方向的公交、出租车与步行路线。"
        },
        {
          "q": "可以停车吗？",
          "a": "官方旅游资料标示有停车设施。入口、收费与运营状态请查市交通信息及现场标牌。"
        },
        {
          "q": "能买到什么？",
          "a": "观光公社列出的商品包括鲜鱼与干鱼。当天货品、价格与保存方法请向商家询问。 这座常设市场除了食品，也售卖服装、韩服和日用品。"
        }
      ]
    },
    "sources": {
      "title": "信息来源",
      "lead": "本指南为参考下列公共与官方资料撰写的非官方页面。",
      "note": "官方旅游资料与地图于2026年10月29日核对。Google Maps评分4.0/5、17,130条评论为该日第三方快照，并非本指南收集的评价。033-648-2285是市政府与观光公社英文页列出的咨询电话；近期观光公社韩文页列出的商人会电话为033-648-4447。"
    },
    "footer": {
      "brandTitle": "江陵中央市场",
      "disclaimer": "本网站为非官方指南，营业时间、价格与休市等可能随现场情况变动。访问前请确认官方信息。",
      "quickTitle": "快速链接",
      "sourcesTitle": "信息来源",
      "tagline": "非官方旅游指南 · 江陵市乡土传统市场",
      "home": "首页"
    },
    "weather": {
      "title": "天气预报",
      "lead": "江陵中央市场附近的当前天气、7 日预报与参观建议。逛街头美食巷前先查看。",
      "loading": "正在加载天气…",
      "note": "市场附近的模型预报，并非现场观测或官方预警。时间为韩国标准时间。",
      "risk": "注意",
      "outfit": "穿着建议",
      "plan": "参观安排",
      "items": "携带物品",
      "today": "今天",
      "plusDay": (n: number) => `+${n}`,
      "curFeels": "体感",
      "curHumidity": "湿度",
      "curWind": "风",
      "curRain": "降水",
      "metaRain": "降水",
      "metaWind": "风",
      "metaUv": "紫外线",
      "fallback": "暂时无法获取天气，请稍后再试。"
    }
  },
  "ja": {
    "nav": {
      "intro": "概要",
      "hours": "営業時間",
      "food": "食べ物",
      "transport": "アクセス",
      "weather": "天気",
      "map": "地図",
      "faq": "FAQ",
      "openMap": "地図を開く"
    },
    "hero": {
      "tag": "江原 江陵 · 伝統市場",
      "sub": "金城路21の常設市場と周辺の路地を巡りましょう。観光案内の参考時間と各店舗の時間を区別してください。",
      "ctaHours": "営業時間を見る",
      "ctaMap": "地図を開く",
      "infoTitle": "基本情報",
      "labelAddress": "住所",
      "labelPhone": "市・KTO問合せ",
      "labelRating": "Google 評価",
      "labelHours": "観光公社の参考時間",
      "labelLocation": "場所"
    },
    "hours": {
      "title": "営業時間",
      "lead": "金城路21の常設市場と周辺の路地を巡りましょう。観光案内の参考時間と各店舗の時間を区別してください。",
      "generalTitle": "観光公社の参考時間",
      "tipTitle": "訪問のヒント",
      "tips": [
        "鮮魚店、飲食店、屋台が同じ時間に営業するとは限りません。",
        "祝日・定休日・売り切れは目当ての店に確認してください。",
        "夜に訪れても全店が開いているとは限りません。"
      ],
      "mapCta": "地図で場所を確認"
    },
    "food": {
      "title": "買い物・食事",
      "lead": "鮮魚から衣類、日用品まで見て回れます。食事は各店のメニューと提供時間を別に確認してください。"
    },
    "facilities": {
      "title": "施設・便利",
      "lead": "市場を楽に回るための基本的な便利情報です。"
    },
    "transport": {
      "title": "アクセス・駐車",
      "lead": "江陵駅やバスターミナルから金城路21までの実際の経路を調べてください。出口・交通状況・目的の店で所要時間は変わります。",
      "note": "正確な路線・本数・駐車料金は訪問時に公式案内でご確認ください。",
      "cards": [
        {
          "title": "列車",
          "desc": "KORAILで江陵駅への列車を確認し、市場へのバス・タクシー・徒歩経路を比較してください。"
        },
        {
          "title": "都市間バス",
          "desc": "出発ターミナルで現在の江陵行き便を確認し、到着後の金城路21までの移動も計画してください。"
        },
        {
          "title": "市内の移動",
          "desc": "現在の停留所と発車情報は江陵市交通情報で確認してください。市場の座標は個々の店や確実な乗降場所を示すものではありません。"
        },
        {
          "title": "駐車",
          "desc": "公式観光案内は駐車可能としています。入口・料金・営業状況は市の交通情報と現地標識で確認してください。"
        }
      ]
    },
    "map": {
      "title": "場所の地図",
      "lead": "",
      "open": "Google マップで大きく見る"
    },
    "faq": {
      "title": "よくある質問",
      "lead": "訪問前によくある質問（営業時間・駐車・アクセスなど）をまとめました。",
      "items": [
        {
          "q": "江陵中央市場の営業時間は？",
          "a": "韓国観光公社の英語案内は08:30–21:00とし、店舗ごとに異なると明記しています。最近の韓国語案内も営業時間・休業日は店舗別としています。目当ての店に当日の営業とラストオーダーを確認してください。"
        },
        {
          "q": "住所と問い合わせ先は？",
          "a": "21 Geumseong-ro, Gangneung-si · +82-33-648-2285 (KTO / city)"
        },
        {
          "q": "江陵駅からどう行きますか？",
          "a": "KORAILで江陵駅への列車を確認し、市場へのバス・タクシー・徒歩経路を比較してください。"
        },
        {
          "q": "駐車できますか？",
          "a": "公式観光案内は駐車可能としています。入口・料金・営業状況は市の交通情報と現地標識で確認してください。"
        },
        {
          "q": "何を買えますか？",
          "a": "観光公社は鮮魚や干物を販売品として紹介しています。当日の品ぞろえ・価格・保存方法は販売店に確認してください。 食品のほか、衣類・韓服・雑貨も扱う常設市場です。"
        }
      ]
    },
    "sources": {
      "title": "情報源",
      "lead": "このガイドは以下の公的・公式資料を参考にした非公式のページです。",
      "note": "公式観光案内と地図は2026年10月29日に確認しました。Google Mapsの4.0/5・17,130件は同日の第三者情報で、本ガイドが収集した口コミではありません。033-648-2285は市と観光公社英語案内の問い合わせ先で、最近の韓国語案内の商人会番号は033-648-4447です。"
    },
    "footer": {
      "brandTitle": "江陵中央市場",
      "disclaimer": "本サイトは非公式ガイドです。営業時間・価格・休みは現地の事情で変わることがあります。訪問前に公式案内をご確認ください。",
      "quickTitle": "リンク",
      "sourcesTitle": "情報源",
      "tagline": "非公式旅行ガイド · 江陵市郷土伝統市場",
      "home": "ホーム"
    },
    "weather": {
      "title": "天気予報",
      "lead": "江陵中央市場周辺の現在の天気と7日予報・訪問アドバイス。屋台グルメ通りを回る前に確認を。",
      "loading": "天気を読み込み中…",
      "note": "市場付近のモデル予報で、現地観測や公式警報ではありません。時刻は韓国標準時です。",
      "risk": "注意",
      "outfit": "服装",
      "plan": "訪問プラン",
      "items": "持ち物",
      "today": "今日",
      "plusDay": (n: number) => `+${n}`,
      "curFeels": "体感",
      "curHumidity": "湿度",
      "curWind": "風",
      "curRain": "降水",
      "metaRain": "降水",
      "metaWind": "風",
      "metaUv": "紫外線",
      "fallback": "天気を一時的に取得できませんでした。後ほど再度お試しください。"
    }
  }
};
export const FOODS: Record<Locale, FoodItem[]> = {
  "ko": [
    {
      "name": "농수산물",
      "en": "",
      "desc": "한국관광공사는 생선·건어물 등 판매 품목을 안내합니다. 당일 품목·가격과 보관 방법은 판매점에 확인하세요."
    },
    {
      "name": "의류·한복·생활잡화",
      "en": "",
      "desc": "먹거리 외에도 의류와 한복, 생활잡화를 둘러볼 수 있는 상설시장입니다."
    },
    {
      "name": "식당·간식 고르기",
      "en": "",
      "desc": "원하는 음식은 개별 점포의 메뉴와 영업 여부를 확인하세요. 알레르기·재료·포장 및 주문 마감은 구매 전에 물어보세요."
    }
  ],
  "en": [
    {
      "name": "Fresh and dried fish",
      "en": "",
      "desc": "KTO lists fresh fish and dried fish among the market’s products. Ask vendors about today’s stock, prices and safe storage."
    },
    {
      "name": "Clothing, hanbok and daily goods",
      "en": "",
      "desc": "Beyond food shopping, the permanent market includes clothing, traditional clothing and general merchandise."
    },
    {
      "name": "Choosing a meal or snack",
      "en": "",
      "desc": "Check the individual vendor’s menu and opening status. Ask about ingredients, allergens, takeaway and last orders before buying."
    }
  ],
  "zh": [
    {
      "name": "鲜鱼与干鱼",
      "en": "",
      "desc": "观光公社列出的商品包括鲜鱼与干鱼。当天货品、价格与保存方法请向商家询问。"
    },
    {
      "name": "服装、韩服与日用杂货",
      "en": "",
      "desc": "这座常设市场除了食品，也售卖服装、韩服和日用品。"
    },
    {
      "name": "挑选餐点与小吃",
      "en": "",
      "desc": "请查看各店菜单与营业状态。购买前询问食材、过敏原、外带和最后点单时间。"
    }
  ],
  "ja": [
    {
      "name": "鮮魚・干物",
      "en": "",
      "desc": "観光公社は鮮魚や干物を販売品として紹介しています。当日の品ぞろえ・価格・保存方法は販売店に確認してください。"
    },
    {
      "name": "衣類・韓服・日用品",
      "en": "",
      "desc": "食品のほか、衣類・韓服・雑貨も扱う常設市場です。"
    },
    {
      "name": "食事・軽食を選ぶ",
      "en": "",
      "desc": "各店のメニューと営業状況を確認してください。購入前に食材・アレルギー・持ち帰り・ラストオーダーを尋ねましょう。"
    }
  ]
};
export const FACILITIES: Record<Locale, FacilityItem[]> = {
  "ko": [
    {
      "icon": "🅿️",
      "name": "주차",
      "desc": "공식 관광안내에 주차 가능으로 표시되어 있습니다. 실제 주차장 진입로·요금·운영 상태는 강릉시 교통정보와 현장 표지판을 확인하세요."
    },
    {
      "icon": "ℹ️",
      "name": "점포에 확인",
      "desc": "결제·화장실 위치·계단 없는 출입·반려동물 규정은 필요한 점포와 시설에 직접 확인하세요."
    }
  ],
  "en": [
    {
      "icon": "🅿️",
      "name": "Parking",
      "desc": "The official tourism listing indicates parking is available. Check the actual entrance, fee and operating status through city transport information and local signs."
    },
    {
      "icon": "ℹ️",
      "name": "Ask the vendor",
      "desc": "Ask your chosen shop about payment, nearby restrooms, step-free access and pet rules."
    }
  ],
  "zh": [
    {
      "icon": "🅿️",
      "name": "停车",
      "desc": "官方旅游资料标示有停车设施。入口、收费与运营状态请查市交通信息及现场标牌。"
    },
    {
      "icon": "ℹ️",
      "name": "向店铺确认",
      "desc": "支付方式、洗手间位置、无台阶通道与宠物规定，请向目标店铺或设施确认。"
    }
  ],
  "ja": [
    {
      "icon": "🅿️",
      "name": "駐車",
      "desc": "公式観光案内は駐車可能としています。入口・料金・営業状況は市の交通情報と現地標識で確認してください。"
    },
    {
      "icon": "ℹ️",
      "name": "店舗に確認",
      "desc": "支払い・トイレの位置・段差のない出入り・ペットの規則は利用する店や施設に確認してください。"
    }
  ]
};
export const META_DESC: Record<Locale,string> = {
ko:'강릉중앙시장 금성로 21 위치와 지도, 한국관광공사 참고 영업시간 08:30–21:00, 점포별 휴무 확인, 장보기·주차·교통·날씨 안내. 독립 비공식 가이드.',
en:'Plan Gangneung Jungang Market at 21 Geumseong-ro: KTO reference hours 08:30–21:00, shop-specific closures, shopping, map, parking and weather.',
zh:'江陵中央市场金城路21号地图与参观指南：观光公社参考时段08:30–21:00，各店营业和休息日不同。附购物、停车、交通与天气信息。',
ja:'江陵中央市場・金城路21の地図と訪問案内。観光公社の参考時間08:30–21:00、店舗別の営業・休業、買い物・駐車・交通・天気を確認。'
};
export const HOURS_DAILY: Record<Locale,string> = {
  "ko": "08:30–21:00 · 한국관광공사 참고 시간, 점포별 상이",
  "en": "08:30–21:00 · KTO reference, varies by shop",
  "zh": "08:30–21:00 · 韩国观光公社参考，各店不同",
  "ja": "08:30–21:00 · 韓国観光公社の参考時間、店舗別"
};
export const HOURS_NOTE: Record<Locale,string> = {
  "ko": "한국관광공사 영문 안내는 08:30–21:00를 제시하지만 점포마다 다르다고 명시합니다. 최근 한국어 안내도 영업시간·휴무가 점포별로 다르다고 설명합니다. 특정 식당이나 노점을 찾는다면 해당 점포에 당일 영업과 마지막 주문 시간을 확인하세요.",
  "en": "Korea Tourism Organization’s English listing gives 08:30–21:00 with shop-to-shop variation. Its recent Korean listing also says hours and rest days vary by shop. Confirm same-day opening and last orders with the specific stall or restaurant you want to visit.",
  "zh": "韩国观光公社英文资料列出08:30–21:00，并注明因店铺而异。近期韩文资料也说明营业时间和休息日各店不同。前往指定餐馆或摊位前，请确认当天营业和最后点单时间。",
  "ja": "韓国観光公社の英語案内は08:30–21:00とし、店舗ごとに異なると明記しています。最近の韓国語案内も営業時間・休業日は店舗別としています。目当ての店に当日の営業とラストオーダーを確認してください。"
};
export const PRIVACY: Record<Locale,string> = {
  "ko": "독립 비상업 관광·문화 정보 가이드입니다. Google Analytics는 분석 동의 후 로드되며 선택은 이 브라우저에 저장됩니다. Google 지도는 동의 배너와 별도로 연결 정보를 처리할 수 있습니다. Cloudflare는 호스팅·보안·연결 데이터를 처리합니다. 날씨는 서버가 시장의 고정 좌표로 요청합니다. 예약·결제는 제공하지 않습니다.",
  "en": "An independent noncommercial tourism and cultural information guide. Google Analytics loads after analytics acceptance; your choice is stored in this browser. Google Maps may process connection data separately from that banner. Cloudflare processes hosting, security and connection data. The server requests weather for the market’s fixed coordinates. This site provides no booking or payment service.",
  "zh": "独立非商业旅游与文化信息指南。Google Analytics在同意分析后加载，选择保存在此浏览器。Google地图可能独立于该提示处理连接数据。Cloudflare处理托管、安全与连接数据。服务器使用市场固定坐标请求天气。本网站不提供预订或付款服务。",
  "ja": "独立した非商業の観光・文化情報ガイドです。Google Analyticsは分析への同意後に読み込み、選択をこのブラウザーに保存します。Googleマップは同意表示と別に接続データを処理する場合があります。Cloudflareはホスティング・安全・接続データを処理します。サーバーが市場の固定座標で天気を取得します。予約・決済サービスはありません。"
};
