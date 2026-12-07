import type { NearbyLanguage } from './nearby';

type Localized<T> = Record<NearbyLanguage, T>;

export const nearbyEditorial: Record<string, Localized<[history: string, photoSpot: string]>> = {
  "isang-yun-memorial": {
    "zh": [
      "这里在尹伊桑故居旁，柏林时期的乐器及个人物件让作曲家的旅居经历具体可见。",
      "从坡地广场斜拍展馆外观；室内拍摄遵守馆内标识。"
    ],
    "en": [
      "The site adjoins Yun's birthplace. Instruments and personal belongings from his Berlin years connect the composer to the places where he lived and worked.",
      "Frame the hall from the sloping plaza. Follow the posted rules for indoor photography."
    ],
    "ja": [
      "生家に隣接した施設です。楽器やベルリン時代の遺品に、作曲家が暮らし制作した環境が伝わります。",
      "傾斜広場から記念館の外観を斜めに撮れます。館内では撮影表示に従ってください。"
    ],
    "ko": [
      "생가 옆에 조성된 시설입니다. 베를린 시절에 쓰던 물건과 악기를 보며 작곡가가 살고 작업했던 환경을 떠올릴 수 있습니다.",
      "경사광장에서 기념관 외관을 비스듬히 찍고 실내 촬영 표지를 따르세요."
    ]
  },
  "donam-breakwater-lighthouse": {
    "zh": [
      "灯塔最早于 1986 年点亮，柱列式外形让它兼有航标和港口建筑的辨识度。",
      "站在港内一侧，用长焦把灯塔和对岸山脊压进同一画面。"
    ],
    "en": [
      "First lit in 1986, the lighthouse has a columned design that gives the navigation marker a distinctive harbour profile.",
      "Use a longer lens from inside the harbour to frame the light against the opposite ridge."
    ],
    "ja": [
      "1986年に初点灯。柱が並ぶ外観が港から見ても目を引く航路標識です。",
      "港の内側から望遠で、灯台と対岸の稜線を重ねて撮れます。"
    ],
    "ko": [
      "1986년에 처음 불을 밝혔습니다. 기둥이 나란히 솟은 형태라 항구 안쪽에서도 한눈에 알아볼 수 있습니다.",
      "항 안쪽에서 망원으로 등대와 건너편 능선을 함께 담으세요."
    ]
  },
  "triathlon-square": {
    "zh": [
      "广场以铁人三项比赛用途兴建。宽阔的铺装让赛事集结与日常滨水活动共存。",
      "站在广场陆侧，把铺地、船桅与山坡分成前中后三层。"
    ],
    "en": [
      "Built for triathlon events, the plaza's broad paving serves race assembly and everyday waterfront use.",
      "From the landward side, use paving, masts and hillside as foreground, middle ground and background."
    ],
    "ja": [
      "トライアスロン大会のため整備された広場です。広い舗装面は大会の集合にも日常の散歩にも使われます。",
      "陸側から舗装、マスト、山の斜面を手前・中央・奥に重ねて撮れます。"
    ],
    "ko": [
      "철인 3종 경기를 위해 조성된 광장으로, 넓은 포장 공간을 대회 집결과 일상 산책에 함께 씁니다.",
      "육지 쪽에서 바닥 포장과 돛대, 산비탈이 세 겹으로 보이게 담아 보세요."
    ]
  },
  "tongyeong-hyanggyo": {
    "zh": [
      "乡校承担地方教育与祭礼。门楼、讲学空间和祭祀空间的顺序反映出这两种用途。",
      "站在公共道路宽处斜拍门柱和屋脊，给车辆留通道。"
    ],
    "en": [
      "Hyanggyo combined local education and ritual. The progression from gate to teaching and ceremonial space reflects those roles.",
      "Use a wide spot on the public road to frame the pillars and roof ridge without blocking traffic."
    ],
    "ja": [
      "郷校は教育と祭礼の場でした。門、講学施設、祭祀施設へと続く配置に二つの役割が表れています。",
      "車の通行を妨げないよう、道の広い所から柱と棟を斜めに撮影しましょう。"
    ],
    "ko": [
      "향교는 지역 교육과 제례를 함께 맡았습니다. 문과 강학 공간, 제례 공간이 이어지는 배치에서 두 역할을 읽을 수 있습니다.",
      "공용 도로가 넓어지는 곳에서 기둥과 지붕선을 비스듬히 담으세요."
    ]
  },
  "hansan-battle-square": {
    "zh": [
      "广场纪念闲山岛海战胜利，亦作为统营闲山大捷庆典的活动场地。",
      "从铺地边缘斜拍雕塑，避开临时舞台和进出车辆。"
    ],
    "en": [
      "The square commemorates the victory at Hansan Island and serves as a venue for the Tongyeong Hansan Battle Festival.",
      "Frame the sculpture diagonally from the edge of the paving, leaving clear of temporary stages and vehicle access."
    ],
    "ja": [
      "閑山島の海戦での勝利を記念する広場で、統営閑山大捷祭の会場にもなります。",
      "舗装面の端から斜めに記念像を撮影。仮設舞台や車の出入口は避けましょう。"
    ],
    "ko": [
      "한산도 해전의 승리를 기리고 통영한산대첩축제 행사장으로도 쓰이는 광장입니다.",
      "포장 가장자리에서 조형물을 비스듬히 찍되 임시 무대와 차량 출입구를 비워 주세요."
    ]
  },
  "tongyeong-marine-sports-centre": {
    "zh": [
      "艇库、帆船协会办公空间和水边设施集中在这里，让训练与港湾观光使用同一海岸。",
      "从开放步道拍码头和桅杆，给出入水设施留空间。"
    ],
    "en": [
      "The site brings a boat store, sailing association offices and launch facilities together, supporting training as well as sightseeing.",
      "Photograph the marina and masts from the open walkway and keep boat access clear."
    ],
    "ja": [
      "艇庫とヨット協会の事務所、発着設備が集まり、練習と観光に使われています。",
      "公開の歩道から桟橋とマストを撮影し、船の出入口は空けておきましょう。"
    ],
    "ko": [
      "정고장과 요트협회 사무실, 선박 출입 시설이 있어 훈련과 항구 관광이 한 해안에서 이루어집니다.",
      "공개 보행로에서 선착장과 돛대를 담고 보트 출입 구역을 비워 주세요."
    ]
  },
  "dara-ferry-port": {
    "zh": [
      "达牙港服务山阳邑外侧多处离岛。港区的工作节奏以靠泊、补给和岛上居民往返为主。",
      "从公共候船区取景，把船首与两侧绿坡纳入画面。"
    ],
    "en": [
      "Dara Port serves several islands off Sanyang-eup. Berthing, supplies and regular island travel shape the harbour's daily activity.",
      "From the public waiting area, frame the boat bows between the wooded slopes."
    ],
    "ja": [
      "達牙港は山陽邑沖の島々を結び、接岸や物資の運搬、住民の往来を支える港です。",
      "公共の待合エリアから船首と両側の緑の斜面を撮影できます。"
    ],
    "ko": [
      "달아항은 산양읍 바깥의 섬들을 잇습니다. 접안과 물자 운송, 주민들의 오가는 길이 항구의 일상을 이룹니다.",
      "공용 대기 구역에서 뱃머리와 양쪽 숲 비탈을 함께 담아 보세요."
    ]
  },
  "tongyeong-civic-cultural-centre": {
    "zh": [
      "会馆于 1997 年建成，设大小剧场与展厅，依南望山坡而建，与同一山坡上的夜间灯光步道分属不同场地。",
      "从前广场斜拍阶梯、楼体和山坡，留出入场队列空间。"
    ],
    "en": [
      "Built in 1997, the centre occupies the Nammangsan slope with two performance halls and exhibition rooms. The night light trail on the hillside has its own operation.",
      "Frame the stairs, building and slope diagonally from the plaza. Leave space for entrance queues."
    ],
    "ja": [
      "1997年に開館し、南望山の斜面に大小の劇場と展示室を備えています。同じ斜面の夜間ライトアップ散策路は別の企画です。",
      "正面広場から階段と建物、斜面を斜めに撮影。入場待ちの列を妨げないようにしましょう。"
    ],
    "ko": [
      "1997년에 건립되어 남망산 비탈에 대극장과 소극장, 전시실을 갖췄습니다. 같은 산에 있는 야간 조명 산책 코스와는 별도로 운영됩니다.",
      "광장에서 계단과 건물, 산비탈을 비스듬히 담고 관객 대기 줄을 비워 주세요."
    ]
  },
  "traditional-craft-hall": {
    "zh": [
      "统营的螺钿工艺以鲍鱼、海螺等贝壳制成薄片，在深色漆面上拼出纹样。馆内也介绍统制营十二工房，适合把海港物产和手艺的分工联系起来。",
      "先从道南路一侧找橙顶正门，再走向前庭。"
    ],
    "en": [
      "Tongyeong inlay uses thin pieces of shells such as abalone and conch to form patterns on dark lacquer. The displays on the naval headquarters' twelve workshops link local materials to different trades.",
      "From Donam-ro, pick out the orange-roofed entrance before crossing the forecourt."
    ],
    "ja": [
      "統営の螺鈿では、アワビや巻貝などの薄片を並べて濃色の漆面に模様を作ります。統制営の十二工房の展示から、港の材料と職人の仕事のつながりも見えてきます。",
      "道南路からオレンジ色の屋根を目印に正面入口を探し、前庭に入ります。"
    ],
    "ko": [
      "통영 나전은 전복이나 소라 등의 얇은 껍데기 조각을 짙은 옻칠 바탕 위에 배열해 무늬를 만듭니다. 통제영 열두 공방 전시를 보면 항구의 재료와 각 장인의 일이 어떻게 이어지는지 알 수 있습니다.",
      "도남로에서 주황색 지붕의 정문을 찾아 앞마당으로 들어가세요."
    ]
  },
  "tongyeong-concert-hall": {
    "zh": [
      "音乐厅于 2014 年开放，为统营国际音乐节提供固定场地。主音乐厅设 1,309 席，黑盒剧场采用另一种空间布局。",
      "先从道路一侧进入广场，退到广场边缘看两座厅的体量。"
    ],
    "en": [
      "Opened in 2014, the waterfront venue gives the Tongyeong International Music Festival a permanent home. The main hall seats 1,309; the Black Box has a different layout.",
      "Start at the road-side plaza entrance and step back to see how the two wings sit together."
    ],
    "ja": [
      "2014年に開館し、統営国際音楽祭の拠点になりました。主ホールは1,309席で、ブラックボックスは異なる空間構成です。",
      "道路側から広場に入り、広場の端から二つの棟の形を見比べましょう。"
    ],
    "ko": [
      "2014년에 개관한 통영국제음악제의 상설 거점입니다. 콘서트홀은 1,309석이며 블랙박스는 공간 구성이 다릅니다.",
      "도로 쪽에서 광장으로 들어와 가장자리에서 두 건물의 형태를 비교해 보세요."
    ]
  },
  "yonghwasa-temple": {
    "zh": [
      "寺院在 18 世纪迁至现址并以龙华寺之名重建。普光殿与供奉弥勒佛的龙华殿，提供了两处观察朝鲜时代佛寺格局的视角。",
      "自山门上行，先看各座殿宇怎样沿坡分层。"
    ],
    "en": [
      "The complex moved to its present site and was rebuilt under the name Yonghwasa in the 18th century. Bogwangjeon and Yonghwajeon, which enshrines Maitreya, offer two perspectives on the layout of a Joseon-era temple.",
      "From the gate, look uphill to see how the halls are set at different levels."
    ],
    "ja": [
      "18世紀に現在地へ移り、龍華寺の名で再建されました。普光殿と弥勒仏を祀る龍華殿から、朝鮮時代の寺院の配置を観察できます。",
      "山門から上を見て、斜面に沿って異なる高さに並ぶ堂宇を眺めましょう。"
    ],
    "ko": [
      "18세기에 절을 현재 자리로 옮겨 용화사라는 이름으로 중창했습니다. 보광전과 미륵불을 모신 용화전에서 조선시대 사찰의 공간 배치를 살펴볼 수 있습니다.",
      "입구에서 위를 올려다보면 여러 전각이 경사에 맞춰 층층이 놓인 모습이 보입니다."
    ]
  },
  "fisheries-science-museum": {
    "zh": [
      "展览把当地海里的生物、水产养殖与渔业放到同一条参观线上。看完展品后到室外庭院，从岸上观察展览所讲的海域。",
      "参观后走到面海的室外庭院，从这里可先观察近岸和外侧岛屿的层次。"
    ],
    "en": [
      "The exhibitions bring together local marine species, aquaculture and fisheries. After exploring the displays, step outside to look over the waters they describe.",
      "After the exhibits, start at the outdoor grounds to see the shore and outer islands in layers."
    ],
    "ja": [
      "地元の海にすむ生き物、養殖、漁業をまとめて見学できます。展示の後に屋外へ出ると、紹介された海域を岸から見渡せます。",
      "展示の後は海側の屋外広場へ。近くの岸と沖の島が重なる眺めを楽しめます。"
    ],
    "ko": [
      "전시는 통영 바다의 생물과 양식, 어업을 한 동선에 담습니다. 관람을 마치고 밖으로 나가면 전시에서 소개한 바다를 육지에서 내려다볼 수 있습니다.",
      "전시를 보고 바다 쪽 야외마당으로 나와 가까운 해안과 먼 섬이 겹쳐 보이는 지점을 찾아보세요."
    ]
  },
  "jungang-market": {
    "zh": [
      "江邱安港的渔业贸易塑造了市场。活鱼摊的水槽、干货巷的吊架和港边的装卸空间，展示了海产从船上到餐桌的不同环节。",
      "从中央市场一街的干货摊入口取景，沿挂架拍向街内；买活鱼时先问清加工费。"
    ],
    "en": [
      "Harbour trade shaped the market. Live tanks, drying racks and the quay show successive stages between boat and table.",
      "Frame the drying racks from the mouth of Jungangsijang 1-gil. Ask about preparation charges before choosing fish."
    ],
    "ja": [
      "江邱安港の漁業が市場を育てました。活魚の水槽、干物の棚、岸壁の荷さばき場から魚が食卓に届く流れが分かります。",
      "中央市場1ギルの干物通りの入口から棚の列を撮ります。活魚は調理料金を先に確認しましょう。"
    ],
    "ko": [
      "강구안 어업이 시장을 키웠습니다. 활어 수조와 건어물 진열대, 부두의 하역 공간을 보면 배에서 식탁까지 이어지는 과정이 보입니다.",
      "중앙시장1길 건어물 골목 입구에서 진열대의 줄을 담으세요. 활어를 고르기 전에 손질비를 물어보세요."
    ]
  },
  "undersea-tunnel": {
    "zh": [
      "隧道把堂洞与美修洞接在一起。起点的石拱和下沉坡道形成内外转换，进入后可观察混凝土长廊和工程展板。",
      "从堂洞石拱侧面拍题字和斜坡，返程时再从美修洞一端观察两个门户的差异。"
    ],
    "en": [
      "The tunnel joins Dang-dong and Misu-dong. The stone arch and descending ramp mark the transition into a concrete gallery where panels explain the engineering.",
      "Frame the inscription and ramp from beside the Dang-dong arch, then compare the two portals on the return."
    ],
    "ja": [
      "堂洞と美修洞を結ぶトンネルです。石造アーチから坂を下るとコンクリートの通路に入り、工事を解説したパネルが見られます。",
      "堂洞側のアーチの脇から扁額と坂を撮り、帰りに両側の入口を見比べます。"
    ],
    "ko": [
      "당동과 미수동을 잇는 터널입니다. 돌 아치와 진입 경사로를 지나면 콘크리트 통로에 공사 안내판이 이어집니다.",
      "당동 아치 옆에서 현판과 경사를 담고, 돌아올 때 두 입구를 비교해 보세요."
    ]
  },
  "dpirang": {
    "zh": [
      "夜游借用了东皮郎和西皮郎壁画会更新的故事。树干、岩面与山路成为投影的背景，可以比较同一道图案在不同表面的变化。",
      "投影区站到步道边再拍，关闭闪光灯；带孩子时先约好走散后停下等候的位置。"
    ],
    "en": [
      "The night walk draws on the changing murals of Dongpirang and Seopirang. Trees, rock and the hillside path become projection surfaces, each catching light differently.",
      "Use the edge of the path and switch off your flash. Agree on a meeting point before entering with children."
    ],
    "ja": [
      "東ピランと西ピランで壁画が描き替えられる物語が夜の演出につながります。樹木や岩、坂道で光の見え方を比べられます。",
      "道の脇からフラッシュを切って撮影します。子ども連れは入場前に待ち合わせ場所を決めましょう。"
    ],
    "ko": [
      "동피랑과 서피랑에서 벽화가 바뀌어 온 이야기를 야간 산책로에 담았습니다. 나무와 바위, 비탈길에서 빛이 달리 보이는 모습을 살펴보세요.",
      "길 가장자리에서 플래시를 끄고 촬영하세요. 아이와 갈 때는 입장 전에 만날 장소를 정해 두세요."
    ]
  },
  "gangguan-port": {
    "zh": [
      "江邱安曾为统制营军船停泊，如今仍可见渔船。文化广场、泊位与沿街小店把海军记忆和日常港口生活连在一起。",
      "从文化广场向港湾斜拍，把近处渔船和远处山坡放在同一画面；雨天用岸边铺装步道。"
    ],
    "en": [
      "Naval vessels once moored here. Today the plaza, fishing berths and shopfronts place Tongyeong’s naval memory next to the working harbour.",
      "Shoot diagonally across the basin from Culture Plaza, with fishing boats in front and the hill behind. Use the paved walk in rain."
    ],
    "ja": [
      "かつて統制営の軍船が停泊した港です。文化広場、漁船の係留場所、通りの店が水軍の記憶と現在の港を結んでいます。",
      "文化広場から湾を斜めに撮り、手前の漁船と奥の丘を入れます。雨の日は舗装歩道を使いましょう。"
    ],
    "ko": [
      "통제영 군선이 정박하던 곳으로 지금은 어선이 보입니다. 문화마당과 선착장, 가게가 수군의 기억과 오늘의 항구를 잇습니다.",
      "문화마당에서 포구를 비스듬히 보며 어선과 뒤쪽 언덕을 담으세요. 비 오는 날에는 포장 산책로를 이용하세요."
    ]
  },
  "seopirang-park": {
    "zh": [
      "西皮郎是统营旧城西坡的街区。99 阶的彩绘紧贴民居，山顶西浦楼则把视野拉向江邱安与东皮郎，适合顺着高差读懂旧城。",
      "在台阶下沿扶手取景，再从西浦楼屋檐下拍港湾。走不惯陡阶时在山腰折返。"
    ],
    "en": [
      "Seopirang occupies the old town’s west hill. Painted steps run beside homes; the pavilion opens the view across Gangguan towards Dongpirang.",
      "Frame the handrail from the bottom of the 99 Steps, then use Seoporu’s eaves to frame the harbour. Turn back partway if the climb feels steep."
    ],
    "ja": [
      "西ピランは旧市街の西の丘です。民家に沿う彩色階段から山頂の西浦楼へ上がると、江邱安港越しに東ピランが見えます。",
      "99階段の下から手すりを入れ、西浦楼では軒越しに港を撮ります。急な階段が苦手なら途中で引き返しましょう。"
    ],
    "ko": [
      "서피랑은 구도심 서쪽 언덕입니다. 집 옆의 채색 계단을 올라 서포루에 서면 강구안 너머 동피랑까지 펼쳐집니다.",
      "99계단 아래에서 난간을 넣어 찍고 서포루 처마 아래에서 항구를 담으세요. 가파른 계단이 부담되면 중간에서 돌아가세요."
    ]
  },
  "chungnyeolsa-shrine": {
    "zh": [
      "忠烈祠为纪念李舜臣而建，至今保有春秋祭礼。门楼、石阶、东西斋与供奉牌位的正殿，沿院落形成由外及内的礼仪空间。",
      "在石阶下拍门楼与两侧石墙。若碰上祭礼，先看院内通行指示。"
    ],
    "en": [
      "Built to commemorate Admiral Yi, the shrine still holds seasonal rites. The gate, steps, side quarters and memorial hall mark stages of the ceremonial approach.",
      "Photograph the gate and walls from below the steps. Follow the courtyard signs during ceremonies."
    ],
    "ja": [
      "李舜臣を祭るために建てられ、春秋の祭礼が続いています。門、石段、東西の斎舎と正殿が、外から内へ向かう儀礼の空間をつくっています。",
      "石段の下から門と石垣を撮ります。祭礼時は境内の通行案内を先に確認しましょう。"
    ],
    "ko": [
      "이순신 장군을 기리기 위해 지은 사당으로 봄가을 제향이 이어집니다. 문루와 돌계단, 동재·서재, 본전은 바깥에서 안쪽으로 이어지는 제례 공간입니다.",
      "계단 아래에서 문루와 돌담을 담으세요. 제향이 열리면 마당의 통행 안내를 먼저 확인하세요."
    ]
  },
  "sebyeonggwan-hall": {
    "zh": [
      "洗兵馆始建于 1605 年，是三道水军统制营的核心建筑。宽屋檐下排列着木柱，开敞厅身使庭院与馆内视线贯通。",
      "站前院一角斜拍石台与柱列，走到正面再看「洗兵館」匾额。馆区门票和邻近忠烈祠分别办理。"
    ],
    "en": [
      "Founded in 1605, the hall was central to the three-province naval headquarters. The broad roof and open ranks of timber columns link the courtyard visually with the interior.",
      "Frame the plinth and columns from a courtyard corner, then read the plaque from the front. The nearby shrine has separate admission."
    ],
    "ja": [
      "1605年創建の洗兵館は三道水軍統制営の中心建物です。広い軒と開放的な柱列が、前庭と堂内を視覚的につなぎます。",
      "前庭の角から石壇と柱列を斜めに撮り、正面で扁額を見ます。忠烈祠の入場は別です。"
    ],
    "ko": [
      "1605년에 처음 세운 세병관은 삼도수군통제영의 중심 건물입니다. 넓은 처마와 열린 나무기둥 열이 앞마당과 대청의 시선을 잇습니다.",
      "마당 모서리에서 기단과 기둥을 비스듬히 담고, 정면 현판을 보세요. 충렬사 입장은 별도입니다."
    ]
  },
  "tongyeong-cable-car": {
    "zh": [
      "缆车把道南洞和弥勒山上站接起来。车窗内看到的是连续抬升的视角，上站展望台则适合停下分辨统营港及闲丽水道的岛屿。",
      "在上站栏杆后拍岛链，登顶步道和回程排队都要另留时间。"
    ],
    "en": [
      "The lift connects Donam-dong with the upper station on Mireuksan. The cabins offer a moving view; the upper deck lets you stop to distinguish the harbour and islands.",
      "Photograph the island chain from behind the upper railing. Allow separate time for the summit path and return queue."
    ],
    "ja": [
      "道南洞と弥勒山の上部駅を結ぶロープウェイです。車窓で景色が移り変わり、上部展望台では港と島々を立ち止まって見分けられます。",
      "上部展望台の柵の内側から島並みを撮ります。山頂への徒歩と下りの待ち時間も確保しましょう。"
    ],
    "ko": [
      "도남동과 미륵산 상부 정류장을 잇습니다. 곤돌라에서는 움직이는 풍경을, 전망대에서는 항구와 섬의 위치를 차분히 볼 수 있습니다.",
      "상부 전망대 난간 안쪽에서 섬들을 담으세요. 정상까지 걷는 시간과 하행 대기 시간도 남겨 두세요."
    ]
  },
  "mireuksan-mountain": {
    "zh": [
      "弥勒山位于弥勒岛中部，又因龙华寺而称龙华山。林坡、裸岩和开阔山脊让山顶海景与途中林景截然不同。",
      "在山脊开放观景处拍港湾层次；徒步登山与搭缆车后走上站步道是两种安排。"
    ],
    "en": [
      "Mireuksan rises in central Mireukdo and is also known as Yonghwasan after Yonghwasa. Wooded slopes and exposed rock lead to an open ridge above the islands.",
      "Shoot the harbour layers from the signed ridge viewpoint. A full hike is a different outing from the walk beyond the cable-car station."
    ],
    "ja": [
      "弥勒島中央の弥勒山は龍華寺にちなみ龍華山とも呼ばれます。樹林、露岩、尾根と進むにつれ、島を望む景色に変わります。",
      "尾根の展望場所から湾の重なりを撮ります。麓からの登山とロープウェイ上部駅からの散歩は別々に計画しましょう。"
    ],
    "ko": [
      "미륵도 가운데의 미륵산은 용화사에서 이름을 따 용화산이라고도 합니다. 숲과 바위를 지나 트인 능선에 오르면 섬들이 보입니다.",
      "능선의 전망 지점에서 항구의 겹을 담으세요. 들머리부터 오르는 산행과 케이블카 상부에서 걷는 일정은 따로 잡으세요."
    ]
  },
  "dara-park": {
    "zh": [
      "达牙公园利用弥勒岛南端的山坡高差，把朝向闲丽水道的展望台和步道接在一起。近岸和远岛之间的空隙能看出水道走向。",
      "从展望台内侧拍新观景设施与岛群，日落后沿原路走回停车区。"
    ],
    "en": [
      "The park uses Mireukdo’s southern slope to connect paths to a raised lookout across the Hallyeo waterway. Channels appear between the near and distant islands.",
      "Use the lookout interior to frame the observation structure and islands, then return along the same path after sunset."
    ],
    "ja": [
      "弥勒島南端の高低差を生かし、遊歩道と閑麗水道を望む展望場所をつないでいます。島の間の隙間から水道の向きが分かります。",
      "展望場所の内側から施設と島々を撮り、日没後は来た道で駐車場へ戻ります。"
    ],
    "ko": [
      "미륵도 남단 비탈의 높이 차를 살려 산책로와 한려수도 전망 공간을 연결합니다. 가까운 섬과 먼 섬 사이로 물길이 드러납니다.",
      "전망 공간 안에서 시설과 섬을 담고 일몰 뒤에는 왔던 길로 주차장에 돌아오세요."
    ]
  },
  "skyline-luge": {
    "zh": [
      "山坡高差决定了滑车的布局，吊椅运送游客上山，滑车由专用弯道回到下站。观察不同车道的弯曲与场地如何顺坡安排。",
      "从售票区外侧拍吊椅和赛道，先核对儿童身高要求再决定买几次。"
    ],
    "en": [
      "The hillside separates the chairlift ascent from gravity tracks down to the base. Look at how the bends follow the changing slope.",
      "Photograph the lift and track from outside the ticket area. Check child-height rules before buying a ride bundle."
    ],
    "ja": [
      "斜面を生かし、チェアリフトの上りとカートの下りを分けています。曲線のコースが地形に沿う様子を見られます。",
      "受付の外からリフトとコースを撮り、回数券の購入前に子どもの身長条件を確認します。"
    ],
    "ko": [
      "비탈을 이용해 체어리프트가 올라가고 카트는 굽은 트랙으로 내려옵니다. 경사가 달라지는 곳에서 코스가 휘는 모양을 보세요.",
      "접수 구역 밖에서 리프트와 트랙을 담고, 횟수권을 사기 전에 어린이 신장 조건을 확인하세요."
    ]
  },
  "yi-sun-sin-park": {
    "zh": [
      "公园原名闲山大捷纪念公园。石座上的李舜臣像、展望台和鹤翼亭，把舰队纪念与今天的公共海岸步道串联起来。",
      "从将军像侧面拍海峡，再走到鹤翼亭一带对照更低的视线。"
    ],
    "en": [
      "Formerly Hansan Battle Memorial Park, the site connects the admiral’s statue, the lookout and Hagikjeong Pavilion with a coastal walk.",
      "Frame the strait from beside the statue, then compare the lower view near Hagikjeong."
    ],
    "ja": [
      "旧称は閑山大捷記念公園です。将軍像と展望台、鶴翼亭を海辺の散策路がつないでいます。",
      "将軍像の横から水道を撮り、鶴翼亭付近の低い視点と見比べます。"
    ],
    "ko": [
      "옛 이름은 한산대첩기념공원입니다. 장군 동상과 전망대, 학익정을 해안 산책로가 이어 줍니다.",
      "동상 옆에서 물길을 담고 학익정 부근에서 낮은 시선과 비교해 보세요."
    ]
  },
  "ottchil-art-museum": {
    "zh": [
      "统营螺钿工艺延续了水军统制营时代工坊的传统。这里将传统器物和现代漆艺并置，便于比较贝壳镶嵌、漆层和光泽。",
      "先从馆外拍入口；入内换一个角度看同一件作品的表面，避免闪光灯。"
    ],
    "en": [
      "Tongyeong’s inlay tradition grew out of the naval headquarters’ workshops. Traditional objects and contemporary works reveal how shell fragments and lacquer catch light.",
      "Photograph the entrance outside. Inside, change your viewing angle to see the surface, following the photography signs."
    ],
    "ja": [
      "統制営時代の工房につながる螺鈿の伝統を伝えます。伝統の器と現代漆芸を並べて見ると、貝片と漆の光沢の違いが分かります。",
      "入口は外から撮り、館内では撮影案内に従い、見る角度を少し変えて光沢を確かめます。"
    ],
    "ko": [
      "통제영 공방에서 이어진 나전 전통을 소개합니다. 전통 기물과 현대 옻칠을 나란히 보면 조개 조각과 칠의 빛이 달리 보입니다.",
      "입구는 바깥에서 찍고, 전시장에서는 촬영 안내를 따르며 보는 각도를 바꿔 광택을 살펴보세요."
    ]
  },
  "jeon-hyuck-lim-museum": {
    "zh": [
      "全爀林笔下的统营海色延伸到馆舍外墙，陶板与方格构成沿巷可辨认的正面。观看时对照外墙的蓝色与馆内画面的色块。",
      "从巷道另一侧拍陶板立面，给行人留出通行空间。周一、周二安排其他景点。"
    ],
    "en": [
      "Tongyeong’s blues in Jeon’s work continue onto the building’s tiled façade. Compare the ceramic grid outside with the blocks of colour in the paintings.",
      "Frame the tiles from across the lane without blocking it. Plan another stop on Monday or Tuesday."
    ],
    "ja": [
      "全爀林が描いた統営の青は陶板の外壁にも現れます。外壁の格子と展示の色面を見比べてみましょう。",
      "路地の反対側から外壁を撮り、歩く人の道を空けます。月・火曜は別の場所へ。"
    ],
    "ko": [
      "전혁림이 그린 통영의 푸른색은 도판 외벽으로 이어집니다. 바깥의 격자와 그림의 색면을 비교해 보세요.",
      "골목 맞은편에서 외벽을 담고 보행 공간을 남겨 두세요. 월·화요일에는 다른 곳을 방문하세요."
    ]
  },
  "seoho-market": {
    "zh": [
      "西湖市场靠近客运码头，早市和船班节奏相连。与中央市场相比，这里的港边入口适合安排早餐和登船前补给。",
      "从市场牌楼外拍向摊道，赶船时先找好回客运码头的路。"
    ],
    "en": [
      "Seoho’s morning trade follows the rhythm of the ferry terminal nearby. Its harbour-side lanes are a convenient stop for breakfast and supplies before boarding.",
      "Frame a lane from outside the market gate. If catching a ferry, locate the way back to the terminal first."
    ],
    "ja": [
      "近くの旅客ターミナルと朝市の時間が重なります。港側の路地は、乗船前の朝食や買い出しに便利です。",
      "市場の門の外から通りを撮り、船に乗る日は先にターミナルへの戻り道を確認します。"
    ],
    "ko": [
      "여객선터미널에 가까워 아침 시장과 뱃시간이 맞물립니다. 항구 쪽 골목은 승선 전 아침 식사나 장보기에 편합니다.",
      "시장 문 밖에서 골목을 담고, 배를 탈 날에는 터미널로 돌아가는 길부터 확인하세요."
    ]
  },
  "cheongma-literature-museum": {
    "zh": [
      "文学馆保存柳致环的诗集与生平资料，坡上还复原了茅屋故居。展馆和故居之间的高差将作品、生活与港城地形连在一起。",
      "在坡上拍茅草屋屋脊，先看室内展览再走上坡，雨天留意石阶。"
    ],
    "en": [
      "The museum preserves Yu Chi-hwan’s books and personal materials. A reconstructed thatched house uphill links the exhibits to his domestic setting and the port’s hillside streets.",
      "Frame the thatched roof from the upper path. See the galleries first and take care on wet steps."
    ],
    "ja": [
      "柳致環の詩集と資料を収め、斜面の上には茅葺きの生家が復元されています。展示と暮らしの空間を坂道が結びます。",
      "上の道から茅葺きの屋根を撮ります。先に展示を見て、雨でぬれた石段に注意しましょう。"
    ],
    "ko": [
      "유치환의 시집과 자료를 보존하며 비탈 위에는 초가 생가를 복원했습니다. 오르막을 걸으며 작품과 생활 공간을 함께 살펴볼 수 있습니다.",
      "위쪽 길에서 초가지붕을 담으세요. 실내를 먼저 보고 비에 젖은 돌계단을 조심하세요."
    ]
  },
  "tongyeong-city-museum": {
    "zh": [
      "2013 年开放的市立博物馆将历史和民俗并置在两层展厅。由城市大事转到器物细节，可以看出港城生产与生活的关联。",
      "从入口外拍馆舍正面；入馆后先看临展，再上楼走常设展。"
    ],
    "en": [
      "Opened in 2013, the museum sets city history beside everyday material culture across two floors. A visit can move from major events to objects used in port life.",
      "Photograph the exterior from the entrance approach. Visit the temporary exhibition before going upstairs to the permanent displays."
    ],
    "ja": [
      "2013年開館。二つの階で都市の歴史と暮らしの道具を見られます。港町の大きな出来事と身近な器物を比べてみましょう。",
      "入口手前から外観を撮り、企画展の後に上階の常設展へ進みます。"
    ],
    "ko": [
      "2013년에 개관해 두 층에 도시 역사와 생활 자료를 전시합니다. 큰 사건과 생활 도구를 함께 보면 항구의 삶을 이해하기 좋습니다.",
      "입구 앞에서 외관을 찍고 기획전을 본 뒤 위층 상설전으로 가세요."
    ]
  },
  "sejahtera-forest": {
    "zh": [
      "教育森林把可持续发展课程带进实地。教育中心、坡地步道和海边林带相连，可观察建筑与原有地形的关系。",
      "从步道较高处拍教育中心与水面，参加课程前先到中心看当天安排。"
    ],
    "en": [
      "The forest brings sustainability education outdoors. The learning centre, hillside path and coastal woodland show how the buildings sit within the terrain.",
      "Frame the centre and water from an upper path. Check the day’s programme at the centre."
    ],
    "ja": [
      "環境教育を屋外で体験する森です。教育センター、斜面の道、海岸林から建物と地形の関係が見えます。",
      "高い道から施設と海面を撮り、当日の講座はセンターで確認します。"
    ],
    "ko": [
      "지속가능발전교육을 숲에서 체험하는 곳입니다. 교육센터와 비탈길, 해안 숲을 걸으며 건물과 지형의 관계를 살펴보세요.",
      "높은 길에서 센터와 바다를 담고, 당일 프로그램은 센터에서 확인하세요."
    ]
  },
  "suryuk-beach": {
    "zh": [
      "水陆湾的小海滩夹在山阳岸边和弥勒岛海岸路线之间。弯曲的岸线使它适合成为步行停靠点。",
      "从步道转入海滩处沿湾拍弧线。下水前读季节性开放标示。"
    ],
    "en": [
      "The beach sits in a small bend of Suryuk Bay along the Mireukdo shoreline, making a natural stop on a longer coastal walk.",
      "Photograph the arc of the bay from the path junction. Read seasonal notices before entering the water."
    ],
    "ja": [
      "弥勒島の海岸道に続く小さな湾の浜です。曲がった岸辺は海岸散策の休憩地点に向いています。",
      "道が浜へ下りる地点から湾の曲線を撮り、遊泳前は季節の掲示を読みます。"
    ],
    "ko": [
      "미륵도 해안길에서 작은 수륙만으로 이어지는 해변입니다. 굽은 해안은 긴 산책 도중 쉬어 가기 좋습니다.",
      "해안길에서 해변으로 내려가는 곳에서 만의 곡선을 담으세요. 물에 들어가기 전에 개장 안내를 확인하세요."
    ]
  },
  "samchingi-coastal-path": {
    "zh": [
      "三称伊路把道南游艇港和山阳岸线接起来。港池旁的铺装路和近岸岩段交替出现，可以从同一个方向观察停泊与航行的船。",
      "在离开游艇港后的弯道拍出步道与海岸线，拍照停到一侧给骑行者留路。"
    ],
    "en": [
      "The route links Donam’s marina to the Sanyang shore. Paved sections and rocky stretches alternate, with boats both moored and moving through the channel.",
      "Use the first coastal bend beyond the marina to frame path and shore. Stand clear of passing cyclists."
    ],
    "ja": [
      "道南のマリーナと山陽の海辺を結び、舗装道と岩岸が交互に現れます。停泊中の船と水道を進む船を見比べられます。",
      "マリーナ先の曲がり角で道と海岸を撮り、自転車の通路を空けます。"
    ],
    "ko": [
      "도남 마리나와 산양 해안을 잇는 길입니다. 포장길과 바위 해안을 번갈아 지나며 정박한 배와 물길을 오가는 배를 볼 수 있습니다.",
      "마리나를 지난 굽잇길에서 길과 해안을 담고, 자전거가 지나갈 공간을 남겨 두세요."
    ]
  },
  "pak-kyongni-memorial": {
    "zh": [
      "纪念馆收藏统营出身的朴景利的著作与生平资料。展厅、六角亭与墓园形成室内阅读和室外步行的一条线。",
      "从馆外小广场拍建筑，再走公园步道到六角亭；墓前避免高声交谈。"
    ],
    "en": [
      "The memorial traces Tongyeong-born novelist Pak Kyongni through books and biographical material. Its gallery, hexagonal pavilion and grave can be visited on one walk.",
      "Frame the building from its forecourt, then follow the park path to the pavilion. Keep voices low near the grave."
    ],
    "ja": [
      "統営出身の朴景利の著作と生涯を伝えます。展示室から六角亭と墓所まで、屋内鑑賞と散策を一続きにできます。",
      "前庭から館を撮り、公園道で六角亭へ。墓所のそばでは静かに見学します。"
    ],
    "ko": [
      "통영 출신 박경리의 책과 생애 자료를 전시합니다. 전시실과 육각정, 묘소를 한 동선으로 만날 수 있습니다.",
      "앞마당에서 건물을 담고 산책로로 육각정에 가세요. 묘소 주변에서는 목소리를 낮추세요."
    ]
  },
  "tongyeong-ecological-forest": {
    "zh": [
      "生态森林的游线把林地观察与眺望统营港结合起来。树荫里先看近处植物，到了展望点再寻找港池中船只的行进方向。",
      "走到林间展望处，把近处树梢和远处船迹放进同一张照片；日落前离开林道。"
    ],
    "en": [
      "The route links woodland observation with a view of Tongyeong Harbour. Look at nearby plants under the canopy, then watch boats move across the harbour from the lookout.",
      "Use the lookout to frame treetops against the boat wakes. Leave the forest trail before dusk."
    ],
    "ja": [
      "森の観察路と統営港の眺めがつながっています。木陰で足元の植物を見てから、展望場所で船の動きを追いましょう。",
      "展望場所で木の梢と船の航跡を一枚に収め、暗くなる前に林道を出ます。"
    ],
    "ko": [
      "숲 관찰로와 통영항 전망을 함께 즐길 수 있습니다. 그늘에서 가까운 식물을 살피고 전망 공간에서 배의 진행 방향을 찾아보세요.",
      "나무 끝과 배의 물결을 한 화면에 담고 저물기 전에 숲길을 나오세요."
    ]
  },
  "hansando-jeseungdang": {
    "zh": [
      "闲山岛曾是李舜臣指挥水军的据点。今天从湾边步道走进制胜堂，主厅与戍楼的位置仍有助于理解这一据点与锚地的关系。",
      "从通往馆区的湾边步道取景，把码头和岸线拍在一起，返程到制胜堂码头。"
    ],
    "en": [
      "Admiral Yi commanded his fleet from Hansando. The hall and Suru Pavilion still help explain the command site’s relationship to its anchorage.",
      "Photograph the pier and shoreline together from the bay path. Return to Jeseungdang Pier for the boat."
    ],
    "ja": [
      "李舜臣が水軍を指揮した閑山島。主堂と戍楼の位置から、拠点が船の停泊地とどう結び付いていたかが分かります。",
      "湾沿いの道から船着場と海岸を一枚に収め、帰りは制勝堂船着場へ戻ります。"
    ],
    "ko": [
      "한산도는 이순신 장군의 수군 지휘 거점이었습니다. 제승당 본당과 수루의 자리에서 지휘처와 정박지가 어떻게 연결됐는지 살펴보세요.",
      "만을 끼고 걷는 길에서 선착장과 해안을 함께 담고, 배는 제승당 선착장으로 돌아가 타세요."
    ]
  },
  "bijindo-island": {
    "zh": [
      "比珍岛细长的沙颈连接两片陆地，两侧海浪与岸面形态不同，适合把西侧沙滩和东侧卵石岸放在同一次步行里比较。",
      "在狭长沙洲从两侧各拍一张，拍日落前先确认仍有回程船或已安排住宿。"
    ],
    "en": [
      "A narrow spit links the island’s two land masses. The west-facing sand and east-facing pebbles show how different the shores are on either side of the same strip.",
      "Photograph both sides of the spit. For sunset, first confirm a return sailing or overnight accommodation."
    ],
    "ja": [
      "細長い砂州が二つの陸地をつなぎます。同じ砂州でも西の砂浜と東の小石の浜では波と岸の様子が異なります。",
      "砂州の両側から一枚ずつ撮り、夕景なら帰りの船か宿を先に確保します。"
    ],
    "ko": [
      "좁은 모래톱이 두 땅을 잇습니다. 같은 모래톱에서 서쪽 모래밭과 동쪽 몽돌밭의 파도와 해안을 비교할 수 있습니다.",
      "모래톱 양쪽에서 한 장씩 담고, 일몰을 볼 때는 귀항편이나 숙소를 먼저 확보하세요."
    ]
  },
  "yokjido-island": {
    "zh": [
      "欲知岛的东港里是海上交通和渔村生活的交汇点。村道离开码头后逐渐沿陡岸伸展，可比较港内水面和也浦一带的外海。",
      "在东港里公共岸边拍停泊渔船；走也浦方向时保留回到码头的余量。"
    ],
    "en": [
      "Donghang-ri brings ferry traffic and fishing life together. The village road gradually rises along the shore, with calmer harbour water giving way to the open sea near Yapo.",
      "Photograph the fishing boats from the public quay in Donghang-ri. Leave time for the walk back from Yapo."
    ],
    "ja": [
      "東港里は船便と漁村の暮らしが交わる場所です。港を離れた道は斜面をたどり、也浦付近では外海が開けます。",
      "東港里の公共岸辺で漁船を撮ります。也浦方面から船着場へ戻る時間を確保しましょう。"
    ],
    "ko": [
      "동항리는 여객선과 어촌의 일상이 만나는 곳입니다. 포구를 벗어나 비탈진 해안길을 따라가면 야포 쪽에서 외해가 열립니다.",
      "동항리 공용 물가에서 어선을 담고 야포 쪽에서는 선착장까지 돌아올 시간을 남기세요."
    ]
  },
  "yeonhwado-island": {
    "zh": [
      "莲花岛西侧的莲花峰与东侧龙头岩体现出岛上两种地貌。村道为观察海蚀岩岬提供了陆上的视角。",
      "在开放观景处拍龙头岩轮廓，遇强风留在护栏内侧，按码头返航时间折返。"
    ],
    "en": [
      "Yeonhwabong in the west and Yongmeori Rock in the east show two sides of the island’s landscape. Village lanes give access to views of the eroded headland.",
      "Frame the headland from the public lookout, stay inside the rail in wind and turn back in time for the boat."
    ],
    "ja": [
      "西の蓮花峰と東の龍頭岩で島の異なる地形を見られます。村の道を進むと、陸上から海食の岬を望めます。",
      "公開展望場所から岬の輪郭を撮り、強風時は柵内にとどまって船時刻に合わせて戻ります。"
    ],
    "ko": [
      "서쪽 연화봉과 동쪽 용머리 바위에서 섬의 다른 지형을 볼 수 있습니다. 마을길은 육지 쪽에서 바위 곶을 바라볼 수 있게 해 줍니다.",
      "공개 전망 지점에서 용머리를 담고 바람이 강하면 난간 안쪽을 지키며 배 시간에 맞춰 돌아가세요."
    ]
  },
  "somaemuldo-island": {
    "zh": [
      "小每勿岛与灯塔岛之间的潮间带会随潮水变化。站在主岛坡上，可以同时看见海崖层纹、狭水道和灯塔。",
      "从主岛开放展望点拍灯塔与水道，潮水不合适就在那里完成往返路线。"
    ],
    "en": [
      "Tides change access between Somaemuldo and the lighthouse island. From the main island’s slope you can see the layered cliffs, narrow channel and lighthouse together.",
      "Frame the lighthouse and channel from the public lookout. If tidal access is closed, make the lookout your turnaround."
    ],
    "ja": [
      "小毎勿島と灯台島の間は潮位によって様子が変わります。本島の斜面から地層の見える崖、水道、灯台を一望できます。",
      "本島の展望場所から水道と灯台を撮り、渡れないときは展望場所で折り返します。"
    ],
    "ko": [
      "소매물도와 등대섬 사이 통행은 물때에 따라 달라집니다. 본섬 비탈에서 해안 절벽의 지층과 물길, 등대를 함께 볼 수 있습니다.",
      "공개 전망 지점에서 등대와 물길을 담으세요. 통행이 닫혀 있으면 전망 지점에서 돌아가세요."
    ]
  },
  "jangsado-sea-park": {
    "zh": [
      "海上公园利用岛上的山茶林与坡地布置了花径、庭园和海上展望区。顺着参观方向走，可看见植物与外海视线的转换。",
      "在山茶花径取近景，到了开阔处再拍海峡；离开码头先记好回船集合点。"
    ],
    "en": [
      "The sea park uses existing slopes and camellia groves to connect gardens, paths and viewpoints. The marked route alternates enclosed foliage with open views of the sea.",
      "Take close views on the camellia path and wider frames from the lookout. Confirm the boat meeting point before leaving the pier."
    ],
    "ja": [
      "島の斜面とツバキ林を生かした庭園と展望場所があります。順路を歩くと、木立の中から海の見える場所へ景色が変わります。",
      "ツバキの道で近景を撮り、展望場所で海を広く撮ります。桟橋を出る前に帰りの集合場所を確認します。"
    ],
    "ko": [
      "섬의 비탈과 동백숲을 이용해 정원과 바다 전망 공간을 연결했습니다. 순로를 따라가면 숲속에서 바다 쪽으로 시야가 열립니다.",
      "동백길에서는 가까이, 전망 지점에서는 바다를 넓게 담으세요. 부두를 떠나기 전에 귀선 집결 장소를 확인하세요."
    ]
  },
  "saryangdo-island": {
    "zh": [
      "蛇梁岛的上岛与下岛之间是一条狭长水道。金坪港能看出两岸的位置，玉女峰路线则展示岩脊、人工阶梯和跨越山间的步桥。",
      "在金坪港公共岸线拍海峡，山路只从安全平台取景；风雨天选择港村线路。"
    ],
    "en": [
      "A narrow channel divides Saryangdo’s upper and lower islands. Geumpyeong gives a harbour-level view; Oknyeobong shows the rocky ridge, stairs and mountain footbridges.",
      "Photograph the strait from the public waterfront. On the ridge, use designated viewpoints, and choose the village walk in wet or windy conditions."
    ],
    "ja": [
      "上島と下島の間に細長い水道があります。金坪港から両岸の位置を見て、玉女峰では岩稜と階段、歩道橋を観察できます。",
      "金坪港の公共岸辺から海峡を撮ります。山では展望場所を使い、雨風が強ければ港の集落へ。"
    ],
    "ko": [
      "상도와 하도 사이로 좁은 물길이 흐릅니다. 금평항에서는 양쪽 해안을, 옥녀봉에서는 암릉과 계단, 산길 다리를 살펴볼 수 있습니다.",
      "금평항 공용 물가에서 해협을 담으세요. 산에서는 지정 전망 지점을 이용하고 비바람이 강하면 포구를 걸으세요."
    ]
  },
  "manjido-island": {
    "zh": [
      "晚地岛的岩岸栈道与跨海吊桥，把渔村、海岸和连台岛方向的水道串起来。桥在同一条步行线上，适合从港村走过去，再原路返回。",
      "从栈道转向吊桥的安全宽处拍海水和桥体，别在桥面停下堵住通行。"
    ],
    "en": [
      "The boardwalk and bridge connect the fishing village, rocky coast and channel towards Yeondaedo along one continuous walk.",
      "Frame the water and bridge where the boardwalk widens. Keep the bridge deck clear and allow time to return to the pier."
    ],
    "ja": [
      "岩岸の木道と吊り橋が漁村から連台島方向の水道まで続きます。集落から橋まで歩き、往路で戻れます。",
      "木道が広がる場所から海面と橋を撮影し、橋上の通行を妨げないようにします。"
    ],
    "ko": [
      "바위 해안 덱과 출렁다리가 어촌에서 연대도 쪽 물길까지 이어집니다. 마을에서 다리까지 걸어 왔던 길로 돌아갈 수 있습니다.",
      "덱이 넓어지는 곳에서 물과 다리를 찍고, 다리 위에서는 통행을 막지 마세요."
    ]
  },
  "daemaemuldo-island": {
    "zh": [
      "大每勿岛的当今与大项是不同的港村，海品路把二者与更高的草坡联系起来。沿路看海风如何塑造开阔草地和岩岸。",
      "从当今村上方的标示步道拍港湾与坡地；核对返程停靠港，别把小每勿岛当同一码头。"
    ],
    "en": [
      "Danggeum and Daehang are separate harbour villages. Haepumgil connects them with open grass slopes where the shoreline and wind-shaped terrain are easy to see.",
      "Frame the harbour and slope from the marked trail above Danggeum. Verify the return stop, which is distinct from Somaemuldo."
    ],
    "ja": [
      "堂錦と大項は別々の港の集落です。ヘプムギルが草の斜面を通って両方を結び、岩岸と風を受ける地形が見渡せます。",
      "堂錦の上の標識道から港と斜面を撮り、帰りは小毎勿島と異なる自分の乗船港を確認します。"
    ],
    "ko": [
      "당금과 대항은 서로 다른 포구 마을입니다. 해품길은 풀 비탈을 거쳐 두 마을을 잇고 바위 해안과 바람을 받는 지형을 보여 줍니다.",
      "당금 위의 표시된 탐방로에서 항구와 비탈을 담고, 소매물도와 다른 귀항 선착장을 확인하세요."
    ]
  }
};

