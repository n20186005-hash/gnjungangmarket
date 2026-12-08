import data from '../data/nearby.json';
import { localizedPath, type Locale } from '../i18n';

export const places = data;
export type Place = typeof places[number];
export const placePath = (locale: Locale, slug: string) => `${localizedPath(locale)}nearby/${slug}/`;

export const copy = {
  ko: {
    nearby: '강릉 중앙시장 주변 여행', groups: ['구도심', '경포·초당·안목', '정동진', '주문진·영곡', '숲과 계곡'],
    basics: '기본 정보', address: '주소', hours: '운영 시간', fee: '입장료', phone: '문의', info: '운영·방문 안내',
    visit: '둘러보는 순서', transit: '교통 안내', map: 'Google 지도에서 보기', reviews: 'Google 지도에서 방문 후기 보기',
    plan: '운영 시간과 입장 안내를 먼저 확인하세요.', photo: '사진', local: '현지 지명',
    directions: '강릉 중앙시장에서 출발하는 경로 보기', related: '같은 지역의 다른 명소',
    tips: ['관아와 골목길을 시장 방문과 함께 묶어 보세요.', '호수와 해변 사이를 이동할 시간을 따로 잡으세요.', '정동진역을 이용한다면 돌아오는 열차 시간을 먼저 정하세요.', '주문진과 영곡은 돌아오는 교통편을 미리 확인하세요.', '숲과 계곡은 해가 지기 전에 돌아올 시간을 남겨 두세요.'],
  },
  en: {
    nearby: 'Places near Gangneung Jungang Market', groups: ['Old town', 'Gyeongpo, Chodang and Anmok', 'Jeongdongjin', 'Jumunjin and Yeongok', 'Forests and valleys'],
    basics: 'Visitor information', address: 'Address', hours: 'Hours', fee: 'Admission', phone: 'Contact', info: 'Visitor information and venue links',
    visit: 'Plan your visit', transit: 'Getting there', map: 'Open in Google Maps', reviews: 'Read visitor reviews on Google Maps',
    plan: 'Check opening and admission details before setting out.', photo: 'Photo', local: 'Local name',
    directions: 'Get directions from Gangneung Jungang Market', related: 'More places in this area',
    tips: ['Pair the old town lanes and historic buildings with a market visit.', 'Budget travel time between the lake and the seaside stops.', 'If taking the train to Jeongdongjin, choose your return departure first.', 'Check your return transport in Jumunjin and Yeongok before setting off.', 'Leave time to exit the forest or valley before dark.'],
  },
  zh: {
    nearby: '江陵中央市场周边游览', groups: ['江陵老城', '镜浦、草堂与安木', '正东津', '注文津与连谷', '森林与溪谷'],
    basics: '基础信息', address: '地址', hours: '开放时间', fee: '门票', phone: '咨询', info: '开放与入场指引',
    visit: '游览顺序', transit: '交通指南', map: '在 Google 地图上查看', reviews: '在 Google 地图查看游客评价',
    plan: '出发前先查看开放时间和入场安排。', photo: '照片', local: '当地名称',
    directions: '查看从江陵中央市场出发的路线', related: '同一地区的其他景点',
    tips: ['把老城巷道和历史建筑与市场安排在同一趟行程。', '湖畔与海岸景点之间单独留出交通时间。', '搭火车去正东津时，先定好返程班次。', '安排注文津与连谷行程前，先看返程交通。', '走森林或溪谷步道时，留足天黑前返回的时间。'],
  },
  ja: {
    nearby: '江陵中央市場周辺の観光スポット', groups: ['旧市街', '鏡浦・草堂・安木', '正東津', '注文津・連谷', '森林と渓谷'],
    basics: '基本情報', address: '住所', hours: '営業時間', fee: '入場料', phone: '問い合わせ', info: '開館・入場案内',
    visit: '巡り方', transit: 'アクセス', map: 'Google マップで開く', reviews: 'Google マップで口コミを読む',
    plan: '出発前に開館時間と入場案内を確認しましょう。', photo: '写真', local: '現地名称',
    directions: '江陵中央市場からの経路を見る', related: '同じエリアの観光スポット',
    tips: ['市場と一緒に旧市街の路地や歴史的建造物を巡りましょう。', '湖畔と海岸の間の移動時間も見込んでおきましょう。', '列車で正東津へ行く場合は帰りの便を先に決めましょう。', '注文津・連谷では帰りの交通手段を先に確認しましょう。', '森林や渓谷では日が暮れる前に戻れる時間を確保しましょう。'],
  },
};
