import type { NearbyLanguage } from './nearby';

type VisitPlan = {
  minutes: [minimum: number, maximum: number];
  shortVisit: Record<NearbyLanguage, string>;
};

export const nearbyPlanning: Record<string, VisitPlan> = {
  "jungang-market": {
    "minutes": [
      30,
      60
    ],
    "shortVisit": {
      "zh": "先到活鱼摊问清整鱼重量、加工和配菜是否分别计价。只想带走小吃，从干货通道回中央市场一街更顺路。",
      "en": "Ask at the live-fish stalls whether weight, preparation and sides are charged separately. For a snack to take away, loop back via the dried goods to Jungangsijang 1-gil.",
      "ja": "活魚売り場では魚の重さ、調理代、付け合わせの料金を先に確認。軽食の持ち帰りなら乾物通りから中央市場1ギルへ戻ると回りやすいです。",
      "ko": "활어 코너에서 무게와 손질비, 곁들임 값이 따로인지 먼저 물어보세요. 간식만 포장한다면 건어물 골목에서 중앙시장1길로 돌아가면 편합니다."
    }
  },
  "undersea-tunnel": {
    "minutes": [
      20,
      40
    ],
    "shortVisit": {
      "zh": "去程看堂洞端入口题字，回程在同侧出口取车。对岸出来想续走，可改从美修洞接弥勒岛行程。",
      "en": "Read the entrance inscription at Dang-dong and return there to collect your car. For a through-walk, exit at Misu-dong and continue on Mireukdo.",
      "ja": "往路は堂洞側の入口の文字を見て、車に戻るなら同じ側へ。通り抜ける場合は美修洞側から弥勒島散策を続けられます。",
      "ko": "갈 때 당동 쪽 입구의 글씨를 보고 차를 두었다면 같은 출구로 돌아오세요. 편도로 걷는다면 미수동에서 미륵도 일정으로 이어 가면 됩니다."
    }
  },
  "dpirang": {
    "minutes": [
      60,
      90
    ],
    "shortVisit": {
      "zh": "先把最晚入场时间与回程交通对齐。沿场内单向路线一路走到底，停下来拍摄时站到人流外侧。",
      "en": "Allow time between last entry and your transport back. Follow the one-way route through the show and move out of the flow when taking photos.",
      "ja": "最終入場と帰りの交通に余裕を持ち、順路に沿って最後まで歩きます。撮影するときは人の流れの外側へ。",
      "ko": "입장 마감과 돌아가는 교통편 사이에 여유를 두세요. 일방통행 관람로를 끝까지 따르고 사진은 사람 흐름에서 비켜서 찍으세요."
    }
  },
  "gangguan-port": {
    "minutes": [
      25,
      45
    ],
    "shortVisit": {
      "zh": "在文化广场看完港湾，沿岸走到中央市场一侧。订了博物馆或演出时，先把这段当短程平地散步。",
      "en": "Start with the harbour view from Culture Plaza, then walk along the quay to the market side. Use this level stretch as a short stop before a museum or show.",
      "ja": "文化広場から港を眺め、市場側まで岸辺を歩きます。博物館や公演の予定があれば、その前の短い平坦な散歩に向いています。",
      "ko": "문화마당에서 항구를 본 뒤 물가를 따라 중앙시장 쪽으로 걸으세요. 박물관이나 공연을 예약했다면 그 전에 평탄한 구간만 짧게 둘러보세요."
    }
  },
  "seopirang-park": {
    "minutes": [
      30,
      60
    ],
    "shortVisit": {
      "zh": "想看港景就以西浦楼为折返点，走台阶上去后按原路下山。雨后在石阶和斜坡放慢脚步。",
      "en": "Use Seoporu Pavilion as the turnaround for the harbour view and return the way you climbed. Slow down on the steps and slopes after rain.",
      "ja": "港の眺めが目的なら西浦楼で折り返し、上ってきた道を戻ります。雨の後は石段や坂道で足元に注意してください。",
      "ko": "항구 전망을 보고 싶다면 서포루에서 돌아서 올라온 길로 내려오세요. 비 온 뒤에는 돌계단과 경사로에서 속도를 줄이세요."
    }
  },
  "chungnyeolsa-shrine": {
    "minutes": [
      35,
      60
    ],
    "shortVisit": {
      "zh": "上台阶后先站到院边看门楼与正殿的中轴关系。祭礼时留出中间通道，再按开放顺序看展厅。",
      "en": "After climbing the steps, stand at the edge of the court to see the alignment of the gate and main hall. Keep the central passage clear during rites and follow the posted order to the displays.",
      "ja": "石段を上がったら中庭の端から門と正殿の軸線を見ます。祭礼時は中央の通路を空け、展示室は案内順に回ります。",
      "ko": "계단을 올라 마당 가장자리에서 누문과 본전이 놓인 축을 보세요. 제례 중에는 중앙 통로를 비우고 안내 순서대로 전시실을 둘러보세요."
    }
  },
  "sebyeonggwan-hall": {
    "minutes": [
      40,
      70
    ],
    "shortVisit": {
      "zh": "先从前院看柱列和石基，再从侧面看屋檐深度。离场前沿开放通道看一处周边建筑，最后从统制营入口回老城。",
      "en": "Start in the forecourt to compare the columns and stone base, then view the depth of the eaves from the side. See one more building on the signed route before returning to the old town through the main entrance.",
      "ja": "前庭から柱列と石の基壇を見て、側面で軒の奥行きを確かめます。公開通路で周辺の建物も一棟見てから正面入口へ戻ります。",
      "ko": "앞마당에서 기둥 열과 돌기단을 본 뒤 옆에서 처마의 깊이를 보세요. 공개 동선의 다른 건물도 한 곳 둘러본 후 통제영 입구로 돌아가세요."
    }
  },
  "isang-yun-memorial": {
    "minutes": [
      35,
      60
    ],
    "shortVisit": {
      "zh": "把西侧石阶当作展厅入口，先读生平年表，再对照乐器和柏林遗物。看完到户外雕像旁回望展馆。",
      "en": "Take the west stone stairs into the exhibition, read the timeline, then compare the instruments and belongings from Berlin. Finish by the statue outside with a view back at the building.",
      "ja": "西側の石段から展示室へ入り、年譜の後に楽器とベルリン時代の遺品を見ます。外の像のそばで建物を振り返りましょう。",
      "ko": "서쪽 돌계단으로 전시실에 들어가 연표를 먼저 보고 악기와 베를린 시절 유품을 비교하세요. 관람 뒤 야외 동상 옆에서 전시관을 돌아보세요."
    }
  },
  "donam-breakwater-lighthouse": {
    "minutes": [
      15,
      30
    ],
    "shortVisit": {
      "zh": "从港内公共步道看灯塔与堤端的比例，再向侧面走几步辨认柱列。只看外观时无需走到堤端。",
      "en": "View the scale of the tower against the breakwater from the public shore path, then change angle to pick out the columns. The shore is enough for an exterior visit.",
      "ja": "港内の公共歩道から塔と堤の大きさを見比べ、少し横へ移動して柱の並びを確かめます。外観見学は岸から楽しめます。",
      "ko": "항 안쪽 공용 보행로에서 등대와 방파제의 크기를 비교하고 옆으로 움직여 기둥 배열을 보세요. 외관은 육지에서도 볼 수 있습니다."
    }
  },
  "triathlon-square": {
    "minutes": [
      20,
      40
    ],
    "shortVisit": {
      "zh": "从陆侧铺地走到港岸再回望，广场的赛事尺度最直观。赶上下个活动时可从海洋运动中心方向折返。",
      "en": "Walk from the landward paving to the waterfront and look back to see the scale of the race space. For a short stop, turn back towards the Marine Sports Centre.",
      "ja": "陸側の舗装面から岸へ進み、振り返って大会会場の広さを見ます。短い散歩なら海洋スポーツセンター側で折り返しましょう。",
      "ko": "육지 쪽 포장면에서 물가까지 걸은 뒤 뒤돌아 경기 공간의 폭을 보세요. 짧게 들를 때는 해양스포츠센터 방향에서 돌아오면 됩니다."
    }
  },
  "tongyeong-hyanggyo": {
    "minutes": [
      20,
      35
    ],
    "shortVisit": {
      "zh": "先从公路看门楼的太极、木柱和瓦脊；院门开放后再沿指定通道看明伦堂。把村道上的坡段计入上下行时间。",
      "en": "From the road, compare the gate's taegeuk emblem, timber posts and tiled ridge. If the courtyard is open, follow the signed approach to Myeongnyundang. Allow time for the village slope in both directions.",
      "ja": "公道から門の太極、木柱、瓦の棟を見ます。開門時は指定の通路で明倫堂へ。村道の坂は往復とも時間に入れましょう。",
      "ko": "공용 도로에서 태극 문양과 목재 기둥, 기와 용마루를 보고 문이 열리면 관람로를 따라 명륜당을 보세요. 마을 비탈을 오르내리는 시간도 잡아 두세요."
    }
  },
  "hansan-battle-square": {
    "minutes": [
      15,
      30
    ],
    "shortVisit": {
      "zh": "先找到统营海岸路一侧的广场标柱，再到铺装边缘看雕像和周边街景。回程从海岸步道接江邱安港。",
      "en": "Find the entrance marker on Tongyeonghaean-ro before viewing the sculpture and surrounding streets from the paved edge. Follow the shoreline path back towards Gangguan.",
      "ja": "統営海岸路側の標柱を見つけてから、舗装面の端で彫像と周囲の街並みを眺めます。帰りは海岸歩道で江邱安港へ。",
      "ko": "통영해안로 쪽 표지 기둥을 찾고 포장면 가장자리에서 조형물과 주변 거리를 보세요. 돌아갈 때는 해안 보행로로 강구안까지 걸으세요."
    }
  },
  "tongyeong-marine-sports-centre": {
    "minutes": [
      20,
      35
    ],
    "shortVisit": {
      "zh": "不出海时可沿公共步道看陆上艇库、浮桥和桅杆。订了船程则先到集合点签到，停留时间按预约安排。",
      "en": "For a shore visit, see the boat store, pontoons and masts from the public path. For a booked trip, check in first and use the operator's schedule for your timing.",
      "ja": "乗船しない場合は公共歩道から艇庫、浮桟橋、マストを見ます。予約がある場合は先に集合場所で受付し、所要時間は運航案内に合わせます。",
      "ko": "배를 타지 않는다면 공용 보행로에서 정고장과 부잔교, 돛대를 보세요. 예약한 체험은 집결 장소에서 접수하고 운영사의 시간표에 맞추세요."
    }
  },
  "dara-ferry-port": {
    "minutes": [
      20,
      40
    ],
    "shortVisit": {
      "zh": "到候船室先确认去程停靠港、回程登船码头和末班。留在岸上时从候船处看港口，避开渔船作业区。",
      "en": "At the waiting room, confirm the outbound stop, return berth and final sailing. For a shore visit, watch the harbour from the waiting area, clear of fishing work.",
      "ja": "待合室で行きの寄港地、帰りの乗り場、最終便を確認。岸に残る場合は漁業の作業場所を避け、待合所側から港を眺めます。",
      "ko": "대합실에서 가는 편의 기항지와 돌아오는 선착장, 막배를 확인하세요. 육지에 머문다면 어선 작업 구역을 피해 대기 공간에서 항구를 보세요."
    }
  },
  "tongyeong-civic-cultural-centre": {
    "minutes": [
      20,
      40
    ],
    "shortVisit": {
      "zh": "到达后从门前广场看石阶和剧场入口；有演出票时先确认是大剧场还是小剧场。参观展厅或看演出另按活动安排。",
      "en": "From the entrance plaza, look at the steps and the two auditorium approaches. Ticket holders should identify the main or small theatre first. Allow separate time for any exhibition or show.",
      "ja": "正面広場で石段と劇場への動線を見ます。チケットがある場合は大劇場か小劇場かを先に確認。展示や公演の時間は別に確保しましょう。",
      "ko": "정면 광장에서 돌계단과 극장 진입로를 보세요. 표가 있다면 대극장인지 소극장인지 먼저 확인하고 전시·공연 시간은 따로 잡아 두세요."
    }
  },
  "traditional-craft-hall": {
    "minutes": [
      30,
      50
    ],
    "shortVisit": {
      "zh": "先看螺钿在不同角度下的光泽，再比较木作和扇骨。想参加体验就先在入口询问场次，逛完再回港岸。",
      "en": "Start with how shell inlay changes in the light, then compare the woodwork and fan ribs. Ask about workshops on arrival before returning to the waterfront after your visit.",
      "ja": "角度で変わる螺鈿の光沢を見てから木工と扇の骨を見比べます。体験は入館時に時間を聞き、見学後は水辺へ戻れます。",
      "ko": "자개의 빛이 보는 각도에 따라 어떻게 바뀌는지 살펴본 뒤 목공예와 부챗살을 비교하세요. 체험 시간은 입구에서 먼저 묻고 관람 뒤 항구로 돌아갑니다."
    }
  },
  "tongyeong-concert-hall": {
    "minutes": [
      20,
      40
    ],
    "shortVisit": {
      "zh": "先从临街广场看玻璃墙和悬挑屋顶，再走去公共海景区。演出观众另外留出验票和按票面寻找剧场的时间。",
      "en": "Start at the street-side plaza for a view of the glass facade and projecting roof, then walk to the public seaward side. Allow separate time for ticket checks and finding the correct auditorium.",
      "ja": "道路側の広場からガラス外壁と張り出した屋根を見て、海側の公開エリアへ。公演時は入場確認と会場探しの時間も取りましょう。",
      "ko": "도로 쪽 광장에서 유리 외벽과 내민 지붕을 본 뒤 바다 쪽 공개 공간으로 걸어가세요. 공연은 검표와 공연장을 찾는 시간을 따로 잡으세요."
    }
  },
  "yonghwasa-temple": {
    "minutes": [
      30,
      50
    ],
    "shortVisit": {
      "zh": "从山门上坡入院，顺序看普光殿、龙华殿与周围坡势。想继续登弥勒山，从院外标示步道接上，登山时间另计。",
      "en": "Enter uphill through the gate and compare Bogwangjeon, Yonghwajeon and the surrounding slope. For a hike, take the signed path outside the temple grounds and allow separate walking time.",
      "ja": "山門から上がって普光殿、龍華殿、周囲の斜面を順に見ます。登山は境内外の標識から別に時間を取って進みましょう。",
      "ko": "산문 오르막을 지나 보광전과 용화전, 주변 경사를 비교해 보세요. 미륵산에도 오를 때는 경내 밖 표지에서 이어 걷고 등산 시간은 따로 잡으세요."
    }
  },
  "fisheries-science-museum": {
    "minutes": [
      45,
      75
    ],
    "shortVisit": {
      "zh": "先看海洋生物和水产养殖，再去室外庭院把展品与真实海湾对照。傍晚到馆时先处理售票，不把室外散步排在入场前。",
      "en": "See marine life and aquaculture displays before comparing them with the view from the outdoor grounds. On a late visit, buy the ticket before walking outside.",
      "ja": "海洋生物と養殖の展示を先に見て、屋外で実際の湾と見比べます。遅い時間に着いたら散歩より先に発券を済ませましょう。",
      "ko": "해양 생물과 양식 전시를 본 뒤 야외마당에서 실제 바다를 비교하세요. 늦게 도착하면 야외 산책보다 먼저 표를 사세요."
    }
  },
  "tongyeong-cable-car": {
    "minutes": [
      60,
      100
    ],
    "shortVisit": {
      "zh": "把排队、上站看海和返程留在同一个时段。要上山顶再从上站找登顶步道，别把它算进普通观景停留。",
      "en": "Allow for the queue, views at the upper station and the ride back. A summit walk starts separately from the upper station and needs its own time allowance.",
      "ja": "待ち時間、上部駅の展望、下り便をひと続きで計画します。山頂へ歩く場合は上部駅からの登山時間を別に取ります。",
      "ko": "대기, 상부 정류장 전망과 하행에 시간을 함께 잡으세요. 정상까지 걸을 때는 상부에서 갈라지는 등산 시간도 따로 잡으세요."
    }
  },
  "mireuksan-mountain": {
    "minutes": [
      30,
      55
    ],
    "shortVisit": {
      "zh": "这个时长适用于从缆车上站做登顶往返。走凤坪洞全程登山时，把林间上坡和下山另作半日行程。",
      "en": "This estimate covers the summit out-and-back from the upper cable car station. Set aside a separate half day for the full approach and descent from Bongpyeong-dong.",
      "ja": "この目安はロープウェイ上部駅から山頂までの往復です。鳳平洞から登り下りするなら別に半日を見込んでください。",
      "ko": "이 시간은 케이블카 상부에서 정상까지 왕복하는 기준입니다. 봉평동에서 전 구간을 오르내리면 반나절 일정으로 따로 잡으세요."
    }
  },
  "dara-park": {
    "minutes": [
      25,
      45
    ],
    "shortVisit": {
      "zh": "先从停车区走到展望点，找出远近岛屿的层次。等日落要再加候光时间，下坡折返时走原来的步道。",
      "en": "Walk from the parking area to the lookout and distinguish the near and distant islands. Add waiting time for sunset, then take the same path back down.",
      "ja": "駐車場から展望場所へ歩き、近い島と遠い島の重なりを見ます。夕日を待つ時間は別に取り、帰りは同じ道を下ります。",
      "ko": "주차장에서 전망 지점까지 걸어 가까운 섬과 먼 섬의 층을 보세요. 일몰을 기다리는 시간은 따로 잡고 같은 길로 내려가세요."
    }
  },
  "skyline-luge": {
    "minutes": [
      60,
      100
    ],
    "shortVisit": {
      "zh": "先按同行者身高和可滑次数选票。每多滑一趟都要重算乘吊椅和排队时间，赶下一站时在下站集合。",
      "en": "Choose the ticket after checking rider heights and the number of runs. Each extra run includes another lift ride and queue. Set the lower station as the meeting point before moving on.",
      "ja": "身長条件と滑走回数を確認して券を購入。追加の滑走には再びリフトと待ち時間が必要です。次へ移動する前の集合は下部駅で。",
      "ko": "동행의 신장 조건과 탑승 횟수를 확인해 표를 고르세요. 한 번 더 타면 리프트와 대기 시간도 추가되므로 다음 장소로 갈 때는 하부에서 모이세요."
    }
  },
  "yi-sun-sin-park": {
    "minutes": [
      40,
      70
    ],
    "shortVisit": {
      "zh": "先看李舜臣像和前方港口，再往海岸展望处走。只想短停就在第一处海景点折返，省去往鹤翼亭的后半段。",
      "en": "Start at the Yi Sun-sin statue and its harbour view, then follow the coast to a lookout. On a short visit, turn at the first sea view and leave the rest of the walk towards Hagikjeong for another time.",
      "ja": "李舜臣像から港を見て、海岸の展望場所へ。短時間なら最初の海景ポイントで折り返し、鶴翼亭方面の残りは後日に。",
      "ko": "이순신 동상에서 항구를 본 뒤 해안 전망 지점으로 걸으세요. 짧게 들르면 첫 바다 전망에서 돌아서고 학익정까지의 나머지 구간은 다음에 걸으세요."
    }
  },
  "ottchil-art-museum": {
    "minutes": [
      40,
      65
    ],
    "shortVisit": {
      "zh": "先看传统器物的制作说明，再到现代作品前比较光泽与镶嵌材料。购票后询问馆内拍摄范围。",
      "en": "Read the process notes beside traditional objects before comparing gloss and inlay in modern works. Ask which parts of the exhibition allow photography.",
      "ja": "伝統工芸品の工程解説を読んでから現代作品の光沢や象嵌を比べます。撮影できる範囲は入館時に確認しましょう。",
      "ko": "전통 기물의 제작 설명을 읽고 현대 작품의 광택과 박음 재료를 비교하세요. 촬영 가능 구역은 입장할 때 물어보세요."
    }
  },
  "jeon-hyuck-lim-museum": {
    "minutes": [
      30,
      55
    ],
    "shortVisit": {
      "zh": "在巷内先看外墙陶砖，再进馆找同样的色块与港湾题材。和附近书店一起逛时，把坡路的往返留在同一段行程。",
      "en": "Start with the exterior tiles, then look for related blocks of colour and harbour subjects inside. If visiting the nearby bookshop, combine the uphill walk and return in one stop.",
      "ja": "路地から外壁タイルを見て、館内で色面や港を描いた作品を探します。近くの書店も回るなら坂道の往復を一度にまとめると便利です。",
      "ko": "골목에서 외벽 타일을 본 뒤 내부에서 비슷한 색면과 항구 소재를 찾아보세요. 근처 책방도 들른다면 오르막 왕복을 같은 일정으로 묶으세요."
    }
  },
  "seoho-market": {
    "minutes": [
      25,
      50
    ],
    "shortVisit": {
      "zh": "先从客运码头确认回程通道，再进市场吃早餐。赶船时选靠入口的摊档，给结账和过街留时间。",
      "en": "Check the walk back to the passenger terminal before sitting down for breakfast. If catching a boat, choose a stall near the entrance and leave time to pay and cross the road.",
      "ja": "食事前に旅客ターミナルへの戻り道を確認します。船を控えている場合は入口近くの店を選び、会計と道路を渡る時間を取りましょう。",
      "ko": "아침을 먹기 전에 여객선터미널로 돌아가는 길을 확인하세요. 배를 탈 때는 입구 가까운 점포를 골라 계산과 횡단 시간도 남겨 두세요."
    }
  },
  "cheongma-literature-museum": {
    "minutes": [
      35,
      60
    ],
    "shortVisit": {
      "zh": "沿年表把诗作与诗人生平对应，再上行到复原故居看坡地布局。只看展览时可从馆门原路折返。",
      "en": "Use the timeline to connect the poems to the poet's life, then go uphill to read the setting of the reconstructed home. For an exhibition-only visit, return from the entrance the way you came.",
      "ja": "年譜で詩と生涯をつなげ、坂の上の復元生家で建物の配置を見ます。展示だけなら文学館入口から来た道を戻れます。",
      "ko": "연표를 따라 시와 시인의 생애를 연결해 보고 위쪽 복원 생가에서 비탈에 놓인 건물을 보세요. 전시만 보면 문학관 입구에서 온 길로 돌아가면 됩니다."
    }
  },
  "tongyeong-city-museum": {
    "minutes": [
      45,
      75
    ],
    "shortVisit": {
      "zh": "进馆前先看旧郡厅对称立面和入口突出的部分。入馆按楼层看陈列，读完城市历史再沿中央路回旧港。",
      "en": "Before entering, look at the former county office's symmetrical facade and projecting entrance bay. Follow the displays by floor before walking back to the old harbour along Jungang-ro.",
      "ja": "入館前に旧郡庁の左右対称の外観と突出した入口部分を見ます。階ごとの展示を見た後は中央路から旧港へ歩けます。",
      "ko": "입장 전 옛 군청의 좌우 대칭 외관과 돌출된 입구를 살펴보세요. 층별 전시를 보고 나면 중앙로를 따라 옛 항구로 돌아갑니다."
    }
  },
  "sejahtera-forest": {
    "minutes": [
      45,
      75
    ],
    "shortVisit": {
      "zh": "先分清活动教室和公共林道。如果带小朋友，选择从教育设施出入口往返的短线，活动课程按开课时间另计。",
      "en": "Identify the teaching facilities and public forest paths first. With children, use a short return route from the education venue; allow separate time for scheduled activities.",
      "ja": "講座施設と公共の林道を先に確認。子ども連れなら教育施設の入口から短く往復し、講座の時間は別に取ります。",
      "ko": "교육 시설과 공용 숲길을 먼저 구분하세요. 아이와 함께라면 교육 시설 입구에서 짧게 왕복하고 프로그램 시간은 따로 계산하세요."
    }
  },
  "suryuk-beach": {
    "minutes": [
      30,
      55
    ],
    "shortVisit": {
      "zh": "到湾口先看开放与水况标识。只散步就在岸边铺装路折返，游泳计划以开放季及现场管理安排为准。",
      "en": "Read the access and water notices at the bay first. For a walk, turn around on the paved waterfront; plan swimming around the open season and on-site instructions.",
      "ja": "湾に着いたら開放状況と水辺の掲示を確認。散歩なら舗装路で折り返し、遊泳は開設期間と現地の指示に従ってください。",
      "ko": "만에 도착하면 개방 및 수상 안내부터 보세요. 산책은 물가 포장로에서 돌아오고 물놀이는 개장 기간과 현장 안내에 맞추세요."
    }
  },
  "samchingi-coastal-path": {
    "minutes": [
      40,
      70
    ],
    "shortVisit": {
      "zh": "从道南一端经过游艇港，选一个有标识的路口折返。回头看一次山海关系，顺便用同一港口方向确认回程。",
      "en": "Pass the marina from the Donam end and pick a signed junction as your turnaround. Look back at the hills and water and use the same harbour as your return landmark.",
      "ja": "道南側からマリーナを通り、標識のある分岐を折り返し点に。山と海の眺めを振り返りながら同じ港を目印に戻ります。",
      "ko": "도남 쪽에서 요트 계류장을 지나 표지 있는 갈림길을 반환점으로 삼으세요. 산과 바다를 돌아보고 같은 항구를 기준으로 돌아오면 됩니다."
    }
  },
  "pak-kyongni-memorial": {
    "minutes": [
      45,
      75
    ],
    "shortVisit": {
      "zh": "先在展馆把作家年表与作品对应，之后从六角亭方向接墓园步道。展厅关门前先入内，户外按开放标识通行。",
      "en": "Connect the writer's timeline with her work in the gallery, then follow the path towards the grave from the hexagonal pavilion. See the indoor exhibit first if closing time is near.",
      "ja": "展示館で年譜と作品を見て、六角亭側から墓園への道へ。閉館が近ければ先に展示室に入り、屋外は現地の案内に従います。",
      "ko": "전시관에서 작가의 연표와 작품을 함께 보고 육각정 쪽에서 묘역 길을 이어 걸으세요. 폐관이 가까우면 실내부터 봅니다."
    }
  },
  "tongyeong-ecological-forest": {
    "minutes": [
      45,
      80
    ],
    "shortVisit": {
      "zh": "进林前在导览图上选一段可原路折返的步道，把展望处作为终点。雨后避开湿滑陡段，走铺装较好的开放路。",
      "en": "Choose a returnable trail on the entrance map and make the lookout the endpoint. After rain use the firmer open paths and avoid slippery steep sections.",
      "ja": "入口の地図で往復しやすい道を選び、展望場所を終点にします。雨の後は滑る急坂を避け、歩きやすい開放路を使います。",
      "ko": "입구 지도에서 왕복하기 쉬운 길을 골라 전망 지점을 끝으로 잡으세요. 비 온 뒤에는 미끄러운 급경사를 피하고 걷기 좋은 개방로를 이용하세요."
    }
  },
  "hansando-jeseungdang": {
    "minutes": [
      50,
      80
    ],
    "shortVisit": {
      "zh": "下船先确认同一码头的回船时间，再沿湾走向制胜堂与戍楼。时长只算岛上步行和参观，船程另计。",
      "en": "Check the boat back at the pier before walking along the bay to Jeseungdang and Suru. This estimate covers walking and visiting on the island; allow separate time for the ferry.",
      "ja": "下船時に同じ桟橋の帰りの便を確認してから、湾沿いに制勝堂と戍楼へ。目安は島内の歩きと見学のみで、船は別です。",
      "ko": "선착장에서 귀항 시간을 확인하고 만을 따라 제승당과 수루로 걸으세요. 이 시간의 기준은 섬 안 관람과 보행이며 배편은 별도입니다."
    }
  },
  "bijindo-island": {
    "minutes": [
      60,
      100
    ],
    "shortVisit": {
      "zh": "选外港航班到沙洲两侧看海，短程先不接山路。登船地点和最后一班船按票面确认，船程另计。",
      "en": "Use an Outer Port sailing to see both sides of the sandbar without committing to a mountain hike. Check the return pier and last departure on your booking, and add the crossing time separately.",
      "ja": "外港便で砂州の両側を歩き、短時間なら山道は別にします。帰りの桟橋と最終便は予約内容を確認し、船の所要時間は別に取りましょう。",
      "ko": "외항에 내려 모래톱 양쪽 바다를 보고 짧은 일정이라면 산길은 다음으로 미루세요. 귀항 선착장과 막배는 승선권에서 확인하고 배 시간은 별도로 잡으세요."
    }
  },
  "yokjido-island": {
    "minutes": [
      60,
      100
    ],
    "shortVisit": {
      "zh": "从东港里港口出发往也浦走，遇长上坡前决定是否折返。这个时长适合港边半程散步，环岛与船程另计。",
      "en": "Walk from Donghang-ri towards Yapo and decide whether to turn back before the long climb. This is a short harbour-side outing; allow separate time for a circuit or ferry.",
      "ja": "東港里の港から也浦方面へ歩き、長い上り坂の前で折り返すか決めます。目安は港沿いの一部で、島一周や船は別です。",
      "ko": "동항리에서 야포 방향으로 걸으며 긴 오르막 전에 돌아갈지 정하세요. 항구 주변 짧은 산책 기준이며 섬 일주와 배편은 별도입니다."
    }
  },
  "yeonhwado-island": {
    "minutes": [
      60,
      110
    ],
    "shortVisit": {
      "zh": "先从莲花港走向龙头岩方向的开放观景点，只看村落就提前折返。加上长步行之前，先在码头定好回船时间。",
      "en": "From Yeonhwa Harbour, follow the route towards the open Yongduam viewpoints, or turn back early for a village-only visit. Set your return sailing before adding a longer walk.",
      "ja": "蓮花港から龍頭岩方面の開放された展望地点へ。集落だけなら早めに折り返します。長く歩く前に桟橋で帰りの便を確認しましょう。",
      "ko": "연화항에서 용두암 방향의 공개 전망 지점으로 걸으세요. 마을만 보려면 일찍 돌아오고 더 길게 걷기 전에는 귀항 시간을 먼저 정하세요."
    }
  },
  "somaemuldo-island": {
    "minutes": [
      60,
      100
    ],
    "shortVisit": {
      "zh": "从主岛开放展望处看灯塔和海崖，这段路线无需等潮。要走向灯塔岛，单独按现场潮时和返航安排。",
      "en": "See the lighthouse and sea cliffs from the main island's open viewpoint on a route independent of the tide. Plan any crossing towards the lighthouse island separately around local tide notices and your boat back.",
      "ja": "本島の公開展望地点から灯台と海食崖を眺めるなら潮待ちは不要です。灯台島に渡る場合は現地の潮時と帰りの便から別に計画します。",
      "ko": "본섬 전망 지점에서 등대와 해안 절벽을 보면 물때를 기다릴 필요가 없습니다. 등대섬을 잇는 길은 현장 물때와 귀항 시간에 맞춰 따로 계획하세요."
    }
  },
  "jangsado-sea-park": {
    "minutes": [
      60,
      100
    ],
    "shortVisit": {
      "zh": "上岛先找回船集合点，再走山茶花径和主展望处。园内停留服从船方约定的返航时间，该建议不含船程。",
      "en": "Find the return meeting point before the camellia walk and main viewpoints. The boat operator sets your island departure time; the estimate does not include the crossing.",
      "ja": "上陸したら帰りの集合場所を先に確認し、ツバキの道と主な展望場所へ。船会社の集合時刻を優先し、目安には船の時間を含めません。",
      "ko": "섬에 내리면 귀항 집결지를 먼저 확인하고 동백길과 전망대를 둘러보세요. 섬에서 나오는 시간은 선사의 안내를 따르며 배 시간은 별도입니다."
    }
  },
  "saryangdo-island": {
    "minutes": [
      45,
      80
    ],
    "shortVisit": {
      "zh": "从金坪港沿公共岸线看两岛之间的水道，在村落附近原路折返。岩脊登山与船程都另计，别用港边散步时间推算。",
      "en": "Use Geumpyeong Harbour for a public waterfront walk along the channel, then return before leaving the village area. Allow separate time and planning for the rocky ridge or ferry.",
      "ja": "金坪港から水道沿いの公共歩道を進み、集落を出る前に折り返します。岩稜の登山と船は別の時間を取ります。",
      "ko": "금평항에서 해협을 따라 공용 물가를 걷고 마을을 벗어나기 전에 돌아오세요. 암릉 산행과 배편은 별도로 계획하세요."
    }
  },
  "manjido-island": {
    "minutes": [
      45,
      75
    ],
    "shortVisit": {
      "zh": "从万地岛码头沿开放栈道走到连台岛吊桥附近，短停就按原路回本岛码头。过桥前先核对回程从哪一岛上船。",
      "en": "Follow the open boardwalk from Manjido pier towards the Yeondaedo bridge and return along it for a short visit. Before crossing the bridge, verify which island your return boat leaves from.",
      "ja": "マンジ島の桟橋から公開デッキで蓮台島の橋付近へ。短時間なら同じ道を戻ります。橋を渡る前に帰りの船が出る島を確認しましょう。",
      "ko": "만지도 선착장에서 열린 데크길로 연대도 다리 부근까지 갔다가 짧은 방문이면 같은 선착장으로 돌아오세요. 다리 건너기 전에는 귀항할 섬을 확인하세요."
    }
  },
  "daemaemuldo-island": {
    "minutes": [
      60,
      100
    ],
    "shortVisit": {
      "zh": "到当今港先看海品路入口和返回坡度。短走以本侧展望点为折返点，走到大项村前先确认回船停靠港。",
      "en": "At Danggeum, locate the Haepumgil entrance and note the gradient you will return on. For a short visit use the near-side viewpoint as a turnaround; verify the return stop before continuing to Daehang.",
      "ja": "堂錦でヘプムギルの入口と帰りの坂を確認します。短く歩くなら近い展望場所で折り返し、大項まで行くときは帰りの寄港地を先に確認。",
      "ko": "당금항에서 해품길 입구와 돌아올 경사를 확인하세요. 짧게는 이쪽 전망 지점에서 반환하고 대항까지 걸을 때는 귀항 배가 들르는 항구를 먼저 확인하세요."
    }
  }
};
