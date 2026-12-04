import { additionalNearbyPlaces } from './nearby-expansion';

export type NearbyLanguage = 'zh' | 'en' | 'ja' | 'ko';

export const nearbyLabels = {
  "zh": {
    "nearby": "周边景点专页",
    "management": "管理与联络",
    "address": "地址",
    "hours": "开放时间",
    "cost": "费用",
    "transport": "交通方式",
    "route": "游览路线",
    "photos": "拍照与游览须知",
    "stay": "住宿建议",
    "reviews": "游客评价",
    "map": "打开 Google 地图",
    "source": "景点资料",
    "credit": "照片来源",
    "faq": "常见问题",
    "q1": "在哪里？",
    "q2": "几点开放？",
    "q3": "需要购票吗？",
    "q4": "怎么去？",
    "q5": "从哪里开始逛？",
    "rating": "Google 公开评分，查阅于 2026-12-04"
  },
  "en": {
    "nearby": "Nearby attraction guides",
    "management": "Management and contact",
    "address": "Address",
    "hours": "Hours",
    "cost": "Cost",
    "transport": "Getting there",
    "route": "Suggested route",
    "photos": "Photos and visitor tips",
    "stay": "Where to stay",
    "reviews": "Visitor reviews",
    "map": "Open in Google Maps",
    "source": "Visitor information",
    "credit": "Photo source",
    "faq": "Frequently asked questions",
    "q1": "Where is it?",
    "q2": "When is it open?",
    "q3": "Is there a charge?",
    "q4": "How do I get there?",
    "q5": "Where should I start?",
    "rating": "Public Google rating, checked 2026-12-04"
  },
  "ja": {
    "nearby": "周辺スポットガイド",
    "management": "管理・問い合わせ",
    "address": "所在地",
    "hours": "営業時間",
    "cost": "料金",
    "transport": "アクセス",
    "route": "散策ルート",
    "photos": "撮影・見学のコツ",
    "stay": "宿泊の目安",
    "reviews": "口コミ",
    "map": "Google マップで開く",
    "source": "施設案内",
    "credit": "写真の出典",
    "faq": "よくある質問",
    "q1": "どこにありますか？",
    "q2": "何時に開いていますか？",
    "q3": "料金はかかりますか？",
    "q4": "どうやって行きますか？",
    "q5": "どこから見学しますか？",
    "rating": "Google の公開評価、2026-12-04閲覧"
  },
  "ko": {
    "nearby": "주변 명소 가이드",
    "management": "관리 및 문의",
    "address": "주소",
    "hours": "운영 시간",
    "cost": "요금",
    "transport": "교통",
    "route": "추천 동선",
    "photos": "촬영 및 관람 팁",
    "stay": "숙박",
    "reviews": "방문 후기",
    "map": "Google 지도 열기",
    "source": "방문 정보",
    "credit": "사진 출처",
    "faq": "자주 묻는 질문",
    "q1": "어디에 있나요?",
    "q2": "언제 문을 여나요?",
    "q3": "요금이 있나요?",
    "q4": "어떻게 가나요?",
    "q5": "어디서부터 둘러보나요?",
    "rating": "Google 공개 평점, 2026-12-04 조회"
  }
};

