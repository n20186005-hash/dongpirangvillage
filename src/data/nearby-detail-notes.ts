import type { NearbyLanguage } from './nearby';

type FieldNotes = { observation: string; faq: [question: string, answer: string] };

export const nearbyDetailNotes: Partial<Record<string, Record<NearbyLanguage, FieldNotes>>> = {
  "isang-yun-memorial": {
    "zh": {
      "observation": "先在街边认准纪念公园入口，进馆后沿年表辨认统营与柏林两个阶段。看过乐器和旧物再回室外，从坡地广场看展馆与周围住区的高差。把海底隧道安排在出馆后，沿街下坡接港边步行线。",
      "faq": [
        "纪念馆和国际音乐厅可以连着参观吗？",
        "可以。先在中央路看展览，再过海到道南洞听演出。两处地址和活动时间各自独立。"
      ]
    },
    "en": {
      "observation": "Start at the street entrance and use the exhibition timeline to distinguish Yun's Tongyeong and Berlin years. After the instruments and belongings, step out to the sloping plaza to see how the building meets the surrounding streets. Continue downhill towards the harbour for the undersea tunnel.",
      "faq": [
        "Can I combine the memorial and a concert?",
        "Yes. See the exhibition on Jungang-ro first, then cross to Donam-dong for the performance. Check each venue's address and schedule separately."
      ]
    },
    "ja": {
      "observation": "道路側の入口から入り、年譜で統営時代とベルリン時代を見分けながら進みます。楽器や遺品を見た後は傾斜広場へ出て、展示館と周囲の住宅地の高低差を眺めます。海底トンネルも訪ねるなら、見学後に坂を下って港沿いへ。",
      "faq": [
        "記念館と国際音楽堂を一緒に回れますか？",
        "中央路で展示を見た後、道南洞へ移動して公演を楽しめます。住所と利用時間は会場ごとに確認してください。"
      ]
    },
    "ko": {
      "observation": "도로 쪽 입구로 들어가 연표에서 통영 시절과 베를린 시절을 구분해 봅니다. 악기와 유품을 본 뒤 경사광장으로 나와 전시관과 주변 주택가의 높이 차를 살펴보세요. 해저터널을 함께 볼 때는 관람 뒤 길을 내려가 항구 쪽으로 이어 걸으세요.",
      "faq": [
        "기념관과 국제음악당을 같은 날 둘러볼 수 있나요?",
        "중앙로에서 전시를 본 뒤 도남동으로 건너가 공연을 볼 수 있습니다. 두 시설의 주소와 이용 시간은 따로 확인하세요."
      ]
    }
  },
  "donam-breakwater-lighthouse": {
    "zh": {
      "observation": "在港内先侧看柱列，再沿陆侧公共步道换角度。灯塔和堤身的接合处能看出白色航标如何从水平堤线上竖起。拍照留出一段防波堤作比例，船只进出时就在岸上等待。",
      "faq": [
        "从哪里拍得到灯塔全身？",
        "在港内岸线拉开距离，让塔顶和堤端都进画面。风浪大时同样用这个机位。"
      ]
    },
    "en": {
      "observation": "First view the columns from inside the harbour, then change angles along the public shore path. The junction with the breakwater shows how the white marker rises from a horizontal line. Keep a length of wall in the frame for scale and wait on shore as boats pass.",
      "faq": [
        "Where can I frame the full lighthouse?",
        "Step back along the inner harbour shore so both the tower top and the breakwater tip fit. This is also the viewpoint to use in rough weather."
      ]
    },
    "ja": {
      "observation": "港の内側から柱の列を見て、陸側の公共歩道を歩いて角度を変えます。堤と塔のつなぎ目に注目すると、水平な堤から白い標識が立ち上がる様子が分かります。船が通るときは岸で待ち、防波堤を一部入れて撮ると高さが伝わります。",
      "faq": [
        "灯台全体を撮るにはどこに立てばよいですか？",
        "港の内側の岸から少し離れて、塔の先と堤の先端を一枚に。波が高い日もこの位置から撮影できます。"
      ]
    },
    "ko": {
      "observation": "항 안쪽에서 기둥 배열을 먼저 보고 육지의 공용 보행로를 따라 시점을 바꿔 보세요. 방파제와 탑이 만나는 부분을 보면 수평선 위로 흰 등대가 솟는 구도가 드러납니다. 방파제를 일부 함께 담으면 크기를 짐작하기 쉽고 배가 지날 때는 육지에서 기다리세요.",
      "faq": [
        "등대 전체는 어디에서 담기 좋나요?",
        "항 안쪽 해안에서 거리를 두고 탑 꼭대기와 방파제 끝을 한 프레임에 넣으세요. 파도가 높은 날에도 이 자리에서 볼 수 있습니다."
      ]
    }
  },
  "triathlon-square": {
    "zh": {
      "observation": "从陆侧入口走到铺装边缘，看广场怎样为跑步、集结和沿岸步行留出不同空间。向海侧回望时，广场的横向尺度比从停车处看更清楚。逛完可沿道南港公共步道继续往海洋运动中心。",
      "faq": [
        "活动当天从哪里通过比较方便？",
        "从陆侧外缘绕行，按临时标识去港边。遇到围栏时沿开放道路回到道南路。"
      ]
    },
    "en": {
      "observation": "Enter from the landward edge and see how the paving provides room for running, assembly and waterside walking. Looking back from the water shows the plaza's width better than the approach from parking. Continue along the public Donam Harbour path to the Marine Sports Centre.",
      "faq": [
        "How do I get through during an event?",
        "Follow temporary signs from the outside landward edge. If barriers close the waterfront, return to Donam-ro on the open approach."
      ]
    },
    "ja": {
      "observation": "陸側から舗装面の端へ進むと、ランニング、集合、水辺の散歩に使われる空間の広がりが見えます。海側から振り返ると、駐車場側とは違って広場の横幅を実感できます。その後は港沿いの公共歩道で海洋スポーツセンターへ。",
      "faq": [
        "大会の日はどこを通ればよいですか？",
        "陸側の外周から臨時の案内に従ってください。水辺が閉まっているときは公開の道で道南路へ戻れます。"
      ]
    },
    "ko": {
      "observation": "육지 입구에서 포장면 가장자리로 가면 달리기와 집결, 해안 산책에 쓰이는 공간이 어떻게 펼쳐지는지 보입니다. 물가에서 뒤돌아보면 주차장 쪽에서 볼 때보다 광장 폭이 분명합니다. 이어서 도남항 공용 보행로를 따라 해양스포츠센터까지 걸으세요.",
      "faq": [
        "대회 날에는 어디로 지나가면 편한가요?",
        "육지 쪽 바깥 가장자리에서 임시 표지를 따르세요. 물가가 막히면 열린 길을 이용해 도남로로 돌아갑니다."
      ]
    }
  },
  "tongyeong-hyanggyo": {
    "zh": {
      "observation": "从乡校街沿坡上行，先看门楼的太极图案、木柱和瓦脊。院门开放时沿访客边线看空间前后关系；关闭时可在门外横向换两个角度，比较门楼如何顺应坡地。",
      "faq": [
        "去乡校需要从旧城一路步行吗？",
        "乡校在光道面。先乘车到乡校街 82 号一带，最后一段沿村道上坡步行。"
      ]
    },
    "en": {
      "observation": "Walk uphill along Hyanggyo-gil and first look at the taegeuk design, timber posts and tiled ridge. If the gate is open, follow the visitor path to read the order of the spaces. When the gate is shut, two views from the street show how the structure sits on the slope.",
      "faq": [
        "Should I walk all the way from the old town?",
        "The school is in Gwangdo-myeon. Travel to the area around 82 Hyanggyo-gil first and walk the final uphill stretch on the village road."
      ]
    },
    "ja": {
      "observation": "郷校ギルを上り、門の太極、木の柱と瓦の棟を見ます。開門時は参観路から手前と奥の空間を見比べます。閉門中も、公道から角度を変えると門が斜面にどう建つか分かります。",
      "faq": [
        "旧市街から歩いて行けますか？",
        "光道面にあるため、郷校ギル82番地付近まで乗り物で行き、最後の坂は村道を歩くと便利です。"
      ]
    },
    "ko": {
      "observation": "향교길 오르막에서 문의 태극 문양과 목재 기둥, 기와 용마루를 살펴보세요. 문이 열려 있으면 관람 동선에서 앞뒤 공간 배치를 보고, 닫혀 있으면 길에서 시점을 옮겨 문이 비탈에 놓인 모습을 확인하세요.",
      "faq": [
        "구도심에서 걸어서 갈 만한가요?",
        "향교는 광도면에 있습니다. 향교길 82 부근까지 차량으로 이동한 뒤 마지막 오르막은 마을길을 따라 걸으세요."
      ]
    }
  },
  "hansan-battle-square": {
    "zh": {
      "observation": "在统营海岸路的临街入口先认广场标柱，再进铺装区看纪念雕塑。广场本身向城市街道敞开，能同时看到纪念空间与日常通行的关系。拍完从原入口回港边，走江邱安时沿海岸侧人行道。",
      "faq": [
        "庆典期间从市场方向怎么找入口？",
        "先到统营海岸路 267 号一侧看主办方导视与人行分流，再按现场箭头进入相应区域。"
      ]
    },
    "en": {
      "observation": "Find the square's entrance marker on Tongyeonghaean-ro before crossing the paved area to the sculpture. The open edge towards the city streets shows how the memorial sits within an everyday walking route. Return to the waterfront on the same approach and use the seaward pavement towards Gangguan.",
      "faq": [
        "Which entrance should I approach from the market during the festival?",
        "Start on the 267 Tongyeonghaean-ro side and follow the organiser's pedestrian signs to the open entrance."
      ]
    },
    "ja": {
      "observation": "統営海岸路側で広場の標柱を見つけ、舗装された部分から記念像へ進みます。街路に開いた広場で、記念空間が日常の通り道にどう接しているか眺められます。帰りは入口へ戻り、江邱安へは海側の歩道を利用しましょう。",
      "faq": [
        "祭りの日に市場側から向かうには？",
        "統営海岸路267番地側で主催者の歩行者案内を確認し、開いている入口に進んでください。"
      ]
    },
    "ko": {
      "observation": "통영해안로에서 광장 표지 기둥을 찾은 뒤 포장 공간을 건너 기념 조형물을 봅니다. 도로 쪽으로 열린 가장자리에서 기념 공간과 일상 보행길이 어떻게 만나는지 살펴보세요. 같은 입구로 돌아와 강구안까지 바다 쪽 보도를 걷습니다.",
      "faq": [
        "축제 때 시장 쪽에서 어느 입구로 가나요?",
        "통영해안로 267 쪽에서 주최 측 보행 안내 표지를 보고 열린 입구로 이동하세요."
      ]
    }
  },
  "tongyeong-marine-sports-centre": {
    "zh": {
      "observation": "沿道南路到中心先找陆侧签到点，留时间换救生装备。等候时从入口附近的公共步道看桅杆、浮桥和岸上艇库如何连在一起。若只在岸边取景，从铁人三项广场沿公共步道往中心走，拍摄全景更方便。",
      "faq": [
        "想拍码头，可以在浮桥上逗留吗？",
        "从岸上公共步道拍更稳妥。浮桥是作业和登船通道，按工作人员引导通行。"
      ]
    },
    "en": {
      "observation": "Find the landward check-in at the centre on Donam-ro and allow time to get fitted with safety equipment. While waiting, use the public path to see how masts, floating docks and the boat store fit together. For shore photography, approach from Triathlon Square for a wider view.",
      "faq": [
        "Can I linger on a pontoon to take photos?",
        "Use the public path on shore instead. For pontoon access, follow staff directions and keep the working and boarding route clear."
      ]
    },
    "ja": {
      "observation": "道南路から陸側の受付を探し、救命用具の準備時間を取ります。待ち時間は公共歩道からマスト、浮桟橋、陸の艇庫のつながりを観察できます。岸から全景を撮るならトライアスロン広場側から歩くと引きが取れます。",
      "faq": [
        "浮桟橋の上でゆっくり撮影できますか？",
        "岸の公共歩道から撮影してください。浮桟橋は作業や乗船に使うため、通行時はスタッフの案内に従います。"
      ]
    },
    "ko": {
      "observation": "도남로에서 육지 쪽 접수처를 찾아 안전 장비를 착용할 시간을 확보하세요. 기다리는 동안 공용 보행로에서 돛대와 부잔교, 육지의 정고장이 어떻게 연결되는지 볼 수 있습니다. 전경을 담으려면 트라이애슬론광장 쪽에서 걸어와 거리감을 확보하세요.",
      "faq": [
        "부잔교 위에 머물면서 사진을 찍어도 되나요?",
        "육지 공용 보행로에서 찍으세요. 부잔교는 작업 및 승선 통로이므로 이동할 때는 직원 안내에 따릅니다."
      ]
    }
  },
  "dara-ferry-port": {
    "zh": {
      "observation": "直接把终点设为达牙港候船室，沿山阳环岛路到水边再找售票牌。办理船票后，从公共候船一侧看渔船和客运泊位的分工。若要走莲台岛与万地岛之间的桥，先问清当天回程从哪一侧登船。",
      "faq": [
        "从达牙港出发，能在另一座岛返程吗？",
        "买票时把步行过桥的计划告诉船务，按当天允许的返程地点和末班时间安排。"
      ]
    },
    "en": {
      "observation": "Set the destination to the Dara Port waiting room, follow the coastal road down to the water and look for ticket signs. Once you have your ticket, view the fishing boats and passenger berths from the waiting area. If you plan to cross the bridge between Yeondaedo and Manjido, check the return boarding point before departure.",
      "faq": [
        "Can I return from the other island after arriving from Dara Port?",
        "Tell the ferry staff your walking plan at ticket purchase. Use the return boarding point and last sailing they specify for that day."
      ]
    },
    "ja": {
      "observation": "目的地は達牙港の待合室に設定し、海沿いの道から水辺へ下りて発券の案内を探します。発券後は待合側から漁船と旅客用桟橋の使い分けを眺めましょう。蓮台島・晩地島間の橋を歩く場合は、帰りにどちらの島で乗船するか先に確認してください。",
      "faq": [
        "達牙港から出発し、もう一方の島から戻れますか？",
        "発券時に橋を渡る予定を伝え、当日の帰りの乗船場所と最終便に合わせて歩いてください。"
      ]
    },
    "ko": {
      "observation": "목적지를 달아항 대합실로 설정하고 산양일주로에서 물가로 내려가 매표 표지를 찾으세요. 표를 산 뒤 대기 구역에서 어선과 여객선 접안 구역을 구분해 봅니다. 연대도와 만지도 사이 다리를 건너 걸을 계획이라면 어느 섬에서 돌아오는 배를 탈지 먼저 확인하세요.",
      "faq": [
        "달아항에서 출발해서 다른 섬에서 배를 타고 돌아올 수 있나요?",
        "표를 살 때 다리를 건너 걸을 계획이라고 전달하세요. 당일 이용할 수 있는 귀항 선착장과 막배 시간을 확인한 뒤 걸으세요."
      ]
    }
  },
  "tongyeong-civic-cultural-centre": {
    "zh": {
      "observation": "从东湖洞沿南望公园街走上坡，会馆正面有宽阶和低矮石墙。先在门前看大厅、不同厅入口和坡道怎样衔接，再按海报辨认活动用哪间剧场。想连逛南望山，留时间在天黑前走完山坡公共步道。",
      "faq": [
        "不看演出也能安排这段上坡吗？",
        "可以。白天看正面建筑，再沿开放步道走山坡。想进入展厅时按当日展览安排。"
      ]
    },
    "en": {
      "observation": "Follow Nammanggongwon-gil uphill from Dongho-dong to the broad steps and stone walls in front of the centre. Note how the lobby approach connects the different hall entrances and slope, then use the programme signs to choose the right door. Leave time to walk the public hillside path in daylight if you are also visiting Nammangsan.",
      "faq": [
        "Can I make the uphill visit without seeing a show?",
        "Yes. View the exterior in daylight and continue along open paths. Check the day's exhibition schedule if you want to go indoors."
      ]
    },
    "ja": {
      "observation": "東湖洞から南望公園ギルを上ると会館前の広い階段と石壁が現れます。ロビーへの道と各ホール入口、斜面のつながりを見て、掲示から利用する劇場を確認しましょう。南望山も回る場合は、明るいうちに公共の坂道を歩く時間を取ってください。",
      "faq": [
        "公演を見ずに坂を上っても楽しめますか？",
        "日中に正面の建築を見て、開放された遊歩道を歩けます。展示室へは当日の展示予定に合わせてください。"
      ]
    },
    "ko": {
      "observation": "동호동에서 남망공원길을 오르면 회관 정면의 넓은 계단과 석벽이 보입니다. 로비와 각 소극장·대극장 출입구가 비탈에 어떻게 연결되는지 살피고 행사 안내로 들어갈 문을 찾으세요. 남망산도 함께 간다면 해가 지기 전에 공용 산책로를 걸을 시간을 남겨 두세요.",
      "faq": [
        "공연을 보지 않아도 오르막을 걸어 볼 만한가요?",
        "낮에 회관 정면 외관을 보고 개방된 산책로를 걸을 수 있습니다. 전시실에 들어가려면 당일 전시 일정을 확인하세요."
      ]
    }
  }
};
