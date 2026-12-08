import type { Locale } from '../i18n';

export const visitLabels = {
  ko: {
    intro: '명소 둘러보기', advice: '방문 계획', highlights: '놓치기 아까운 볼거리',
    transport: '교통수단', character: '역사와 볼거리', route: '추천 관람 동선',
    notice: '방문 시 참고', stay: '숙소 잡기', reviews: '방문 후기', location: '주소와 길찾기',
    area: '권역', feeLink: '입장·요금 안내', hoursLink: '운영·개방 안내',
    rating: 'Google Travel에 표시된 Google 이용자 평가', ratingRepublished: '{source}에 표시된 Google 이용자 평가', checked: '검색 자료 조회',
    feeQuestion: '입장료 외에 무엇을 확인해야 하나요?', stayQuestion: '어디에 숙소를 잡으면 편한가요?',
    costs: '전시·체험과 주차 요금은 방문 안내에서 따로 확인하세요.',
  },
  en: {
    intro: 'Explore the attraction', advice: 'Visit tips', highlights: 'Highlights',
    transport: 'Transport options', character: 'History and things to see', route: 'Suggested walking route',
    notice: 'Before you go', stay: 'Where to stay', reviews: 'Visitor reviews', location: 'Address and directions',
    area: 'Area', feeLink: 'Admission and prices', hoursLink: 'Opening information',
    rating: 'Google visitor ratings shown on Google Travel', ratingRepublished: 'Google visitor ratings reported by {source}', checked: 'Search listing consulted',
    feeQuestion: 'What costs should I check apart from admission?', stayQuestion: 'Where is a convenient area to stay?',
    costs: 'Use the visitor information link to check separate exhibition, activity and parking fees.',
  },
  zh: {
    intro: '探索景点', advice: '游览建议', highlights: '景区特色',
    transport: '交通方式', character: '历史、建筑与核心体验', route: '游览路线',
    notice: '游览须知', stay: '住宿建议', reviews: '游客评价', location: '交通指南',
    area: '所在区域', feeLink: '入场与费用指引', hoursLink: '开放公告',
    rating: 'Google Travel 所列 Google 用户评分', ratingRepublished: '{source} 转录的 Google 用户评分', checked: '搜索资料查阅日期',
    feeQuestion: '除了门票，还要查哪些费用？', stayQuestion: '住在哪一带比较方便？',
    costs: '展览、体验项目和停车费用可从访客指引分别查询。',
  },
  ja: {
    intro: 'スポットを知る', advice: '見学のヒント', highlights: '主な見どころ',
    transport: '交通手段', character: '歴史と楽しみ方', route: 'おすすめの見学順',
    notice: '見学前に', stay: '宿泊エリア', reviews: '来訪者の口コミ', location: '住所・アクセス案内',
    area: 'エリア', feeLink: '入場・料金案内', hoursLink: '開館・公開案内',
    rating: 'Google Travel 掲載の Google ユーザー評価', ratingRepublished: '{source} 掲載の Google ユーザー評価', checked: '検索情報の参照日',
    feeQuestion: '入場料以外に何の費用を確認するとよいですか？', stayQuestion: 'どのエリアに泊まると便利ですか？',
    costs: '展示・体験・駐車場の料金は見学案内で個別に確認できます。',
  },
} satisfies Record<Locale, Record<string, string>>;

type Localized = Record<Locale, string>;
const localize = (ko: string, en: string, zh: string, ja: string): Localized => ({ ko, en, zh, ja });