type Management = { body: Localized<string>; source: string };

export const nearbyManagement: Partial<Record<string, Management>> = {
  "isang-yun-memorial": {
    "source": "https://www.timf.org/kr/sub/space/commemoration_exhibition.asp",
    "body": {
      "zh": "统营国际音乐财团负责纪念展厅的参观与展览说明。展厅于2010年开放，并在2017年尹伊桑诞辰百周年时更新。参观展厅走建筑西侧的石阶。",
      "en": "The Tongyeong International Music Foundation provides visitor and exhibition information for the memorial. The gallery opened in 2010 and was renewed in 2017 for the centenary of Yun's birth. Reach the gallery via the west-side stone stairs.",
      "ja": "統営国際音楽財団が記念展示館の見学と展示を案内します。展示室は2010年に開き、尹伊桑の生誕百年にあたる2017年に改装されました。建物西側の石段から展示室へ進めます。",
      "ko": "통영국제음악재단이 기념 전시관 관람과 전시 정보를 안내합니다. 전시실은 2010년에 문을 열었고 윤이상 탄생 100주년인 2017년에 개편했습니다. 건물 서쪽 돌계단으로 전시실에 들어갑니다."
    }
  },
  "donam-breakwater-lighthouse": {
    "source": "https://festival.ttpk.co.kr/places/1107065",
    "body": {
      "zh": "航标咨询由马山地方海洋水产厅航路标志科受理。",
      "en": "The Masan Regional Office of Oceans and Fisheries handles navigation-aid enquiries.",
      "ja": "航路標識については馬山地方海洋水産庁の航路標識課が案内します。",
      "ko": "항로표지 관련 문의는 마산지방해양수산청 항로표지과에서 받습니다."
    }
  },
  "triathlon-square": {
    "source": "https://festival.ttpk.co.kr/places/2763808",
    "body": {
      "zh": "场地参观与活动咨询可拨旅游资料所列的广场电话。",
      "en": "Use the square's visitor information number for site and event enquiries.",
      "ja": "広場やイベントについては観光案内に掲載された電話番号へ問い合わせできます。",
      "ko": "시설 이용과 행사 관련 문의는 관광 안내의 광장 연락처에서 받습니다."
    }
  },
  "tongyeong-hyanggyo": {
    "source": "https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=2113802180000",
    "body": {
      "zh": "韩国国家遗产门户登记的所有者及管理者为乡校财团。统营乡校列为庆尚南道有形文化遗产，进入院内需遵循门口告示。",
      "en": "The National Heritage Portal lists the Hyanggyo Foundation as the owner and custodian. Tongyeong Hyanggyo is a Gyeongsangnam-do tangible heritage site. Follow the gate notice for courtyard access.",
      "ja": "国家遺産ポータルでは郷校財団が所有・管理団体として登録されています。統営郷校は慶尚南道の有形文化遺産です。入場は門の掲示に従ってください。",
      "ko": "국가유산포털에는 향교재단이 소유·관리단체로 등록되어 있습니다. 통영향교는 경상남도 유형문화유산이며, 마당 출입은 입구 안내를 따릅니다."
    }
  },
  "hansan-battle-square": {
    "source": "https://www.elis.go.kr/alrpop/locgovAlrPopup?ctpvCd=48&sggCd=220",
    "body": {
      "zh": "统营市通过《闲山大捷广场管理及运营条例》管理这座公共广场。举办庆典时，主办方另行发布活动动线和停车信息。",
      "en": "The City of Tongyeong governs this public square under its Hansan Battle Square management ordinance. The festival organiser publishes separate event access and parking information.",
      "ja": "統営市が閑山大捷広場の管理・運営条例に基づいてこの公共広場を管理しています。祭りの日の動線と駐車情報は主催者が別に案内します。",
      "ko": "통영시는 한산대첩 광장 관리 및 운영 조례에 따라 이 공용 광장을 관리합니다. 축제 기간 동선과 주차 정보는 주최 측에서 따로 안내합니다."
    }
  },
  "tongyeong-marine-sports-centre": {
    "source": "https://corp.ttdc.kr/sports/sports01_6.aspx",
    "body": {
      "zh": "统营观光开发公社发布中心设施资料；海上活动由对应服务方安排。",
      "en": "Tongyeong Tourism Development Corporation publishes the facility details. Individual providers arrange their sea activities.",
      "ja": "統営観光開発公社が施設情報を掲載し、個々の体験は各事業者が運営します。",
      "ko": "통영관광개발공사가 시설 정보를 안내하고, 해상 체험은 해당 운영사가 진행합니다."
    }
  },
  "dara-ferry-port": {
    "source": "https://badaon.or.kr/seantour_map/travel/destination/detail.do?destId=FCID112076&lang=ko",
    "body": {
      "zh": "码头的班次、售票和登船规则由该班船务人员解释。",
      "en": "Ferry staff advise on ticketing, sailings and boarding for the relevant departure.",
      "ja": "発券、運航時刻、乗船方法は利用する便の係員が案内します。",
      "ko": "이용하는 배편의 관계자가 운항, 매표와 승선 방법을 안내합니다."
    }
  },
  "tongyeong-civic-cultural-centre": {
    "source": "https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=1980773",
    "body": {
      "zh": "统营市依据市民文化会馆管理及运营条例管理场馆。大、小剧场和展厅的入场与票务按各自活动公告。",
      "en": "The City of Tongyeong manages this venue under its Civic Cultural Centre ordinance. Admission and tickets for the theatres and galleries follow individual event listings.",
      "ja": "統営市が市民文化会館の管理・運営条例に基づいて施設を管理しています。大小の劇場と展示室の入場・発券は各催しの案内をご覧ください。",
      "ko": "통영시는 시민문화회관 관리 및 운영 조례에 따라 이 시설을 관리합니다. 대극장·소극장과 전시실 입장 및 발권은 행사별 공지를 따릅니다."
    }
  },
  "traditional-craft-hall": {
    "source": "https://www.gne.go.kr/e-nanumi/user/bbs/BD_selectBbs.do?q_bbsDocNo=3571&q_bbsSn=1103",
    "body": {
      "zh": "工艺馆集中展示并销售统营工艺品；参观及体验咨询由馆方受理。",
      "en": "The hall displays and sells Tongyeong crafts and handles enquiries about visits and workshops.",
      "ja": "統営の工芸品を展示・販売する施設で、見学や体験の問い合わせは工芸館が受け付けます。",
      "ko": "통영 공예품을 전시·판매하는 시설로, 관람과 체험 문의는 공예관에서 받습니다."
    }
  },
  "tongyeong-concert-hall": {
    "source": "https://www.timf.org/kr/sub/space/music_concert.asp",
    "body": {
      "zh": "统营国际音乐财团管理演出、票务与场地租用，主音乐厅和黑盒剧场各有节目安排。",
      "en": "The Tongyeong International Music Foundation handles performances, ticketing and venue hire. The Concert Hall and Black Box have separate programmes.",
      "ja": "統営国際音楽財団が公演、発券、施設貸出を担当します。コンサートホールとブラックボックスでは別々に公演を行います。",
      "ko": "통영국제음악재단이 공연과 예매, 대관을 맡습니다. 콘서트홀과 블랙박스의 프로그램은 따로 편성됩니다."
    }
  },
  "yonghwasa-temple": {
    "source": "https://encykorea.aks.ac.kr/Article/E0039747",
    "body": {
      "zh": "龙华寺是大韩佛教曹溪宗第十三教区双磎寺的末寺，仍是日常礼佛场所。",
      "en": "Yonghwasa is an active temple of the Jogye Order, affiliated with Ssanggyesa in the order's 13th district.",
      "ja": "大韓仏教曹渓宗第13教区の双磎寺の末寺で、現在も礼拝の場です。",
      "ko": "대한불교조계종 제13교구 본사인 쌍계사의 말사로, 지금도 예불이 이어집니다."
    }
  },
  "fisheries-science-museum": {
    "source": "https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=2111535",
    "body": {
      "zh": "统营市通过条例规范馆务，统营观光开发公社提供参观、售票和展览资讯。",
      "en": "Tongyeong sets museum governance by municipal ordinance. The Tongyeong Tourism Development Corporation provides visitor, ticketing and exhibition information.",
      "ja": "統営市が条例で館の管理を定め、統営観光開発公社が見学・発券・展示の案内を行います。",
      "ko": "통영시가 조례로 과학관의 관리 기준을 정하고, 통영관광개발공사가 관람·매표·전시 정보를 제공합니다."
    }
  },
  'jungang-market': {
    body: {
      zh: '统营中央传统市场商人会负责市场联络，各摊位自行安排营业和餐饮。',
      en: 'The Jungang Traditional Market Merchants’ Association handles market inquiries. Individual stalls set their own trading and food service hours.',
      ja: '統営中央伝統市場商人会が市場の問い合わせに対応し、営業時間や飲食は各店が決めます。',
      ko: '통영중앙전통시장 상인회가 시장 문의에 응대하며 영업과 식사는 점포별로 운영합니다.',
    },
    source: 'https://access.visitkorea.or.kr/ms/detail.do?cotId=571aebdb-f3d5-457b-b0e5-9875be4e2905',
  },
  'tongyeong-city-museum': {
    body: {
      zh: '统营市依据市立博物馆运营条例管理展馆及其收藏。',
      en: 'The City of Tongyeong manages the museum and its collections under the municipal museum ordinance.',
      ja: '統営市が市立博物館運営条例に基づき館と所蔵品を管理します。',
      ko: '통영시가 통영시립박물관 운영 조례에 따라 박물관과 소장품을 관리합니다.',
    },
    source: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=1928919',
  },
  'skyline-luge': {
    body: {
      zh: 'Skyline Luge 统营负责滑车、吊椅和现场票务，出发前可查看运营方的当日公告。',
      en: 'Skyline Luge Tongyeong operates the tracks, chairlift and ticket desk. Check the operator’s daily notice before travelling.',
      ja: '統営スカイラインリュージュがコース、リフト、発券を運営します。出発前に当日の案内を確認できます。',
      ko: '스카이라인 루지 통영이 트랙과 리프트, 매표소를 운영합니다. 출발 전에 운영 공지를 확인하세요.',
    },
    source: 'https://tongyeong.skylineluge.kr/visiting-us/open-hours/',
  },
  'undersea-tunnel': {
    body: {
      zh: '统营市负责管理和维护这处国家登录文化遗产。',
      en: 'The City of Tongyeong manages and maintains this national registered heritage site.',
      ja: '統営市が国家登録文化遺産の海底トンネルを管理しています。',
      ko: '통영시가 국가등록문화유산인 해저터널을 관리합니다.',
    },
    source: 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=4413802010000&pageNo=1_1_1_1',
  },
  'chungnyeolsa-shrine': {
    body: {
      zh: '统营忠烈祠财团负责祠院管理。',
      en: 'The Tongyeong Chungnyeolsa Foundation manages the shrine compound.',
      ja: '財団法人統営忠烈祠が境内を管理しています。',
      ko: '재단법인 통영충렬사가 사당을 관리합니다.',
    },
    source: 'https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1333802360000&ctptUid=13898859675837300854',
  },
  'sebyeonggwan-hall': {
    body: {
      zh: '统营市负责洗兵馆的文物管理，统制营参观处受理入场咨询。',
      en: 'The City of Tongyeong manages the heritage hall. The naval headquarters visitor office handles admission inquiries.',
      ja: '統営市が文化遺産の洗兵館を管理し、統制営の窓口が観覧の問い合わせに対応します。',
      ko: '통영시가 세병관을 관리하며 통제영 관람 문의처에서 입장 안내를 받을 수 있습니다.',
    },
    source: 'https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1113803050000&ctptUid=13898859666687200084',
  },
  'hansando-jeseungdang': {
    body: {
      zh: '庆尚南道制胜堂管理事务所负责遗址保护与开放管理。往返船班由各渡轮公司运营。',
      en: 'The Gyeongsangnam-do Jeseungdang Management Office preserves and operates the historic site. Ferry companies run their own sailings.',
      ja: '慶尚南道の制勝堂管理事務所が史跡の保全と公開を担います。船便は各船会社が運航します。',
      ko: '경상남도 제승당관리사무소가 유적을 보존하고 관람 시설을 운영합니다. 여객선은 각 선사가 운항합니다.',
    },
    source: 'https://www.law.go.kr/LSW/ordinInfoP.do?ordinSeq=1960671',
  },
  'tongyeong-cable-car': {
    body: {
      zh: '统营观光开发公社运营缆车，发布天气停运和末班公告。',
      en: 'The Tongyeong Tourism Development Corporation operates the cable car and publishes service and last boarding notices.',
      ja: '統営観光開発公社がロープウェイを運行し、運休や最終乗車を案内します。',
      ko: '통영관광개발공사가 케이블카를 운영하며 운휴와 막차 안내를 게시합니다.',
    },
    source: 'https://cablecar.ttdc.kr/',
  },
  dpirang: {
    body: {
      zh: '统营观光开发公社负责夜间展演及票务，入场以夜游运营时段为准。',
      en: 'The Tongyeong Tourism Development Corporation runs the night programme and ticketing. Admission follows the evening schedule.',
      ja: '統営観光開発公社が夜の演出とチケット販売を担当します。入園は夜間の運営時間に従います。',
      ko: '통영관광개발공사가 야간 프로그램과 발권을 운영합니다. 야간 운영 시간에 맞춰 입장하세요.',
    },
    source: 'https://dpirang.com/',
  },
  'cheongma-literature-museum': {
    body: {
      zh: '统营市依据市条例设立青马文学馆，负责文学资料的收藏、保存和展示工作，并可委托具备资质的法人运营。',
      en: 'Tongyeong established the museum by municipal ordinance to collect, preserve and exhibit Cheongma’s literary materials. The city can delegate operations to a qualified organisation.',
      ja: '統営市は条例に基づき、青馬の文学資料を収集・保存・展示する文学館を設置しています。運営は要件を満たす法人に委託できます。',
      ko: '통영시는 조례에 따라 청마문학관을 설치하여 문학 자료를 수집·보존·전시하며, 요건을 갖춘 법인에 운영을 맡길 수 있습니다.',
    },
    source: 'https://www.law.go.kr/LSW/ordinInfoP.do?chrClsCd=010202&gubun=ELIS&ordinSeq=1559625',
  },
  'pak-kyongni-memorial': {
    body: {
      zh: '统营市依据市条例设立朴景利纪念馆，负责馆舍的管理制度和纪念事业。',
      en: 'The City of Tongyeong established the Pak Kyongni Memorial Hall by ordinance, which governs the management of the hall and its commemorative work.',
      ja: '統営市は条例に基づき朴景利記念館を設置し、館の管理と記念事業について定めています。',
      ko: '통영시는 조례에 따라 박경리기념관을 설치하고 시설 관리와 기념사업에 관한 사항을 정합니다.',
    },
    source: 'https://www.law.go.kr/ordinSc.do?menuId=3&query=%ED%86%B5%EC%98%81%EC%8B%9C+%EB%B0%95%EA%B2%BD%EB%A6%AC%EA%B8%B0%EB%85%90%EA%B4%80+%EC%84%A4%EC%B9%98+%EB%B0%8F+%EC%9A%B4%EC%98%81%EC%97%90+%EA%B4%80%ED%95%9C+%EC%A1%B0%EB%A1%80',
  },
  'sejahtera-forest': {
    body: {
      zh: '统营市可持续发展教育财团负责教育中心和园区课程。',
      en: 'The Tongyeong RCE Foundation runs the education centre and its programmes.',
      ja: '統営市持続可能発展教育財団が教育センターと講座を運営します。',
      ko: '통영시지속가능발전교육재단이 세자트라센터와 교육 프로그램을 운영합니다.',
    },
    source: 'https://www.rce.or.kr/',
  },
};