export const nearbyPlaces = [
  {
    "slug": "jungang-market",
    "ko": "통영중앙전통시장",
    "address": "경상남도 통영시 중앙시장1길 14-16",
    "photo": "/gallery/tongyeong/jungang-market.webp",
    "credit": "https://bnews.vn/photo/kham-pha-thanh-pho-tongyeong-han-quoc/151557/trang-1.html",
    "source": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=77738",
    "rating": "4.0 / 5 (11,362)",
    "copy": {
      "zh": [
        "统营中央传统市场",
        "从东皮郎下坡，沿中央市场一街走进摊位区。靠近江邱安渔港的地理位置塑造了市场的商品特色，活鱼和干货各有专门街段。还可以找找螺钿漆器和统营蜂蜜面包。",
        "统营中央传统市场商人会 · +82 55-649-5225",
        "营业时间和休息日由各摊位决定",
        "按商品和餐饮消费",
        "从东皮郎沿巷道下坡到市场；从江邱安港沿岸步行至中央市场一街。市场有停车设施和洗手间。",
        "先逛活鱼摊，再比较干货摊，最后买一份蜂蜜面包带到港边。点餐时先问清鱼价、加工费和配菜是否分开结算。",
        "从通道边缘拍摊位招牌和鱼缸列线，给购物者和送货车留出空间。拍摄摊主前先征询同意。",
        "想早逛市场，可选江邱安或中央洞一带住宿。",
        "可从评价里比较各摊位的鱼鲜选择和现场加工体验。"
      ],
      "en": [
        "Tongyeong Jungang Market",
        "Walk downhill from Dongpirang to the stalls on Jungangsijang 1-gil. The fishing harbor has shaped the market’s specialties, with dedicated stretches for live and dried seafood. Look for mother-of-pearl lacquerware and Tongyeong honey bread, too.",
        "Tongyeong Jungang Market Merchants’ Association · +82 55-649-5225",
        "Hours and days off vary by stall",
        "Pay for purchases and meals",
        "Walk downhill from Dongpirang or follow the Gangguan waterfront to Jungangsijang 1-gil. Parking and restrooms are available.",
        "Start with the live fish stalls, compare dried seafood, then take a honey bun down to the harbor. Before ordering, ask how the fish, preparation and side dishes are priced.",
        "Frame the signs and rows of tanks from the edge of the aisle, leaving room for shoppers and deliveries. Ask vendors before taking their portraits.",
        "Stay near Gangguan or Jungang-dong for an early market visit.",
        "Browse reviews for visitors’ experiences choosing seafood and having it prepared on site."
      ],
      "ja": [
        "統営中央伝統市場",
        "東ピランから坂を下り、中央市場1ギルの露店へ。漁港に隣接する市場には、活魚や干物の専門通りがあります。螺鈿細工や統営名物のクルパンも探してみましょう。",
        "統営中央伝統市場商人会 · +82 55-649-5225",
        "営業時間・定休日は店舗ごとに異なります",
        "買い物・飲食代は店舗ごとに精算",
        "東ピランから坂を下るか、江邱安港の水辺から中央市場1ギルへ。駐車場とトイレがあります。",
        "活魚の店から干物の店へ進み、最後にクルパンを買って港へ。注文前に魚代・調理代・付け合わせの料金を聞きましょう。",
        "通路の端から看板と水槽が並ぶ様子を撮影。通行の邪魔にならないようにし、店員を撮る前には声をかけましょう。",
        "朝から市場を歩くなら江邱安港や中央洞周辺が便利です。",
        "口コミでは、魚の選び方やその場で調理してもらった体験を比較できます。"
      ],
      "ko": [
        "통영중앙전통시장",
        "동피랑에서 언덕을 내려와 중앙시장1길 좌판 사이로 들어갑니다. 강구안 어항 가까이에 자리해 활어와 건어물 전문 거리가 발달했습니다. 나전칠기와 통영 꿀빵도 찾아보세요.",
        "통영중앙전통시장 상인회 · +82 55-649-5225",
        "영업시간과 휴무일은 점포마다 다릅니다",
        "상품과 음식값은 점포에서 결제",
        "동피랑에서 걸어 내려오거나 강구안 물가를 따라 중앙시장1길로 갑니다. 주차장과 화장실이 있습니다.",
        "활어 골목에서 시작해 건어물 가게를 둘러보고 꿀빵을 사서 항구로 나가세요. 주문 전에 생선값과 손질비, 상차림 비용을 물어보세요.",
        "통로 가장자리에서 간판과 수조가 나란히 선 모습을 담으세요. 보행자와 배달 차량에 길을 내주고 상인을 찍기 전에는 먼저 물어보세요.",
        "이른 시간에 시장을 돌려면 강구안이나 중앙동 주변에 숙소를 잡으세요.",
        "후기에서 활어 선택과 현장 손질 경험을 비교해 보세요."
      ]
    },
    "ratingSource": "https://www.google.co.kr/travel/hotels/entity/ChoIpu36n_fT7bHYARoNL2cvMTFkXzhjcGhuaxAB",
    "extraPhoto": null
  },
  {
    "slug": "undersea-tunnel",
    "ko": "통영 해저터널",
    "address": "경상남도 통영시 도천1길 1",
    "photo": "/gallery/tongyeong/undersea-tunnel.webp",
    "credit": "https://www.tripadvisor.es/Attraction_Review-g844468-d7954492-Reviews-Undersea_Tunnel-Tongyeong_Gyeongsangnam_do.html",
    "source": "https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=4413802010000&pageNo=1_1_1_1",
    "rating": "4.0 / 5 (975)",
    "copy": {
      "zh": [
        "统营海底隧道",
        "从堂洞入口下坡，走过这条1932年完工的混凝土通道。全长483米，连接堂洞和美修洞。入口的「龙门达阳」题字点明了通道连接岛岸的用途。",
        "统营市 · +82 55-650-4683",
        "全天开放",
        "步行免费",
        "导航到道泉1街1号的堂洞入口；开车可找海底隧道公营停车场。",
        "先在堂洞端看入口匾额，再沿缓坡穿过通道，到美修洞端回望入口。只计划往返隧道的话，从同一入口出发和返回。",
        "白天站在堂洞入口侧边取景，把石拱、匾额和向下延伸的通道放进同一画面，避开通行线。",
        "同一天还要走东皮郎和中央市场，可住在江邱安港附近。",
        "查看步行游客的评价，了解入口坡道和往返时间。混凝土通道内的看点是工程与历史展板。"
      ],
      "en": [
        "Tongyeong Undersea Tunnel",
        "Descend from Dang-dong into a 483-meter concrete passage completed in 1932. It connects Dang-dong and Misu-dong. Above the entrance, the inscription Yongmundalyang refers to the link between the island and the mainland.",
        "City of Tongyeong · +82 55-650-4683",
        "Open 24 hours",
        "Free pedestrian access",
        "Use the Dang-dong entrance at 1 Docheon 1-gil. Drivers can use the Undersea Tunnel Public Parking Lot.",
        "Read the entrance plaque at Dang-dong, follow the sloping passage and look back at the Misu-dong portal. For an out-and-back walk, start and finish at the same entrance.",
        "In daylight, stand beside the Dang-dong portal to frame the stone arch, plaque and descending corridor while keeping the footpath clear.",
        "Stay near Gangguan if Dongpirang and Jungang Market are on the same day’s itinerary.",
        "Read walking reviews for the approach slopes and time needed. Inside the concrete passage, look for the engineering and history displays."
      ],
      "ja": [
        "統営海底トンネル",
        "堂洞側から坂を下ると、1932年完成のコンクリート通路に入ります。全長483メートルで堂洞と美修洞を結びます。入口に掲げられた「龍門達陽」の文字は、島と陸を結ぶ通路を表します。",
        "統営市 · +82 55-650-4683",
        "24時間通行可",
        "歩行者は無料",
        "道泉1ギル1の堂洞側入口へ。車の場合は海底トンネル公営駐車場を利用できます。",
        "堂洞側の扁額を見てから坂を下り、美修洞側まで歩いて入口を振り返ります。往復する場合は出発した入口へ戻りましょう。",
        "日中に堂洞側入口の脇から石のアーチ、扁額、坂を一枚に収めましょう。通路をふさがない位置から撮影できます。",
        "同じ日に東ピランと中央市場も訪ねるなら、江邱安港周辺の宿が便利です。",
        "口コミでは入口の坂や往復の所要時間を確認できます。コンクリート通路の中では工法や歴史の展示も見てみましょう。"
      ],
      "ko": [
        "통영 해저터널",
        "당동 입구에서 내려가면 1932년에 완공된 콘크리트 통로가 나옵니다. 길이 483m로 당동과 미수동을 잇습니다. 입구의 ‘용문달양’ 현판은 섬과 육지를 잇는 이 통로의 역할을 보여줍니다.",
        "통영시 · +82 55-650-4683",
        "24시간 개방",
        "도보 통행 무료",
        "도천1길 1의 당동 입구로 가세요. 차는 해저터널 공영주차장에 댈 수 있습니다.",
        "당동 입구의 현판을 보고 경사 통로를 걸어 미수동 입구를 돌아보세요. 왕복 일정이면 들어왔던 입구로 되돌아오면 됩니다.",
        "낮에 당동 입구 옆에서 돌 아치, 현판, 아래로 이어지는 통로를 한 화면에 담으세요. 통행로는 비워 둡니다.",
        "동피랑과 중앙시장도 같은 날 둘러본다면 강구안 근처 숙소가 편합니다.",
        "도보 방문 후기를 읽고 진입 경사와 왕복 시간을 가늠하세요. 콘크리트 통로에서는 공법과 역사 안내판을 볼 수 있습니다."
      ]
    },
    "ratingSource": "https://www.google.co.kr/travel/hotels/entity/ChoIpu36n_fT7bHYARoNL2cvMTFkXzhjcGhuaxAB",
    "extraPhoto": null
  },
  {
    "slug": "dpirang",
    "ko": "디피랑",
    "address": "경상남도 통영시 남망공원길 29",
    "photo": "/gallery/tongyeong/dpirang.webp",
    "credit": "https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=148088",
    "source": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=33205",
    "rating": null,
    "copy": {
      "zh": [
        "DPIRANG 夜间数字艺术公园",
        "南望山公园里的夜游步道全长约1.3公里。灯光和投影把东皮郎、西皮郎曾经的壁画编成故事。白天先看村里的画，晚上上山找找熟悉的图案。",
        "统营观光开发公社 · 1544-3303",
        "夜间分季节开放，末次入场见运营公告",
        "按年龄分档购票，票价和售票时段见运营方",
        "从江邱安港步行到南望公园路29号，按现场指示走到夜游入口；园区设停车设施。",
        "先在入口看当天的入场时段，沿灯光指示走完整条步道，在投影区停一停，再从指定出口下山。",
        "在投影区的步道边拍树影与光色，避免闪光灯干扰投影。山坡游线有暗处，穿便于走路的鞋。",
        "夜游后想步行回去，可在东湖洞或江邱安港周边选住宿。",
        "通过专属地图查看夜游评价，重点比较排队、暗处行走和同行儿童的体验。"
      ],
      "en": [
        "DPIRANG Nighttime Digital Art Park",
        "The after-dark trail in Nammangsan Park runs for about 1.3 kilometres. Light and projection retell the stories of former murals from Dongpirang and Seopirang. Visit the village in daylight, then look for familiar motifs on the night trail.",
        "Tongyeong Tourism Development Corporation · 1544-3303",
        "Night opening varies by season. Check the operator’s latest admission time.",
        "Age-based tickets. See the operator for prices and sales hours.",
        "Walk from Gangguan to 29 Nammanggongwon-gil and follow the signs to the night trail entrance. Parking is available.",
        "Check the admission window at the gate, follow the illuminated path, pause at the projections and take the marked exit downhill.",
        "Frame colour and tree shadows from the side of the trail. Keep flash off at projections and wear shoes suitable for the dark stretches of hillside path.",
        "Stay in Dongho-dong or near Gangguan for a walk back after the show.",
        "Open the site’s map listing for recent night-trail reviews about queues, dark stretches and visiting with children."
      ],
      "ja": [
        "ディピラン夜間デジタルアートパーク",
        "南望山公園にある夜の散策路は約1.3キロ。東ピランと西ピランにかつてあった壁画が、光と映像で物語になります。昼に壁画村を歩き、夜は見覚えのあるモチーフを探しましょう。",
        "統営観光開発公社 · 1544-3303",
        "夜間開園。季節別の最終入場時刻は運営元の案内を確認",
        "年齢別の入場券。料金と販売時間は運営元の案内を確認",
        "江邱安港から南望公園ギル29へ歩き、夜間コースの入口案内に従います。駐車場もあります。",
        "入口で入場枠を確認し、光の道を進みます。映像の前で立ち止まって鑑賞し、指定出口から坂を下ります。",
        "道の脇から木々の影と光を撮影。映像のそばではフラッシュを使わず、暗い坂道を歩きやすい靴で行きましょう。",
        "夜の散策後に歩いて戻るなら、東湖洞や江邱安港周辺の宿が便利です。",
        "地図の口コミで、待ち時間、暗い区間の歩きやすさ、子ども連れの体験を確認できます。"
      ],
      "ko": [
        "디피랑 야간 디지털 테마파크",
        "남망산공원의 약 1.3km 야간 산책로에서 동피랑과 서피랑의 사라진 벽화가 빛과 영상으로 되살아납니다. 낮에 벽화마을을 둘러본 뒤 밤길에서 익숙한 그림을 찾아보세요.",
        "통영관광개발공사 · 1544-3303",
        "계절별 야간 운영. 입장 마감 시간은 운영 공지에서 확인",
        "연령별 입장권 구매. 요금과 판매 시간은 운영사 안내 참고",
        "강구안에서 남망공원길 29까지 걸어가 야간 관람 입구 안내를 따르세요. 주차장이 있습니다.",
        "입구에서 입장 시간을 살핀 뒤 조명이 이어지는 길을 걷고 영상 구간에서 잠시 멈춰 보세요. 지정 출구로 내려옵니다.",
        "산책로 옆에서 나무 그림자와 빛을 함께 담아 보세요. 영상 구간에서는 플래시를 끄고, 어두운 언덕길을 걸을 신발을 준비하세요.",
        "야간 관람을 마치고 걸어서 돌아가려면 동호동이나 강구안 근처 숙소가 편합니다.",
        "지도에서 대기 줄, 어두운 구간, 아이와 함께한 관람 후기를 살펴보세요."
      ]
    },
    "ratingSource": null,
    "extraPhoto": null
  },
  {
    "slug": "gangguan-port",
    "ko": "강구안",
    "address": "경상남도 통영시 통영해안로 328",
    "photo": "/gallery/tongyeong/gangguan-port.webp",
    "credit": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=77863",
    "source": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=77863",
    "rating": null,
    "ratingSource": null,
    "copy": {
      "zh": [
        "江邱安港",
        "东皮郎山脚下的港湾把渔船、市场和朝鲜时代的水军故事连在一起。沿水边走到文化广场，看看停泊的渔船和纪念李舜臣的龟船复制品。",
        "统营观光咨询中心 · +82 55-650-0580",
        "港湾全年可游览，店铺各自营业",
        "岸边步行免费，附近停车收费",
        "从东皮郎走下山，穿过中央市场一带抵达统营海岸路328号。附近有收费停车场和洗手间。",
        "从文化广场看港湾 → 沿岸看渔船和龟船复制品 → 经中央市场上坡前往洗兵馆。",
        "黄昏从广场一端拍斜向港湾的船列和倒影。留在公共步道内，绕开装卸区。",
        "想早看渔船、晚上再拍倒影，可住中央洞或海岸路附近。",
        "查看地图上的近来评价，比较黄昏的倒影、步道体验和用餐选择。"
      ],
      "en": [
        "Gangguan Port",
        "Below Dongpirang, fishing boats, the market and Joseon naval history meet around one harbour. Walk to Culture Plaza to see the moored fishing fleet and replica turtle ships commemorating Admiral Yi Sun-sin.",
        "Tongyeong Tourist Information Center · +82 55-650-0580",
        "Waterfront open year-round. Shop hours vary.",
        "Free waterfront walk. Nearby parking is paid.",
        "Walk downhill from Dongpirang and pass the market area to 328 Tongyeonghaean-ro. Paid parking and restrooms are available nearby.",
        "Start at Culture Plaza → follow the quay past the boats and turtle-ship replicas → head uphill via the market towards Sebyeonggwan Hall.",
        "At dusk, shoot diagonally across the rows of boats and their reflections from the edge of the plaza. Stay on the public walkway outside loading areas.",
        "Stay near Jungang-dong or Tongyeonghaean-ro to see the fishing boats in the morning and come back for reflections at night.",
        "Check recent map reviews for dusk reflections, walking conditions and places to eat."
      ],
      "ja": [
        "江邱安港",
        "東ピランの麓に広がる港には、漁船、市場、朝鮮時代の水軍の歴史が集まります。文化広場まで歩き、停泊する漁船や李舜臣を記念した亀甲船のレプリカを見てみましょう。",
        "統営観光案内所 · +82 55-650-0580",
        "港辺は通年散策可。店舗の営業時間は個別。",
        "岸辺の散策は無料。周辺駐車場は有料。",
        "東ピランから坂を下り、市場周辺を通って統営海岸路328へ。近くに有料駐車場とトイレがあります。",
        "文化広場 → 岸辺の漁船と亀甲船のレプリカ → 中央市場を経て洗兵館へ。",
        "夕暮れには広場の端から船列と水面の反射を斜めに撮影。荷役区域を避け、公共歩道から撮影します。",
        "朝の漁船と夜の水面を両方見るなら中央洞や海岸路周辺の宿が便利です。",
        "地図の新しい口コミで夕景、歩道の様子、食事処を比較できます。"
      ],
      "ko": [
        "강구안",
        "동피랑 아래 항구에는 어선과 시장, 조선 수군의 역사가 한데 모입니다. 문화마당까지 물가를 따라 걸으며 정박한 어선과 이순신 장군을 기리는 거북선 모형을 살펴보세요.",
        "통영 관광안내소 · +82 55-650-0580",
        "항구는 연중 둘러볼 수 있으며 점포별 영업시간은 다릅니다.",
        "물가 산책 무료, 인근 주차장 유료.",
        "동피랑에서 내려와 중앙시장 일대를 지나 통영해안로 328로 가세요. 인근에 유료 주차장과 화장실이 있습니다.",
        "문화마당에서 시작 → 물가에서 어선과 거북선 모형 보기 → 중앙시장을 거쳐 세병관까지 오르기.",
        "해 질 무렵 광장 끝에서 어선과 반영을 비스듬히 담으세요. 공용 보행로를 이용하고 하역 구역은 비워 둡니다.",
        "아침 어선과 밤 반영을 모두 보고 싶다면 중앙동이나 해안로 주변에 숙소를 잡으세요.",
        "지도에서 최근 후기를 읽고 저녁 풍경과 보행로, 식사 선택지를 비교해 보세요."
      ]
    },
    "extraPhoto": null
  },
  {
    "slug": "seopirang-park",
    "ko": "서피랑공원",
    "address": "경상남도 통영시 충렬로 22",
    "photo": "/gallery/tongyeong/seopirang-park.webp",
    "credit": "https://www.welfarehello.com/community/hometownNews/295059d3-895c-47b7-9157-6660fd98f58d",
    "source": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=219097",
    "rating": "4.6 / 5 (7)",
    "ratingSource": "https://wanderlog.com/place/details/8756724/seopirang-park",
    "copy": {
      "zh": [
        "西皮郎公园",
        "从港湾西侧上坡，沿彩绘的 99 阶进入西皮郎公园。继续走到山顶的西浦楼，隔着港湾回望东皮郎，把两座山坡和旧城的布局连起来看。",
        "统营观光咨询中心 · +82 55-650-0580",
        "全天开放",
        "免费",
        "从江邱安港往忠烈路22号方向步行，认准西皮郎 99 阶入口。公园内无停车场。",
        "从 99 阶底端上坡 → 经过山间步道 → 到西浦楼看江邱安港 → 下坡前往忠烈祠。",
        "在台阶边拍彩绘立面，到山顶再用西浦楼屋檐框住海湾。雨后踩稳台阶，给邻居留出通行空间。",
        "想一天走完东西两座山坡，可选江邱安港周边住宿。",
        "查看评价时留意台阶坡度和山顶视野，带幼儿或推车到访前尤其值得参考。"
      ],
      "en": [
        "Seopirang Park",
        "Climb the painted 99 Stairs from the west side of the harbour. Continue through the park to Seoporu Pavilion, where you can look across the water towards Dongpirang and see how the two hills frame the old town.",
        "Tongyeong Tourist Information Center · +82 55-650-0580",
        "Open 24 hours",
        "Free",
        "Walk from Gangguan toward 22 Chungnyeol-ro and look for the 99 Stairs entrance. The park has no on-site parking.",
        "Climb the 99 Stairs → follow the hillside path → look out from Seoporu → descend towards Chungnyeolsa Shrine.",
        "Photograph the painted risers from the side, then frame the bay with the pavilion eaves. Take care on wet steps and leave space for residents to pass.",
        "Stay near Gangguan to visit both hills in one day on foot.",
        "Check reviews for the gradient and the summit view, especially if you are travelling with young children or a stroller."
      ],
      "ja": [
        "西ピラン公園",
        "港の西側から彩色された99階段を上り、西ピラン公園へ。山頂の西浦楼まで進むと、港越しに東ピランが見え、二つの丘と旧市街の位置関係がよく分かります。",
        "統営観光案内所 · +82 55-650-0580",
        "24時間開放",
        "無料",
        "江邱安港から忠烈路22の方向へ歩き、99階段の入口へ。公園内に駐車場はありません。",
        "99階段 → 丘の散策路 → 西浦楼の眺望 → 坂を下って忠烈祠へ。",
        "階段の端から彩色を撮り、山頂では西浦楼の軒で湾を切り取ります。雨上がりは足元に気を付け、住民の通り道を空けましょう。",
        "二つの丘を一日で歩くなら江邱安港周辺の宿が便利です。",
        "幼児連れやベビーカーで訪れる際は、口コミで階段の勾配と山頂の見晴らしを確認しましょう。"
      ],
      "ko": [
        "서피랑공원",
        "항구 서쪽에서 색칠된 99계단을 오르면 서피랑공원입니다. 정상 서포루에서 항구 건너 동피랑을 바라보면 두 언덕과 옛 도심의 지형이 한눈에 들어옵니다.",
        "통영 관광안내소 · +82 55-650-0580",
        "24시간 개방",
        "무료",
        "강구안에서 충렬로 22 방향으로 걸어 99계단 입구를 찾으세요. 공원 내 주차장은 없습니다.",
        "99계단 오르기 → 언덕길 걷기 → 서포루에서 전망 보기 → 충렬사 쪽으로 내려가기.",
        "계단 옆에서 색칠된 단을 담고 정상에서는 서포루 처마 너머로 항구를 찍어 보세요. 비 온 뒤에는 발밑을 살피고 주민 통행로는 비워 둡니다.",
        "하루에 두 언덕을 걸으려면 강구안 주변 숙소가 편합니다.",
        "어린아이와 함께 가거나 유모차를 가져간다면 후기에서 계단 경사와 정상 전망을 확인하세요."
      ]
    },
    "extraPhoto": {
      "url": "/gallery/tongyeong/seopirang-park-stairs.webp",
      "credit": "https://view.nate.com/travel/view/89939/",
      "alt": {
        "zh": "西皮郎公园彩绘 99 阶",
        "en": "The painted 99 Stairs at Seopirang Park",
        "ja": "西ピラン公園の彩色された99階段",
        "ko": "서피랑공원 색칠된 99계단"
      }
    }
  },
  {
    "slug": "chungnyeolsa-shrine",
    "ko": "통영 충렬사",
    "address": "경상남도 통영시 여황로 251",
    "photo": "/gallery/tongyeong/chungnyeolsa-shrine.webp",
    "credit": "https://www.welfarehello.com/community/hometownNews/158bb64d-1640-4800-9b08-8d1edaf5ce94",
    "source": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=77574",
    "rating": null,
    "ratingSource": null,
    "copy": {
      "zh": [
        "统营忠烈祠",
        "走过石阶和门楼，进入祭祀李舜臣的祠院。正殿供奉牌位与画像，东西斋用于准备祭礼。春秋祭典延续了这里的纪念传统。",
        "统营忠烈祠财团法人 · +82 55-645-3229",
        "3–10 月 09:00–18:00，11–2 月 09:00–17:00",
        "成人 ₩1,000，青少年 ₩700，儿童 ₩500",
        "从西皮郎下坡走到余篁路251号。祠院有收费停车设施和洗手间。",
        "从门楼上台阶 → 看东西斋与院落布局 → 参观正殿及展厅。碰上祭礼时按现场引导通行。",
        "从石阶下方拍门楼和两侧石墙。进入祭祀空间后放轻声音，按现场标识拍摄。",
        "计划步行连游忠烈祠和洗兵馆，可选统营旧城住宿。",
        "浏览地图上的参观评价，重点看台阶、展厅和春秋祭礼的参观体验。"
      ],
      "en": [
        "Tongyeong Chungnyeolsa Shrine",
        "Climb the stone steps through the gate into the shrine dedicated to Admiral Yi Sun-sin. His memorial tablet and portrait are housed in the main shrine, and the east and west quarters support the spring and autumn rites.",
        "Tongyeong Chungnyeolsa Foundation · +82 55-645-3229",
        "Mar–Oct 09:00–18:00. Nov–Feb 09:00–17:00.",
        "Adults ₩1,000, teenagers ₩700, children ₩500",
        "Walk down from Seopirang to 251 Yeohwang-ro. Paid parking and restrooms are available.",
        "Climb from the gate → read the layout of the east and west quarters → visit the main shrine and exhibition hall. Follow staff directions during ceremonies.",
        "Photograph the gate and flanking stone walls from below the staircase. Keep voices low in ceremonial spaces and follow posted photography rules.",
        "Stay in the old town to visit Chungnyeolsa and Sebyeonggwan Hall on foot.",
        "Use the map’s visitor reviews for accounts of the steps, exhibition hall and seasonal ceremonies."
      ],
      "ja": [
        "統営忠烈祠",
        "石段と門を抜けると、李舜臣を祭る祠堂に入ります。正殿には位牌と肖像があり、東斎と西斎は祭礼の準備に使われます。春と秋には今も祭礼が行われます。",
        "財団法人統営忠烈祠 · +82 55-645-3229",
        "3〜10月 09:00〜18:00、11〜2月 09:00〜17:00",
        "大人1,000ウォン、青少年700ウォン、子ども500ウォン",
        "西ピランから坂を下り、余篁路251へ。有料駐車場とトイレがあります。",
        "門から石段を上る → 東斎と西斎の配置を見る → 正殿と展示室へ。祭礼時は係員の案内に従いましょう。",
        "石段の下から門と両側の石垣を撮影。祭祀空間では静かに見学し、撮影表示に従いましょう。",
        "忠烈祠と洗兵館を歩いて巡るなら旧市街の宿が便利です。",
        "地図の口コミで石段や展示室、春と秋の祭礼の見学体験を確認できます。"
      ],
      "ko": [
        "통영 충렬사",
        "돌계단과 문루를 지나면 이순신 장군을 모신 사당입니다. 본전에는 위패와 영정이 있고 동재와 서재에서는 제례를 준비합니다. 봄과 가을에는 지금도 제향을 올립니다.",
        "재단법인 통영충렬사 · +82 55-645-3229",
        "3~10월 09:00~18:00, 11~2월 09:00~17:00",
        "어른 1,000원, 청소년 700원, 어린이 500원",
        "서피랑에서 내려와 여황로 251로 걸어갑니다. 유료 주차장과 화장실이 있습니다.",
        "문루에서 계단 오르기 → 동재와 서재 배치 살피기 → 본전과 전시관 둘러보기. 제향 중에는 현장 안내를 따르세요.",
        "계단 아래에서 문루와 양옆 돌담을 담아 보세요. 제향 공간에서는 목소리를 낮추고 촬영 안내를 지킵니다.",
        "충렬사와 세병관을 도보로 잇고 싶다면 통영 구도심에 숙소를 잡으세요.",
        "지도 후기에서 돌계단, 전시관, 봄·가을 제향 관람 경험을 살펴볼 수 있습니다."
      ]
    },
    "extraPhoto": null
  },
  {
    "slug": "sebyeonggwan-hall",
    "ko": "통영 세병관",
    "address": "경상남도 통영시 세병로 27",
    "photo": "/gallery/tongyeong/sebyeonggwan-hall.webp",
    "credit": "https://www.tripadvisor.com/Attraction_Review-g844468-d7244534-Reviews-Sebyeonggwan_Hall-Tongyeong_Gyeongsangnam_do.html",
    "source": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=79447",
    "rating": "4.4 / 5 (597)",
    "ratingSource": "https://www.google.co.kr/travel/hotels/entity/ChoIpu36n_fT7bHYARoNL2cvMTFkXzhjcGhuaxAB",
    "copy": {
      "zh": [
        "统营洗兵馆",
        "洗兵馆始建于1605年，是三道水军统制营的核心建筑。站在庭院看石台上的排柱、开敞厅身和宽屋檐，再找正面「洗兵館」匾额，读懂建筑名称里战后洗去兵器尘土的寓意。",
        "统制营参观处 · +82 55-645-3805",
        "3–10 月 09:00–18:00，11–2 月 09:00–17:00",
        "统制营及洗兵馆联票，成人 ₩3,000，青少年 ₩2,000，儿童 ₩1,000",
        "从中央市场一带上坡至洗兵路27号，按三道水军统制营入口入场。设有停车设施。",
        "从统制营入口进场 → 走到洗兵馆前院看排柱 → 回到馆区公共通道，再往西皮郎公园走。",
        "在前院一角斜拍石台和成排木柱，或在正面保留整条屋脊。留在开放参观区域。",
        "搭配江邱安港和忠烈祠，住中央洞一带较方便。",
        "查阅地图评价了解馆区步行与参观体验，留出时间比较洗兵馆正面和侧面。"
      ],
      "en": [
        "Tongyeong Sebyeonggwan Hall",
        "First built in 1605, Sebyeonggwan was the principal hall of the naval headquarters for three provinces. From the courtyard, study the rows of timber columns, the open hall and the broad eaves. The name on the plaque evokes washing weapons clean after war.",
        "Tongjeyeong visitor office · +82 55-645-3805",
        "Mar–Oct 09:00–18:00. Nov–Feb 09:00–17:00.",
        "Joint headquarters and hall ticket: adults ₩3,000, teenagers ₩2,000, children ₩1,000",
        "Walk uphill from Jungang Market to 27 Sebyeong-ro and enter through the Tongjeyeong gate. Parking is available.",
        "Enter the headquarters → study the column rows from the hall courtyard → return to the marked path and continue west towards Seopirang.",
        "From a courtyard corner, frame the stone platform and rows of columns, or stand front-on to capture the whole ridge. Stay in the areas open to visitors.",
        "Jungang-dong is convenient for combining Gangguan, the hall and Chungnyeolsa on foot.",
        "Use the map reviews for the walking and visiting experience. Allow time to compare the hall from the front and side."
      ],
      "ja": [
        "統営洗兵館",
        "1605年創建の洗兵館は三道水軍統制営の中心建物です。前庭から石壇に並ぶ木柱と開放的な堂、広い軒を見上げます。正面の「洗兵館」の扁額には、戦の後に武器を洗い清める意味が込められています。",
        "統制営観覧窓口 · +82 55-645-3805",
        "3〜10月 09:00〜18:00、11〜2月 09:00〜17:00",
        "統制営と洗兵館の共通券。大人3,000ウォン、青少年2,000ウォン、子ども1,000ウォン。",
        "中央市場から坂を上り、洗兵路27の三道水軍統制営の入口へ。駐車場があります。",
        "統制営の入口 → 前庭から洗兵館の柱列を見る → 公開通路に戻り西ピラン公園方面へ。",
        "前庭の角から石壇と柱を斜めに撮影するか、正面から屋根全体を収めます。公開区域内から撮影しましょう。",
        "江邱安港と忠烈祠も歩くなら中央洞周辺の宿が便利です。",
        "地図の口コミで敷地内の歩き方や見学体験を確認できます。正面と側面の違いも見比べましょう。"
      ],
      "ko": [
        "통영 세병관",
        "1605년에 처음 지은 세병관은 삼도수군통제영의 중심 건물입니다. 마당에서 돌기단 위 기둥의 열과 열린 대청, 넓은 처마를 살펴보세요. ‘세병관’ 현판에는 전쟁 뒤 무기를 씻는다는 뜻이 담겼습니다.",
        "삼도수군통제영 관람 문의 · +82 55-645-3805",
        "3~10월 09:00~18:00, 11~2월 09:00~17:00",
        "통제영·세병관 통합 관람료: 어른 3,000원, 청소년 2,000원, 어린이 1,000원",
        "중앙시장 쪽에서 세병로 27까지 오르막을 걸어 삼도수군통제영 입구로 들어갑니다. 주차장이 있습니다.",
        "통제영 입구 → 세병관 앞마당에서 기둥 열 보기 → 관람로로 돌아 나와 서피랑공원 방면으로 걷기.",
        "앞마당 구석에서 기단과 기둥을 비스듬히 담거나 정면에서 지붕선을 한 장에 담으세요. 공개 관람 구역을 이용합니다.",
        "강구안과 충렬사까지 걸어서 둘러보려면 중앙동 주변 숙소가 편합니다.",
        "지도에서 걷기와 관람 후기를 살펴보고 건물의 정면과 측면을 비교할 시간을 남겨 두세요."
      ]
    },
    "extraPhoto": null
  },
  ...additionalNearbyPlaces,
];