export const areas = [
  {
    stay: localize(
      '이른 기차와 구도심 관광을 한 일정에 넣는다면 강릉역 주변이 편합니다. 저녁 식사와 골목 산책이 중심이면 중앙시장 쪽에 묵고, 오죽헌이나 선교장으로 가는 교통편은 따로 잡으세요.',
      'Stay around Gangneung Station for an early train paired with old-town sightseeing. For dinner and a walk in the lanes, base yourself near Jungang Market and arrange a separate ride to Ojukheon or Seongyojang.',
      '行程里有早班火车和老城游览，住江陵站附近更方便。以市场晚饭和巷道散步为主，可住中央市场一带，再单独安排前往乌竹轩或船桥庄的交通。',
      '朝の列車と旧市街散策を組み合わせるなら江陵駅周辺が便利です。市場での夕食や路地歩きが中心なら中央市場近くに泊まり、烏竹軒や船橋荘への移動は別に組みましょう。',
    ),
    notice: localize(
      '생활 골목과 유산은 공개된 구간을 따라 걸으세요. 담 안쪽 주택에 들어가지 말고 문턱이나 돌계단에서 발밑을 살피세요.',
      'Stay on public lanes and marked heritage routes. Keep out of private yards and watch for thresholds and stone steps.',
      '在居民巷道和古迹里走开放路线，别进入围墙内的民居，经过门槛和石阶时留意脚下。',
      '住宅地の路地と史跡では公開ルートを歩きましょう。塀の内側の住宅には入らず、敷居や石段に注意してください。',
    ),
  },
  {
    stay: localize(
      '바다를 아침에 보려면 경포 또는 강문 해변 쪽, 호숫길을 먼저 걷고 싶다면 경포호에 가까운 숙소를 고르세요. 주소가 호수 쪽인지 바다 쪽인지 비교하면 아침 동선이 짧아집니다.',
      'Choose the Gyeongpo or Gangmun seafront for an early beach walk, or the lake side for a lakeshore start. Check which side your accommodation faces to keep the first leg short.',
      '打算一早去海滩，就选镜浦或江门海岸；想先走湖边，选靠镜浦湖的住宿。订房时看清地址在湖侧还是海侧，可少走一段路。',
      '朝に海辺を歩くなら鏡浦か江門の海側、湖畔から始めるなら鏡浦湖寄りの宿を選びましょう。宿の住所が湖側か海側かで朝の移動が変わります。',
    ),
    notice: localize(
      '호수와 습지에서는 데크와 탐방로를 이용하세요. 바람이 강한 날에는 열린 해변보다 소나무 길을 먼저 걸어 보세요.',
      'Use designated paths and boardwalks at the lake and wetland. On windy days, start with the pine path before the exposed shoreline.',
      '湖边和湿地请走划定步道与栈道。海风大时，先走有松林遮挡的路段，再决定是否走上沙滩。',
      '湖や湿地では指定の歩道とデッキを使いましょう。風が強い日は、開けた砂浜へ出る前に松林の道を歩きましょう。',
    ),
  },
  {
    stay: localize(
      '일출과 열차가 일정의 중심이면 정동진역과 해변 사이를, 식사 선택지와 다음 날 이동이 중요하면 강릉 도심을 숙소 권역으로 보세요. 심곡 쪽을 걸을 날에는 귀환편을 미리 잡으세요.',
      'Stay between Jeongdongjin Station and the beach for sunrise and train access, or in central Gangneung for more dining and onward transport. Arrange the return before a walk ending at Simgok.',
      '以日出和火车为主，住正东津站与海滩之间；更看重用餐选择和次日换乘，可住江陵市区。若步道终点在深谷，先安排返程。',
      '日の出と列車を重視するなら正東津駅と浜の間、食事の選択肢と翌日の移動を重視するなら江陵中心部へ。深谷まで歩く日は帰りの交通を先に手配しましょう。',
    ),
    notice: localize(
      '바닷가 데크와 경사로에는 바람이 직접 닿습니다. 닫힌 구간은 우회하지 말고 정동진역이나 모래시계공원 쪽 공개 구간으로 계획을 바꾸세요.',
      'Coastal decks and slopes are exposed to wind. If a section is closed, switch to public areas near Jeongdongjin Station or Sandglass Park.',
      '海边栈道和坡路迎风。遇到路段关闭，可改走正东津站外或沙漏公园的开放区域。',
      '海辺のデッキや坂道は風を受けやすい場所です。閉鎖区間があれば、正東津駅周辺や砂時計公園の公開エリアに切り替えましょう。',
    ),
  },
  {
    stay: localize(
      '수산시장과 등대를 같은 날 보려면 주문진항 쪽, 해변 산책을 먼저 시작하려면 영진해변 쪽을 보세요. 이른 기차를 타는 날이라면 강릉역까지 이동할 시간을 남기세요.',
      'Choose the Jumunjin harbour area for the fish market and lighthouse, or the Yeongjin shore for an early beach walk. Allow time to get back to Gangneung Station for an early train.',
      '同一天看水产市场和灯塔，可住注文津港附近；想从晨间海滩散步开始，可住永津海滩一带。搭早班火车时，给回江陵站留足时间。',
      '水産市場と灯台を同日に訪れるなら注文津港周辺、早朝に海辺を歩くならヨンジン海岸周辺へ。朝の列車に乗る日は江陵駅までの移動時間も取っておきましょう。',
    ),
    notice: localize(
      '항구 작업 구역과 파도가 닿는 방파제를 피해 보행로를 이용하세요. 시장에서는 조리나 손질을 요청하기 전에 전체 비용을 물어보세요.',
      'Use public paths away from working harbour areas and wave-washed breakwaters. At the fish market, ask for the total before requesting preparation.',
      '在港区走人行通道，避开作业区和浪能打到的防波堤。在水产市场请摊主加工前，先确认总价。',
      '港の作業区域や波が届く防波堤を避け、歩道を使いましょう。市場で調理や下処理を頼む前に総額を聞きましょう。',
    ),
  },
  {
    stay: localize(
      '숲과 도심을 한 여행에 넣으려면 강릉역 주변을 거점으로 삼으세요. 대관령 휴양림에서 묵을 계획이라면 숲나들e에서 숙박을 별도로 예약하세요.',
      'Base yourself near Gangneung Station if combining forest trips with time in town. For an overnight stay inside Daegwallyeong Recreation Forest, book accommodation separately through Foresttrip.',
      '既想进森林又想逛江陵市区，可把江陵站附近作为住宿点。计划住在大关岭休养林内，要通过 Foresttrip 单独预订住宿。',
      '森と市街地の両方を回るなら江陵駅周辺を拠点にしましょう。大関嶺自然休養林の中に泊まる場合は、Foresttripで宿泊を別途予約しましょう。',
    ),
    notice: localize(
      '계곡과 숲은 젖은 돌이나 낙엽에서 미끄러지기 쉽습니다. 지정 탐방로를 이용하고 비가 온 뒤에는 입구 공지와 귀환 시간을 확인하세요.',
      'Wet stones and leaves make parts of forest and valley paths slippery. Stay on marked paths and check the entrance notice and your return time after rain.',
      '林道与溪谷里的湿石和落叶容易打滑。沿划定步道走，雨后出发先看入口公告，并定好折返时间。',
      '森や渓谷では濡れた石や落ち葉が滑りやすくなります。指定歩道を使い、雨の後は入口の案内と折り返し時刻を確認しましょう。',
    ),
  },
];