export const editorialLabels = {
  zh: {about: '关于', contact: '参观联络', source: '管理资料', spots: '拍照机位与游览建议', question: '第一站在哪里，适合怎样拍？', homepage: '周边游览' },
  en: {about: 'About', contact: 'Visitor contact', source: 'Management information', spots: 'Photo spots and visit tips', question: 'Where should I stop for a first photo?', homepage: 'Explore nearby' },
  ja: {about: 'について', contact: '観覧の問い合わせ', source: '管理情報', spots: '撮影場所と見学のコツ', question: '最初の撮影はどこから？', homepage: '周辺観光' },
  ko: {about: '소개', contact: '관람 문의', source: '관리 안내', spots: '사진 명소와 관람 팁', question: '첫 사진은 어디에서 찍으면 좋나요?', homepage: '주변 둘러보기' },
};

export const nearbyMapQueries: Partial<Record<string, string>> = {
  'isang-yun-memorial': '윤이상기념관 전시관 경상남도 통영시 도천동 중앙로 27',
  'donam-breakwater-lighthouse': '도남항 동방파제 등대 경상남도 통영시 도남동 도남로 269-38',
  'triathlon-square': '트라이애슬론광장 경상남도 통영시 도남동 650-3',
  'tongyeong-hyanggyo': '통영향교 경상남도 통영시 광도면 향교길 82',
  'hansan-battle-square': '한산대첩광장 경상남도 통영시 항남동 통영해안로 267',
  'tongyeong-marine-sports-centre': '통영해양스포츠센터 경상남도 통영시 도남동 도남로 269-20',
  'dara-ferry-port': '달아항 여객선 선착장 경상남도 통영시 산양읍 산양일주로 1023',
  'tongyeong-civic-cultural-centre': '통영시민문화회관 정문 경상남도 통영시 동호동 남망공원길 29',
  'hansando-jeseungdang': '제승당, 경상남도 통영시 한산면 한산도',
  'daemaemuldo-island': '당금항, 경상남도 통영시 한산면 대매물도',
  'saryangdo-island': '금평항, 경상남도 통영시 사량면 금평리',
  'bijindo-island': '비진도 외항선착장, 경상남도 통영시 한산면',
};
