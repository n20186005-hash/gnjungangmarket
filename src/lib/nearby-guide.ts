import type { Locale } from '../i18n';

interface GuideLabels {
  about: (name: string) => string;
  managedBy: (name: string) => string;
  beachNotice: string;
  contact: string;
  source: string;
  photoTitle: string;
  pin: string;
  walk: string;
  drive: string;
  transit: string;
  bestPhoto: string;
  shortVisit: string;
  beachQuestion: string;
  swim: string;
  transportTips: string[];
}

export const guideLabels: Record<Locale, GuideLabels> = {
  ko: {
    about: name => name + ' 소개',
    managedBy: name => name + '에서 관리·운영합니다.',
    beachNotice: '해수욕장 개장 기간과 운영 시간은 강릉시가 공고합니다.',
    contact: '관람 및 현장 이용 안내',
    source: '운영 안내 출처',
    photoTitle: '사진 찍기 좋은 곳',
    pin: '지도에서 좌표 보기',
    walk: '중앙시장에서 걸어서 가는 길',
    drive: '중앙시장에서 자동차로 가는 길',
    transit: '중앙시장에서 대중교통으로 가는 길',
    bestPhoto: '어디에서 사진을 찍기 좋나요?',
    shortVisit: '시간이 짧으면 어떻게 둘러보나요?',
    beachQuestion: '언제 물에 들어갈 수 있나요?',
    swim: '시에서 공고하는 해수욕 기간을 확인하고 현장의 깃발과 안전 안내를 따르세요.',
    transportTips: [
      '시장 골목에서 출발할 때 도보 경로로 입구를 확인하세요. 역 쪽에 머물면 목적지를 한국어 지명으로 검색해 버스와 택시를 비교할 수 있습니다.',
      '강릉역이나 시장에서 버스와 택시를 비교할 때 경포호, 해변, 초당 중 어디로 들어가는지 먼저 정하세요. 호숫가 쪽과 바다 쪽은 하차 지점이 다릅니다.',
      '정동진역을 이용하면 해안 일정을 열차 시간에 맞출 수 있습니다. 역에서 떨어진 시설이나 심곡 쪽 입구는 별도 접속 교통을 잡으세요.',
      '주문진 시장·등대와 영곡 해안은 하차 지점이 다릅니다. 다음 목적지까지 걸을지, 버스나 택시를 탈지 지도에서 먼저 비교하세요.',
      '숲이나 계곡은 대표 지명 대신 수목원·휴양림 입구나 계곡 탐방 입구를 목적지로 삼으세요. 버스에서 내린 뒤 걷는 구간과 돌아오는 편도 확인하세요.',
    ],
  },
  en: {
    about: name => 'About ' + name,
    managedBy: name => 'Managed by ' + name + '.',
    beachNotice: 'Gangneung City publishes the official bathing season and operating hours.',
    contact: 'Visitor and site enquiries',
    source: 'Management source',
    photoTitle: 'Where to take photos',
    pin: 'View the coordinates on the map',
    walk: 'Walking directions from Jungang Market',
    drive: 'Driving directions from Jungang Market',
    transit: 'Public transport directions from Jungang Market',
    bestPhoto: 'Where is a good place to take photos?',
    shortVisit: 'What can I see on a short visit?',
    beachQuestion: 'When can I swim?',
    swim: 'Check the city’s bathing dates and follow the beach flags and safety instructions on site.',
    transportTips: [
      'From the market, check the route to the entrance on foot. From Gangneung Station, use the Korean place name to compare a bus and a taxi.',
      'From the station or market, compare transport after choosing your first stop: the lake, the beach or Chodang. The lakeside and seafront have different drop-off points.',
      'Use the train timetable to anchor a Jeongdongjin itinerary. Arrange a separate connection for attractions away from the station or for the Simgok entrance.',
      'Jumunjin market, the lighthouse and the Yeongok shore have different drop-off points. Check the next leg before deciding whether to walk, board a bus or take a taxi.',
      'Set your destination to the entrance for the arboretum, forest or valley trail. Check the walk from the bus stop as well as the return service.',
    ],
  },
  zh: {
    about: name => '关于' + name,
    managedBy: name => '这里由' + name + '管理运营。',
    beachNotice: '江陵市政府负责公布海水浴场的开放季和开放时间。',
    contact: '参观与现场事务咨询',
    source: '管理信息来源',
    photoTitle: '拍照机位',
    pin: '在地图上查看坐标',
    walk: '从中央市场步行前往',
    drive: '从中央市场自驾前往',
    transit: '从中央市场乘公共交通前往',
    bestPhoto: '在哪个位置拍照比较好？',
    shortVisit: '时间不多，怎么走最合适？',
    beachQuestion: '什么时候可以下海？',
    swim: '查看江陵市公布的浴场开放日期，下海前留意现场旗帜和安全提示。',
    transportTips: [
      '从市场出发可用步行路线确认入口。如果住在江陵站附近，用景点韩文名搜索，比较公交和出租车路线。',
      '从江陵站或中央市场出发，先定第一站是镜浦湖、海滩还是草堂，再比较公交与出租车。湖边和海岸的下车点不同。',
      '可按正东津站的来回列车时刻安排行程。离车站较远的景点或深谷侧入口，需要另外安排接驳。',
      '注文津市场、灯塔和连谷海岸的下车点各不相同。先看下一段距离，再决定步行、公交或出租车。',
      '去森林或溪谷时，把树木园、休养林或探访步道的入口设成目的地。坐公交还要查下车后的步行段和返程班次。',
    ],
  },
  ja: {
    about: name => name + 'について',
    managedBy: name => name + 'が管理・運営しています。',
    beachNotice: '海水浴場の開設期間と時間は江陵市が公表します。',
    contact: '見学・現地利用の案内',
    source: '管理情報の出典',
    photoTitle: '撮影スポット',
    pin: '地図で座標を見る',
    walk: '中央市場からの徒歩経路',
    drive: '中央市場からの車の経路',
    transit: '中央市場からの公共交通経路',
    bestPhoto: 'どこから撮るとよいですか？',
    shortVisit: '短い滞在ならどう回りますか？',
    beachQuestion: 'いつ泳げますか？',
    swim: '江陵市が公表する開設期間を確認し、現地の旗や安全案内に従いましょう。',
    transportTips: [
      '市場からは徒歩ルートで入口を確かめましょう。江陵駅周辺からなら韓国語の現地名でバスとタクシーを比較できます。',
      '江陵駅や市場からは、湖・海岸・草堂のどこを最初に訪れるか決めてから交通手段を選びましょう。湖畔と海側では降車場所が異なります。',
      '正東津駅を利用するなら、往復の列車時刻を軸に計画しましょう。駅から離れた施設や深谷側の入口へは別に移動が必要です。',
      '注文津の市場や灯台、連谷の海岸では降車場所が異なります。次の目的地までの距離を見て、徒歩・バス・タクシーを選びましょう。',
      '樹木園・休養林・渓谷では入口を目的地に設定しましょう。バス停からの徒歩区間と帰りの便も確認しましょう。',
    ],
  },
};
