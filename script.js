const units = {

1: [
  {
    wordNo: 1,
    word: "agree",
    meaning: "賛成する",
    sentence: "I totally (   ) with this opinion.",
    jp: "私はこの意見に全面的に賛成です。",
    jpBlank: "私はこの意見に全面的に(   )です。",
    jpAnswer: "賛成"
  },
  {
    wordNo: 1,
    word: "agreed",
    meaning: "意見が一致する",
    sentence: "We (   ) on this point.",
    jp: "私たちはこの点で意見が一致した。",
    jpBlank: "私たちはこの点で(   )。",
    jpAnswer: "意見が一致した"
  },
  {
    wordNo: 1,
    word: "agree",
    meaning: "合う",
    sentence: "Spicy food does not (   ) with me.",
    jp: "辛い食べ物は私には合わない。",
    jpBlank: "辛い食べ物は私には(   )。",
    jpAnswer: "合わない"
  },
  {
    wordNo: 2,
    word: "oppose",
    meaning: "反対する",
    sentence: "strongly (   ) the plan",
    jp: "その計画に強硬に反対する",
    jpBlank: "その計画に強硬に(   )",
    jpAnswer: "反対する"
  },
  {
    wordNo: 3,
    word: "advise",
    meaning: "忠告する",
    sentence: "(   ) him not to eat too much",
    jp: "食べ過ぎないよう彼に忠告する",
    jpBlank: "食べ過ぎないよう彼に(   )",
    jpAnswer: "忠告する"
  },
  {
    wordNo: 4,
    word: "tips",
    meaning: "ヒント",
    sentence: "(   ) on how to use the library",
    jp: "図書館の利用法に関するヒント",
    jpBlank: "図書館の利用法に関する(   )",
    jpAnswer: "ヒント"
  },
  {
    wordNo: 4,
    word: "tip",
    meaning: "チップ",
    sentence: "leave a (   ) for the waiter",
    jp: "ウェイターにチップを置く",
    jpBlank: "ウェイターに(   )を置く",
    jpAnswer: "チップ"
  },
  {
    wordNo: 4,
    word: "tips",
    meaning: "先",
    sentence: "the (   ) of my toes",
    jp: "足の指先",
    jpBlank: "足の指(   )",
    jpAnswer: "先"
  },
  {
    wordNo: 5,
    word: "discuss",
    meaning: "ついて話し合う",
    sentence: "(   ) the problem with a specialist",
    jp: "専門家とその問題について話し合う",
    jpBlank: "専門家とその問題に(   )",
    jpAnswer: "ついて話し合う"
  },
  {
    wordNo: 5,
    word: "discuss",
    meaning: "〜を議題に出す",
    sentence: "(   ) my hidden past",
    jp: "自分の隠された過去のことを話す",
    jpBlank: "自分の隠された過去のことを(   )",
    jpAnswer: "話す"
  },
  {
    wordNo: 6,
    word: "blame",
    meaning: "〜に責任があるとする",
    sentence: "(   ) the car's brakes for the accident",
    jp: "その事故の原因は車のブレーキにあるとする",
    jpBlank: "その事故の原因は車のブレーキ(   )",
    jpAnswer: "にあるとする"
  },
  {
    wordNo: 7,
    word: "argue",
    meaning: "主張する",
    sentence: "(   ) that reading aloud is important",
    jp: "音読は大切だと主張する",
    jpBlank: "音読は大切だと(   )",
    jpAnswer: "主張する"
  },
  {
    wordNo: 7,
    word: "argue",
    meaning: "言い争う",
    sentence: "(   ) with her about training methods",
    jp: "練習方法のことで彼女と言い争う",
    jpBlank: "練習方法のことで彼女と(   )",
    jpAnswer: "言い争う"
  },
  {
    wordNo: 8,
    word: "claim",
    meaning: "主張する",
    sentence: "(   ) that a vegetarian diet is better than a meat diet",
    jp: "菜食は肉食より優れていると主張する",
    jpBlank: "菜食は肉食より優れていると(   )",
    jpAnswer: "主張する"
  },
  {
    wordNo: 8,
    word: "claim",
    meaning: "自分のものだと申し出る",
    sentence: "Does anyone (   ) this umbrella?",
    jp: "誰かこの傘の持ち主だと申し出る人はいませんか。",
    jpBlank: "誰かこの傘の持ち主だと(   )人はいませんか。",
    jpAnswer: "申し出る"
  },
  {
    wordNo: 8,
    word: "claim",
    meaning: "主張，要求",
    sentence: "make a (   ) against the insurance company",
    jp: "保険会社に（保険金を）請求する",
    jpBlank: "保険会社に（保険金を）(   )する",
    jpAnswer: "請求"
  },
  {
    wordNo: 9,
    word: "complain",
    meaning: "文句を言う",
    sentence: "(   ) about their loud music",
    jp: "彼らのうるさい音楽に文句を言う",
    jpBlank: "彼らのうるさい音楽に(   )",
    jpAnswer: "文句を言う"
  },
  {
    wordNo: 9,
    word: "complain",
    meaning: "（病気など）を訴える",
    sentence: "(   ) of a headache",
    jp: "頭痛がすると訴える",
    jpBlank: "頭痛がすると(   )",
    jpAnswer: "訴える"
  },
  {
    wordNo: 10,
    word: "offer",
    meaning: "勧める",
    sentence: "(   ) him some coffee",
    jp: "彼にコーヒーを勧める",
    jpBlank: "彼にコーヒーを(   )",
    jpAnswer: "勧める"
  },
  {
    wordNo: 10,
    word: "offer",
    meaning: "申し出",
    sentence: "refuse his (   )",
    jp: "彼の申し出を断る",
    jpBlank: "彼の(   )を断る",
    jpAnswer: "申し出"
  },
  {
    wordNo: 10,
    word: "offer",
    meaning: "値引き",
    sentence: "T-shirts are on special (   ) today.",
    jp: "今日はTシャツが特価（特別な値引き）だ。",
    jpBlank: "今日はTシャツが特価（(   )）だ。",
    jpAnswer: "特別な値引き"
  },
  {
    wordNo: 11,
    word: "suggests",
    meaning: "示唆する",
    sentence: "That letter (   ) that she is quite happy in her job.",
    jp: "その手紙は，彼女が仕事をかなり楽しんでいることを示唆している。",
    jpBlank: "その手紙は，彼女が仕事をかなり楽しんでいることを(   )。",
    jpAnswer: "示唆している"
  },
  {
    wordNo: 11,
    word: "suggested",
    meaning: "提案する",
    sentence: "She (   ) to us that we (should) take a break.",
    jp: "彼女は私たちに休憩するのはどうだろうと提案した。",
    jpBlank: "彼女は私たちに休憩するのはどうだろうと(   )。",
    jpAnswer: "提案した"
  },
  {
    wordNo: 12,
    word: "recommend",
    meaning: "〜を推薦する，勧める",
    sentence: "What would you (   )?",
    jp: "（レストランなどで）何がお勧めですか（何を勧めますか）。",
    jpBlank: "（レストランなどで）何が(   )ですか（何を勧めますか）。",
    jpAnswer: "お勧め"
  },
  {
    wordNo: 13,
    word: "grateful",
    meaning: "感謝している",
    sentence: "I am (   ) for your help.",
    jp: "ご助力に感謝しています。",
    jpBlank: "ご助力に(   )ます。",
    jpAnswer: "感謝してい"
  },
  {
    wordNo: 14,
    word: "apologize",
    meaning: "謝る",
    sentence: "(   ) to her for being late",
    jp: "遅れたことを彼女に謝る",
    jpBlank: "遅れたことを彼女に(   )",
    jpAnswer: "謝る"
  },
  {
    wordNo: 15,
    word: "excuses",
    meaning: "言い訳",
    sentence: "Don't make (   ).",
    jp: "言い訳するな。",
    jpBlank: "(   )するな。",
    jpAnswer: "言い訳"
  },
  {
    wordNo: 15,
    word: "Excuse",
    meaning: "〜を許す",
    sentence: "(   ) me, but do you happen to know where the station is?",
    jp: "すみませんが，駅がどこにあるかご存じですか。",
    jpBlank: "(   )が，駅がどこにあるかご存じですか。",
    jpAnswer: "すみません"
  },
  {
    wordNo: 15,
    word: "excused",
    meaning: "免除する",
    sentence: "He was (   ) from the exam.",
    jp: "彼は試験を免除された。",
    jpBlank: "彼は試験を(   )。",
    jpAnswer: "免除された"
  },
  {
    wordNo: 16,
    word: "celebrate",
    meaning: "を祝う",
    sentence: "(   ) her 18th birthday",
    jp: "彼女の18歳の誕生日を祝う",
    jpBlank: "彼女の18歳の誕生日(   )",
    jpAnswer: "を祝う"
  },
  {
    wordNo: 16,
    word: "celebrate",
    meaning: "執り行う",
    sentence: "(   ) Mass",
    jp: "ミサを執り行う",
    jpBlank: "ミサを(   )",
    jpAnswer: "執り行う"
  },
  {
    wordNo: 17,
    word: "congratulate",
    meaning: "（人）を祝う，〜に関して（人）を祝う",
    sentence: "(   ) her on her exam results",
    jp: "試験結果について彼女を祝福する",
    jpBlank: "試験結果について彼女を(   )",
    jpAnswer: "祝福する"
  },
  {
    wordNo: 18,
    word: "admire",
    meaning: "称賛する",
    sentence: "(   ) him for his great performance",
    jp: "すばらしい演技に対して彼を称賛する",
    jpBlank: "すばらしい演技に対して彼を(   )",
    jpAnswer: "称賛する"
  },
  {
    wordNo: 19,
    word: "impressed",
    meaning: "感銘を受ける",
    sentence: "I was deeply (   ) by his speech.",
    jp: "彼の演説に深く感銘を受けた（感銘を与えられた）。",
    jpBlank: "彼の演説に深く(   )（感銘を与えられた）。",
    jpAnswer: "感銘を受けた"
  },
  {
    wordNo: 20,
    word: "award",
    meaning: "賞",
    sentence: "an (   ) ceremony",
    jp: "授賞式",
    jpBlank: "授(   )式",
    jpAnswer: "賞"
  },
  {
    wordNo: 20,
    word: "awarded",
    meaning: "〜を授与する",
    sentence: "She was (   ) first prize.",
    jp: "彼女は一等賞をもらった（授与された）。",
    jpBlank: "彼女は一等賞をもらった（(   )）。",
    jpAnswer: "授与された"
  },
  {
    wordNo: 21,
    word: "explain",
    meaning: "説明する",
    sentence: "(   ) the rules of baseball to him",
    jp: "彼に野球のルールを説明する",
    jpBlank: "彼に野球のルールを(   )",
    jpAnswer: "説明する"
  },
  {
    wordNo: 22,
    word: "describe",
    meaning: "説明する",
    sentence: "Could you (   ) your lost bag?",
    jp: "なくしたバッグの特徴を説明していただけませんか。",
    jpBlank: "なくしたバッグの特徴を(   )していただけませんか。",
    jpAnswer: "説明"
  },
  {
    wordNo: 23,
    word: "communicate",
    meaning: "意思の疎通をはかる",
    sentence: "(   ) with each other in sign language",
    jp: "手話でお互いに意思の疎通をはかる",
    jpBlank: "手話でお互いに(   )",
    jpAnswer: "意思の疎通をはかる"
  },
  {
    wordNo: 23,
    word: "communicate",
    meaning: "伝える",
    sentence: "(   ) my feelings in English",
    jp: "英語で自分の気持ちを伝える",
    jpBlank: "英語で自分の気持ちを(   )",
    jpAnswer: "伝える"
  },
  {
    wordNo: 24,
    word: "Express",
    meaning: "（意見，気持ち）を表現する",
    sentence: "(   ) your opinions clearly.",
    jp: "はっきりと意見を言い（表現し）なさい。",
    jpBlank: "はっきりと意見を言い（(   )）なさい。",
    jpAnswer: "表現し"
  },
  {
    wordNo: 24,
    word: "express",
    meaning: "急行",
    sentence: "on the 9:00 a.m. (   ) (train)",
    jp: "午前9時の急行列車で",
    jpBlank: "午前9時の(   )列車で",
    jpAnswer: "急行"
  },
  {
    wordNo: 25,
    word: "promise",
    meaning: "約束",
    sentence: "make a (   ) to lose weight",
    jp: "減量するという約束をする",
    jpBlank: "減量するという(   )をする",
    jpAnswer: "約束"
  },
  {
    wordNo: 25,
    word: "promise",
    meaning: "約束する",
    sentence: "(   ) her to be back by 5",
    jp: "5時までには戻ると彼女に約束する",
    jpBlank: "5時までには戻ると彼女に(   )",
    jpAnswer: "約束する"
  },
  {
    wordNo: 26,
    word: "information",
    meaning: "情報",
    sentence: "various kinds of (   )",
    jp: "さまざまな情報",
    jpBlank: "さまざまな(   )",
    jpAnswer: "情報"
  },
  {
    wordNo: 27,
    word: "technology",
    meaning: "科学技術",
    sentence: "science and (   )",
    jp: "科学技術（科学と科学技術）",
    jpBlank: "(   )（科学と科学技術）",
    jpAnswer: "科学技術"
  },
  {
    wordNo: 28,
    word: "research",
    meaning: "研究",
    sentence: "do (   ) on space rockets",
    jp: "宇宙ロケットに関する研究を行う",
    jpBlank: "宇宙ロケットに関する(   )を行う",
    jpAnswer: "研究"
  },
  {
    wordNo: 28,
    word: "research",
    meaning: "研究する",
    sentence: "(   ) an environmental issue",
    jp: "環境問題を研究する",
    jpBlank: "環境問題を(   )",
    jpAnswer: "研究する"
  },
  {
    wordNo: 29,
    word: "materials",
    meaning: "材料",
    sentence: "collect (   ) for a paper",
    jp: "レポートの材料を集める",
    jpBlank: "レポートの(   )を集める",
    jpAnswer: "材料"
  },
  {
    wordNo: 29,
    word: "materials",
    meaning: "教材",
    sentence: "use movies as teaching (   )",
    jp: "映画を教材として使う",
    jpBlank: "映画を(   )として使う",
    jpAnswer: "教材"
  },
  {
    wordNo: 29,
    word: "material",
    meaning: "物質的な",
    sentence: "give (   ) support",
    jp: "物質的な援助をする",
    jpBlank: "(   )援助をする",
    jpAnswer: "物質的な"
  },
  {
    wordNo: 29,
    word: "material",
    meaning: "重大な",
    sentence: "(   ) changes to the schedule",
    jp: "計画の重大な変更",
    jpBlank: "計画の(   )変更",
    jpAnswer: "重大な"
  },
  {
    wordNo: 30,
    word: "artificial",
    meaning: "人工的な",
    sentence: "(   ) intelligence (AI)",
    jp: "人工知能",
    jpBlank: "(   )知能",
    jpAnswer: "人工"
  }
],
31: [
  {
    wordNo: 31,
    word: "electric",
    meaning: "電気の，電動の",
    sentence: "an (   ) car",
    jp: "電気自動車",
    jpBlank: "(   )自動車",
    jpAnswer: "電気"
  },
  {
    wordNo: 32,
    word: "invent",
    meaning: "発明する",
    sentence: "(   ) a speaking robot",
    jp: "会話のできるロボットを発明する",
    jpBlank: "会話のできるロボットを(   )",
    jpAnswer: "発明する"
  },
  {
    wordNo: 32,
    word: "invent",
    meaning: "をでっち上げる",
    sentence: "(   ) a fantastic story",
    jp: "とんでもない話をでっち上げる",
    jpBlank: "とんでもない話(   )",
    jpAnswer: "をでっち上げる"
  },
  {
    wordNo: 33,
    word: "discover",
    meaning: "発見する",
    sentence: "(   ) a human mummy",
    jp: "人間のミイラを発見する",
    jpBlank: "人間のミイラを(   )",
    jpAnswer: "発見する"
  },
  {
    wordNo: 33,
    word: "discover",
    meaning: "気づく",
    sentence: "(   ) that the painting is a fake",
    jp: "その絵が偽物であることに気づく",
    jpBlank: "その絵が偽物であることに(   )",
    jpAnswer: "気づく"
  },
  {
    wordNo: 33,
    word: "discover",
    meaning: "（出会い）",
    sentence: "(   ) the Beatles",
    jp: "ビートルズ（の音楽）に出会う",
    jpBlank: "ビートルズ（(   )）に出会う",
    jpAnswer: "の音楽"
  },
  {
    wordNo: 34,
    word: "develop",
    meaning: "発達する",
    sentence: "(   ) into a big city",
    jp: "大都市に発展する",
    jpBlank: "大都市に発展(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 34,
    word: "develop",
    meaning: "〜を発達させる",
    sentence: "(   ) a sense of humor",
    jp: "ユーモアのセンスを伸ばす",
    jpBlank: "ユーモアのセンスを(   )",
    jpAnswer: "伸ばす"
  },
  {
    wordNo: 34,
    word: "develop",
    meaning: "開発する",
    sentence: "(   ) software",
    jp: "ソフトウェアを開発する",
    jpBlank: "ソフトウェアを(   )",
    jpAnswer: "開発する"
  },
  {
    wordNo: 34,
    word: "develop",
    meaning: "〜を磨く",
    sentence: "(   ) your ideas",
    jp: "考えを発展させる",
    jpBlank: "考えを(   )",
    jpAnswer: "発展させる"
  },
  {
    wordNo: 34,
    word: "develop",
    meaning: "（病気に）かかる",
    sentence: "(   ) pneumonia",
    jp: "肺炎になる",
    jpBlank: "(   )",
    jpAnswer: "肺炎になる"
  },
  {
    wordNo: 35,
    word: "skills",
    meaning: "技術",
    sentence: "improve my tennis (   )",
    jp: "テニスの技術を高める",
    jpBlank: "テニスの(   )を高める",
    jpAnswer: "技術"
  },
  {
    wordNo: 36,
    word: "ability",
    meaning: "能力",
    sentence: "improve my (   ) to speak English",
    jp: "英語を話す力を伸ばす",
    jpBlank: "英語を話す(   )を伸ばす",
    jpAnswer: "力"
  },
  {
    wordNo: 37,
    word: "talent",
    meaning: "才能",
    sentence: "show my musical (   )",
    jp: "音楽の才能を発揮する",
    jpBlank: "音楽の(   )を発揮する",
    jpAnswer: "才能"
  },
  {
    wordNo: 38,
    word: "effort",
    meaning: "努力",
    sentence: "make an (   ) to be on time",
    jp: "時間に間に合うように努力する",
    jpBlank: "時間に間に合うように(   )する",
    jpAnswer: "努力"
  },
  {
    wordNo: 39,
    word: "practice",
    meaning: "練習",
    sentence: "We have (   ) on Saturday.",
    jp: "土曜日に練習がある。",
    jpBlank: "土曜日に(   )がある。",
    jpAnswer: "練習"
  },
  {
    wordNo: 39,
    word: "practice",
    meaning: "実践",
    sentence: "put a plan into (   )",
    jp: "計画を実行に移す",
    jpBlank: "計画を(   )に移す",
    jpAnswer: "実行"
  },
  {
    wordNo: 39,
    word: "practice",
    meaning: "慣習",
    sentence: "the (   ) of sleeping after dinner",
    jp: "夕食後に寝る習慣",
    jpBlank: "夕食後に寝る(   )",
    jpAnswer: "習慣"
  },
  {
    wordNo: 39,
    word: "practice",
    meaning: "練習する",
    sentence: "(   ) playing the piano",
    jp: "ピアノの練習をする",
    jpBlank: "ピアノの(   )をする",
    jpAnswer: "練習"
  },
  {
    wordNo: 39,
    word: "practice",
    meaning: "実践する",
    sentence: "(   ) my religion",
    jp: "宗教を実践する",
    jpBlank: "宗教を(   )",
    jpAnswer: "実践する"
  },
  {
    wordNo: 40,
    word: "achieve",
    meaning: "達成する",
    sentence: "(   ) his goal of becoming a vet",
    jp: "獣医になるという目標を達成する",
    jpBlank: "獣医になるという目標を(   )",
    jpAnswer: "達成する"
  },
  {
    wordNo: 41,
    word: "managed",
    meaning: "何とかして〜する",
    sentence: "I (   ) to catch the last train.",
    jp: "何とか終電に乗ることができた。",
    jpBlank: "何とか終電に乗ることが(   )。",
    jpAnswer: "できた"
  },
  {
    wordNo: 41,
    word: "manage",
    meaning: "管理する",
    sentence: "(   ) my time effectively",
    jp: "効果的に時間を管理する",
    jpBlank: "効果的に時間を(   )",
    jpAnswer: "管理する"
  },
  {
    wordNo: 42,
    word: "improve",
    meaning: "〜を改善する，磨く",
    sentence: "(   ) my cooking skills",
    jp: "私の料理の腕を上達させる",
    jpBlank: "私の料理の腕を(   )",
    jpAnswer: "上達させる"
  },
  {
    wordNo: 42,
    word: "improved",
    meaning: "よくなる",
    sentence: "His English has (   ) recently.",
    jp: "彼の英語は最近よくなった。",
    jpBlank: "彼の英語は最近(   )。",
    jpAnswer: "よくなった"
  },
  {
    wordNo: 43,
    word: "produce",
    meaning: "生産する",
    sentence: "(   ) rice and vegetables",
    jp: "米と野菜を生産する",
    jpBlank: "米と野菜を(   )",
    jpAnswer: "生産する"
  },
  {
    wordNo: 43,
    word: "produce",
    meaning: "取り出す",
    sentence: "(   ) a ticket from my pocket",
    jp: "ポケットから切符を取り出す",
    jpBlank: "ポケットから切符を(   )",
    jpAnswer: "取り出す"
  },
  {
    wordNo: 43,
    word: "produce",
    meaning: "農産物",
    sentence: "fresh farm (   )",
    jp: "新鮮な農産物",
    jpBlank: "新鮮な(   )",
    jpAnswer: "農産物"
  },
  {
    wordNo: 44,
    word: "create",
    meaning: "創る",
    sentence: "(   ) a website",
    jp: "ホームページを創る",
    jpBlank: "ホームページを(   )",
    jpAnswer: "創る"
  },
  {
    wordNo: 44,
    word: "create",
    meaning: "引き起こす",
    sentence: "(   ) new problems",
    jp: "新たな問題を引き起こす",
    jpBlank: "新たな問題を(   )",
    jpAnswer: "引き起こす"
  },
  {
    wordNo: 45,
    word: "establish",
    meaning: "〜を確立する，定着させる",
    sentence: "(   ) a close friendship with him",
    jp: "彼と親密な友情を築く",
    jpBlank: "彼と親密な友情を(   )",
    jpAnswer: "築く"
  },
  {
    wordNo: 45,
    word: "established",
    meaning: "設立する",
    sentence: "This publishing company was (   ) in 1950.",
    jp: "この出版社は1950年に設立された。",
    jpBlank: "この出版社は1950年に(   )。",
    jpAnswer: "設立された"
  },
  {
    wordNo: 46,
    word: "form",
    meaning: "形成する",
    sentence: "(   ) a rock band",
    jp: "ロックバンドを形成する",
    jpBlank: "ロックバンドを(   )",
    jpAnswer: "形成する"
  },
  {
    wordNo: 46,
    word: "forms",
    meaning: "形態",
    sentence: "Happiness comes in various (   ).",
    jp: "幸せは様々な形でやって来る。",
    jpBlank: "幸せは様々な(   )でやって来る。",
    jpAnswer: "形"
  },
  {
    wordNo: 46,
    word: "form",
    meaning: "書式",
    sentence: "fill out an application (   )",
    jp: "申し込み書に記入する",
    jpBlank: "申し込み(   )に記入する",
    jpAnswer: "書"
  },
  {
    wordNo: 47,
    word: "saves",
    meaning: "（時間，手間）を省く",
    sentence: "This (   ) you a lot of trouble.",
    jp: "これによって多くの手間が省ける。",
    jpBlank: "これによって多くの手間が(   )。",
    jpAnswer: "省ける"
  },
  {
    wordNo: 47,
    word: "save",
    meaning: "貯金する",
    sentence: "(   ) some money every month.",
    jp: "毎月貯金する。",
    jpBlank: "毎月(   )。",
    jpAnswer: "貯金する"
  },
  {
    wordNo: 47,
    word: "saved",
    meaning: "救う",
    sentence: "You (   ) my life.",
    jp: "君は私の命を救った。",
    jpBlank: "君は私の命を(   )。",
    jpAnswer: "救った"
  },
  {
    wordNo: 47,
    word: "save",
    meaning: "〜を除いて",
    sentence: "answer all of the questions (   ) one",
    jp: "1つを除いてすべての質問に答える。",
    jpBlank: "1つを(   )すべての質問に答える。",
    jpAnswer: "除いて"
  },
  {
    wordNo: 48,
    word: "medicine",
    meaning: "薬",
    sentence: "take the (   ) twice a day",
    jp: "1日に2回その薬を飲む",
    jpBlank: "1日に2回その(   )を飲む",
    jpAnswer: "薬"
  },
  {
    wordNo: 48,
    word: "medicine",
    meaning: "医学",
    sentence: "study (   ) at Harvard",
    jp: "ハーバードで医学を学ぶ",
    jpBlank: "ハーバードで(   )を学ぶ",
    jpAnswer: "医学"
  },
  {
    wordNo: 49,
    word: "patient",
    meaning: "患者",
    sentence: "The (   ) is getting better.",
    jp: "その患者は快方に向かっている。",
    jpBlank: "その(   )は快方に向かっている。",
    jpAnswer: "患者"
  },
  {
    wordNo: 49,
    word: "patient",
    meaning: "忍耐強い",
    sentence: "Teachers need to be (   ).",
    jp: "教師は忍耐強くならなければならない。",
    jpBlank: "教師は(   )ならなければならない。",
    jpAnswer: "忍耐強く"
  },
  {
    wordNo: 50,
    word: "condition",
    meaning: "状態，容態",
    sentence: "My body is in good (   ).",
    jp: "私の体は調子がよい。",
    jpBlank: "私の体は(   )。",
    jpAnswer: "調子がよい"
  },
  {
    wordNo: 50,
    word: "conditions",
    meaning: "条件",
    sentence: "work under bad (   )",
    jp: "悪条件の下で働く",
    jpBlank: "悪(   )の下で働く",
    jpAnswer: "条件"
  },
  {
    wordNo: 51,
    word: "medical",
    meaning: "医療の",
    sentence: "(   ) expenses",
    jp: "医療費",
    jpBlank: "(   )費",
    jpAnswer: "医療"
  },
  {
    wordNo: 51,
    word: "medical",
    meaning: "医学の",
    sentence: "(   ) science",
    jp: "医学",
    jpBlank: "(   )",
    jpAnswer: "医学"
  },
  {
    wordNo: 52,
    word: "stress",
    meaning: "ストレス",
    sentence: "have a lot of (   )",
    jp: "ストレスが多い。",
    jpBlank: "(   )が多い。",
    jpAnswer: "ストレス"
  },
  {
    wordNo: 52,
    word: "stress",
    meaning: "強調",
    sentence: "put (   ) on foreign language education",
    jp: "外国語教育に重点を置く。",
    jpBlank: "外国語教育に(   )。",
    jpAnswer: "重点を置く"
  },
  {
    wordNo: 52,
    word: "stress",
    meaning: "強調する",
    sentence: "(   ) the importance of teamwork",
    jp: "チームワークの重要性を強調する",
    jpBlank: "チームワークの重要性を(   )",
    jpAnswer: "強調する"
  },
  {
    wordNo: 53,
    word: "suffering",
    meaning: "苦しむ",
    sentence: "I am (   ) from jet lag.",
    jp: "時差ぼけに苦しんでいる。",
    jpBlank: "時差ぼけに(   )。",
    jpAnswer: "苦しんでいる"
  },
  {
    wordNo: 53,
    word: "suffered",
    meaning: "経験する",
    sentence: "The company (   ) a heavy loss.",
    jp: "その会社は大きな損失を出した。",
    jpBlank: "その会社は大きな損失を(   )。",
    jpAnswer: "出した"
  },
  {
    wordNo: 54,
    word: "exercises",
    meaning: "練習",
    sentence: "piano (   )",
    jp: "ピアノの練習",
    jpBlank: "ピアノの(   )",
    jpAnswer: "練習"
  },
  {
    wordNo: 54,
    word: "exercise",
    meaning: "運動",
    sentence: "get light (   )",
    jp: "軽い運動をする",
    jpBlank: "軽い(   )をする",
    jpAnswer: "運動"
  },
  {
    wordNo: 54,
    word: "exercise",
    meaning: "〜を練習する",
    sentence: "(   ) regularly",
    jp: "定期的に運動する",
    jpBlank: "定期的に運動(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 54,
    word: "exercise",
    meaning: "行使する",
    sentence: "(   ) the right to vote",
    jp: "投票権を行使する",
    jpBlank: "投票権を(   )",
    jpAnswer: "行使する"
  },
  {
    wordNo: 55,
    word: "breathe",
    meaning: "呼吸する",
    sentence: "(   ) deeply",
    jp: "深呼吸する",
    jpBlank: "深(   )",
    jpAnswer: "呼吸する"
  },
  {
    wordNo: 56,
    word: "thirsty",
    meaning: "のどが渇いた",
    sentence: "I'm really (   ).",
    jp: "本当にのどが渇いた。",
    jpBlank: "本当に(   )。",
    jpAnswer: "のどが渇いた"
  },
  {
    wordNo: 56,
    word: "thirsty",
    meaning: "（〜を）切望して",
    sentence: "He is (   ) for power.",
    jp: "彼は権力志向が強い。",
    jpBlank: "彼は(   )。",
    jpAnswer: "権力志向が強い"
  },
  {
    wordNo: 57,
    word: "physical",
    meaning: "身体的な",
    sentence: "(   ) contact",
    jp: "身体的接触",
    jpBlank: "(   )接触",
    jpAnswer: "身体的"
  },
  {
    wordNo: 57,
    word: "physical",
    meaning: "物理的な",
    sentence: "the (   ) world",
    jp: "物理界",
    jpBlank: "(   )界",
    jpAnswer: "物理"
  },
  {
    wordNo: 58,
    word: "fever",
    meaning: "熱",
    sentence: "have a (   ).",
    jp: "熱がある。",
    jpBlank: "(   )がある。",
    jpAnswer: "熱"
  },
  {
    wordNo: 58,
    word: "fever",
    meaning: "熱狂",
    sentence: "be gripped by soccer (   )",
    jp: "サッカー熱に取りつかれる",
    jpBlank: "サッカー(   )に取りつかれる",
    jpAnswer: "熱"
  },
  {
    wordNo: 59,
    word: "strength",
    meaning: "体力",
    sentence: "build up my physical (   )",
    jp: "体力をつける",
    jpBlank: "(   )をつける",
    jpAnswer: "体力"
  },
  {
    wordNo: 59,
    word: "strength",
    meaning: "（精神的な）強さ",
    sentence: "try with all my (   ) to lift the piano",
    jp: "持てるすべての力でピアノを持ち上げようとする",
    jpBlank: "持てるすべての(   )でピアノを持ち上げようとする",
    jpAnswer: "力"
  },
  {
    wordNo: 60,
    word: "tears",
    meaning: "涙",
    sentence: "I was moved to (   ).",
    jp: "私は感動して泣いた。",
    jpBlank: "私は感動して(   )。",
    jpAnswer: "泣いた"
  },
  {
    wordNo: 60,
    word: "tear",
    meaning: "引き裂く",
    sentence: "(   ) up the letter from him",
    jp: "彼からの手紙を引き裂く",
    jpBlank: "彼からの手紙を(   )",
    jpAnswer: "引き裂く"
  }
],
61: [
  {
    wordNo: 61,
    word: "tastes",
    meaning: "〜の味がする",
    sentence: "This apple (   ) sweet.",
    jp: "このリンゴは甘い。",
    jpBlank: "このリンゴは(   )。",
    jpAnswer: "甘い"
  },
  {
    wordNo: 61,
    word: "taste",
    meaning: "味見をする",
    sentence: "(   ) the soup",
    jp: "スープの味見をする",
    jpBlank: "スープの(   )",
    jpAnswer: "味見をする"
  },
  {
    wordNo: 61,
    word: "taste",
    meaning: "味",
    sentence: "This wine has a strong acid (   ).",
    jp: "このワインは酸味が強い。",
    jpBlank: "このワインは酸(   )が強い。",
    jpAnswer: "味"
  },
  {
    wordNo: 61,
    word: "taste",
    meaning: "好み",
    sentence: "have good (   ) in clothes",
    jp: "服のセンスがよい",
    jpBlank: "服の(   )がよい",
    jpAnswer: "センス"
  },
  {
    wordNo: 62,
    word: "rules",
    meaning: "規則",
    sentence: "It is against the (   ).",
    jp: "それは規則違反だ。",
    jpBlank: "それは(   )違反だ。",
    jpAnswer: "規則"
  },
  {
    wordNo: 62,
    word: "rule",
    meaning: "支配する",
    sentence: "(   ) the country",
    jp: "その国を支配する",
    jpBlank: "その国を(   )",
    jpAnswer: "支配する"
  },
  {
    wordNo: 63,
    word: "role",
    meaning: "役割",
    sentence: "play an important (   ) in society",
    jp: "社会で重要な役割を果たす",
    jpBlank: "社会で重要な(   )を果たす",
    jpAnswer: "役割"
  },
  {
    wordNo: 64,
    word: "habit",
    meaning: "（無意識な）習慣",
    sentence: "have a (   ) of making excuses",
    jp: "言い訳をする癖がある",
    jpBlank: "言い訳をする(   )がある",
    jpAnswer: "癖"
  },
  {
    wordNo: 65,
    word: "customs",
    meaning: "習慣",
    sentence: "Different countries have different (   ).",
    jp: "習慣は国によって違う。",
    jpBlank: "(   )は国によって違う。",
    jpAnswer: "習慣"
  },
  {
    wordNo: 65,
    word: "customs",
    meaning: "税関",
    sentence: "show what is in my suitcase at (   )",
    jp: "税関でスーツケースの中身を見せる",
    jpBlank: "(   )でスーツケースの中身を見せる",
    jpAnswer: "税関"
  },
  {
    wordNo: 66,
    word: "traditions",
    meaning: "伝統",
    sentence: "Japanese (   )",
    jp: "日本の伝統",
    jpBlank: "日本の(   )",
    jpAnswer: "伝統"
  },
  {
    wordNo: 67,
    word: "society",
    meaning: "社会",
    sentence: "women's status in (   )",
    jp: "社会での女性の地位",
    jpBlank: "(   )での女性の地位",
    jpAnswer: "社会"
  },
  {
    wordNo: 67,
    word: "society",
    meaning: "社交",
    sentence: "enjoy her (   )",
    jp: "彼女と同席することを楽しむ",
    jpBlank: "彼女と(   )することを楽しむ",
    jpAnswer: "同席"
  },
  {
    wordNo: 67,
    word: "Society",
    meaning: "協会",
    sentence: "the Royal (   ) for the Prevention of Cruelty to Animals",
    jp: "英国王立動物虐待防止協会",
    jpBlank: "英国王立動物虐待防止(   )",
    jpAnswer: "協会"
  },
  {
    wordNo: 68,
    word: "law",
    meaning: "法律",
    sentence: "Parking here is against the (   ).",
    jp: "ここでの駐車は法律違反だ。",
    jpBlank: "ここでの駐車は(   )違反だ。",
    jpAnswer: "法律"
  },
  {
    wordNo: 68,
    word: "law",
    meaning: "法律",
    sentence: "a (   ) against smoking on the street",
    jp: "路上喫煙を禁じる法律",
    jpBlank: "路上喫煙を禁じる(   )",
    jpAnswer: "法律"
  },
  {
    wordNo: 68,
    word: "laws",
    meaning: "法則",
    sentence: "the (   ) of nature",
    jp: "自然の法則",
    jpBlank: "自然の(   )",
    jpAnswer: "法則"
  },
  {
    wordNo: 69,
    word: "ancestors",
    meaning: "祖先",
    sentence: "My (   ) were French.",
    jp: "私の祖先はフランス人だった。",
    jpBlank: "私の(   )はフランス人だった。",
    jpAnswer: "祖先"
  },
  {
    wordNo: 70,
    word: "population",
    meaning: "人口",
    sentence: "The (   ) of Tokyo is larger than that of Osaka.",
    jp: "東京の人口は大阪の人口より多い。",
    jpBlank: "東京の(   )は大阪の人口より多い。",
    jpAnswer: "人口"
  },
  {
    wordNo: 70,
    word: "population",
    meaning: "住民",
    sentence: "L.A. has a large Chinese (   ).",
    jp: "ロサンゼルスには多くの中国人が住んでいる。",
    jpBlank: "ロサンゼルスには多くの(   )が住んでいる。",
    jpAnswer: "中国人"
  },
  {
    wordNo: 71,
    word: "native",
    meaning: "母国の，その土地の",
    sentence: "his (   ) language",
    jp: "彼の母（国）語",
    jpBlank: "彼の母（(   )）語",
    jpAnswer: "国"
  },
  {
    wordNo: 71,
    word: "native",
    meaning: "生まれの人",
    sentence: "a (   ) of Japan",
    jp: "日本生まれの人",
    jpBlank: "日本(   )",
    jpAnswer: "生まれの人"
  },
  {
    wordNo: 72,
    word: "abroad",
    meaning: "海外で",
    sentence: "find a job (   )",
    jp: "海外で仕事を見つける",
    jpBlank: "(   )仕事を見つける",
    jpAnswer: "海外で"
  },
  {
    wordNo: 73,
    word: "local",
    meaning: "地元の",
    sentence: "a (   ) bank",
    jp: "地元の銀行",
    jpBlank: "(   )銀行",
    jpAnswer: "地元の"
  },
  {
    wordNo: 73,
    word: "local",
    meaning: "地方の",
    sentence: "(   ) government",
    jp: "地方自治体",
    jpBlank: "(   )自治体",
    jpAnswer: "地方"
  },
  {
    wordNo: 73,
    word: "locals",
    meaning: "地元の人",
    sentence: "talk with the (   )",
    jp: "地元の人々と話す",
    jpBlank: "(   )々と話す",
    jpAnswer: "地元の人"
  },
  {
    wordNo: 74,
    word: "survey",
    meaning: "調査",
    sentence: "according to a recent (   )",
    jp: "最近の調査によると",
    jpBlank: "最近の(   )によると",
    jpAnswer: "調査"
  },
  {
    wordNo: 74,
    word: "survey",
    meaning: "調査する",
    sentence: "(   ) the opinions of teenagers",
    jp: "10代の若者たちの意見を調査する",
    jpBlank: "10代の若者たちの意見を(   )",
    jpAnswer: "調査する"
  },
  {
    wordNo: 75,
    word: "value",
    meaning: "価値",
    sentence: "the (   ) of the painting",
    jp: "その絵の価値",
    jpBlank: "その絵の(   )",
    jpAnswer: "価値"
  },
  {
    wordNo: 75,
    word: "values",
    meaning: "価値観",
    sentence: "Everyone has their own (   ).",
    jp: "誰もが自分独自の価値観を有する。",
    jpBlank: "誰もが自分独自の(   )を有する。",
    jpAnswer: "価値観"
  },
  {
    wordNo: 75,
    word: "value",
    meaning: "お買い得",
    sentence: "This shirt is really good (   ).",
    jp: "このシャツは本当にお買い得だ。",
    jpBlank: "このシャツは本当に(   )だ。",
    jpAnswer: "お買い得"
  },
  {
    wordNo: 75,
    word: "value",
    meaning: "重んじる",
    sentence: "(   ) their privacy",
    jp: "彼らのプライバシーを重んじる",
    jpBlank: "彼らのプライバシーを(   )",
    jpAnswer: "重んじる"
  },
  {
    wordNo: 76,
    word: "treasure",
    meaning: "宝",
    sentence: "a national (   )",
    jp: "国宝",
    jpBlank: "国(   )",
    jpAnswer: "宝"
  },
  {
    wordNo: 76,
    word: "treasure",
    meaning: "大事な人物",
    sentence: "My secretary is a real (   ).",
    jp: "私の秘書は本当に宝物のような存在だ。",
    jpBlank: "私の秘書は本当に(   )のような存在だ。",
    jpAnswer: "宝物"
  },
  {
    wordNo: 76,
    word: "treasure",
    meaning: "〜を大事にする",
    sentence: "(   ) this moment with her",
    jp: "彼女とのこの瞬間を大切にする",
    jpBlank: "彼女とのこの瞬間を大切に(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 77,
    word: "fashion",
    meaning: "流行",
    sentence: "follow the latest (   )",
    jp: "最新のファッションを追う",
    jpBlank: "最新の(   )を追う",
    jpAnswer: "ファッション"
  },
  {
    wordNo: 77,
    word: "fashion",
    meaning: "やり方",
    sentence: "in the traditional (   )",
    jp: "伝統的なやり方で",
    jpBlank: "伝統的な(   )で",
    jpAnswer: "やり方"
  },
  {
    wordNo: 77,
    word: "fashion",
    meaning: "作る",
    sentence: "(   ) stone tools",
    jp: "石器を作る",
    jpBlank: "石器を(   )",
    jpAnswer: "作る"
  },
  {
    wordNo: 78,
    word: "public",
    meaning: "大衆",
    sentence: "the general (   )",
    jp: "一般大衆",
    jpBlank: "一般(   )",
    jpAnswer: "大衆"
  },
  {
    wordNo: 78,
    word: "public",
    meaning: "公衆の",
    sentence: "(   ) places",
    jp: "公衆の場所",
    jpBlank: "(   )場所",
    jpAnswer: "公衆の"
  },
  {
    wordNo: 79,
    word: "evidence",
    meaning: "証拠",
    sentence: "There is no (   ) to support his story.",
    jp: "彼の話を裏付ける証拠はない。",
    jpBlank: "彼の話を裏付ける(   )はない。",
    jpAnswer: "証拠"
  },
  {
    wordNo: 80,
    word: "vote",
    meaning: "投票",
    sentence: "receive 45% of the (   )",
    jp: "投票数の45％を獲得する",
    jpBlank: "(   )数の45％を獲得する",
    jpAnswer: "投票"
  },
  {
    wordNo: 80,
    word: "vote",
    meaning: "投票する",
    sentence: "the right to (   )",
    jp: "投票権（投票する権利）",
    jpBlank: "(   )権（投票する権利）",
    jpAnswer: "投票"
  },
  {
    wordNo: 81,
    word: "government",
    meaning: "政府",
    sentence: "the Japanese (   )",
    jp: "日本政府",
    jpBlank: "日本(   )",
    jpAnswer: "政府"
  },
  {
    wordNo: 82,
    word: "nation",
    meaning: "国家",
    sentence: "the most powerful (   ) in the world",
    jp: "世界で一番力のある国",
    jpBlank: "世界で一番力のある(   )",
    jpAnswer: "国"
  },
  {
    wordNo: 82,
    word: "nation",
    meaning: "国民",
    sentence: "the voice of the (   )",
    jp: "国民の声",
    jpBlank: "(   )の声",
    jpAnswer: "国民"
  },
  {
    wordNo: 83,
    word: "capital",
    meaning: "首都",
    sentence: "What is the (   ) of Canada?",
    jp: "カナダの首都はどこですか。",
    jpBlank: "カナダの(   )はどこですか。",
    jpAnswer: "首都"
  },
  {
    wordNo: 83,
    word: "capital",
    meaning: "資本",
    sentence: "start a company with only a little (   )",
    jp: "わずかな資本で会社を始める",
    jpBlank: "わずかな(   )で会社を始める",
    jpAnswer: "資本"
  },
  {
    wordNo: 83,
    word: "capital",
    meaning: "死に値する",
    sentence: "a (   ) offence",
    jp: "死罪",
    jpBlank: "(   )",
    jpAnswer: "死罪"
  },
  {
    wordNo: 84,
    word: "state",
    meaning: "状態",
    sentence: "his (   ) of mind",
    jp: "彼の精神状態",
    jpBlank: "彼の精神(   )",
    jpAnswer: "状態"
  },
  {
    wordNo: 84,
    word: "States",
    meaning: "国",
    sentence: "the United (   ) of America",
    jp: "アメリカ合衆国",
    jpBlank: "アメリカ合衆(   )",
    jpAnswer: "国"
  },
  {
    wordNo: 84,
    word: "state",
    meaning: "国家",
    sentence: "the separation of church and (   )",
    jp: "教会と国家の分離",
    jpBlank: "教会と(   )の分離",
    jpAnswer: "国家"
  },
  {
    wordNo: 84,
    word: "state",
    meaning: "述べる",
    sentence: "(   ) my opinion",
    jp: "私の意見を言う",
    jpBlank: "私の意見を(   )",
    jpAnswer: "言う"
  },
  {
    wordNo: 85,
    word: "political",
    meaning: "政治的な，政治の",
    sentence: "the (   ) situation in Russia",
    jp: "ロシアの政治情勢",
    jpBlank: "ロシアの(   )情勢",
    jpAnswer: "政治"
  },
  {
    wordNo: 86,
    word: "price",
    meaning: "価格",
    sentence: "pay a very high (   ) for the painting",
    jp: "その絵に非常に高額な価格を払う",
    jpBlank: "その絵に非常に高額な(   )を払う",
    jpAnswer: "価格"
  },
  {
    wordNo: 86,
    word: "Prices",
    meaning: "物価",
    sentence: "(   ) have gone up by 5%.",
    jp: "物価が5％上がった。",
    jpBlank: "(   )が5％上がった。",
    jpAnswer: "物価"
  },
  {
    wordNo: 86,
    word: "price",
    meaning: "代償",
    sentence: "pay the (   ) of success",
    jp: "成功の代価を払う",
    jpBlank: "成功の(   )を払う",
    jpAnswer: "代価"
  },
  {
    wordNo: 87,
    word: "sum",
    meaning: "金額",
    sentence: "pay a large (   ) for antiques",
    jp: "骨とう品に大金を払う",
    jpBlank: "骨とう品に(   )を払う",
    jpAnswer: "大金"
  },
  {
    wordNo: 87,
    word: "sum",
    meaning: "合計",
    sentence: "The (   ) of 5 and 8 is 13.",
    jp: "5と8の和は13だ。",
    jpBlank: "5と8の(   )は13だ。",
    jpAnswer: "和"
  },
  {
    wordNo: 87,
    word: "sums",
    meaning: "計算",
    sentence: "do (   ) in my head",
    jp: "暗算する",
    jpBlank: "(   )",
    jpAnswer: "暗算する"
  },
  {
    wordNo: 87,
    word: "sum",
    meaning: "要約する",
    sentence: "(   ) up the main points",
    jp: "重要な点を要約する",
    jpBlank: "重要な点を(   )",
    jpAnswer: "要約する"
  },
  {
    wordNo: 88,
    word: "budget",
    meaning: "予算",
    sentence: "our (   ) for this trip",
    jp: "今回の旅の予算",
    jpBlank: "今回の旅の(   )",
    jpAnswer: "予算"
  },
  {
    wordNo: 88,
    word: "budget",
    meaning: "安い",
    sentence: "at (   ) price",
    jp: "お手頃価格で",
    jpBlank: "(   )",
    jpAnswer: "お手頃価格で"
  },
  {
    wordNo: 89,
    word: "fee",
    meaning: "料金",
    sentence: "pay a cancellation (   )",
    jp: "キャンセル料を払う",
    jpBlank: "キャンセル(   )を払う",
    jpAnswer: "料"
  },
  {
    wordNo: 89,
    word: "fees",
    meaning: "謝礼",
    sentence: "legal (   )",
    jp: "弁護士への謝礼",
    jpBlank: "弁護士への(   )",
    jpAnswer: "謝礼"
  },
  {
    wordNo: 90,
    word: "fares",
    meaning: "（乗り物の）運賃",
    sentence: "Taxi (   ) are low in Singapore.",
    jp: "シンガポールのタクシー料金は安い。",
    jpBlank: "シンガポールのタクシー(   )は安い。",
    jpAnswer: "料金"
  }
],
91: [
  {
    wordNo: 91,
    word: "bill",
    meaning: "勘定",
    sentence: "May we have the (   )?",
    jp: "お会計お願いします。",
    jpBlank: "(   )お願いします。",
    jpAnswer: "お会計"
  },
  {
    wordNo: 91,
    word: "bill",
    meaning: "請求書",
    sentence: "the phone (   )",
    jp: "電話代の請求書",
    jpBlank: "電話代の(   )",
    jpAnswer: "請求書"
  },
  {
    wordNo: 91,
    word: "bill",
    meaning: "紙幣",
    sentence: "a ten thousand-yen (   )",
    jp: "1万円札",
    jpBlank: "1万円(   )",
    jpAnswer: "札"
  },
  {
    wordNo: 91,
    word: "bill",
    meaning: "法案",
    sentence: "approve a (   )",
    jp: "法案を承認する",
    jpBlank: "(   )を承認する",
    jpAnswer: "法案"
  },
  {
    wordNo: 92,
    word: "trade",
    meaning: "貿易",
    sentence: "Japan's (   ) with the U.S.",
    jp: "日本の対米貿易",
    jpBlank: "日本の対米(   )",
    jpAnswer: "貿易"
  },
  {
    wordNo: 92,
    word: "trade",
    meaning: "業界",
    sentence: "the hotel (   )",
    jp: "ホテル業界",
    jpBlank: "ホテル(   )",
    jpAnswer: "業界"
  },
  {
    wordNo: 92,
    word: "trade",
    meaning: "商売",
    sentence: "the basics of (   )",
    jp: "商売の基本",
    jpBlank: "(   )の基本",
    jpAnswer: "商売"
  },
  {
    wordNo: 92,
    word: "trade",
    meaning: "交換する",
    sentence: "(   ) email addresses with him",
    jp: "彼とメールアドレスを交換する",
    jpBlank: "彼とメールアドレスを(   )",
    jpAnswer: "交換する"
  },
  {
    wordNo: 93,
    word: "wealth",
    meaning: "富",
    sentence: "achieve (   ) and power",
    jp: "富と権力を手にする",
    jpBlank: "(   )と権力を手にする",
    jpAnswer: "富"
  },
  {
    wordNo: 93,
    word: "wealth",
    meaning: "豊富な〜",
    sentence: "a (   ) of knowledge",
    jp: "豊富な知識",
    jpBlank: "(   )",
    jpAnswer: "豊富な知識"
  },
  {
    wordNo: 94,
    word: "economy",
    meaning: "経済",
    sentence: "boost the Japanese (   )",
    jp: "日本経済を活性化する",
    jpBlank: "日本(   )を活性化する",
    jpAnswer: "経済"
  },
  {
    wordNo: 94,
    word: "economy",
    meaning: "節約",
    sentence: "for the sake of (   )",
    jp: "節約のため",
    jpBlank: "(   )のため",
    jpAnswer: "節約"
  },
  {
    wordNo: 95,
    word: "cost",
    meaning: "費用を要する，かかる",
    sentence: "The suit (   ) me 500 dollars.",
    jp: "そのスーツは，500ドルした。",
    jpBlank: "そのスーツは，(   )。",
    jpAnswer: "500ドルした"
  },
  {
    wordNo: 95,
    word: "cost",
    meaning: "犠牲にする",
    sentence: "That mistake (   ) me my fortune.",
    jp: "そのミスで全財産を失った。",
    jpBlank: "そのミスで全財産を(   )。",
    jpAnswer: "失った"
  },
  {
    wordNo: 95,
    word: "cost",
    meaning: "費用",
    sentence: "In Switzerland, the (   ) of living is very high.",
    jp: "スイスでは生活費がとても高い。",
    jpBlank: "スイスでは生活(   )がとても高い。",
    jpAnswer: "費"
  },
  {
    wordNo: 96,
    word: "company",
    meaning: "会社",
    sentence: "work for a big (   )",
    jp: "大きな会社で働く",
    jpBlank: "大きな(   )で働く",
    jpAnswer: "会社"
  },
  {
    wordNo: 96,
    word: "company",
    meaning: "一緒にいること",
    sentence: "I always enjoy his (   ).",
    jp: "彼と一緒にいるときはいつも楽しい。",
    jpBlank: "彼と(   )ときはいつも楽しい。",
    jpAnswer: "一緒にいる"
  },
  {
    wordNo: 96,
    word: "company",
    meaning: "仲間",
    sentence: "People judge you by the (   ) you keep.",
    jp: "人は付き合っている仲間で判断される。",
    jpBlank: "人は付き合っている(   )で判断される。",
    jpAnswer: "仲間"
  },
  {
    wordNo: 96,
    word: "company",
    meaning: "来客",
    sentence: "We are expecting (   ) today.",
    jp: "今日は来客があります。",
    jpBlank: "今日は(   )があります。",
    jpAnswer: "来客"
  },
  {
    wordNo: 97,
    word: "task",
    meaning: "仕事",
    sentence: "accomplish a difficult (   )",
    jp: "困難な仕事を成し遂げる。",
    jpBlank: "困難な(   )を成し遂げる。",
    jpAnswer: "仕事"
  },
  {
    wordNo: 98,
    word: "earn",
    meaning: "金を稼ぐ",
    sentence: "(   ) money to pay my school fees",
    jp: "学費を払うお金を稼ぐ",
    jpBlank: "学費を払うお(   )",
    jpAnswer: "金を稼ぐ"
  },
  {
    wordNo: 98,
    word: "earn",
    meaning: "得る",
    sentence: "(   ) a reputation as a hard worker",
    jp: "勤勉との評判を得る",
    jpBlank: "勤勉との評判を(   )",
    jpAnswer: "得る"
  },
  {
    wordNo: 99,
    word: "hurts",
    meaning: "痛む",
    sentence: "My back (   ) a lot.",
    jp: "腰がとても痛い。",
    jpBlank: "腰がとても(   )。",
    jpAnswer: "痛い"
  },
  {
    wordNo: 99,
    word: "hurt",
    meaning: "身体，感情を傷つける",
    sentence: "He (   ) his knee while playing football.",
    jp: "彼はサッカーをやっていて膝を痛めた。",
    jpBlank: "彼はサッカーをやっていて膝を(   )。",
    jpAnswer: "痛めた"
  },
  {
    wordNo: 100,
    word: "injure",
    meaning: "〜をけがさせる",
    sentence: "(   ) my back",
    jp: "腰を痛める",
    jpBlank: "(   )",
    jpAnswer: "腰を痛める"
  },
  {
    wordNo: 100,
    word: "injured",
    meaning: "けがを負う",
    sentence: "be seriously (   ) in an accident",
    jp: "事故で重傷を負う",
    jpBlank: "事故で重傷を(   )",
    jpAnswer: "負う"
  },
  {
    wordNo: 101,
    word: "damage",
    meaning: "損害",
    sentence: "seriously (   ) the environment",
    jp: "環境に深刻な被害を与える",
    jpBlank: "環境に深刻な(   )を与える",
    jpAnswer: "被害"
  },
  {
    wordNo: 101,
    word: "damage",
    meaning: "被害",
    sentence: "do (   ) to the village",
    jp: "その村に被害を与える",
    jpBlank: "その村に(   )を与える",
    jpAnswer: "被害"
  },
  {
    wordNo: 101,
    word: "damages",
    meaning: "賠償金",
    sentence: "claim (   )",
    jp: "損害賠償を請求する",
    jpBlank: "(   )を請求する",
    jpAnswer: "損害賠償"
  },
  {
    wordNo: 102,
    word: "destroy",
    meaning: "破壊する",
    sentence: "(   ) all weapons",
    jp: "すべての武器を破壊する",
    jpBlank: "すべての武器を(   )",
    jpAnswer: "破壊する"
  },
  {
    wordNo: 102,
    word: "destroyed",
    meaning: "殺処分する",
    sentence: "This horse has to be (   ).",
    jp: "この馬を殺処分するしかない。",
    jpBlank: "この馬を(   )しかない。",
    jpAnswer: "殺処分する"
  },
  {
    wordNo: 103,
    word: "ruined",
    meaning: "台無しにする",
    sentence: "You (   ) my plan.",
    jp: "君のせいで計画が台無しだよ。",
    jpBlank: "君のせいで計画が(   )だよ。",
    jpAnswer: "台無し"
  },
  {
    wordNo: 103,
    word: "ruined",
    meaning: "破壊する",
    sentence: "The flood (   ) the town.",
    jp: "洪水が町を破壊してしまった。",
    jpBlank: "洪水が町を(   )してしまった。",
    jpAnswer: "破壊"
  },
  {
    wordNo: 103,
    word: "ruins",
    meaning: "廃墟",
    sentence: "the (   ) of Pompeii",
    jp: "ポンペイの遺跡",
    jpBlank: "ポンペイの(   )",
    jpAnswer: "遺跡"
  },
  {
    wordNo: 104,
    word: "danger",
    meaning: "危険",
    sentence: "Tigers are in (   ) of extinction.",
    jp: "トラが絶滅の危機にある。",
    jpBlank: "トラが絶滅の(   )。",
    jpAnswer: "危機にある"
  },
  {
    wordNo: 105,
    word: "neighbor",
    meaning: "近所の人",
    sentence: "chat with a (   )",
    jp: "近所の人と話す",
    jpBlank: "(   )と話す",
    jpAnswer: "近所の人"
  },
  {
    wordNo: 105,
    word: "neighbor's",
    meaning: "隣の人",
    sentence: "My next-door (   ) dog barks day and night.",
    jp: "隣の人のイヌが昼夜問わずほえる。",
    jpBlank: "(   )のイヌが昼夜問わずほえる。",
    jpAnswer: "隣の人"
  },
  {
    wordNo: 106,
    word: "audience",
    meaning: "観客",
    sentence: "draw a large (   )",
    jp: "大観衆を集める",
    jpBlank: "大(   )を集める",
    jpAnswer: "観衆"
  },
  {
    wordNo: 107,
    word: "crowd",
    meaning: "群衆",
    sentence: "A (   ) rushed into the hall.",
    jp: "群衆が会場になだれ込んだ。",
    jpBlank: "(   )が会場になだれ込んだ。",
    jpAnswer: "群衆"
  },
  {
    wordNo: 108,
    word: "author",
    meaning: "著者",
    sentence: "the (   ) of War and Peace",
    jp: "『戦争と平和』の著者",
    jpBlank: "『戦争と平和』の(   )",
    jpAnswer: "著者"
  },
  {
    wordNo: 109,
    word: "staff",
    meaning: "職員",
    sentence: "Most of the (   ) is from Australia.",
    jp: "職員の半分はオーストラリア出身です。",
    jpBlank: "(   )の半分はオーストラリア出身です。",
    jpAnswer: "職員"
  },
  {
    wordNo: 110,
    word: "clerks",
    meaning: "店員",
    sentence: "the (   ) at that department store",
    jp: "あのデパートの店員",
    jpBlank: "あのデパートの(   )",
    jpAnswer: "店員"
  },
  {
    wordNo: 110,
    word: "clerk",
    meaning: "事務員，社員",
    sentence: "a bank (   )",
    jp: "銀行員",
    jpBlank: "(   )",
    jpAnswer: "銀行員"
  },
  {
    wordNo: 111,
    word: "customers",
    meaning: "客",
    sentence: "The restaurant was crowded with (   ) from abroad.",
    jp: "そのレストランは外国人客で混雑していた。",
    jpBlank: "そのレストランは外国人(   )で混雑していた。",
    jpAnswer: "客"
  },
  {
    wordNo: 112,
    word: "passengers",
    meaning: "乗客",
    sentence: "There were a lot of (   ) on the train.",
    jp: "列車には多くの乗客が乗っていた。",
    jpBlank: "列車には多くの(   )が乗っていた。",
    jpAnswer: "乗客"
  },
  {
    wordNo: 113,
    word: "elderly",
    meaning: "年配の人",
    sentence: "give up my seat to (   ) people",
    jp: "お年寄りに席を譲る",
    jpBlank: "(   )に席を譲る",
    jpAnswer: "お年寄り"
  },
  {
    wordNo: 113,
    word: "elderly",
    meaning: "年配の人々",
    sentence: "priority seats for the (   )",
    jp: "お年寄りのための優先席",
    jpBlank: "(   )のための優先席",
    jpAnswer: "お年寄り"
  },
  {
    wordNo: 114,
    word: "female",
    meaning: "女性の",
    sentence: "(   ) workers",
    jp: "女性の労働者",
    jpBlank: "(   )労働者",
    jpAnswer: "女性の"
  },
  {
    wordNo: 114,
    word: "female",
    meaning: "雌",
    sentence: "a (   ) cat",
    jp: "雌のネコ",
    jpBlank: "(   )のネコ",
    jpAnswer: "雌"
  },
  {
    wordNo: 114,
    word: "female",
    meaning: "雌",
    sentence: "the (   ) of the species",
    jp: "その種の雌",
    jpBlank: "その種の(   )",
    jpAnswer: "雌"
  },
  {
    wordNo: 115,
    word: "head",
    meaning: "向かう",
    sentence: "(   ) for the beach",
    jp: "海辺に向かう",
    jpBlank: "海辺に(   )",
    jpAnswer: "向かう"
  },
  {
    wordNo: 115,
    word: "headed",
    meaning: "率いる",
    sentence: "an investigative team (   ) by Mr. Nakahara",
    jp: "中原氏が率いる調査団",
    jpBlank: "中原氏が(   )調査団",
    jpAnswer: "率いる"
  },
  {
    wordNo: 116,
    word: "following",
    meaning: "後について行く，続く",
    sentence: "Someone was (   ) me.",
    jp: "誰かが私をつけていた。",
    jpBlank: "誰かが私を(   )。",
    jpAnswer: "つけていた"
  },
  {
    wordNo: 116,
    word: "follow",
    meaning: "従う",
    sentence: "(   ) his advice",
    jp: "彼の忠告に従う",
    jpBlank: "彼の忠告に(   )",
    jpAnswer: "従う"
  },
  {
    wordNo: 117,
    word: "wander",
    meaning: "歩き回る",
    sentence: "(   ) about the town",
    jp: "街をぶらぶら歩き回る",
    jpBlank: "街をぶらぶら(   )",
    jpAnswer: "歩き回る"
  },
  {
    wordNo: 118,
    word: "travel",
    meaning: "旅行する",
    sentence: "(   ) around the world",
    jp: "世界中を旅する",
    jpBlank: "世界中を(   )",
    jpAnswer: "旅する"
  },
  {
    wordNo: 118,
    word: "travels",
    meaning: "進む",
    sentence: "Light (   ) faster than sound.",
    jp: "光は音より速く進む。",
    jpBlank: "光は音より速く(   )。",
    jpAnswer: "進む"
  },
  {
    wordNo: 119,
    word: "pass",
    meaning: "通り過ぎる",
    sentence: "(   ) the post office",
    jp: "郵便局の（前を）通り過ぎる",
    jpBlank: "郵便局の（前を）(   )",
    jpAnswer: "通り過ぎる"
  },
  {
    wordNo: 119,
    word: "pass",
    meaning: "抜く",
    sentence: "(   ) five runners on the final lap",
    jp: "最後の1周で5人の走者を抜く",
    jpBlank: "最後の1周で5人の走者を(   )",
    jpAnswer: "抜く"
  },
  {
    wordNo: 119,
    word: "pass",
    meaning: "受かる",
    sentence: "(   ) the bar exam",
    jp: "司法試験に受かる",
    jpBlank: "司法試験に(   )",
    jpAnswer: "受かる"
  },
  {
    wordNo: 119,
    word: "Pass",
    meaning: "渡す",
    sentence: "(   ) me the salt, please.",
    jp: "塩を取って（私に渡して）ください。",
    jpBlank: "塩を取って（(   )）ください。",
    jpAnswer: "私に渡して"
  },
  {
    wordNo: 119,
    word: "passes",
    meaning: "過ぎる",
    sentence: "as time (   )",
    jp: "時の経過と共に",
    jpBlank: "時の(   )と共に",
    jpAnswer: "経過"
  },
  {
    wordNo: 119,
    word: "pass",
    meaning: "通行証",
    sentence: "an annual (   ) for the theme park",
    jp: "そのテーマパークの年間パス",
    jpBlank: "そのテーマパークの年間(   )",
    jpAnswer: "パス"
  },
  {
    wordNo: 120,
    word: "likely",
    meaning: "〜しそうだ",
    sentence: "Things are (   ) to improve.",
    jp: "事態はよくなりそうだ。",
    jpBlank: "事態は(   )だ。",
    jpAnswer: "よくなりそう"
  },
  {
    wordNo: 120,
    word: "likely",
    meaning: "おそらく",
    sentence: "He will very (   ) stay home.",
    jp: "おそらく，彼は家にいるだろう。",
    jpBlank: "(   )，彼は家にいるだろう。",
    jpAnswer: "おそらく"
  }
],
121: [
  {
    wordNo: 121,
    word: "natural",
    meaning: "当然の",
    sentence: "It is only (   ) that you cannot catch words you do not know.",
    jp: "知らない単語を聞き取れないのは当然のことだ。",
    jpBlank: "知らない単語を聞き取れないのは(   )ことだ。",
    jpAnswer: "当然の"
  },
  {
    wordNo: 121,
    word: "natural",
    meaning: "自然の",
    sentence: "(   ) beauty",
    jp: "自然美",
    jpBlank: "(   )美",
    jpAnswer: "自然"
  },
  {
    wordNo: 121,
    word: "natural",
    meaning: "生まれながらの",
    sentence: "her (   ) talent",
    jp: "彼女の生まれつきの才能",
    jpBlank: "彼女の(   )才能",
    jpAnswer: "生まれつきの"
  },
  {
    wordNo: 122,
    word: "certain",
    meaning: "確かな",
    sentence: "He is (   ) to become a star player.",
    jp: "彼はきっとスター選手になるよ。",
    jpBlank: "彼は(   )スター選手になるよ。",
    jpAnswer: "きっと"
  },
  {
    wordNo: 122,
    word: "certain",
    meaning: "ある〜",
    sentence: "be sent to a (   ) country",
    jp: "ある国に派遣される",
    jpBlank: "ある国に派遣(   )",
    jpAnswer: "される"
  },
  {
    wordNo: 123,
    word: "probably",
    meaning: "おそらく",
    sentence: "The repairs will (   ) take a month.",
    jp: "修理はおそらく1か月はかかるだろう。",
    jpBlank: "修理は(   )1か月はかかるだろう。",
    jpAnswer: "おそらく"
  },
  {
    wordNo: 124,
    word: "faced",
    meaning: "直面する",
    sentence: "We are (   ) with crisis.",
    jp: "私たちは危機に直面している。",
    jpBlank: "私たちは危機に(   )。",
    jpAnswer: "直面している"
  },
  {
    wordNo: 124,
    word: "facing",
    meaning: "向いている",
    sentence: "a window (   ) (the) south",
    jp: "南向きの窓",
    jpBlank: "南(   )の窓",
    jpAnswer: "向き"
  },
  {
    wordNo: 124,
    word: "face",
    meaning: "体面",
    sentence: "lose (   )",
    jp: "面目を失う",
    jpBlank: "(   )を失う",
    jpAnswer: "面目"
  },
  {
    wordNo: 125,
    word: "Avoid",
    meaning: "避ける",
    sentence: "(   ) making eye contact with monkeys.",
    jp: "サルと目を合わせるのを避けなさい。",
    jpBlank: "サルと目を合わせるのを(   )。",
    jpAnswer: "避けなさい"
  },
  {
    wordNo: 126,
    word: "solve",
    meaning: "解く",
    sentence: "(   ) the math problem",
    jp: "その数学の問題を解く",
    jpBlank: "その数学の問題を(   )",
    jpAnswer: "解く"
  },
  {
    wordNo: 127,
    word: "trouble",
    meaning: "問題，ごたごた",
    sentence: "have (   ) sleeping",
    jp: "寝つけない（眠るのに苦労する）。",
    jpBlank: "(   )（眠るのに苦労する）。",
    jpAnswer: "寝つけない"
  },
  {
    wordNo: 127,
    word: "trouble",
    meaning: "困らせる",
    sentence: "I'm sorry to (   ) you.",
    jp: "あなたを困らせてすみません。",
    jpBlank: "あなたを(   )すみません。",
    jpAnswer: "困らせて"
  },
  {
    wordNo: 128,
    word: "issue",
    meaning: "問題",
    sentence: "an international (   )",
    jp: "国際問題",
    jpBlank: "国際(   )",
    jpAnswer: "問題"
  },
  {
    wordNo: 128,
    word: "issue",
    meaning: "号",
    sentence: "the latest (   ) of a magazine",
    jp: "雑誌の最新号",
    jpBlank: "雑誌の最新(   )",
    jpAnswer: "号"
  },
  {
    wordNo: 128,
    word: "issue",
    meaning: "発行する",
    sentence: "(   ) a passport",
    jp: "パスポートを発行する",
    jpBlank: "パスポートを(   )",
    jpAnswer: "発行する"
  },
  {
    wordNo: 129,
    word: "cheer",
    meaning: "声援を送る",
    sentence: "(   ) all the players on",
    jp: "すべての選手たちに声援を送る",
    jpBlank: "すべての選手たちに(   )",
    jpAnswer: "声援を送る"
  },
  {
    wordNo: 129,
    word: "cheered",
    meaning: "励ます",
    sentence: "His arrival (   ) me up.",
    jp: "彼の到着で元気が出た（私を励ました）。",
    jpBlank: "彼の到着で元気が出た（(   )）。",
    jpAnswer: "私を励ました"
  },
  {
    wordNo: 129,
    word: "cheer",
    meaning: "声援",
    sentence: "give a (   )",
    jp: "声援を送る",
    jpBlank: "(   )を送る",
    jpAnswer: "声援"
  },
  {
    wordNo: 129,
    word: "Cheers",
    meaning: "乾杯",
    sentence: "\"(   )!\" shouted Adam.",
    jp: "「乾杯！」とアダムは叫んだ。",
    jpBlank: "「(   )！」とアダムは叫んだ。",
    jpAnswer: "乾杯"
  },
  {
    wordNo: 130,
    word: "encourage",
    meaning: "促す",
    sentence: "(   ) people to bike to work",
    jp: "人々に自転車通勤するよう促す",
    jpBlank: "人々に自転車通勤するよう(   )",
    jpAnswer: "促す"
  },
  {
    wordNo: 130,
    word: "encourage",
    meaning: "励ます",
    sentence: "(   ) the students",
    jp: "生徒たちを元気づける",
    jpBlank: "生徒たちを(   )",
    jpAnswer: "元気づける"
  },
  {
    wordNo: 131,
    word: "support",
    meaning: "支持する",
    sentence: "firmly (   ) her",
    jp: "強く彼女を支持する",
    jpBlank: "強く彼女を(   )",
    jpAnswer: "支持する"
  },
  {
    wordNo: 131,
    word: "support",
    meaning: "養う",
    sentence: "(   ) a family of four",
    jp: "4人家族を養う",
    jpBlank: "4人家族を(   )",
    jpAnswer: "養う"
  },
  {
    wordNo: 131,
    word: "supports",
    meaning: "立証する",
    sentence: "This (   ) my idea.",
    jp: "これが私の考えを立証する。",
    jpBlank: "これが私の考えを(   )。",
    jpAnswer: "立証する"
  },
  {
    wordNo: 131,
    word: "support",
    meaning: "支持，支援",
    sentence: "financial (   )",
    jp: "財政的援助",
    jpBlank: "(   )",
    jpAnswer: "財政的援助"
  },
  {
    wordNo: 132,
    word: "prevented",
    meaning: "妨げる",
    sentence: "The heavy snow (   ) us from going out.",
    jp: "大雪が私たちの外出を妨げた。",
    jpBlank: "大雪が私たちの外出を(   )。",
    jpAnswer: "妨げた"
  },
  {
    wordNo: 132,
    word: "prevent",
    meaning: "予防する",
    sentence: "(   ) the flu",
    jp: "インフルエンザの予防をする",
    jpBlank: "インフルエンザの(   )をする",
    jpAnswer: "予防"
  },
  {
    wordNo: 133,
    word: "deny",
    meaning: "否定する",
    sentence: "(   ) that he is a great scientist",
    jp: "彼が偉大な科学者であることを否定する",
    jpBlank: "彼が偉大な科学者であることを(   )",
    jpAnswer: "否定する"
  },
  {
    wordNo: 133,
    word: "deny",
    meaning: "与えない",
    sentence: "(   ) them the right to vote",
    jp: "彼らに投票権を与えない",
    jpBlank: "彼らに投票権を(   )",
    jpAnswer: "与えない"
  },
  {
    wordNo: 134,
    word: "enabled",
    meaning: "可能にする",
    sentence: "The internet has (   ) us to receive information right away.",
    jp: "インターネットは私たちが情報をすぐに得ることを可能にした。",
    jpBlank: "インターネットは私たちが情報をすぐに得ることを(   )。",
    jpAnswer: "可能にした"
  },
  {
    wordNo: 135,
    word: "succeed",
    meaning: "成功する",
    sentence: "(   ) in landing on the moon",
    jp: "月面着陸に成功する",
    jpBlank: "月面着陸に(   )",
    jpAnswer: "成功する"
  },
  {
    wordNo: 135,
    word: "succeed",
    meaning: "継ぐ",
    sentence: "(   ) to the family business",
    jp: "家業を引き継ぐ",
    jpBlank: "家業を引き(   )",
    jpAnswer: "継ぐ"
  },
  {
    wordNo: 136,
    word: "miss",
    meaning: "逃す",
    sentence: "(   ) the last train",
    jp: "終電を逃す",
    jpBlank: "終電を(   )",
    jpAnswer: "逃す"
  },
  {
    wordNo: 136,
    word: "miss",
    meaning: "休む",
    sentence: "(   ) school for two days",
    jp: "2日間学校を休む",
    jpBlank: "2日間学校を(   )",
    jpAnswer: "休む"
  },
  {
    wordNo: 136,
    word: "miss",
    meaning: "寂しく思う",
    sentence: "I (   ) you.",
    jp: "あなたに会えなくて寂しい（あなたを恋しく思う）。",
    jpBlank: "あなたに会えなくて(   )（あなたを恋しく思う）。",
    jpAnswer: "寂しい"
  },
  {
    wordNo: 137,
    word: "fail",
    meaning: "失敗する",
    sentence: "(   ) in business",
    jp: "商売で失敗する",
    jpBlank: "商売で(   )",
    jpAnswer: "失敗する"
  },
  {
    wordNo: 137,
    word: "fail",
    meaning: "できない",
    sentence: "(   ) to see what happened",
    jp: "何が起きたかわからない（知ることに失敗する）",
    jpBlank: "何が起きたか(   )（知ることに失敗する）",
    jpAnswer: "わからない"
  },
  {
    wordNo: 137,
    word: "fail",
    meaning: "落ちる",
    sentence: "(   ) the exam",
    jp: "試験に落ちる",
    jpBlank: "試験に(   )",
    jpAnswer: "落ちる"
  },
  {
    wordNo: 137,
    word: "fails",
    meaning: "役に立たない",
    sentence: "My memory (   ) me these days.",
    jp: "近頃，記憶が役に立たない（私に役立たない）。",
    jpBlank: "近頃，記憶が(   )（私に役立たない）。",
    jpAnswer: "役に立たない"
  },
  {
    wordNo: 138,
    word: "mistake",
    meaning: "間違える",
    sentence: "(   ) him for his twin brother",
    jp: "彼を双子の弟と間違える",
    jpBlank: "彼を双子の弟と(   )",
    jpAnswer: "間違える"
  },
  {
    wordNo: 138,
    word: "mistakes",
    meaning: "間違い",
    sentence: "make grammatical (   )",
    jp: "文法ミスをする",
    jpBlank: "文法(   )をする",
    jpAnswer: "ミス"
  },
  {
    wordNo: 139,
    word: "check",
    meaning: "調べる",
    sentence: "(   ) the brakes",
    jp: "そのブレーキを調べる",
    jpBlank: "そのブレーキを(   )",
    jpAnswer: "調べる"
  },
  {
    wordNo: 139,
    word: "check",
    meaning: "阻止する",
    sentence: "(   ) the spread of the disease",
    jp: "病気の流行を阻止する",
    jpBlank: "病気の流行を(   )",
    jpAnswer: "阻止する"
  },
  {
    wordNo: 139,
    word: "check",
    meaning: "小切手",
    sentence: "sign a (   )",
    jp: "小切手に署名する",
    jpBlank: "(   )に署名する",
    jpAnswer: "小切手"
  },
  {
    wordNo: 139,
    word: "check",
    meaning: "勘定書",
    sentence: "Can I have the (   ), please?",
    jp: "お勘定をお願いいたします。",
    jpBlank: "(   )をお願いいたします。",
    jpAnswer: "お勘定"
  },
  {
    wordNo: 139,
    word: "check",
    meaning: "検査",
    sentence: "have a medical (   ) (up)",
    jp: "健康診断を受ける",
    jpBlank: "健康(   )を受ける",
    jpAnswer: "診断"
  },
  {
    wordNo: 139,
    word: "check",
    meaning: "抑制",
    sentence: "hold their activities in (   )",
    jp: "彼らの活動を食い止める（抑制して留める）",
    jpBlank: "彼らの活動を(   )（抑制して留める）",
    jpAnswer: "食い止める"
  },
  {
    wordNo: 140,
    word: "hide",
    meaning: "隠す",
    sentence: "(   ) the comic under the pillow",
    jp: "枕の下に漫画を隠す",
    jpBlank: "枕の下に漫画を(   )",
    jpAnswer: "隠す"
  },
  {
    wordNo: 140,
    word: "hiding",
    meaning: "隠れ場所",
    sentence: "my (   ) place",
    jp: "私の隠れ場所",
    jpBlank: "私の(   )",
    jpAnswer: "隠れ場所"
  },
  {
    wordNo: 141,
    word: "draw",
    meaning: "描く",
    sentence: "(   ) her portrait",
    jp: "彼女の似顔絵を描く",
    jpBlank: "彼女の似顔絵を(   )",
    jpAnswer: "描く"
  },
  {
    wordNo: 141,
    word: "draw",
    meaning: "引く",
    sentence: "(   ) his attention to that fact",
    jp: "その事に彼の注目を向けさせる",
    jpBlank: "その事に彼の(   )",
    jpAnswer: "注目を向けさせる"
  },
  {
    wordNo: 141,
    word: "drawn",
    meaning: "引っ張る",
    sentence: "a cart (   ) by two horses",
    jp: "2頭の馬に引かれた荷馬車",
    jpBlank: "2頭の馬に(   )荷馬車",
    jpAnswer: "引かれた"
  },
  {
    wordNo: 142,
    word: "join",
    meaning: "加わる",
    sentence: "(   ) the Me Too movement",
    jp: "Me Too 運動に参加する",
    jpBlank: "Me Too 運動に(   )",
    jpAnswer: "参加する"
  },
  {
    wordNo: 142,
    word: "join",
    meaning: "つなぐ",
    sentence: "(   ) pipes together",
    jp: "配水管を一本につなぐ",
    jpBlank: "配水管を一本に(   )",
    jpAnswer: "つなぐ"
  },
  {
    wordNo: 142,
    word: "Join",
    meaning: "食事をともにする",
    sentence: "(   ) us for lunch.",
    jp: "お昼を一緒に食べようよ。",
    jpBlank: "お昼を一緒に(   )。",
    jpAnswer: "食べようよ"
  },
  {
    wordNo: 142,
    word: "join",
    meaning: "参加する",
    sentence: "(   ) in the discussion",
    jp: "その議論に（途中から）参加する",
    jpBlank: "その議論に（途中から）(   )",
    jpAnswer: "参加する"
  },
  {
    wordNo: 143,
    word: "Throw",
    meaning: "投げる",
    sentence: "(   ) me a rope.",
    jp: "ロープを投げてくれ。",
    jpBlank: "ロープを(   )てくれ。",
    jpAnswer: "投げ"
  },
  {
    wordNo: 143,
    word: "throw",
    meaning: "捨てる",
    sentence: "Don't (   ) away your empty cans here.",
    jp: "ここに空き缶を捨てるな。",
    jpBlank: "ここに空き缶を(   )な。",
    jpAnswer: "捨てる"
  },
  {
    wordNo: 143,
    word: "throw",
    meaning: "催す",
    sentence: "(   ) a party for him",
    jp: "彼のためにパーティを開く",
    jpBlank: "彼のためにパーティを(   )",
    jpAnswer: "開く"
  },
  {
    wordNo: 143,
    word: "throw",
    meaning: "投てき",
    sentence: "a (   ) of 100 meters",
    jp: "100メートルの投てき",
    jpBlank: "100メートルの(   )",
    jpAnswer: "投てき"
  },
  {
    wordNo: 144,
    word: "operate",
    meaning: "操作する",
    sentence: "(   ) five machines at once",
    jp: "一度に5台の機械を操作する",
    jpBlank: "一度に5台の機械を(   )",
    jpAnswer: "操作する"
  },
  {
    wordNo: 144,
    word: "operate",
    meaning: "手術する",
    sentence: "(   ) on a patient for cancer",
    jp: "患者のがんの手術をする",
    jpBlank: "患者のがんの(   )をする",
    jpAnswer: "手術"
  },
  {
    wordNo: 144,
    word: "operate",
    meaning: "運営される",
    sentence: "(   ) efficiently",
    jp: "能率的に運営される",
    jpBlank: "能率的に(   )",
    jpAnswer: "運営される"
  },
  {
    wordNo: 145,
    word: "repair",
    meaning: "修理する",
    sentence: "(   ) a bicycle",
    jp: "自転車を修理する",
    jpBlank: "自転車を(   )",
    jpAnswer: "修理する"
  },
  {
    wordNo: 145,
    word: "repair",
    meaning: "修復する",
    sentence: "(   ) damage to his neck",
    jp: "彼の首の損傷を修復する",
    jpBlank: "彼の首の損傷を(   )",
    jpAnswer: "修復する"
  },
  {
    wordNo: 145,
    word: "repair",
    meaning: "修理中",
    sentence: "a smartphone under (   )",
    jp: "修理中のスマートフォン",
    jpBlank: "(   )のスマートフォン",
    jpAnswer: "修理中"
  },
  {
    wordNo: 146,
    word: "sews",
    meaning: "縫う",
    sentence: "She (   ) all her own dresses.",
    jp: "彼女は自分の服をすべて自分で縫っている。",
    jpBlank: "彼女は自分の服をすべて自分で(   )。",
    jpAnswer: "縫っている"
  },
  {
    wordNo: 146,
    word: "sew",
    meaning: "縫いつける",
    sentence: "(   ) a button on",
    jp: "ボタンを縫いつける",
    jpBlank: "ボタンを(   )",
    jpAnswer: "縫いつける"
  },
  {
    wordNo: 147,
    word: "Raise",
    meaning: "〜を上げる",
    sentence: "(   ) your hand.",
    jp: "手を上げて。",
    jpBlank: "手を(   )て。",
    jpAnswer: "上げ"
  },
  {
    wordNo: 147,
    word: "raise",
    meaning: "育てる",
    sentence: "(   ) children",
    jp: "子どもを育てる",
    jpBlank: "子どもを(   )",
    jpAnswer: "育てる"
  },
  {
    wordNo: 147,
    word: "raise",
    meaning: "集める",
    sentence: "(   ) funds",
    jp: "資金を集める",
    jpBlank: "資金を(   )",
    jpAnswer: "集める"
  },
  {
    wordNo: 147,
    word: "raise",
    meaning: "提起する",
    sentence: "(   ) the issue of aging",
    jp: "高齢化の問題を提起する",
    jpBlank: "高齢化の問題を(   )",
    jpAnswer: "提起する"
  },
  {
    wordNo: 147,
    word: "raise",
    meaning: "賃上げ",
    sentence: "get a pay (   )",
    jp: "給料が上がる（賃上げを得る）",
    jpBlank: "(   )（賃上げを得る）",
    jpAnswer: "給料が上がる"
  },
  {
    wordNo: 148,
    word: "serve",
    meaning: "飲食物を出す",
    sentence: "(   ) wine to the guests",
    jp: "客にワインを出す",
    jpBlank: "客にワインを(   )",
    jpAnswer: "出す"
  },
  {
    wordNo: 148,
    word: "serve",
    meaning: "役に立つ",
    sentence: "This experience will (   ) you well.",
    jp: "この経験は君の役に立つだろう。",
    jpBlank: "この経験は君の(   )だろう。",
    jpAnswer: "役に立つ"
  },
  {
    wordNo: 148,
    word: "served",
    meaning: "役立つ",
    sentence: "The hospital (   ) as a school.",
    jp: "その病院は学校として使われていた（役立っていた）。",
    jpBlank: "その病院は学校として使われていた（(   )）。",
    jpAnswer: "役立っていた"
  },
  {
    wordNo: 149,
    word: "pour",
    meaning: "注ぐ",
    sentence: "(   ) tea for all of the guests",
    jp: "客みんなにお茶を注ぐ",
    jpBlank: "客みんなにお茶を(   )",
    jpAnswer: "注ぐ"
  },
  {
    wordNo: 149,
    word: "poured",
    meaning: "降りそそぐ",
    sentence: "It (   ) all night.",
    jp: "一晩中土砂降りだった（雨が降りそそいだ）。",
    jpBlank: "一晩中(   )だった（雨が降りそそいだ）。",
    jpAnswer: "土砂降り"
  },
  {
    wordNo: 150,
    word: "spill",
    meaning: "こぼす",
    sentence: "(   ) coffee all over my laptop",
    jp: "コーヒーをノートパソコンの上にこぼす",
    jpBlank: "コーヒーをノートパソコンの上に(   )",
    jpAnswer: "こぼす"
  },
  {
    wordNo: 150,
    word: "spill",
    meaning: "流出",
    sentence: "an oil (   ) in the Atlantic Ocean",
    jp: "大西洋の石油流出",
    jpBlank: "大西洋の石油(   )",
    jpAnswer: "流出"
  }
],
151: [
  {
    wordNo: 151,
    word: "pretend",
    meaning: "〜するふりをする",
    sentence: "(   ) to be sleeping",
    jp: "寝ているふりをする",
    jpBlank: "寝ているふり(   )",
    jpAnswer: "をする"
  },
  {
    wordNo: 152,
    word: "behaves",
    meaning: "ふるまう",
    sentence: "He (   ) badly in class.",
    jp: "彼の授業中の態度は悪い（悪いふるまいをする）。",
    jpBlank: "彼の授業中の(   )（悪いふるまいをする）。",
    jpAnswer: "態度は悪い"
  },
  {
    wordNo: 152,
    word: "behave",
    meaning: "行儀よくふるまう",
    sentence: "tell him to (   ) himself",
    jp: "彼に行儀よくふるまうように言う",
    jpBlank: "彼に(   )ように言う",
    jpAnswer: "行儀よくふるまう"
  },
  {
    wordNo: 153,
    word: "bear",
    meaning: "〜に耐える",
    sentence: "cannot (   ) the noise",
    jp: "騒音に耐えられない",
    jpBlank: "騒音に(   )られない",
    jpAnswer: "耐え"
  },
  {
    wordNo: 153,
    word: "bear",
    meaning: "負う",
    sentence: "(   ) the responsibility for the accident",
    jp: "その事故の責任を負う（責任を心に持つ）",
    jpBlank: "その事故の責任を(   )（責任を心に持つ）",
    jpAnswer: "負う"
  },
  {
    wordNo: 153,
    word: "born",
    meaning: "〜を産む",
    sentence: "She was (   ) with a silver spoon in her mouth.",
    jp: "彼女は裕福な家に生まれた",
    jpBlank: "彼女は裕福な家に(   )",
    jpAnswer: "生まれた"
  },
  {
    wordNo: 154,
    word: "explore",
    meaning: "探検する",
    sentence: "(   ) the surface of Mars",
    jp: "火星の地表を探査する（探検する）",
    jpBlank: "火星の地表を(   )（探検する）",
    jpAnswer: "探査する"
  },
  {
    wordNo: 154,
    word: "explore",
    meaning: "探る",
    sentence: "(   ) the possibility of collaboration",
    jp: "コラボの可能性を探る",
    jpBlank: "コラボの可能性を(   )",
    jpAnswer: "探る"
  },
  {
    wordNo: 155,
    word: "happened",
    meaning: "起こる",
    sentence: "What (   ) to her?",
    jp: "彼女に何が起こったの？",
    jpBlank: "彼女に何が(   )ったの？",
    jpAnswer: "起こ"
  },
  {
    wordNo: 155,
    word: "happened",
    meaning: "偶然〜する",
    sentence: "I (   ) to meet him.",
    jp: "彼にたまたま（偶然）会った。",
    jpBlank: "彼にたまたま（(   )）会った。",
    jpAnswer: "偶然"
  },
  {
    wordNo: 156,
    word: "appeared",
    meaning: "現れる",
    sentence: "The singer (   ) on the stage.",
    jp: "その歌手がステージに現れた。",
    jpBlank: "その歌手がステージに(   )。",
    jpAnswer: "現れた"
  },
  {
    wordNo: 156,
    word: "appears",
    meaning: "〜のように思える",
    sentence: "He (   ) to be sleeping.",
    jp: "彼は寝ているようだ（思える）。",
    jpBlank: "彼は寝ているようだ（(   )）。",
    jpAnswer: "思える"
  },
  {
    wordNo: 157,
    word: "remains",
    meaning: "〜のままでいる",
    sentence: "The cause of the accident (   ) unknown.",
    jp: "その事故の原因は未知のままである。",
    jpBlank: "その事故の原因は未知の(   )。",
    jpAnswer: "ままである"
  },
  {
    wordNo: 157,
    word: "remained",
    meaning: "残る",
    sentence: "Five people (   ) in the room.",
    jp: "部屋に5人が残っていた。",
    jpBlank: "部屋に5人が(   )。",
    jpAnswer: "残っていた"
  },
  {
    wordNo: 158,
    word: "survive",
    meaning: "生き残る",
    sentence: "eat grass in order to (   )",
    jp: "生き延びる（生き残る）ために草を食べる",
    jpBlank: "生き延びる（(   )）ために草を食べる",
    jpAnswer: "生き残る"
  },
  {
    wordNo: 158,
    word: "survive",
    meaning: "〜から生き延びる",
    sentence: "(   ) a plane crash",
    jp: "飛行機の事故で生き残る",
    jpBlank: "飛行機の事故(   )",
    jpAnswer: "で生き残る"
  },
  {
    wordNo: 159,
    word: "belongs",
    meaning: "所属している",
    sentence: "Sam (   ) to the Sales Department.",
    jp: "サムは営業部に所属している。",
    jpBlank: "サムは営業部に(   )。",
    jpAnswer: "所属している"
  },
  {
    wordNo: 160,
    word: "represent",
    meaning: "代表する",
    sentence: "(   ) Japan at the World Cup",
    jp: "ワールドカップ日本代表となる（代表する）",
    jpBlank: "ワールドカップ日本(   )となる（代表する）",
    jpAnswer: "代表"
  },
  {
    wordNo: 160,
    word: "represents",
    meaning: "表す",
    sentence: "This sign (   ) a temple.",
    jp: "このマークは寺を表す。",
    jpBlank: "このマークは寺を(   )。",
    jpAnswer: "表す"
  },
  {
    wordNo: 160,
    word: "represents",
    meaning: "表現する",
    sentence: "This painting (   ) the fight between good and evil.",
    jp: "この絵画は善と悪の戦いを表現している。",
    jpBlank: "この絵画は善と悪の戦いを(   )。",
    jpAnswer: "表現している"
  },
  {
    wordNo: 161,
    word: "based",
    meaning: "基礎を置く",
    sentence: "This novel is (   ) on facts.",
    jp: "この小説は事実に基づいている（基礎を置いている）。",
    jpBlank: "この小説は事実に(   )（基礎を置いている）。",
    jpAnswer: "基づいている"
  },
  {
    wordNo: 161,
    word: "base",
    meaning: "基盤",
    sentence: "I work in many places, but my (   ) is here.",
    jp: "多くの場所で働いているが，私の基盤はここだ。",
    jpBlank: "多くの場所で働いているが，私の(   )はここだ。",
    jpAnswer: "基盤"
  },
  {
    wordNo: 161,
    word: "base",
    meaning: "基地",
    sentence: "a secret (   )",
    jp: "秘密基地",
    jpBlank: "秘密(   )",
    jpAnswer: "基地"
  },
  {
    wordNo: 162,
    word: "includes",
    meaning: "含む",
    sentence: "The price (   ) postage.",
    jp: "価格には送料が含まれています。",
    jpBlank: "価格には送料が(   )。",
    jpAnswer: "含まれています"
  },
  {
    wordNo: 163,
    word: "contains",
    meaning: "含んでいる",
    sentence: "This soup (   ) various herbs.",
    jp: "このスープにはさまざまな薬草が入っている（含んでいる）。",
    jpBlank: "このスープにはさまざまな薬草が入っている（(   )）。",
    jpAnswer: "含んでいる"
  },
  {
    wordNo: 163,
    word: "contain",
    meaning: "抑える",
    sentence: "I cannot (   ) my anger.",
    jp: "怒りを抑えられない。",
    jpBlank: "怒りを(   )られない。",
    jpAnswer: "抑え"
  },
  {
    wordNo: 164,
    word: "own",
    meaning: "所有している",
    sentence: "(   ) ten companies in India",
    jp: "インドに10の会社を所有している",
    jpBlank: "インドに10の会社を(   )",
    jpAnswer: "所有している"
  },
  {
    wordNo: 164,
    word: "own",
    meaning: "自分自身の",
    sentence: "with my (   ) eyes",
    jp: "私自身の目で",
    jpBlank: "私(   )目で",
    jpAnswer: "自身の"
  },
  {
    wordNo: 164,
    word: "own",
    meaning: "自分自身のもの",
    sentence: "I decided to quit the company and start my (   ).",
    jp: "会社を辞め，自分の（会社を）始めることに決めた。",
    jpBlank: "(   )辞め，自分の（会社を）始めることに決めた。",
    jpAnswer: "会社を"
  },
  {
    wordNo: 165,
    word: "share",
    meaning: "〜を共有する",
    sentence: "(   ) a table with a stranger",
    jp: "知らない人と相席する（席を共有する）",
    jpBlank: "知らない人と(   )（席を共有する）",
    jpAnswer: "相席する"
  },
  {
    wordNo: 165,
    word: "share",
    meaning: "伝える",
    sentence: "Could you (   ) your opinion about this?",
    jp: "これについてのあなたの意見を聞かせて（共有して）ください。",
    jpBlank: "これについてのあなたの意見を聞かせて（(   )）ください。",
    jpAnswer: "共有して"
  },
  {
    wordNo: 165,
    word: "share",
    meaning: "共有",
    sentence: "a flat (   )",
    jp: "アパートの共有",
    jpBlank: "アパートの(   )",
    jpAnswer: "共有"
  },
  {
    wordNo: 165,
    word: "share",
    meaning: "分け前",
    sentence: "a (   ) of the profits",
    jp: "利益の分け前",
    jpBlank: "利益の(   )",
    jpAnswer: "分け前"
  },
  {
    wordNo: 166,
    word: "collect",
    meaning: "集める",
    sentence: "(   ) teddy bears",
    jp: "クマのぬいぐるみを集める",
    jpBlank: "クマのぬいぐるみを(   )",
    jpAnswer: "集める"
  },
  {
    wordNo: 166,
    word: "collect",
    meaning: "回収する",
    sentence: "(   ) empty cans for recycling",
    jp: "リサイクルのために空き缶を回収する",
    jpBlank: "リサイクルのために空き缶を(   )",
    jpAnswer: "回収する"
  },
  {
    wordNo: 167,
    word: "gather",
    meaning: "集める",
    sentence: "(   ) information",
    jp: "情報を集める",
    jpBlank: "情報を(   )",
    jpAnswer: "集める"
  },
  {
    wordNo: 167,
    word: "gather",
    meaning: "集まる",
    sentence: "(   ) around the teacher",
    jp: "先生の周りに集まる",
    jpBlank: "先生の周りに(   )",
    jpAnswer: "集まる"
  },
  {
    wordNo: 168,
    word: "history",
    meaning: "歴史",
    sentence: "the best soccer player in (   )",
    jp: "史上（歴史上）最高のサッカー選手",
    jpBlank: "史上（(   )）最高のサッカー選手",
    jpAnswer: "歴史上"
  },
  {
    wordNo: 168,
    word: "history",
    meaning: "履歴",
    sentence: "an update (   )",
    jp: "更新履歴",
    jpBlank: "更新(   )",
    jpAnswer: "履歴"
  },
  {
    wordNo: 169,
    word: "subject",
    meaning: "科目",
    sentence: "a required (   )",
    jp: "必須科目",
    jpBlank: "必須(   )",
    jpAnswer: "科目"
  },
  {
    wordNo: 169,
    word: "subject",
    meaning: "話題",
    sentence: "get off the (   )",
    jp: "話題からそれる",
    jpBlank: "(   )からそれる",
    jpAnswer: "話題"
  },
  {
    wordNo: 169,
    word: "subject",
    meaning: "被験者",
    sentence: "the (   ) of the experiment",
    jp: "その実験の被験者",
    jpBlank: "その実験の(   )",
    jpAnswer: "被験者"
  },
  {
    wordNo: 169,
    word: "subject",
    meaning: "受けやすい",
    sentence: "The program is (   ) to change.",
    jp: "プログラムは変更を受けやすい。",
    jpBlank: "プログラムは変更を(   )。",
    jpAnswer: "受けやすい"
  },
  {
    wordNo: 170,
    word: "education",
    meaning: "教育",
    sentence: "receive a good (   )",
    jp: "よい教育を受ける",
    jpBlank: "よい(   )を受ける",
    jpAnswer: "教育"
  },
  {
    wordNo: 171,
    word: "knowledge",
    meaning: "知識",
    sentence: "have a wide range of (   ) of cinema",
    jp: "映画に関する幅広い知識を持っている",
    jpBlank: "映画に関する幅広い(   )を持っている",
    jpAnswer: "知識"
  },
  {
    wordNo: 172,
    word: "uniform",
    meaning: "制服",
    sentence: "wear a school (   )",
    jp: "学校の制服を着ている",
    jpBlank: "学校の(   )を着ている",
    jpAnswer: "制服"
  },
  {
    wordNo: 172,
    word: "uniform",
    meaning: "一定の",
    sentence: "maintain a (   ) temperature",
    jp: "一定の温度を保つ",
    jpBlank: "(   )温度を保つ",
    jpAnswer: "一定の"
  },
  {
    wordNo: 173,
    word: "grade",
    meaning: "学年",
    sentence: "She is in the eighth (   ).",
    jp: "彼女は8年生（中学2年生）だ。",
    jpBlank: "彼女は8年生（(   )）だ。",
    jpAnswer: "中学2年生"
  },
  {
    wordNo: 173,
    word: "grade",
    meaning: "等級",
    sentence: "low-(   ) products",
    jp: "低級の製品",
    jpBlank: "低(   )の製品",
    jpAnswer: "級"
  },
  {
    wordNo: 173,
    word: "grade",
    meaning: "成績",
    sentence: "a high (   ) in math",
    jp: "数学での好成績",
    jpBlank: "数学での好(   )",
    jpAnswer: "成績"
  },
  {
    wordNo: 174,
    word: "senior",
    meaning: "最上級生",
    sentence: "a college (   )",
    jp: "大学4年生",
    jpBlank: "大学(   )",
    jpAnswer: "4年生"
  },
  {
    wordNo: 174,
    word: "senior",
    meaning: "高齢者の",
    sentence: "(   ) citizens",
    jp: "高齢者",
    jpBlank: "(   )",
    jpAnswer: "高齢者"
  },
  {
    wordNo: 174,
    word: "senior",
    meaning: "上位の",
    sentence: "a (   ) manager",
    jp: "上級管理者",
    jpBlank: "(   )管理者",
    jpAnswer: "上級"
  },
  {
    wordNo: 175,
    word: "graduate",
    meaning: "卒業する",
    sentence: "(   ) from high school",
    jp: "高校を卒業する",
    jpBlank: "高校を(   )",
    jpAnswer: "卒業する"
  },
  {
    wordNo: 176,
    word: "decide",
    meaning: "決める",
    sentence: "(   ) to live on my own",
    jp: "一人で暮らすことを決心する",
    jpBlank: "一人で暮らすことを(   )",
    jpAnswer: "決心する"
  },
  {
    wordNo: 176,
    word: "decide",
    meaning: "決める",
    sentence: "(   ) on a date for the wedding",
    jp: "結婚式の日取りを決める",
    jpBlank: "結婚式の日取りを(   )",
    jpAnswer: "決める"
  },
  {
    wordNo: 177,
    word: "judge",
    meaning: "判断する",
    sentence: "(   ) someone by their appearance",
    jp: "人を外見で判断する",
    jpBlank: "人を外見で(   )",
    jpAnswer: "判断する"
  },
  {
    wordNo: 177,
    word: "judge",
    meaning: "裁判官",
    sentence: "Supreme Court (   )",
    jp: "最高裁判所の裁判官",
    jpBlank: "最高裁判所の(   )",
    jpAnswer: "裁判官"
  },
  {
    wordNo: 178,
    word: "quit",
    meaning: "辞める",
    sentence: "(   ) my job",
    jp: "仕事を辞める",
    jpBlank: "仕事を(   )",
    jpAnswer: "辞める"
  },
  {
    wordNo: 179,
    word: "retire",
    meaning: "退職する",
    sentence: "(   ) from the company",
    jp: "会社を（定年で）退職する",
    jpBlank: "会社を（定年で）(   )",
    jpAnswer: "退職する"
  },
  {
    wordNo: 180,
    word: "review",
    meaning: "再検討",
    sentence: "a (   ) of the tax system",
    jp: "税制の見直し",
    jpBlank: "(   )",
    jpAnswer: "税制の見直し"
  },
  {
    wordNo: 180,
    word: "review",
    meaning: "批評",
    sentence: "a (   ) of his new book",
    jp: "彼の新刊本の批評",
    jpBlank: "彼の新刊本の(   )",
    jpAnswer: "批評"
  },
  {
    wordNo: 180,
    word: "review",
    meaning: "復習",
    sentence: "do a (   ) of the last lesson",
    jp: "前の課を復習する",
    jpBlank: "前の課を(   )する",
    jpAnswer: "復習"
  }
],
181: [
  {
    wordNo: 181,
    word: "choose",
    meaning: "選ぶ",
    sentence: "(   ) what to wear to school",
    jp: "学校へ着ていく服を選ぶ",
    jpBlank: "学校へ着ていく服を(   )",
    jpAnswer: "選ぶ"
  },
  {
    wordNo: 181,
    word: "choose",
    meaning: "選ぶ",
    sentence: "(   ) between the two",
    jp: "2つから選ぶ",
    jpBlank: "2つから(   )",
    jpAnswer: "選ぶ"
  },
  {
    wordNo: 182,
    word: "Imagine",
    meaning: "想像する",
    sentence: "(   ) life without electricity.",
    jp: "電気のない生活を想像してごらん。",
    jpBlank: "電気のない生活を(   )してごらん。",
    jpAnswer: "想像"
  },
  {
    wordNo: 183,
    word: "Guess",
    meaning: "推測する",
    sentence: "(   ) what is in this bag.",
    jp: "この袋に何が入っているかを当ててごらん。",
    jpBlank: "この袋に何が入っているかを(   )。",
    jpAnswer: "当ててごらん"
  },
  {
    wordNo: 183,
    word: "guess",
    meaning: "推測",
    sentence: "This is only a (   ).",
    jp: "これは単なる推測にすぎない。",
    jpBlank: "これは単なる(   )にすぎない。",
    jpAnswer: "推測"
  },
  {
    wordNo: 184,
    word: "expecting",
    meaning: "予期する",
    sentence: "We are (   ) a typhoon.",
    jp: "私たちは台風の到来を予期している。",
    jpBlank: "私たちは台風の到来を(   )。",
    jpAnswer: "予期している"
  },
  {
    wordNo: 184,
    word: "expect",
    meaning: "期待する",
    sentence: "Don't (   ) too much of him.",
    jp: "彼にあまり期待しすぎるな。",
    jpBlank: "彼にあまり(   )しすぎるな。",
    jpAnswer: "期待"
  },
  {
    wordNo: 184,
    word: "expecting",
    meaning: "妊娠している",
    sentence: "She is (   ) (a baby).",
    jp: "彼女は妊娠している。",
    jpBlank: "彼女は(   )。",
    jpAnswer: "妊娠している"
  },
  {
    wordNo: 185,
    word: "predict",
    meaning: "予測する",
    sentence: "(   ) when cherry blossoms will start to flower",
    jp: "桜の開花時期を予測する",
    jpBlank: "桜の開花時期を(   )",
    jpAnswer: "予測する"
  },
  {
    wordNo: 186,
    word: "remember",
    meaning: "覚えている",
    sentence: "I (   ) meeting her here.",
    jp: "彼女にここで会ったことを覚えている。",
    jpBlank: "彼女にここで会ったことを(   )。",
    jpAnswer: "覚えている"
  },
  {
    wordNo: 186,
    word: "remember",
    meaning: "覚えている",
    sentence: "Did you (   ) to feed the dog?",
    jp: "イヌにエサをやるのを覚えてた？",
    jpBlank: "イヌにエサをやるのを(   )？",
    jpAnswer: "覚えてた"
  },
  {
    wordNo: 186,
    word: "Remember",
    meaning: "覚えている，忘れずに〜する",
    sentence: "(   ) me to your wife.",
    jp: "奥様によろしくお伝えください。",
    jpBlank: "奥様によろしく(   )。",
    jpAnswer: "お伝えください"
  },
  {
    wordNo: 187,
    word: "reminds",
    meaning: "思い出させる",
    sentence: "This song (   ) me of him.",
    jp: "この歌は彼のことを私に思い出させる。",
    jpBlank: "この歌は彼のことを私に(   )。",
    jpAnswer: "思い出させる"
  },
  {
    wordNo: 187,
    word: "remind",
    meaning: "思い出させる",
    sentence: "(   ) him not to be late",
    jp: "彼に遅れないように念を押す",
    jpBlank: "彼に遅れないように(   )",
    jpAnswer: "念を押す"
  },
  {
    wordNo: 188,
    word: "realized",
    meaning: "理解する，実現する",
    sentence: "Jim (   ) that he did not love her any more.",
    jp: "ジムはもう彼女のことを愛していないことに気づいた（理解した）。",
    jpBlank: "ジムはもう彼女のことを愛していないことに気づいた（(   )）。",
    jpAnswer: "理解した"
  },
  {
    wordNo: 188,
    word: "realized",
    meaning: "実現する",
    sentence: "She (   ) her dream of running her own shop.",
    jp: "彼女は自分の店を経営するという夢を実現した。",
    jpBlank: "彼女は自分の店を経営するという夢を(   )。",
    jpAnswer: "実現した"
  },
  {
    wordNo: 189,
    word: "appreciate",
    meaning: "理解する",
    sentence: "(   ) the importance of discussion",
    jp: "話し合いの重要性を理解する",
    jpBlank: "話し合いの重要性を(   )",
    jpAnswer: "理解する"
  },
  {
    wordNo: 189,
    word: "appreciate",
    meaning: "よさがわかる",
    sentence: "(   ) the delicate flavors of Japanese cuisine",
    jp: "和食の（繊細な）味がわかる",
    jpBlank: "和食の（繊細な）味が(   )",
    jpAnswer: "わかる"
  },
  {
    wordNo: 189,
    word: "appreciate",
    meaning: "理解する，よさがわかる，感謝する",
    sentence: "I'd (   ) it if you could help me.",
    jp: "助けていただければ，ありがたいのですが。",
    jpBlank: "助けていただければ，(   )のですが。",
    jpAnswer: "ありがたい"
  },
  {
    wordNo: 190,
    word: "accept",
    meaning: "受け入れる",
    sentence: "(   ) other people's opinions",
    jp: "他人の意見を受け入れる",
    jpBlank: "他人の意見を(   )",
    jpAnswer: "受け入れる"
  },
  {
    wordNo: 191,
    word: "consider",
    meaning: "考慮する",
    sentence: "(   ) all the possibilities",
    jp: "すべての可能性を考える（考慮する）",
    jpBlank: "すべての可能性を(   )（考慮する）",
    jpAnswer: "考える"
  },
  {
    wordNo: 191,
    word: "consider",
    meaning: "思いやる",
    sentence: "(   ) other people",
    jp: "人の（気持ちを）思いやる",
    jpBlank: "人の（気持ちを）(   )",
    jpAnswer: "思いやる"
  },
  {
    wordNo: 191,
    word: "consider",
    meaning: "みなす",
    sentence: "(   ) it to be meaningless",
    jp: "それは無意味だとみなす",
    jpBlank: "それは無意味だと(   )",
    jpAnswer: "みなす"
  },
  {
    wordNo: 192,
    word: "mind",
    meaning: "気にする",
    sentence: "Do you (   ) if I open the window?",
    jp: "私が窓を開けると気になりますか。",
    jpBlank: "私が窓を開けると(   )か。",
    jpAnswer: "気になります"
  },
  {
    wordNo: 192,
    word: "minds",
    meaning: "精神",
    sentence: "the (   ) of children",
    jp: "子どもの心",
    jpBlank: "(   )",
    jpAnswer: "子どもの心"
  },
  {
    wordNo: 192,
    word: "minds",
    meaning: "才能のある人",
    sentence: "Great (   ) think alike.",
    jp: "（ことわざ）賢人は同じように考える。",
    jpBlank: "（ことわざ）(   )は同じように考える。",
    jpAnswer: "賢人"
  },
  {
    wordNo: 193,
    word: "wonder",
    meaning: "〜かなと思う",
    sentence: "I (   ) where he has gone.",
    jp: "彼はどこに行ってしまったのだろうか。",
    jpBlank: "彼はどこに行ってしまったの(   )。",
    jpAnswer: "だろうか"
  },
  {
    wordNo: 193,
    word: "wonder",
    meaning: "驚く",
    sentence: "(   ) at his ability",
    jp: "彼の才能に驚く",
    jpBlank: "彼の才能に(   )",
    jpAnswer: "驚く"
  },
  {
    wordNo: 194,
    word: "seems",
    meaning: "〜のように思われる",
    sentence: "It (   ) that he knows what happened.",
    jp: "彼は起きたことを知っているようだ。",
    jpBlank: "彼は起きたことを知ってい(   )。",
    jpAnswer: "るようだ"
  },
  {
    wordNo: 195,
    word: "compare",
    meaning: "比較する",
    sentence: "(   ) city life with country life",
    jp: "都会の生活を田舎の生活と比較する",
    jpBlank: "都会の生活を田舎の生活と(   )",
    jpAnswer: "比較する"
  },
  {
    wordNo: 195,
    word: "compare",
    meaning: "たとえる",
    sentence: "(   ) life to a voyage",
    jp: "人生を航海にたとえる",
    jpBlank: "人生を航海に(   )",
    jpAnswer: "たとえる"
  },
  {
    wordNo: 195,
    word: "compare",
    meaning: "匹敵する",
    sentence: "No one can (   ) with him in academic ability.",
    jp: "学力で彼に匹敵する者はいない。",
    jpBlank: "学力で彼に(   )者はいない。",
    jpAnswer: "匹敵する"
  },
  {
    wordNo: 196,
    word: "concentrate",
    meaning: "集中する",
    sentence: "(   ) on my studies",
    jp: "勉強に集中する",
    jpBlank: "勉強に(   )",
    jpAnswer: "集中する"
  },
  {
    wordNo: 196,
    word: "concentrate",
    meaning: "集中させる",
    sentence: "(   ) your attention on your job.",
    jp: "仕事に集中しなさい。",
    jpBlank: "仕事に(   )しなさい。",
    jpAnswer: "集中"
  },
  {
    wordNo: 197,
    word: "focuses",
    meaning: "焦点を当てる",
    sentence: "This book (   ) on French culture.",
    jp: "この本はフランス文化に焦点を当てている。",
    jpBlank: "この本はフランス文化に(   )。",
    jpAnswer: "焦点を当てている"
  },
  {
    wordNo: 197,
    word: "focus",
    meaning: "焦点",
    sentence: "become the (   ) of media attention",
    jp: "マスコミの注目の的になる",
    jpBlank: "マスコミの注目の(   )になる",
    jpAnswer: "的"
  },
  {
    wordNo: 198,
    word: "allow",
    meaning: "許可する",
    sentence: "Please (   ) me to introduce myself.",
    jp: "私が自己紹介することを許可してください。",
    jpBlank: "私が自己紹介することを(   )ください。",
    jpAnswer: "許可して"
  },
  {
    wordNo: 198,
    word: "allows",
    meaning: "可能にする",
    sentence: "This machine (   ) you to measure your blood pressure.",
    jp: "この機械で血圧を測ることができます（測ることを可能にする）。",
    jpBlank: "この機械で血圧を測ること(   )（測ることを可能にする）。",
    jpAnswer: "ができます"
  },
  {
    wordNo: 199,
    word: "admitted",
    meaning: "認める",
    sentence: "Tom (   ) that he had been mistaken.",
    jp: "トムは自分が間違っていたことを認めた。",
    jpBlank: "トムは自分が間違っていたことを(   )。",
    jpAnswer: "認めた"
  },
  {
    wordNo: 199,
    word: "admitted",
    meaning: "許可する",
    sentence: "be (   ) to the university",
    jp: "大学入学を許可される。",
    jpBlank: "大学入学を(   )。",
    jpAnswer: "許可される"
  },
  {
    wordNo: 200,
    word: "ground",
    meaning: "地面",
    sentence: "deep in the (   )",
    jp: "地中深く",
    jpBlank: "(   )",
    jpAnswer: "地中深く"
  },
  {
    wordNo: 200,
    word: "grounds",
    meaning: "根拠",
    sentence: "on the (   ) that he is young",
    jp: "彼が若いという理由（根拠）で",
    jpBlank: "彼が若いという理由（(   )）で",
    jpAnswer: "根拠"
  },
  {
    wordNo: 201,
    word: "pollution",
    meaning: "汚染",
    sentence: "prevent marine (   )",
    jp: "海洋汚染を食い止める",
    jpBlank: "海洋(   )を食い止める",
    jpAnswer: "汚染"
  },
  {
    wordNo: 202,
    word: "sight",
    meaning: "光景",
    sentence: "Snow is a rare (   ) in this area.",
    jp: "雪はこの地域では珍しい光景です。",
    jpBlank: "雪はこの地域では珍しい(   )です。",
    jpAnswer: "光景"
  },
  {
    wordNo: 202,
    word: "sight",
    meaning: "視力",
    sentence: "recover my (   )",
    jp: "視力を回復する",
    jpBlank: "(   )を回復する",
    jpAnswer: "視力"
  },
  {
    wordNo: 203,
    word: "view",
    meaning: "眺め",
    sentence: "enjoy a night (   ) of Kobe",
    jp: "神戸の夜景（の景色）を楽しむ",
    jpBlank: "神戸の夜景（(   )）を楽しむ",
    jpAnswer: "の景色"
  },
  {
    wordNo: 203,
    word: "view",
    meaning: "視点",
    sentence: "look at things from a different point of (   )",
    jp: "物事を（異なる視点から）別の角度から見る",
    jpBlank: "物事を（異なる視点から）別の角(   )",
    jpAnswer: "度から見る"
  },
  {
    wordNo: 203,
    word: "viewed",
    meaning: "みなす",
    sentence: "Skiing is (   ) as the national sport of Norway.",
    jp: "スキーは，ノルウェーの国技だとみなされている。",
    jpBlank: "スキーは，ノルウェーの国技だと(   )。",
    jpAnswer: "みなされている"
  },
  {
    wordNo: 204,
    word: "landscape",
    meaning: "風景",
    sentence: "the beautiful (   ) of Scotland",
    jp: "スコットランドの美しい風景",
    jpBlank: "スコットランドの美しい(   )",
    jpAnswer: "風景"
  },
  {
    wordNo: 204,
    word: "landscape",
    meaning: "情勢",
    sentence: "the (   ) of Japan",
    jp: "日本の政治情勢",
    jpBlank: "日本の政治(   )",
    jpAnswer: "情勢"
  },
  {
    wordNo: 205,
    word: "nature",
    meaning: "自然",
    sentence: "preserve (   )",
    jp: "自然を守る",
    jpBlank: "(   )を守る",
    jpAnswer: "自然"
  },
  {
    wordNo: 205,
    word: "nature",
    meaning: "性質",
    sentence: "the true (   ) of the problem",
    jp: "その問題の本質",
    jpBlank: "その問題の(   )",
    jpAnswer: "本質"
  },
  {
    wordNo: 206,
    word: "seeds",
    meaning: "種",
    sentence: "sunflower (   )",
    jp: "ひまわりの種",
    jpBlank: "ひまわりの(   )",
    jpAnswer: "種"
  },
  {
    wordNo: 206,
    word: "seed",
    meaning: "シード選手",
    sentence: "He is top (   ) in this tournament.",
    jp: "彼はこのトーナメントで第1シードの選手だ。",
    jpBlank: "彼はこのトーナメントで第1(   )の選手だ。",
    jpAnswer: "シード"
  },
  {
    wordNo: 207,
    word: "plant",
    meaning: "植物",
    sentence: "water a (   )",
    jp: "植物に水をやる",
    jpBlank: "(   )に水をやる",
    jpAnswer: "植物"
  },
  {
    wordNo: 207,
    word: "plant",
    meaning: "工場",
    sentence: "a chemical (   )",
    jp: "化学工場",
    jpBlank: "化学(   )",
    jpAnswer: "工場"
  },
  {
    wordNo: 207,
    word: "plant",
    meaning: "植える",
    sentence: "(   ) tulips in the garden",
    jp: "庭にチューリップを植える",
    jpBlank: "庭にチューリップを(   )",
    jpAnswer: "植える"
  },
  {
    wordNo: 208,
    word: "bloomed",
    meaning: "咲く",
    sentence: "Flowers (   ) all over the field.",
    jp: "野原には一面花が咲いていた。",
    jpBlank: "野原には一面花が(   )。",
    jpAnswer: "咲いていた"
  },
  {
    wordNo: 208,
    word: "bloom",
    meaning: "開花",
    sentence: "The cherry trees are in full (   ).",
    jp: "サクラが満開だ。",
    jpBlank: "(   )だ。",
    jpAnswer: "サクラが満開"
  },
  {
    wordNo: 209,
    word: "harvest",
    meaning: "収穫",
    sentence: "the rice (   ) this year",
    jp: "今年の米の収穫",
    jpBlank: "今年の米の(   )",
    jpAnswer: "収穫"
  },
  {
    wordNo: 209,
    word: "harvested",
    meaning: "収穫する",
    sentence: "newly-(   ) rice",
    jp: "新米（新しく収穫された米）",
    jpBlank: "(   )（新しく収穫された米）",
    jpAnswer: "新米"
  },
  {
    wordNo: 209,
    word: "harvest",
    meaning: "摘出する",
    sentence: "(   ) organs",
    jp: "臓器を摘出する",
    jpBlank: "臓器を(   )",
    jpAnswer: "摘出する"
  },
  {
    wordNo: 210,
    word: "insects",
    meaning: "昆虫",
    sentence: "the chirping of (   )",
    jp: "虫（昆虫）の音",
    jpBlank: "虫（(   )）の音",
    jpAnswer: "昆虫"
  }
],
211: [
  {
    wordNo: 211,
    word: "earthquake",
    meaning: "地震",
    sentence: "There was an (   ) last week.",
    jp: "先週，地震が起きた。",
    jpBlank: "先週，(   )が起きた。",
    jpAnswer: "地震"
  },
  {
    wordNo: 212,
    word: "temperature",
    meaning: "気温",
    sentence: "The (   ) reached 40 degrees.",
    jp: "気温が40度に達した。",
    jpBlank: "(   )が40度に達した。",
    jpAnswer: "気温"
  },
  {
    wordNo: 212,
    word: "temperature",
    meaning: "体温",
    sentence: "take his (   )",
    jp: "彼の体温を測る",
    jpBlank: "彼の(   )を測る",
    jpAnswer: "体温"
  },
  {
    wordNo: 213,
    word: "degrees",
    meaning: "度",
    sentence: "freeze at zero (   )",
    jp: "0度で凍る",
    jpBlank: "0(   )で凍る",
    jpAnswer: "度"
  },
  {
    wordNo: 213,
    word: "degree",
    meaning: "程度",
    sentence: "speak French to some (   )",
    jp: "ある程度フランス語を話す",
    jpBlank: "ある(   )フランス語を話す",
    jpAnswer: "程度"
  },
  {
    wordNo: 213,
    word: "degree",
    meaning: "学位",
    sentence: "get a (   ) in engineering",
    jp: "工学の学位をとる",
    jpBlank: "工学の(   )をとる",
    jpAnswer: "学位"
  },
  {
    wordNo: 214,
    word: "flood",
    meaning: "洪水",
    sentence: "The (   ) washed the bridge away.",
    jp: "洪水で橋が流された。",
    jpBlank: "(   )で橋が流された。",
    jpAnswer: "洪水"
  },
  {
    wordNo: 214,
    word: "flooded",
    meaning: "水浸しにする",
    sentence: "The streets are (   ).",
    jp: "通りは水浸しだ（水浸しにされた）。",
    jpBlank: "通りは(   )だ（水浸しにされた）。",
    jpAnswer: "水浸し"
  },
  {
    wordNo: 215,
    word: "froze",
    meaning: "凍る",
    sentence: "The pond (   ) over.",
    jp: "池が一面凍った。",
    jpBlank: "池が一面(   )。",
    jpAnswer: "凍った"
  },
  {
    wordNo: 215,
    word: "freeze",
    meaning: "凍らせる",
    sentence: "(   ) bananas in the freezer",
    jp: "冷凍庫でバナナを凍らせる",
    jpBlank: "冷凍庫でバナナを(   )",
    jpAnswer: "凍らせる"
  },
  {
    wordNo: 216,
    word: "reflect",
    meaning: "反射する",
    sentence: "(   ) the sunlight",
    jp: "日光を反射する",
    jpBlank: "日光を(   )",
    jpAnswer: "反射する"
  },
  {
    wordNo: 216,
    word: "reflect",
    meaning: "反映する",
    sentence: "The clothes people wear (   ) the times.",
    jp: "人々の着ている服は時代を反映している。",
    jpBlank: "人々の着ている服は時代を(   )。",
    jpAnswer: "反映している"
  },
  {
    wordNo: 216,
    word: "reflect",
    meaning: "熟考する",
    sentence: "(   ) on my successes and failures",
    jp: "私の成功と失敗について振り返る（熟考する）",
    jpBlank: "私の成功と失敗について振(   )（熟考する）",
    jpAnswer: "り返る"
  },
  {
    wordNo: 217,
    word: "polite",
    meaning: "礼儀正しい",
    sentence: "a (   ) young man",
    jp: "礼儀正しい若い男",
    jpBlank: "(   )若い男",
    jpAnswer: "礼儀正しい"
  },
  {
    wordNo: 218,
    word: "rude",
    meaning: "無礼な",
    sentence: "It is (   ) to ask women their age.",
    jp: "女性に年齢を尋ねるのは失礼（無礼）です。",
    jpBlank: "女性に年齢を尋ねるのは失礼（(   )）です。",
    jpAnswer: "無礼"
  },
  {
    wordNo: 219,
    word: "lonely",
    meaning: "孤独な",
    sentence: "(   ) old people",
    jp: "孤独な老人たち",
    jpBlank: "(   )老人たち",
    jpAnswer: "孤独な"
  },
  {
    wordNo: 220,
    word: "lazy",
    meaning: "怠惰な",
    sentence: "He is (   ) at work.",
    jp: "彼は仕事中いい加減（怠惰）である。",
    jpBlank: "彼は仕事中いい加減（(   )）である。",
    jpAnswer: "怠惰"
  },
  {
    wordNo: 220,
    word: "lazy",
    meaning: "寛いだ",
    sentence: "spend (   ) days on the beach",
    jp: "浜辺でのんびりした（寛いだ）日々を過ごす",
    jpBlank: "浜辺でのんびりした（(   )）日々を過ごす",
    jpAnswer: "寛いだ"
  },
  {
    wordNo: 221,
    word: "strict",
    meaning: "厳しい",
    sentence: "a (   ) rule",
    jp: "厳しい規則",
    jpBlank: "(   )規則",
    jpAnswer: "厳しい"
  },
  {
    wordNo: 222,
    word: "Ugly",
    meaning: "醜い",
    sentence: "The (   ) Duckling",
    jp: "『醜いアヒルの子』",
    jpBlank: "『(   )アヒルの子』",
    jpAnswer: "醜い"
  },
  {
    wordNo: 223,
    word: "intelligent",
    meaning: "知的な",
    sentence: "a highly (   ) woman",
    jp: "きわめて聡明な（知的な）女性",
    jpBlank: "きわめて聡明な（(   )）女性",
    jpAnswer: "知的な"
  },
  {
    wordNo: 224,
    word: "silly",
    meaning: "ばかな",
    sentence: "Don't be (   )!",
    jp: "ばかなことを言うな！",
    jpBlank: "(   )ことを言うな！",
    jpAnswer: "ばかな"
  },
  {
    wordNo: 225,
    word: "nervous",
    meaning: "あがる",
    sentence: "get (   ) during the exam",
    jp: "試験中にあがる",
    jpBlank: "試験中に(   )",
    jpAnswer: "あがる"
  },
  {
    wordNo: 225,
    word: "nervous",
    meaning: "神経質な",
    sentence: "a (   ) child",
    jp: "臆病な（神経質な）子ども",
    jpBlank: "臆病な（(   )）子ども",
    jpAnswer: "神経質な"
  },
  {
    wordNo: 225,
    word: "nervous",
    meaning: "身体の",
    sentence: "the (   ) system",
    jp: "神経系",
    jpBlank: "(   )",
    jpAnswer: "神経系"
  },
  {
    wordNo: 226,
    word: "awake",
    meaning: "目が覚めている",
    sentence: "The noise kept me (   ) all night.",
    jp: "騒音のため一晩中目が覚めていた。",
    jpBlank: "騒音のため一晩中(   )。",
    jpAnswer: "目が覚めていた"
  },
  {
    wordNo: 227,
    word: "alone",
    meaning: "1人で",
    sentence: "She lives (   ).",
    jp: "彼女は一人暮らしだ。",
    jpBlank: "彼女は(   )だ。",
    jpAnswer: "一人暮らし"
  },
  {
    wordNo: 227,
    word: "alone",
    meaning: "〜だけ",
    sentence: "Bob (   ) went there.",
    jp: "ボブだけがそこへ行った。",
    jpBlank: "ボブ(   )がそこへ行った。",
    jpAnswer: "だけ"
  },
  {
    wordNo: 228,
    word: "attitude",
    meaning: "態度",
    sentence: "have a positive (   ) toward life",
    jp: "人生に対し前向きな姿勢（態度）でいる",
    jpBlank: "人生に対し前向きな姿勢（(   )）でいる",
    jpAnswer: "態度"
  },
  {
    wordNo: 229,
    word: "character",
    meaning: "性格",
    sentence: "Printed books have (   ).",
    jp: "活字本には味（性格）がある。",
    jpBlank: "活字本には味（(   )）がある。",
    jpAnswer: "性格"
  },
  {
    wordNo: 229,
    word: "character",
    meaning: "登場人物",
    sentence: "the main (   ) of this novel",
    jp: "この小説の主人公（主な登場人物）",
    jpBlank: "この小説の主(   )（主な登場人物）",
    jpAnswer: "人公"
  },
  {
    wordNo: 229,
    word: "characters",
    meaning: "文字",
    sentence: "Chinese (   )",
    jp: "漢字（中国の文字）",
    jpBlank: "(   )（中国の文字）",
    jpAnswer: "漢字"
  },
  {
    wordNo: 230,
    word: "characteristics",
    meaning: "特徴",
    sentence: "one of the (   ) of large cities",
    jp: "大都市の特徴の1つ",
    jpBlank: "大都市の(   )の1つ",
    jpAnswer: "特徴"
  },
  {
    wordNo: 230,
    word: "characteristic",
    meaning: "特有の",
    sentence: "his (   ) writing style",
    jp: "彼特有の文体",
    jpBlank: "彼(   )文体",
    jpAnswer: "特有の"
  },
  {
    wordNo: 231,
    word: "feature",
    meaning: "特徴",
    sentence: "Low rainfall is a (   ) of deserts.",
    jp: "少ない降水量は砂漠の特徴だ。",
    jpBlank: "少ない降水量は砂漠の(   )だ。",
    jpAnswer: "特徴"
  },
  {
    wordNo: 231,
    word: "feature",
    meaning: "特集記事",
    sentence: "a (   ) on Samoa",
    jp: "サモアに関する特集記事",
    jpBlank: "サモアに関する(   )",
    jpAnswer: "特集記事"
  },
  {
    wordNo: 231,
    word: "features",
    meaning: "特集する",
    sentence: "The exhibition (   ) paintings by Van Gogh.",
    jp: "その展覧会はヴァン・ゴッホの絵画を目玉としている（特集している）。",
    jpBlank: "その展覧会はヴァン・ゴッホの絵画を目玉としている（(   )）。",
    jpAnswer: "特集している"
  },
  {
    wordNo: 232,
    word: "details",
    meaning: "詳細",
    sentence: "check the (   ) of the report",
    jp: "その報告書の詳細を確認する",
    jpBlank: "その報告書の(   )を確認する",
    jpAnswer: "詳細"
  },
  {
    wordNo: 232,
    word: "details",
    meaning: "細部",
    sentence: "see the (   ) of the building",
    jp: "その建物の細部を見る",
    jpBlank: "その建物の(   )を見る",
    jpAnswer: "細部"
  },
  {
    wordNo: 233,
    word: "advantages",
    meaning: "利点",
    sentence: "There are (   ) and disadvantages to self-driving cars.",
    jp: "自動運転の車にはメリット（利点）とデメリットがある。",
    jpBlank: "自動運転の車にはメリット（(   )）とデメリットがある。",
    jpAnswer: "利点"
  },
  {
    wordNo: 234,
    word: "faults",
    meaning: "欠点",
    sentence: "complain about my husband's (   )",
    jp: "夫の欠点について文句を言う",
    jpBlank: "夫の(   )について文句を言う",
    jpAnswer: "欠点"
  },
  {
    wordNo: 234,
    word: "fault",
    meaning: "責任",
    sentence: "That is my (   ).",
    jp: "それは私の責任です。",
    jpBlank: "それは私の(   )です。",
    jpAnswer: "責任"
  },
  {
    wordNo: 235,
    word: "quality",
    meaning: "質",
    sentence: "improve the (   ) of life",
    jp: "生活の質を向上させる",
    jpBlank: "生活の(   )を向上させる",
    jpAnswer: "質"
  },
  {
    wordNo: 235,
    word: "qualities",
    meaning: "資質",
    sentence: "the personal (   ) necessary to be a successful salesperson",
    jp: "営業マンとして成功するのに必要な個人の資質",
    jpBlank: "営業マンとして成功するのに必要な個人の(   )",
    jpAnswer: "資質"
  },
  {
    wordNo: 236,
    word: "correct",
    meaning: "正確な",
    sentence: "Let's see if our answers are (   ).",
    jp: "答えが正しい（正確な）かどうか見てみよう。",
    jpBlank: "答えが正しい（(   )）かどうか見てみよう。",
    jpAnswer: "正確な"
  },
  {
    wordNo: 236,
    word: "correct",
    meaning: "訂正する",
    sentence: "(   ) his pronunciation",
    jp: "彼の発音を矯正する（訂正する）",
    jpBlank: "彼の発音を矯(   )（訂正する）",
    jpAnswer: "正する"
  },
  {
    wordNo: 237,
    word: "ideal",
    meaning: "理想的な",
    sentence: "an (   ) place for camping",
    jp: "キャンプにはうってつけの（理想的な）場所",
    jpBlank: "キャンプにはうってつけの（(   )）場所",
    jpAnswer: "理想的な"
  },
  {
    wordNo: 237,
    word: "ideal",
    meaning: "理想",
    sentence: "the (   ) of social equality",
    jp: "社会的平等の理想像",
    jpBlank: "社会的平等の(   )像",
    jpAnswer: "理想"
  },
  {
    wordNo: 238,
    word: "fair",
    meaning: "公正な",
    sentence: "It's not (   )!",
    jp: "それは不公平だ（公正ではない）。",
    jpBlank: "それは不公平だ（(   )）。",
    jpAnswer: "公正ではない"
  },
  {
    wordNo: 238,
    word: "fair",
    meaning: "品評会",
    sentence: "an international trade (   )",
    jp: "国際（産業）見本市",
    jpBlank: "国際（産業）(   )",
    jpAnswer: "見本市"
  },
  {
    wordNo: 239,
    word: "appropriate",
    meaning: "適切な",
    sentence: "clothes (   ) for a job interview",
    jp: "仕事の面接に適切な服",
    jpBlank: "仕事の面接に(   )服",
    jpAnswer: "適切な"
  },
  {
    wordNo: 240,
    word: "famous",
    meaning: "有名な",
    sentence: "Kyoto is (   ) for its temples.",
    jp: "京都は寺で有名だ。",
    jpBlank: "京都は寺で(   )だ。",
    jpAnswer: "有名"
  },
  {
    wordNo: 240,
    word: "famous",
    meaning: "有名な",
    sentence: "Arima is (   ) as a hot-spring resort.",
    jp: "有馬は温泉地として有名だ。",
    jpBlank: "有馬は温泉地として(   )だ。",
    jpAnswer: "有名"
  }
],
241: [
  {
    wordNo: 241,
    word: "elementary",
    meaning: "初歩的な",
    sentence: "when I was in (   ) school",
    jp: "初等教育の学校にいたとき",
    jpBlank: "(   )の学校にいたとき",
    jpAnswer: "初等教育"
  },
  {
    wordNo: 242,
    word: "major",
    meaning: "主要な",
    sentence: "a (   ) cause of global warming",
    jp: "地球温暖化の主要な原因",
    jpBlank: "地球温暖化の(   )原因",
    jpAnswer: "主要な"
  },
  {
    wordNo: 242,
    word: "major",
    meaning: "専攻する",
    sentence: "I (   ) in botany",
    jp: "植物学を専攻する",
    jpBlank: "植物学を(   )",
    jpAnswer: "専攻する"
  },
  {
    wordNo: 242,
    word: "major",
    meaning: "専攻",
    sentence: "What is your (   )?",
    jp: "専攻は何ですか。",
    jpBlank: "(   )は何ですか。",
    jpAnswer: "専攻"
  },
  {
    wordNo: 243,
    word: "matter",
    meaning: "重要である",
    sentence: "It does not (   ) whether he succeeds or not.",
    jp: "彼が成功するかどうかは重要ではない。",
    jpBlank: "彼が成功するかどうかは(   )。",
    jpAnswer: "重要ではない"
  },
  {
    wordNo: 243,
    word: "matter",
    meaning: "物",
    sentence: "waste (   )",
    jp: "廃棄物",
    jpBlank: "廃棄(   )",
    jpAnswer: "物"
  },
  {
    wordNo: 243,
    word: "matters",
    meaning: "事情",
    sentence: "To make (   ) worse, it began to snow.",
    jp: "さらに悪いこと（事情）には，雪が降り始めた。",
    jpBlank: "さらに悪いこと（(   )）には，雪が降り始めた。",
    jpAnswer: "事情"
  },
  {
    wordNo: 244,
    word: "bright",
    meaning: "明るい",
    sentence: "The moon is (   ) tonight.",
    jp: "今夜は月が明るい。",
    jpBlank: "今夜は月が(   )。",
    jpAnswer: "明るい"
  },
  {
    wordNo: 244,
    word: "bright",
    meaning: "賢い",
    sentence: "a (   ) child",
    jp: "聡明な（賢い）子ども",
    jpBlank: "聡明な（(   )）子ども",
    jpAnswer: "賢い"
  },
  {
    wordNo: 245,
    word: "brilliant",
    meaning: "まばゆい",
    sentence: "swim in the (   ) sunshine",
    jp: "まばゆい太陽光の下で泳ぐ",
    jpBlank: "(   )太陽光の下で泳ぐ",
    jpAnswer: "まばゆい"
  },
  {
    wordNo: 245,
    word: "brilliant",
    meaning: "すばらしい",
    sentence: "a (   ) idea",
    jp: "すばらしい考え",
    jpBlank: "(   )考え",
    jpAnswer: "すばらしい"
  },
  {
    wordNo: 246,
    word: "lively",
    meaning: "生き生きとした",
    sentence: "have a (   ) conversation",
    jp: "生き生きとした会話をする",
    jpBlank: "(   )会話をする",
    jpAnswer: "生き生きとした"
  },
  {
    wordNo: 247,
    word: "comfortable",
    meaning: "快適な",
    sentence: "a (   ) bed",
    jp: "快適なベッド",
    jpBlank: "(   )ベッド",
    jpAnswer: "快適な"
  },
  {
    wordNo: 247,
    word: "comfortable",
    meaning: "心地よい",
    sentence: "I feel (   ) in that café.",
    jp: "あのカフェは居心地がよい（心地よく感じる）。",
    jpBlank: "あのカフェは(   )（心地よく感じる）。",
    jpAnswer: "居心地がよい"
  },
  {
    wordNo: 248,
    word: "pleasant",
    meaning: "楽しい",
    sentence: "I find it (   ) to talk with her.",
    jp: "彼女との話は楽しいと感じる。",
    jpBlank: "彼女との話は(   )と感じる。",
    jpAnswer: "楽しい"
  },
  {
    wordNo: 249,
    word: "convenient",
    meaning: "便利な",
    sentence: "My house is (   ) to the station.",
    jp: "私の家は駅から近くて便利だ。",
    jpBlank: "私の家は駅から近くて(   )だ。",
    jpAnswer: "便利"
  },
  {
    wordNo: 249,
    word: "convenient",
    meaning: "都合がよい",
    sentence: "Call me when it is (   ) for you.",
    jp: "都合のよいときに電話してください。",
    jpBlank: "(   )ときに電話してください。",
    jpAnswer: "都合のよい"
  },
  {
    wordNo: 250,
    word: "false",
    meaning: "誤った",
    sentence: "(   ) information",
    jp: "誤った情報",
    jpBlank: "(   )情報",
    jpAnswer: "誤った"
  },
  {
    wordNo: 250,
    word: "false",
    meaning: "偽の",
    sentence: "give a (   ) name",
    jp: "偽名（偽の名前）を使う",
    jpBlank: "偽名（(   )）を使う",
    jpAnswer: "偽の名前"
  },
  {
    wordNo: 251,
    word: "terrible",
    meaning: "ひどい",
    sentence: "I have a (   ) sense of direction.",
    jp: "私はひどい方向音痴だ。",
    jpBlank: "私は(   )方向音痴だ。",
    jpAnswer: "ひどい"
  },
  {
    wordNo: 251,
    word: "terrible",
    meaning: "苦手で",
    sentence: "I am (   ) at remembering people's names.",
    jp: "人の名前を覚えるのが苦手だ。",
    jpBlank: "人の名前を覚えるのが(   )だ。",
    jpAnswer: "苦手"
  },
  {
    wordNo: 252,
    word: "awful",
    meaning: "ひどい",
    sentence: "an (   ) smell of cat urine",
    jp: "ネコのひどい（おしっこの）臭い",
    jpBlank: "ネコの(   )（おしっこの）臭い",
    jpAnswer: "ひどい"
  },
  {
    wordNo: 253,
    word: "thin",
    meaning: "薄い",
    sentence: "a (   ) jacket",
    jp: "薄い上着",
    jpBlank: "(   )上着",
    jpAnswer: "薄い"
  },
  {
    wordNo: 253,
    word: "thin",
    meaning: "やせた",
    sentence: "Although she eats a lot, she is very (   ).",
    jp: "彼女はたくさん食べるが，とてもやせている。",
    jpBlank: "彼女はたくさん食べるが，とても(   )。",
    jpAnswer: "やせている"
  },
  {
    wordNo: 253,
    word: "thin",
    meaning: "薄い",
    sentence: "His hair is getting (   ) on top.",
    jp: "彼の頭のてっぺんが薄くなってきた。",
    jpBlank: "彼の頭のてっぺんが(   )なってきた。",
    jpAnswer: "薄く"
  },
  {
    wordNo: 254,
    word: "tight",
    meaning: "きつい",
    sentence: "(   ) jeans",
    jp: "きついジーンズ",
    jpBlank: "(   )ジーンズ",
    jpAnswer: "きつい"
  },
  {
    wordNo: 254,
    word: "tight",
    meaning: "厳しい",
    sentence: "(   ) control on immigration",
    jp: "移民に関する厳しい管理",
    jpBlank: "移民に関する(   )管理",
    jpAnswer: "厳しい"
  },
  {
    wordNo: 255,
    word: "loose",
    meaning: "ゆるい",
    sentence: "wear (   ) clothes",
    jp: "ダボっとした（ゆるい）服を着ている",
    jpBlank: "ダボっとした（(   )）服を着ている",
    jpAnswer: "ゆるい"
  },
  {
    wordNo: 255,
    word: "loose",
    meaning: "自由にして",
    sentence: "let my dog (   ) on the beach",
    jp: "浜辺でイヌを自由にしてやる",
    jpBlank: "浜辺でイヌを(   )やる",
    jpAnswer: "自由にして"
  },
  {
    wordNo: 256,
    word: "raw",
    meaning: "生の",
    sentence: "(   ) materials",
    jp: "原料（生の材料）",
    jpBlank: "(   )（生の材料）",
    jpAnswer: "原料"
  },
  {
    wordNo: 256,
    word: "raw",
    meaning: "生魚",
    sentence: "(   ) fish",
    jp: "生魚",
    jpBlank: "(   )",
    jpAnswer: "生魚"
  },
  {
    wordNo: 257,
    word: "empty",
    meaning: "空の",
    sentence: "an (   ) bottle",
    jp: "空瓶",
    jpBlank: "(   )",
    jpAnswer: "空瓶"
  },
  {
    wordNo: 257,
    word: "empty",
    meaning: "空にする",
    sentence: "(   ) his glass in one gulp",
    jp: "一気に（一口で）グラスを空にする",
    jpBlank: "一気に（一口で）グラスを(   )",
    jpAnswer: "空にする"
  },
  {
    wordNo: 258,
    word: "smooth",
    meaning: "滑らかな",
    sentence: "This soap makes your skin very (   ).",
    jp: "この石けんでお肌はとてもツルツル（滑らか）になります。",
    jpBlank: "この石けんでお肌はとてもツルツル（(   )）になります。",
    jpAnswer: "滑らか"
  },
  {
    wordNo: 258,
    word: "smooth",
    meaning: "順調な",
    sentence: "the (   ) running of the company",
    jp: "会社の順調な運営",
    jpBlank: "会社の(   )運営",
    jpAnswer: "順調な"
  },
  {
    wordNo: 258,
    word: "smooth",
    meaning: "なでつける",
    sentence: "(   ) back my hair",
    jp: "髪の毛をなでつける",
    jpBlank: "髪の毛を(   )",
    jpAnswer: "なでつける"
  },
  {
    wordNo: 259,
    word: "direct",
    meaning: "直接的な",
    sentence: "a (   ) flight to Paris",
    jp: "パリへの直行便（直接的なフライト）",
    jpBlank: "パリへの(   )便（直接的なフライト）",
    jpAnswer: "直行"
  },
  {
    wordNo: 259,
    word: "direct",
    meaning: "演出する",
    sentence: "(   ) the play",
    jp: "その劇を演出する",
    jpBlank: "その劇を(   )",
    jpAnswer: "演出する"
  },
  {
    wordNo: 259,
    word: "direct",
    meaning: "向ける",
    sentence: "(   ) their attention to this problem",
    jp: "この問題に彼らの注意を向ける",
    jpBlank: "この問題に彼らの注意を(   )",
    jpAnswer: "向ける"
  },
  {
    wordNo: 259,
    word: "direct",
    meaning: "教える",
    sentence: "(   ) her to the airport",
    jp: "彼女に空港への道を教える",
    jpBlank: "彼女に空港への道を(   )",
    jpAnswer: "教える"
  },
  {
    wordNo: 260,
    word: "familiar",
    meaning: "よく知っている",
    sentence: "I am very (   ) with this town.",
    jp: "私はこの街をよく知っている。",
    jpBlank: "私はこの街を(   )。",
    jpAnswer: "よく知っている"
  },
  {
    wordNo: 260,
    word: "familiar",
    meaning: "よく知られている",
    sentence: "Shakespeare is (   ) to people all over the world.",
    jp: "シェイクスピアは世界中の人々に（よく知られている）親しまれている。",
    jpBlank: "シェイクスピアは世界中の人々に（よく知られて(   )）親しまれている。",
    jpAnswer: "いる"
  },
  {
    wordNo: 261,
    word: "similar",
    meaning: "似た",
    sentence: "She is (   ) to her mother in appearance.",
    jp: "彼女は見た目が母親に似ている。",
    jpBlank: "彼女は見た目が母親に(   )。",
    jpAnswer: "似ている"
  },
  {
    wordNo: 262,
    word: "differ",
    meaning: "異なる",
    sentence: "His tastes (   ) from mine.",
    jp: "彼の趣味（好み）は私のと異なる。",
    jpBlank: "彼の趣味（好み）は私のと(   )。",
    jpAnswer: "異なる"
  },
  {
    wordNo: 263,
    word: "varies",
    meaning: "さまざまだ",
    sentence: "The way people greet each other (   ) from country to country.",
    jp: "挨拶の仕方は国によってさまざまだ。",
    jpBlank: "挨拶の仕方は国によって(   )。",
    jpAnswer: "さまざまだ"
  },
  {
    wordNo: 264,
    word: "specific",
    meaning: "特定の",
    sentence: "a (   ) age group",
    jp: "ある特定の年齢のグループ",
    jpBlank: "ある(   )年齢のグループ",
    jpAnswer: "特定の"
  },
  {
    wordNo: 264,
    word: "specific",
    meaning: "明確な",
    sentence: "(   ) instructions",
    jp: "明確な指示",
    jpBlank: "(   )指示",
    jpAnswer: "明確な"
  },
  {
    wordNo: 265,
    word: "common",
    meaning: "普及した",
    sentence: "E-books are becoming (   ).",
    jp: "電子書籍は普及しつつある。",
    jpBlank: "電子書籍は(   )しつつある。",
    jpAnswer: "普及"
  },
  {
    wordNo: 265,
    word: "common",
    meaning: "共通の",
    sentence: "a (   ) ancestor",
    jp: "共通の祖先",
    jpBlank: "(   )祖先",
    jpAnswer: "共通の"
  },
  {
    wordNo: 266,
    word: "unusual",
    meaning: "珍しい",
    sentence: "These days it is not (   ) for men to wear makeup.",
    jp: "最近は男性が化粧するのも珍しくない。",
    jpBlank: "最近は男性が化粧するのも(   )。",
    jpAnswer: "珍しくない"
  },
  {
    wordNo: 267,
    word: "add",
    meaning: "加える",
    sentence: "(   ) some milk to the coffee",
    jp: "コーヒーにミルクを加える",
    jpBlank: "コーヒーにミルクを(   )",
    jpAnswer: "加える"
  },
  {
    wordNo: 267,
    word: "added",
    meaning: "増やす",
    sentence: "His chilling words (   ) to her fear.",
    jp: "彼のぞっとするような言葉で彼女の恐怖は増した。",
    jpBlank: "彼のぞっとするような言葉で彼女の恐怖は(   )。",
    jpAnswer: "増した"
  },
  {
    wordNo: 268,
    word: "increase",
    meaning: "増える",
    sentence: "(   ) by 30 percent",
    jp: "30％増える",
    jpBlank: "30％(   )",
    jpAnswer: "増える"
  },
  {
    wordNo: 268,
    word: "increase",
    meaning: "増やす",
    sentence: "(   ) my vocabulary",
    jp: "語彙を増やす",
    jpBlank: "語彙を(   )",
    jpAnswer: "増やす"
  },
  {
    wordNo: 268,
    word: "increase",
    meaning: "増加",
    sentence: "an (   ) in land prices",
    jp: "地価の上昇（増加）",
    jpBlank: "地価の(   )（増加）",
    jpAnswer: "上昇"
  },
  {
    wordNo: 269,
    word: "reduce",
    meaning: "減らす",
    sentence: "(   ) the amount of garbage",
    jp: "ゴミの量を減らす",
    jpBlank: "ゴミの量を(   )",
    jpAnswer: "減らす"
  },
  {
    wordNo: 269,
    word: "reduced",
    meaning: "陥る",
    sentence: "be (   ) to poverty",
    jp: "貧困に陥る。",
    jpBlank: "貧困に(   )。",
    jpAnswer: "陥る"
  },
  {
    wordNo: 270,
    word: "divide",
    meaning: "分割する",
    sentence: "(   ) the stew into small portions",
    jp: "シチューを小分けにする（分割する）",
    jpBlank: "シチューを小(   )（分割する）",
    jpAnswer: "分けにする"
  },
  {
    wordNo: 270,
    word: "divided",
    meaning: "割る",
    sentence: "Eight (   ) by four is two.",
    jp: "8 ÷ 4 = 2",
    jpBlank: "8 (   ) 4 = 2",
    jpAnswer: "÷"
  }
],
271: [
  {
    wordNo: 271,
    word: "count",
    meaning: "数える",
    sentence: "(   ) the money",
    jp: "お金を数える",
    jpBlank: "お金を(   )",
    jpAnswer: "数える"
  },
  {
    wordNo: 271,
    word: "count",
    meaning: "重要である",
    sentence: "First impressions really (   ).",
    jp: "第一印象は本当に重要だ。",
    jpBlank: "第一印象は本当に(   )だ。",
    jpAnswer: "重要"
  },
  {
    wordNo: 271,
    word: "counting",
    meaning: "当てにする",
    sentence: "I'm (   ) on you.",
    jp: "君を当てにしているよ。",
    jpBlank: "君を(   )しているよ。",
    jpAnswer: "当てに"
  },
  {
    wordNo: 272,
    word: "weigh",
    meaning: "重さがある",
    sentence: "(   ) 40 kilograms",
    jp: "40キロの重さだ",
    jpBlank: "40(   )",
    jpAnswer: "キロの重さだ"
  },
  {
    wordNo: 272,
    word: "weigh",
    meaning: "体重を計る",
    sentence: "(   ) myself on the scale",
    jp: "体重計で体重を計る",
    jpBlank: "体重計で(   )",
    jpAnswer: "体重を計る"
  },
  {
    wordNo: 272,
    word: "weigh",
    meaning: "検討する",
    sentence: "(   ) up the benefits of the plan against the costs",
    jp: "費用に照らしてその計画の利点を検討する",
    jpBlank: "費用に照らしてその計画の利点を(   )",
    jpAnswer: "検討する"
  },
  {
    wordNo: 273,
    word: "quarter",
    meaning: "4分の1",
    sentence: "a (   ) to ten",
    jp: "10時15分前（10時への4分の1）",
    jpBlank: "10時15(   )（10時への4分の1）",
    jpAnswer: "分前"
  },
  {
    wordNo: 273,
    word: "quarter",
    meaning: "地域",
    sentence: "a student (   )",
    jp: "学生街（地域）",
    jpBlank: "(   )（地域）",
    jpAnswer: "学生街"
  },
  {
    wordNo: 274,
    word: "lot",
    meaning: "多くの〜",
    sentence: "a (   ) of dolphins",
    jp: "多くのイルカ",
    jpBlank: "(   )",
    jpAnswer: "多くのイルカ"
  },
  {
    wordNo: 274,
    word: "lot",
    meaning: "とても",
    sentence: "He has changed a (   ).",
    jp: "彼はとても変わった。",
    jpBlank: "彼は(   )変わった。",
    jpAnswer: "とても"
  },
  {
    wordNo: 274,
    word: "lot",
    meaning: "状況",
    sentence: "work hard to improve my (   )",
    jp: "私の置かれた状況を改善する努力をする",
    jpBlank: "私の置かれた(   )を改善する努力をする",
    jpAnswer: "状況"
  },
  {
    wordNo: 274,
    word: "lot",
    meaning: "駐車場",
    sentence: "a parking (   )",
    jp: "駐車場",
    jpBlank: "(   )",
    jpAnswer: "駐車場"
  },
  {
    wordNo: 275,
    word: "pile",
    meaning: "山",
    sentence: "a (   ) of ironed shirts",
    jp: "アイロンをかけたシャツの山",
    jpBlank: "アイロンをかけたシャツの(   )",
    jpAnswer: "山"
  },
  {
    wordNo: 275,
    word: "piles",
    meaning: "多量の仕事",
    sentence: "(   ) of work",
    jp: "山のような（多量の）仕事",
    jpBlank: "山のような（(   )）仕事",
    jpAnswer: "多量の"
  },
  {
    wordNo: 275,
    word: "pile",
    meaning: "盛る",
    sentence: "(   ) spaghetti onto her plate",
    jp: "彼女の皿にスパゲッティを盛る",
    jpBlank: "彼女の皿にスパゲッティを(   )",
    jpAnswer: "盛る"
  },
  {
    wordNo: 276,
    word: "rate",
    meaning: "割合",
    sentence: "the declining birth (   )",
    jp: "少子化（出生の割合の低下）",
    jpBlank: "(   )（出生の割合の低下）",
    jpAnswer: "少子化"
  },
  {
    wordNo: 276,
    word: "rates",
    meaning: "料金",
    sentence: "Our hotel offers special (   ) for children.",
    jp: "私たちのホテルではお子様には特別料金を提供しています。",
    jpBlank: "私たちのホテルではお子様には特別(   )を提供しています。",
    jpAnswer: "料金"
  },
  {
    wordNo: 276,
    word: "rate",
    meaning: "評価する",
    sentence: "(   ) him as a good poet",
    jp: "彼を良い詩人だと評価する",
    jpBlank: "彼を良い詩人だと(   )",
    jpAnswer: "評価する"
  },
  {
    wordNo: 277,
    word: "figures",
    meaning: "数字",
    sentence: "memorize a list of (   )",
    jp: "数字の一覧を暗記する",
    jpBlank: "(   )の一覧を暗記する",
    jpAnswer: "数字"
  },
  {
    wordNo: 277,
    word: "figure",
    meaning: "人物",
    sentence: "a political (   )",
    jp: "政治家（政治的人物）",
    jpBlank: "(   )（政治的人物）",
    jpAnswer: "政治家"
  },
  {
    wordNo: 277,
    word: "figure",
    meaning: "スタイル",
    sentence: "have a nice (   )",
    jp: "スタイルがよい",
    jpBlank: "(   )がよい",
    jpAnswer: "スタイル"
  },
  {
    wordNo: 277,
    word: "Fig.",
    meaning: "図",
    sentence: "See (   ) 1.",
    jp: "図1を見なさい。",
    jpBlank: "(   )1を見なさい。",
    jpAnswer: "図"
  },
  {
    wordNo: 277,
    word: "figures",
    meaning: "有名だ",
    sentence: "Her name (   ) in history.",
    jp: "彼女の名前は歴史上有名だ。",
    jpBlank: "彼女の名前は歴史上(   )。",
    jpAnswer: "有名だ"
  },
  {
    wordNo: 278,
    word: "lack",
    meaning: "不足",
    sentence: "I am tired due to (   ) of sleep.",
    jp: "私は睡眠不足（の不足）のため疲れている。",
    jpBlank: "私は睡眠(   )（の不足）のため疲れている。",
    jpAnswer: "不足"
  },
  {
    wordNo: 278,
    word: "lacks",
    meaning: "欠いている",
    sentence: "He (   ) confidence.",
    jp: "彼は自信がない（を欠いている）。",
    jpBlank: "彼は自信がない（(   )）。",
    jpAnswer: "を欠いている"
  },
  {
    wordNo: 279,
    word: "extra",
    meaning: "追加の",
    sentence: "an (   ) charge",
    jp: "追加料金（追加の料金）",
    jpBlank: "(   )料金（追加の料金）",
    jpAnswer: "追加"
  },
  {
    wordNo: 279,
    word: "extra",
    meaning: "余分",
    sentence: "pay a little (   )",
    jp: "少し余分に払う",
    jpBlank: "少し(   )に払う",
    jpAnswer: "余分"
  },
  {
    wordNo: 280,
    word: "ready",
    meaning: "用意ができている",
    sentence: "I'm not (   ) yet.",
    jp: "まだ準備（用意）ができていません。",
    jpBlank: "まだ準備（(   )）ができていません。",
    jpAnswer: "用意"
  },
  {
    wordNo: 280,
    word: "ready",
    meaning: "進んで〜する",
    sentence: "be (   ) to help us",
    jp: "進んで私たちを助けてくれる",
    jpBlank: "(   )私たちを助けてくれる",
    jpAnswer: "進んで"
  },
  {
    wordNo: 281,
    word: "prepare",
    meaning: "準備をする",
    sentence: "(   ) a meal",
    jp: "食事の準備をする",
    jpBlank: "食事の(   )",
    jpAnswer: "準備をする"
  },
  {
    wordNo: 281,
    word: "prepare",
    meaning: "備える",
    sentence: "(   ) for a powerful typhoon",
    jp: "大型の台風に備える",
    jpBlank: "大型の台風に(   )",
    jpAnswer: "備える"
  },
  {
    wordNo: 281,
    word: "prepared",
    meaning: "準備ができて",
    sentence: "I am (   ) to accept your advice.",
    jp: "あなたの助言を（進んで）受け入れる準備ができています。",
    jpBlank: "あなたの助言を（進んで）受け入れる(   )います。",
    jpAnswer: "準備ができて"
  },
  {
    wordNo: 282,
    word: "adjust",
    meaning: "慣れる",
    sentence: "(   ) to a new school life",
    jp: "新しい学校生活に慣れる",
    jpBlank: "新しい学校生活に(   )",
    jpAnswer: "慣れる"
  },
  {
    wordNo: 282,
    word: "adjust",
    meaning: "調整する",
    sentence: "(   ) the temperature on the air conditioner",
    jp: "エアコンの温度を調整する",
    jpBlank: "エアコンの温度を(   )",
    jpAnswer: "調整する"
  },
  {
    wordNo: 283,
    word: "applies",
    meaning: "当てはまる",
    sentence: "That rule (   ) to students.",
    jp: "その規則は学生に適用される（当てはまる）。",
    jpBlank: "その規則は学生に適用される（(   )）。",
    jpAnswer: "当てはまる"
  },
  {
    wordNo: 283,
    word: "apply",
    meaning: "申し込む",
    sentence: "(   ) for a passport",
    jp: "パスポートを申請する（申し込む）",
    jpBlank: "パスポートを(   )（申し込む）",
    jpAnswer: "申請する"
  },
  {
    wordNo: 283,
    word: "apply",
    meaning: "応用する",
    sentence: "(   ) the technology to a wide range of fields",
    jp: "さまざまな分野にその技術を応用する",
    jpBlank: "さまざまな分野にその技術を(   )",
    jpAnswer: "応用する"
  },
  {
    wordNo: 283,
    word: "apply",
    meaning: "塗る",
    sentence: "(   ) enough sunscreen to my face",
    jp: "顔に十分な日焼け止めクリームを塗る",
    jpBlank: "顔に十分な日焼け止めクリームを(   )",
    jpAnswer: "塗る"
  },
  {
    wordNo: 284,
    word: "suits",
    meaning: "好都合だ",
    sentence: "What time (   ) you best?",
    jp: "何時があなたにとって（好都合）一番都合がいいですか。",
    jpBlank: "何時があなたにとって（(   )）一番都合がいいですか。",
    jpAnswer: "好都合"
  },
  {
    wordNo: 284,
    word: "suits",
    meaning: "似合う",
    sentence: "That tie (   ) you.",
    jp: "そのネクタイは君に似合う。",
    jpBlank: "そのネクタイは君に(   )。",
    jpAnswer: "似合う"
  },
  {
    wordNo: 284,
    word: "suit",
    meaning: "告訴",
    sentence: "file a (   ) against her",
    jp: "彼女を告訴する",
    jpBlank: "彼女を(   )する",
    jpAnswer: "告訴"
  },
  {
    wordNo: 284,
    word: "suit",
    meaning: "スーツ",
    sentence: "a three-piece (   )",
    jp: "スリーピースのスーツ",
    jpBlank: "スリーピースの(   )",
    jpAnswer: "スーツ"
  },
  {
    wordNo: 285,
    word: "cases",
    meaning: "場合",
    sentence: "In some (   ), honesty does not pay.",
    jp: "正直が報われない場合もある。",
    jpBlank: "正直が報われない(   )もある。",
    jpAnswer: "場合"
  },
  {
    wordNo: 285,
    word: "case",
    meaning: "事実",
    sentence: "This is the (   ) with humans.",
    jp: "これは人間にも当てはまる（事実である）。",
    jpBlank: "これは人間にも当てはまる（(   )）。",
    jpAnswer: "事実である"
  },
  {
    wordNo: 285,
    word: "case",
    meaning: "事件",
    sentence: "a murder (   )",
    jp: "殺人事件",
    jpBlank: "殺人(   )",
    jpAnswer: "事件"
  },
  {
    wordNo: 285,
    word: "cases",
    meaning: "症例",
    sentence: "new (   ) of ebola",
    jp: "エボラ出血熱の新たな症例",
    jpBlank: "エボラ出血熱の新たな(   )",
    jpAnswer: "症例"
  },
  {
    wordNo: 285,
    word: "case",
    meaning: "主張",
    sentence: "make a (   ) before the judge",
    jp: "裁判官の前で自分の分（主張）を述べる",
    jpBlank: "裁判官の前で自分の分（(   )）を述べる",
    jpAnswer: "主張"
  },
  {
    wordNo: 286,
    word: "scene",
    meaning: "場面",
    sentence: "a love (   )",
    jp: "ラブシーン（場面）",
    jpBlank: "(   )（場面）",
    jpAnswer: "ラブシーン"
  },
  {
    wordNo: 286,
    word: "scene",
    meaning: "現場",
    sentence: "Police cars rushed to the (   ).",
    jp: "パトカーが現場に急行した。",
    jpBlank: "パトカーが(   )に急行した。",
    jpAnswer: "現場"
  },
  {
    wordNo: 286,
    word: "scene",
    meaning: "業界",
    sentence: "the American music (   )",
    jp: "アメリカの音楽業界",
    jpBlank: "アメリカの音楽(   )",
    jpAnswer: "業界"
  },
  {
    wordNo: 287,
    word: "chance",
    meaning: "機会",
    sentence: "a (   ) to play the lead",
    jp: "主役を演じる機会",
    jpBlank: "主役を演じる(   )",
    jpAnswer: "機会"
  },
  {
    wordNo: 287,
    word: "chance",
    meaning: "可能性",
    sentence: "There is little (   ) of his winning.",
    jp: "彼が勝つ可能性はほとんどない。",
    jpBlank: "彼が勝つ(   )はほとんどない。",
    jpAnswer: "可能性"
  },
  {
    wordNo: 288,
    word: "opportunity",
    meaning: "機会",
    sentence: "have a golden (   ) to speak English",
    jp: "英語を話す絶好の機会を持つ",
    jpBlank: "英語を話す絶好の(   )を持つ",
    jpAnswer: "機会"
  },
  {
    wordNo: 289,
    word: "experience",
    meaning: "経験",
    sentence: "learn from (   )",
    jp: "経験から学ぶ",
    jpBlank: "(   )から学ぶ",
    jpAnswer: "経験"
  },
  {
    wordNo: 289,
    word: "experience",
    meaning: "経験",
    sentence: "the bitter (   ) of losing",
    jp: "初戦敗退という苦い経験",
    jpBlank: "初戦敗退という苦い(   )",
    jpAnswer: "経験"
  },
  {
    wordNo: 289,
    word: "experience",
    meaning: "経験する",
    sentence: "(   ) many hardships",
    jp: "多くの困難を経験する",
    jpBlank: "多くの困難を(   )",
    jpAnswer: "経験する"
  },
  {
    wordNo: 290,
    word: "time",
    meaning: "時間",
    sentence: "If you have (   ), help me.",
    jp: "時間があれば手伝ってよ。",
    jpBlank: "(   )があれば手伝ってよ。",
    jpAnswer: "時間"
  },
  {
    wordNo: 290,
    word: "times",
    meaning: "回",
    sentence: "change jobs many (   )",
    jp: "職を何回も変える",
    jpBlank: "職を何(   )も変える",
    jpAnswer: "回"
  },
  {
    wordNo: 290,
    word: "times",
    meaning: "倍",
    sentence: "This one is three (   ) as large as that one.",
    jp: "これはあれの3倍の大きさだ。",
    jpBlank: "これはあれの3(   )の大きさだ。",
    jpAnswer: "倍"
  },
  {
    wordNo: 290,
    word: "times",
    meaning: "時代",
    sentence: "keep up with the (   )",
    jp: "時代についていく",
    jpBlank: "(   )についていく",
    jpAnswer: "時代"
  },
  {
    wordNo: 290,
    word: "time",
    meaning: "次",
    sentence: "the next (   ) you come here",
    jp: "あなたが次に来るとき",
    jpBlank: "あなたが(   )に来るとき",
    jpAnswer: "次"
  }
],
291: [
  {
    wordNo: 291,
    word: "time",
    meaning: "期間",
    sentence: "wait for a long (   )",
    jp: "長時間待つ",
    jpBlank: "(   )",
    jpAnswer: "長時間待つ"
  },
  {
    wordNo: 291,
    word: "time",
    meaning: "時々",
    sentence: "from (   ) to time",
    jp: "時々",
    jpBlank: "(   )",
    jpAnswer: "時々"
  },
  {
    wordNo: 291,
    word: "time",
    meaning: "ずっと",
    sentence: "all the (   )",
    jp: "ずっと",
    jpBlank: "(   )",
    jpAnswer: "ずっと"
  },
  {
    wordNo: 291,
    word: "time",
    meaning: "やがて",
    sentence: "in (   )",
    jp: "やがて",
    jpBlank: "(   )",
    jpAnswer: "やがて"
  },
  {
    wordNo: 291,
    word: "time",
    meaning: "時間通りに",
    sentence: "on (   )",
    jp: "時間通りに",
    jpBlank: "(   )",
    jpAnswer: "時間通りに"
  },
  {
    wordNo: 291,
    word: "time",
    meaning: "時間を作る",
    sentence: "make (   ) to do",
    jp: "時間を作る",
    jpBlank: "(   )",
    jpAnswer: "時間を作る"
  },
  {
    wordNo: 291,
    word: "time",
    meaning: "ゆっくりやる",
    sentence: "take one's (   )",
    jp: "ゆっくりやる",
    jpBlank: "(   )",
    jpAnswer: "ゆっくりやる"
  },
  {
    wordNo: 291,
    word: "time",
    meaning: "1回に1個",
    sentence: "one at a (   )",
    jp: "1回に1個",
    jpBlank: "(   )",
    jpAnswer: "1回に1個"
  },
  {
    wordNo: 291,
    word: "times",
    meaning: "2倍の",
    sentence: "twice as (   )",
    jp: "2倍の",
    jpBlank: "(   )",
    jpAnswer: "2倍の"
  },
  {
    wordNo: 292,
    word: "minutes'",
    meaning: "分",
    sentence: "The station is ten (   ) walk from here.",
    jp: "駅はここから歩いて10分です。",
    jpBlank: "駅はここから歩いて10(   )です。",
    jpAnswer: "分"
  },
  {
    wordNo: 292,
    word: "minute",
    meaning: "ちょっと",
    sentence: "Wait a (   ).",
    jp: "ちょっと待ってください。",
    jpBlank: "(   )待ってください。",
    jpAnswer: "ちょっと"
  },
  {
    wordNo: 292,
    word: "minutes",
    meaning: "議事録",
    sentence: "take the (   ) of the meeting",
    jp: "会議の議事録を取る",
    jpBlank: "会議の(   )を取る",
    jpAnswer: "議事録"
  },
  {
    wordNo: 292,
    word: "minute",
    meaning: "小さな",
    sentence: "a (   ) fraction",
    jp: "ごく小さな破片",
    jpBlank: "ごく(   )破片",
    jpAnswer: "小さな"
  },
  {
    wordNo: 292,
    word: "minute",
    meaning: "瞬間に",
    sentence: "the (   ) he came in",
    jp: "彼が入ってきた瞬間に",
    jpBlank: "彼が入ってきた(   )",
    jpAnswer: "瞬間に"
  },
  {
    wordNo: 293,
    word: "age",
    meaning: "中年",
    sentence: "a man past middle (   )",
    jp: "中年を過ぎた男性",
    jpBlank: "(   )を過ぎた男性",
    jpAnswer: "中年"
  },
  {
    wordNo: 293,
    word: "Ages",
    meaning: "中世",
    sentence: "in the Middle (   )",
    jp: "中世において",
    jpBlank: "(   )において",
    jpAnswer: "中世"
  },
  {
    wordNo: 293,
    word: "ages",
    meaning: "久しぶり",
    sentence: "It's been (   ) since I saw you last.",
    jp: "久しぶり。",
    jpBlank: "(   )。",
    jpAnswer: "久しぶり"
  },
  {
    wordNo: 293,
    word: "aging",
    meaning: "高齢化",
    sentence: "an (   ) society",
    jp: "高齢化社会",
    jpBlank: "(   )社会",
    jpAnswer: "高齢化"
  },
  {
    wordNo: 294,
    word: "generation",
    meaning: "世代",
    sentence: "a (   ) gap",
    jp: "世代間格差",
    jpBlank: "(   )間格差",
    jpAnswer: "世代"
  },
  {
    wordNo: 294,
    word: "generation",
    meaning: "生み出すこと",
    sentence: "the (   ) of wealth",
    jp: "富を生み出すこと",
    jpBlank: "富を(   )",
    jpAnswer: "生み出すこと"
  },
  {
    wordNo: 294,
    word: "generation",
    meaning: "発電",
    sentence: "hydropower (   )",
    jp: "水力発電",
    jpBlank: "水力(   )",
    jpAnswer: "発電"
  },
  {
    wordNo: 295,
    word: "anniversary",
    meaning: "100周年",
    sentence: "celebrate our school's 100th (   )",
    jp: "我が校の創立100周年を祝う",
    jpBlank: "我が校の創立(   )を祝う",
    jpAnswer: "100周年"
  },
  {
    wordNo: 296,
    word: "recently",
    meaning: "最近",
    sentence: "I moved to this city just (   ).",
    jp: "最近この市に引っ越してきました。",
    jpBlank: "(   )この市に引っ越してきました。",
    jpAnswer: "最近"
  },
  {
    wordNo: 297,
    word: "used",
    meaning: "以前は〜だった",
    sentence: "I (   ) to drive to work, but nowadays I take the train.",
    jp: "以前は車で仕事に行っていたが，今は電車を利用する。",
    jpBlank: "以前は車で仕事に行ってい(   )，今は電車を利用する。",
    jpAnswer: "たが"
  },
  {
    wordNo: 297,
    word: "used",
    meaning: "慣れている",
    sentence: "be (   ) to getting up early",
    jp: "早起きに慣れている",
    jpBlank: "早起きに(   )",
    jpAnswer: "慣れている"
  },
  {
    wordNo: 297,
    word: "used",
    meaning: "中古",
    sentence: "an (   ) car",
    jp: "中古車",
    jpBlank: "(   )車",
    jpAnswer: "中古"
  },
  {
    wordNo: 298,
    word: "early",
    meaning: "早く",
    sentence: "(   ) in the morning",
    jp: "朝早くに",
    jpBlank: "朝(   )に",
    jpAnswer: "早く"
  },
  {
    wordNo: 298,
    word: "earlier",
    meaning: "早く",
    sentence: "The bus came three minutes (   ) than usual.",
    jp: "そのバスはいつもより3分早く来た。",
    jpBlank: "そのバスはいつもより3分(   )来た。",
    jpAnswer: "早く"
  },
  {
    wordNo: 298,
    word: "early",
    meaning: "初期",
    sentence: "the (   ) works of Murakami Haruki",
    jp: "村上春樹の初期の作品",
    jpBlank: "村上春樹の(   )の作品",
    jpAnswer: "初期"
  },
  {
    wordNo: 299,
    word: "first",
    meaning: "1等賞",
    sentence: "win (   ) prize",
    jp: "1等賞をとる",
    jpBlank: "(   )をとる",
    jpAnswer: "1等賞"
  },
  {
    wordNo: 299,
    word: "first",
    meaning: "初めて",
    sentence: "I went up Tokyo Tower for the (   ) time in my life.",
    jp: "生まれて初めて東京タワーにのぼった。",
    jpBlank: "生まれて(   )東京タワーにのぼった。",
    jpAnswer: "初めて"
  },
  {
    wordNo: 299,
    word: "first",
    meaning: "初めて",
    sentence: "When I (   ) met her, she was a student.",
    jp: "彼女と初めて会ったとき，彼女は学生だった。",
    jpBlank: "彼女と(   )会ったとき，彼女は学生だった。",
    jpAnswer: "初めて"
  },
  {
    wordNo: 299,
    word: "First",
    meaning: "まず",
    sentence: "(   ), e-books are less expensive.",
    jp: "まず，電子書籍のほうが安い。",
    jpBlank: "(   )，電子書籍のほうが安い。",
    jpAnswer: "まず"
  },
  {
    wordNo: 299,
    word: "first",
    meaning: "最初は",
    sentence: "At (   ), I thought it was a joke, but later I realized it was true.",
    jp: "最初は冗談かと思ったが，後で事実だとわかった。",
    jpBlank: "(   )冗談かと思ったが，後で事実だとわかった。",
    jpAnswer: "最初は"
  },
  {
    wordNo: 300,
    word: "latest",
    meaning: "最新の",
    sentence: "follow the (   ) fashions",
    jp: "最新のファッションを追う",
    jpBlank: "(   )ファッションを追う",
    jpAnswer: "最新の"
  }
],
301: [
  {
    wordNo: 301,
    word: "modern",
    meaning: "現代",
    sentence: "in (   ) society",
    jp: "現代社会では",
    jpBlank: "(   )社会では",
    jpAnswer: "現代"
  },
  {
    wordNo: 301,
    word: "modern",
    meaning: "近代的な",
    sentence: "a bright, (   ) office",
    jp: "明るい近代的なオフィス",
    jpBlank: "明るい(   )オフィス",
    jpAnswer: "近代的な"
  },
  {
    wordNo: 302,
    word: "ancient",
    meaning: "古代の",
    sentence: "in (   ) times",
    jp: "大昔に（古代に）",
    jpBlank: "(   )（古代に）",
    jpAnswer: "大昔に"
  },
  {
    wordNo: 302,
    word: "ancient",
    meaning: "古びた",
    sentence: "an (   ), worn-out coat",
    jp: "古びてすり切れたコート",
    jpBlank: "(   )すり切れたコート",
    jpAnswer: "古びて"
  },
  {
    wordNo: 303,
    word: "spend",
    meaning: "時間を費やす",
    sentence: "(   ) most of my time reading in my room with my family",
    jp: "家族と一緒に部屋で読書をして時間の大部分を費やす。",
    jpBlank: "家族と一緒に部屋で読書をして時間の大部分を(   )。",
    jpAnswer: "費やす"
  },
  {
    wordNo: 303,
    word: "spend",
    meaning: "お金を使う",
    sentence: "(   ) too much money on clothes",
    jp: "洋服にお金をかけすぎる",
    jpBlank: "洋服にお金を(   )",
    jpAnswer: "かけすぎる"
  },
  {
    wordNo: 304,
    word: "delayed",
    meaning: "遅らせる",
    sentence: "Our train was (   ) two hours.",
    jp: "私たちが乗った列車が2時間遅れた。",
    jpBlank: "私たちが乗った列車が2時間(   )。",
    jpAnswer: "遅れた"
  },
  {
    wordNo: 304,
    word: "delay",
    meaning: "遅れることなく",
    sentence: "without (   )",
    jp: "遅れることなく",
    jpBlank: "(   )",
    jpAnswer: "遅れることなく"
  },
  {
    wordNo: 305,
    word: "borrow",
    meaning: "借りる",
    sentence: "(   ) two books from the library",
    jp: "図書館から2冊の本を借りる",
    jpBlank: "図書館から2冊の本を(   )",
    jpAnswer: "借りる"
  },
  {
    wordNo: 306,
    word: "lend",
    meaning: "貸す",
    sentence: "Could you (   ) me 10,000 yen?",
    jp: "1万円貸してもらえませんか。",
    jpBlank: "1万円(   )もらえませんか。",
    jpAnswer: "貸して"
  },
  {
    wordNo: 306,
    word: "lend",
    meaning: "貸してくれる",
    sentence: "How much will the bank (   ) me?",
    jp: "銀行はいくら貸してくれるだろうか。",
    jpBlank: "銀行はいくら(   )だろうか。",
    jpAnswer: "貸してくれる"
  },
  {
    wordNo: 307,
    word: "rent",
    meaning: "借りる",
    sentence: "(   ) a car for six hours",
    jp: "6時間，車を借りる",
    jpBlank: "6時間，車を(   )",
    jpAnswer: "借りる"
  },
  {
    wordNo: 307,
    word: "rents",
    meaning: "賃貸しする",
    sentence: "She (   ) out three rooms to students.",
    jp: "彼女は学生に3部屋を賃貸ししている。",
    jpBlank: "彼女は学生に3部屋を(   )。",
    jpAnswer: "賃貸ししている"
  },
  {
    wordNo: 307,
    word: "rent",
    meaning: "家賃",
    sentence: "pay a high (   )",
    jp: "高い（高い）家賃を払う",
    jpBlank: "高い（高い）(   )を払う",
    jpAnswer: "家賃"
  },
  {
    wordNo: 308,
    word: "provide",
    meaning: "与える",
    sentence: "(   ) students with an opportunity to study in the U.K.",
    jp: "イギリス留学（を学ぶ）の機会を学生に与える",
    jpBlank: "イギリス留学（を学ぶ）の機会を学生に(   )",
    jpAnswer: "与える"
  },
  {
    wordNo: 309,
    word: "board",
    meaning: "板",
    sentence: "drill a hole through a (   )",
    jp: "板にドリルで穴を開ける",
    jpBlank: "(   )にドリルで穴を開ける",
    jpAnswer: "板"
  },
  {
    wordNo: 309,
    word: "board",
    meaning: "委員会",
    sentence: "a (   ) of education",
    jp: "教育委員会",
    jpBlank: "教育(   )",
    jpAnswer: "委員会"
  },
  {
    wordNo: 309,
    word: "board",
    meaning: "乗る",
    sentence: "(   ) a bus",
    jp: "バスに乗る",
    jpBlank: "バスに(   )",
    jpAnswer: "乗る"
  },
  {
    wordNo: 310,
    word: "garbage",
    meaning: "ごみ",
    sentence: "plastic (   ) bags",
    jp: "ビニールのごみ袋",
    jpBlank: "ビニールの(   )袋",
    jpAnswer: "ごみ"
  },
  {
    wordNo: 311,
    word: "items",
    meaning: "品物",
    sentence: "buy (   ) on sale",
    jp: "バーゲン品（品物）を買う",
    jpBlank: "バーゲン品（(   )）を買う",
    jpAnswer: "品物"
  },
  {
    wordNo: 311,
    word: "item",
    meaning: "ニュース",
    sentence: "a news (   ) about the village",
    jp: "その村に関する1つのニュース（ニュース）",
    jpBlank: "その村に関する1つの(   )（ニュース）",
    jpAnswer: "ニュース"
  },
  {
    wordNo: 311,
    word: "items",
    meaning: "項目",
    sentence: "check all the (   ) on the list",
    jp: "リストのすべての項目を確認する",
    jpBlank: "リストのすべての(   )を確認する",
    jpAnswer: "項目"
  },
  {
    wordNo: 312,
    word: "wheel",
    meaning: "車輪",
    sentence: "the front (   ) of my bicycle",
    jp: "自転車の前輪（前の車輪）",
    jpBlank: "(   )（前の車輪）",
    jpAnswer: "自転車の前輪"
  },
  {
    wordNo: 312,
    word: "wheel",
    meaning: "ハンドル",
    sentence: "sit at the (   )",
    jp: "運転する（ハンドルの所に座る）",
    jpBlank: "(   )（ハンドルの所に座る）",
    jpAnswer: "運転する"
  },
  {
    wordNo: 312,
    word: "wheel",
    meaning: "動かす",
    sentence: "(   ) a cart",
    jp: "カートを動かす",
    jpBlank: "カートを(   )",
    jpAnswer: "動かす"
  },
  {
    wordNo: 313,
    word: "notes",
    meaning: "メモ",
    sentence: "take (   ) in class",
    jp: "授業中にメモをとる",
    jpBlank: "授業中に(   )をとる",
    jpAnswer: "メモ"
  },
  {
    wordNo: 313,
    word: "note",
    meaning: "紙幣",
    sentence: "a 50-pound (   )",
    jp: "50ポンド紙幣",
    jpBlank: "50ポンド(   )",
    jpAnswer: "紙幣"
  },
  {
    wordNo: 313,
    word: "note",
    meaning: "指摘する",
    sentence: "(   ) that we face a real challenge",
    jp: "私たちが大きな難局に直面していると指摘する",
    jpBlank: "私たちが大きな難局に直面していると(   )",
    jpAnswer: "指摘する"
  },
  {
    wordNo: 313,
    word: "note",
    meaning: "注意して",
    sentence: "Please (   ) that the homework is due on Friday.",
    jp: "宿題の締め切りは金曜日だということを忘れないように注意してください。",
    jpBlank: "宿題の締め切りは金曜日だということを忘れないように(   )ください。",
    jpAnswer: "注意して"
  },
  {
    wordNo: 314,
    word: "present",
    meaning: "プレゼント",
    sentence: "open the (   )",
    jp: "プレゼントを開ける",
    jpBlank: "(   )を開ける",
    jpAnswer: "プレゼント"
  },
  {
    wordNo: 314,
    word: "present",
    meaning: "現在",
    sentence: "up to the (   )",
    jp: "現在に至るまで",
    jpBlank: "(   )に至るまで",
    jpAnswer: "現在"
  },
  {
    wordNo: 314,
    word: "present",
    meaning: "出席者",
    sentence: "those (   )",
    jp: "出席者（出席している人々）",
    jpBlank: "(   )（出席している人々）",
    jpAnswer: "出席者"
  },
  {
    wordNo: 314,
    word: "present",
    meaning: "今の",
    sentence: "my (   ) job",
    jp: "（私の）今の仕事",
    jpBlank: "（私の）(   )仕事",
    jpAnswer: "今の"
  },
  {
    wordNo: 314,
    word: "present",
    meaning: "贈る",
    sentence: "(   ) him with an award",
    jp: "彼に賞を贈る",
    jpBlank: "彼に賞を(   )",
    jpAnswer: "贈る"
  },
  {
    wordNo: 315,
    word: "bargain",
    meaning: "お買い得品",
    sentence: "find a good (   )",
    jp: "良いお買い得品を見つける",
    jpBlank: "良い(   )を見つける",
    jpAnswer: "お買い得品"
  },
  {
    wordNo: 315,
    word: "bargain",
    meaning: "交渉する",
    sentence: "(   ) for better pay",
    jp: "賃上げを求めて交渉する",
    jpBlank: "賃上げを求めて(   )",
    jpAnswer: "交渉する"
  },
  {
    wordNo: 316,
    word: "stuff",
    meaning: "物",
    sentence: "lift heavy (   )",
    jp: "重い物を持ち上げる",
    jpBlank: "重い(   )を持ち上げる",
    jpAnswer: "物"
  },
  {
    wordNo: 316,
    word: "stuffed",
    meaning: "詰められた",
    sentence: "chicken (   ) with rice",
    jp: "お米が詰められた鶏肉",
    jpBlank: "お米が(   )鶏肉",
    jpAnswer: "詰められた"
  },
  {
    wordNo: 317,
    word: "string",
    meaning: "ひも",
    sentence: "tie up the box with some (   )",
    jp: "ひもで箱を縛る",
    jpBlank: "(   )で箱を縛る",
    jpAnswer: "ひも"
  },
  {
    wordNo: 317,
    word: "string",
    meaning: "一連の",
    sentence: "a (   ) of questions",
    jp: "一連の質問",
    jpBlank: "(   )質問",
    jpAnswer: "一連の"
  },
  {
    wordNo: 317,
    word: "string",
    meaning: "弦",
    sentence: "a six-(   ) guitar",
    jp: "6弦ギター",
    jpBlank: "6(   )ギター",
    jpAnswer: "弦"
  },
  {
    wordNo: 318,
    word: "leisure",
    meaning: "余暇",
    sentence: "enjoy my (   ) time",
    jp: "余暇を楽しむ",
    jpBlank: "(   )を楽しむ",
    jpAnswer: "余暇"
  },
  {
    wordNo: 318,
    word: "leisure",
    meaning: "産業",
    sentence: "the (   ) industry",
    jp: "レジャー（余暇）産業",
    jpBlank: "レジャー（余暇）(   )",
    jpAnswer: "産業"
  },
  {
    wordNo: 319,
    word: "diet",
    meaning: "食事",
    sentence: "a well-balanced (   )",
    jp: "栄養バランスのとれた食事",
    jpBlank: "栄養バランスのとれた(   )",
    jpAnswer: "食事"
  },
  {
    wordNo: 319,
    word: "diet",
    meaning: "ダイエット",
    sentence: "I am on a (   ) now.",
    jp: "今ダイエット中です。",
    jpBlank: "今(   )中です。",
    jpAnswer: "ダイエット"
  },
  {
    wordNo: 319,
    word: "Diet",
    meaning: "国会",
    sentence: "a (   ) member",
    jp: "国会議員",
    jpBlank: "(   )議員",
    jpAnswer: "国会"
  },
  {
    wordNo: 320,
    word: "furniture",
    meaning: "家具",
    sentence: "a set of (   )",
    jp: "家具一式",
    jpBlank: "(   )一式",
    jpAnswer: "家具"
  },
  {
    wordNo: 321,
    word: "refrigerator",
    meaning: "冷蔵庫",
    sentence: "put the leftovers in the (   )",
    jp: "冷蔵庫に残り物を入れる",
    jpBlank: "(   )に残り物を入れる",
    jpAnswer: "冷蔵庫"
  },
  {
    wordNo: 322,
    word: "traffic",
    meaning: "車",
    sentence: "There is little (   ) on the street today.",
    jp: "今日は，通りに車が（交通量がほとんどない）少ない。",
    jpBlank: "今日は，通りに(   )が（交通量がほとんどない）少ない。",
    jpAnswer: "車"
  },
  {
    wordNo: 323,
    word: "sold",
    meaning: "売る",
    sentence: "We (   ) our car for 500,000 yen.",
    jp: "私たちは車を50万円で売った。",
    jpBlank: "私たちは車を50万円で(   )。",
    jpAnswer: "売った"
  },
  {
    wordNo: 323,
    word: "sell",
    meaning: "売れる",
    sentence: "Her books (   ) very well.",
    jp: "彼女の本は売れ行きがとてもよい（よく売れる）。",
    jpBlank: "彼女の本は(   )行きがとてもよい（よく売れる）。",
    jpAnswer: "売れ"
  },
  {
    wordNo: 324,
    word: "pay",
    meaning: "支払う",
    sentence: "(   ) five dollars for the book",
    jp: "その本の代金として5ドルを払う",
    jpBlank: "その本の代金として5ドルを(   )",
    jpAnswer: "払う"
  },
  {
    wordNo: 324,
    word: "pay",
    meaning: "部屋代を払う",
    sentence: "(   ) for the room",
    jp: "その部屋代を払う",
    jpBlank: "その(   )",
    jpAnswer: "部屋代を払う"
  },
  {
    wordNo: 324,
    word: "pay",
    meaning: "割に合わない",
    sentence: "Honesty does not (   ).",
    jp: "正直者は馬鹿を見る（正直は割に合わない）。",
    jpBlank: "正直者は馬鹿(   )（正直は割に合わない）。",
    jpAnswer: "を見る"
  },
  {
    wordNo: 324,
    word: "pay",
    meaning: "有給休暇",
    sentence: "have a vacation with (   )",
    jp: "有給休暇をとる",
    jpBlank: "(   )をとる",
    jpAnswer: "有給休暇"
  },
  {
    wordNo: 325,
    word: "wear",
    meaning: "をつけている",
    sentence: "I (   ) contact lenses.",
    jp: "コンタクトレンズをつけている。",
    jpBlank: "コンタクトレンズ(   )。",
    jpAnswer: "をつけている"
  },
  {
    wordNo: 325,
    word: "wearing",
    meaning: "をつけている",
    sentence: "I am (   ) contact lenses.",
    jp: "（私は今）コンタクトレンズをつけている。",
    jpBlank: "（私は今）コンタクトレンズ(   )。",
    jpAnswer: "をつけている"
  },
  {
    wordNo: 325,
    word: "worn",
    meaning: "すり切れている",
    sentence: "My shirt is badly (   ).",
    jp: "私のシャツはひどくすり切れている。",
    jpBlank: "私のシャツはひどく(   )。",
    jpAnswer: "すり切れている"
  },
  {
    wordNo: 325,
    word: "wear",
    meaning: "すり減る",
    sentence: "The carpet is starting to (   ) a little.",
    jp: "カーペットが少しすり減り始めている。",
    jpBlank: "カーペットが少し(   )り始めている。",
    jpAnswer: "すり減"
  },
  {
    wordNo: 327,
    word: "marry",
    meaning: "結婚する",
    sentence: "Will you (   ) me?",
    jp: "（私と）結婚してくれますか？",
    jpBlank: "（私と）(   )してくれますか？",
    jpAnswer: "結婚"
  },
  {
    wordNo: 327,
    word: "married",
    meaning: "夫婦",
    sentence: "a (   ) couple",
    jp: "夫婦（結婚しているカップル）",
    jpBlank: "(   )（結婚しているカップル）",
    jpAnswer: "夫婦"
  },
  {
    wordNo: 328,
    word: "greet",
    meaning: "挨拶をする",
    sentence: "(   ) each other",
    jp: "お互いに挨拶をする",
    jpBlank: "お互いに(   )",
    jpAnswer: "挨拶をする"
  },
  {
    wordNo: 329,
    word: "order",
    meaning: "注文する",
    sentence: "(   ) rice directly from the farm",
    jp: "産地に直接米を注文する",
    jpBlank: "産地に直接米を(   )",
    jpAnswer: "注文する"
  },
  {
    wordNo: 329,
    word: "order",
    meaning: "命令する",
    sentence: "(   ) him to stop smoking",
    jp: "たばこをやめるように彼に命じる",
    jpBlank: "たばこをやめるように彼に(   )",
    jpAnswer: "命じる"
  },
  {
    wordNo: 329,
    word: "order",
    meaning: "注文",
    sentence: "place an (   ) by telephone",
    jp: "電話で注文する",
    jpBlank: "電話で(   )する",
    jpAnswer: "注文"
  },
  {
    wordNo: 329,
    word: "order",
    meaning: "命令",
    sentence: "obey an (   )",
    jp: "命令に従う",
    jpBlank: "(   )に従う",
    jpAnswer: "命令"
  },
  {
    wordNo: 329,
    word: "order",
    meaning: "順で",
    sentence: "in alphabetical (   )",
    jp: "アルファベット順で",
    jpBlank: "アルファベット(   )",
    jpAnswer: "順で"
  },
  {
    wordNo: 329,
    word: "order",
    meaning: "秩序",
    sentence: "maintain peace and (   )",
    jp: "平和と秩序を維持する",
    jpBlank: "平和と(   )を維持する",
    jpAnswer: "秩序"
  },
  {
    wordNo: 330,
    word: "book",
    meaning: "予約する",
    sentence: "(   ) a single room for two nights",
    jp: "シングルルームを2泊予約する",
    jpBlank: "シングルルームを2泊(   )",
    jpAnswer: "予約する"
  },
  {
    wordNo: 330,
    word: "room",
    meaning: "別腹",
    sentence: "have (   ) for dessert",
    jp: "デザートは別腹だ（デザートのための余地がある）。",
    jpBlank: "デザートは(   )だ（デザートのための余地がある）。",
    jpAnswer: "別腹"
  }
],
331: [
  {
    wordNo: 331,
    word: "story",
    meaning: "階",
    sentence: "a two-hundred-(   ) skyscraper",
    jp: "200階建ての超高層ビル",
    jpBlank: "200(   )建ての超高層ビル",
    jpAnswer: "階"
  },
  {
    wordNo: 332,
    word: "site",
    meaning: "用地",
    sentence: "a dam (   ) ( = site for a dam)",
    jp: "ダムの用地",
    jpBlank: "ダムの(   )",
    jpAnswer: "用地"
  },
  {
    wordNo: 332,
    word: "site",
    meaning: "現場",
    sentence: "a construction (   )",
    jp: "建設現場（工事現場）",
    jpBlank: "建設(   )（工事現場）",
    jpAnswer: "現場"
  },
  {
    wordNo: 332,
    word: "site",
    meaning: "跡",
    sentence: "the (   ) of the Battle of Sekigahara",
    jp: "関ケ原の戦いの跡",
    jpBlank: "関ケ原の戦いの(   )",
    jpAnswer: "跡"
  },
  {
    wordNo: 333,
    word: "yard",
    meaning: "庭",
    sentence: "mow the lawn in our (   )",
    jp: "私たちの庭の芝を刈る",
    jpBlank: "私たちの(   )の芝を刈る",
    jpAnswer: "庭"
  },
  {
    wordNo: 333,
    word: "yards",
    meaning: "ヤード",
    sentence: "drive a golf ball over 300 (   )",
    jp: "300ヤード以上ゴルフボールを飛ばす",
    jpBlank: "300(   )以上ゴルフボールを飛ばす",
    jpAnswer: "ヤード"
  },
  {
    wordNo: 334,
    word: "bottom",
    meaning: "海底",
    sentence: "the (   ) of the sea",
    jp: "海底",
    jpBlank: "(   )",
    jpAnswer: "海底"
  },
  {
    wordNo: 334,
    word: "bottom",
    meaning: "下",
    sentence: "Look at the (   ) of page 10.",
    jp: "10ページの下を見てください。",
    jpBlank: "10ページの(   )を見てください。",
    jpAnswer: "下"
  },
  {
    wordNo: 334,
    word: "bottom",
    meaning: "尻",
    sentence: "fall on my (   )",
    jp: "尻もちをつく（尻の上に落ちる）",
    jpBlank: "(   )もちをつく（尻の上に落ちる）",
    jpAnswer: "尻"
  },
  {
    wordNo: 335,
    word: "line",
    meaning: "列",
    sentence: "stand in (   )",
    jp: "列に並ぶ",
    jpBlank: "(   )に並ぶ",
    jpAnswer: "列"
  },
  {
    wordNo: 335,
    word: "line",
    meaning: "サインする",
    sentence: "sign on the dotted (   )",
    jp: "点線のところにサインする",
    jpBlank: "点線のところに(   )",
    jpAnswer: "サインする"
  },
  {
    wordNo: 335,
    word: "line",
    meaning: "お話し中",
    sentence: "The (   ) is busy.",
    jp: "電話がお話し中です。",
    jpBlank: "電話が(   )です。",
    jpAnswer: "お話し中"
  },
  {
    wordNo: 335,
    word: "lines",
    meaning: "セリフ",
    sentence: "practice my (   ) over and over",
    jp: "セリフを何度も練習する",
    jpBlank: "(   )を何度も練習する",
    jpAnswer: "セリフ"
  },
  {
    wordNo: 335,
    word: "line",
    meaning: "行列を作る",
    sentence: "(   ) up to buy tickets",
    jp: "チケットを求めて行列を作る",
    jpBlank: "チケットを求めて(   )",
    jpAnswer: "行列を作る"
  },
  {
    wordNo: 336,
    word: "row",
    meaning: "列",
    sentence: "the people sitting in the back (   )",
    jp: "後列に座っている人々",
    jpBlank: "後(   )に座っている人々",
    jpAnswer: "列"
  },
  {
    wordNo: 336,
    word: "row",
    meaning: "こぐ",
    sentence: "(   ) a boat on the lake",
    jp: "湖でボートをこぐ",
    jpBlank: "湖でボートを(   )",
    jpAnswer: "こぐ"
  },
  {
    wordNo: 337,
    word: "background",
    meaning: "背景",
    sentence: "Classical music was playing in the (   ).",
    jp: "BGM（背景）にクラシック音楽が流れていた。",
    jpBlank: "BGM（(   )）にクラシック音楽が流れていた。",
    jpAnswer: "背景"
  },
  {
    wordNo: 337,
    word: "backgrounds",
    meaning: "経歴",
    sentence: "people from different (   )",
    jp: "さまざまな経歴の人々",
    jpBlank: "さまざまな(   )の人々",
    jpAnswer: "経歴"
  },
  {
    wordNo: 338,
    word: "direction",
    meaning: "方向",
    sentence: "go in the opposite (   )",
    jp: "反対の方向へ行く",
    jpBlank: "反対の(   )へ行く",
    jpAnswer: "方向"
  },
  {
    wordNo: 338,
    word: "directions",
    meaning: "道順",
    sentence: "ask for (   )",
    jp: "道順を尋ねる",
    jpBlank: "(   )を尋ねる",
    jpAnswer: "道順"
  },
  {
    wordNo: 338,
    word: "direction",
    meaning: "指揮",
    sentence: "under his (   )",
    jp: "彼の指揮の下で",
    jpBlank: "彼の(   )の下で",
    jpAnswer: "指揮"
  },
  {
    wordNo: 339,
    word: "cultures",
    meaning: "文化",
    sentence: "various foreign (   )",
    jp: "さまざまな外国文化",
    jpBlank: "さまざまな外国(   )",
    jpAnswer: "文化"
  },
  {
    wordNo: 339,
    word: "culture",
    meaning: "培養",
    sentence: "a (   ) of bacteria",
    jp: "細菌の培養",
    jpBlank: "細菌の(   )",
    jpAnswer: "培養"
  },
  {
    wordNo: 339,
    word: "culture",
    meaning: "教養",
    sentence: "a woman of (   )",
    jp: "教養ある女性",
    jpBlank: "(   )ある女性",
    jpAnswer: "教養"
  },
  {
    wordNo: 339,
    word: "cultured",
    meaning: "養殖",
    sentence: "(   ) pearls",
    jp: "養殖（された）真珠",
    jpBlank: "(   )（された）真珠",
    jpAnswer: "養殖"
  },
  {
    wordNo: 340,
    word: "art",
    meaning: "芸術",
    sentence: "works of modern (   )",
    jp: "現代芸術の作品",
    jpBlank: "現代(   )の作品",
    jpAnswer: "芸術"
  },
  {
    wordNo: 340,
    word: "art",
    meaning: "技術",
    sentence: "the (   ) of conversation",
    jp: "会話の技術",
    jpBlank: "会話の(   )",
    jpAnswer: "技術"
  },
  {
    wordNo: 340,
    word: "arts",
    meaning: "一般教養",
    sentence: "a liberal (   ) course",
    jp: "一般教養課程",
    jpBlank: "(   )課程",
    jpAnswer: "一般教養"
  },
  {
    wordNo: 341,
    word: "cartoons",
    meaning: "漫画",
    sentence: "Japanese animated (   )",
    jp: "日本の（アニメーション作品）漫画",
    jpBlank: "日本の（アニメーション作品）(   )",
    jpAnswer: "漫画"
  },
  {
    wordNo: 342,
    word: "plot",
    meaning: "あらすじ",
    sentence: "the (   ) of this novel",
    jp: "この小説のあらすじ",
    jpBlank: "この小説の(   )",
    jpAnswer: "あらすじ"
  },
  {
    wordNo: 342,
    word: "novel",
    meaning: "斬新な",
    sentence: "come up with a (   ) idea",
    jp: "斬新な考えを思いつく",
    jpBlank: "(   )考えを思いつく",
    jpAnswer: "斬新な"
  },
  {
    wordNo: 343,
    word: "instrument",
    meaning: "楽器",
    sentence: "play a musical (   )",
    jp: "楽器を演奏する",
    jpBlank: "(   )を演奏する",
    jpAnswer: "楽器"
  },
  {
    wordNo: 343,
    word: "instrument",
    meaning: "器具",
    sentence: "a medical (   )",
    jp: "医療器具",
    jpBlank: "医療(   )",
    jpAnswer: "器具"
  },
  {
    wordNo: 344,
    word: "tune",
    meaning: "曲",
    sentence: "That is a nice (   ).",
    jp: "いい曲だね。",
    jpBlank: "いい(   )だね。",
    jpAnswer: "曲"
  },
  {
    wordNo: 344,
    word: "tune",
    meaning: "チャンネルを合わせる",
    sentence: "(   ) in to channel 6",
    jp: "6チャンネルに合わせる",
    jpBlank: "6(   )に合わせる",
    jpAnswer: "チャンネル"
  },
  {
    wordNo: 344,
    word: "tune",
    meaning: "調律する",
    sentence: "(   ) the piano",
    jp: "ピアノを調律する",
    jpBlank: "ピアノを(   )",
    jpAnswer: "調律する"
  },
  {
    wordNo: 345,
    word: "sentence",
    meaning: "文",
    sentence: "delete the (   )",
    jp: "その1文を削除する",
    jpBlank: "その1(   )を削除する",
    jpAnswer: "文"
  },
  {
    wordNo: 345,
    word: "sentence",
    meaning: "判決",
    sentence: "be given the death (   )",
    jp: "死刑判決を受ける",
    jpBlank: "死刑(   )を受ける",
    jpAnswer: "判決"
  },
  {
    wordNo: 345,
    word: "sentenced",
    meaning: "判決を下される",
    sentence: "be (   ) to five years in prison",
    jp: "懲役5年の刑を言い渡される（判決を下される）。",
    jpBlank: "懲役5年の刑を(   )（判決を下される）。",
    jpAnswer: "言い渡される"
  },
  {
    wordNo: 346,
    word: "article",
    meaning: "記事",
    sentence: "a magazine (   ) on Portugal",
    jp: "ポルトガルに関する雑誌の記事",
    jpBlank: "ポルトガルに関する雑誌の(   )",
    jpAnswer: "記事"
  },
  {
    wordNo: 346,
    word: "article",
    meaning: "品物",
    sentence: "an (   ) of furniture",
    jp: "家具1点（品物）",
    jpBlank: "(   )1点（品物）",
    jpAnswer: "家具"
  },
  {
    wordNo: 346,
    word: "article",
    meaning: "冠詞",
    sentence: "This word takes no (   ).",
    jp: "この語は冠詞をつけない。",
    jpBlank: "この語は(   )をつけない。",
    jpAnswer: "冠詞"
  },
  {
    wordNo: 346,
    word: "Article",
    meaning: "条項",
    sentence: "(   ) 9 of the Japanese Constitution",
    jp: "日本の憲法第9条",
    jpBlank: "日本の憲法第9(   )",
    jpAnswer: "条"
  },
  {
    wordNo: 347,
    word: "passage",
    meaning: "一節",
    sentence: "a famous (   ) from the Bible",
    jp: "聖書の有名な一節",
    jpBlank: "聖書の有名な(   )",
    jpAnswer: "一節"
  },
  {
    wordNo: 347,
    word: "passage",
    meaning: "経過",
    sentence: "with the (   ) of time",
    jp: "時の経過と共に",
    jpBlank: "時の(   )と共に",
    jpAnswer: "経過"
  },
  {
    wordNo: 348,
    word: "vocabulary",
    meaning: "語彙",
    sentence: "increase my (   )",
    jp: "語彙を増やす",
    jpBlank: "(   )を増やす",
    jpAnswer: "語彙"
  },
  {
    wordNo: 349,
    word: "Rumors",
    meaning: "うわさ",
    sentence: "(   ) about him spread throughout the school.",
    jp: "彼に関するうわさが学校中に広まった。",
    jpBlank: "彼に関する(   )が学校中に広まった。",
    jpAnswer: "うわさ"
  },
  {
    wordNo: 350,
    word: "spell",
    meaning: "綴る",
    sentence: "How do you (   ) your name?",
    jp: "名前はどのように綴りますか。",
    jpBlank: "名前はどのように(   )ますか。",
    jpAnswer: "綴り"
  },
  {
    wordNo: 350,
    word: "spell",
    meaning: "呪文",
    sentence: "cast a (   ) on the man",
    jp: "その男に呪文をかける",
    jpBlank: "その男に(   )をかける",
    jpAnswer: "呪文"
  },
  {
    wordNo: 350,
    word: "spell",
    meaning: "期間",
    sentence: "I've had a (   ) of bad luck recently.",
    jp: "最近ずっと（期間）ついてない。",
    jpBlank: "最近ずっと（(   )）ついてない。",
    jpAnswer: "期間"
  },
  {
    wordNo: 351,
    word: "pronounce",
    meaning: "発音する",
    sentence: "How do you (   ) your name?",
    jp: "お名前はどう発音するのですか。",
    jpBlank: "お名前はどう(   )するのですか。",
    jpAnswer: "発音"
  },
  {
    wordNo: 351,
    word: "pronounce",
    meaning: "宣告する",
    sentence: "(   ) a sentence",
    jp: "判決を宣告する",
    jpBlank: "判決を(   )",
    jpAnswer: "宣告する"
  },
  {
    wordNo: 352,
    word: "signs",
    meaning: "兆候",
    sentence: "show (   ) of recovery",
    jp: "回復の兆し（兆候）が見られる",
    jpBlank: "回復の兆し（(   )）が見られる",
    jpAnswer: "兆候"
  },
  {
    wordNo: 352,
    word: "sign",
    meaning: "看板",
    sentence: "a (   ) saying \"No more Hiroshimas\"",
    jp: "「ノーモアヒロシマ」の看板",
    jpBlank: "「ノーモアヒロシマ」の(   )",
    jpAnswer: "看板"
  },
  {
    wordNo: 352,
    word: "sign",
    meaning: "署名する",
    sentence: "(   ) an autograph for a fan",
    jp: "ファンのためにサインをする（署名する）",
    jpBlank: "ファンのために(   )（署名する）",
    jpAnswer: "サインをする"
  },
  {
    wordNo: 353,
    word: "mean",
    meaning: "意味する",
    sentence: "What does that (   )?",
    jp: "それはどういう意味ですか（意味しますか）。",
    jpBlank: "それはどういう(   )ですか（意味しますか）。",
    jpAnswer: "意味"
  },
  {
    wordNo: 353,
    word: "mean",
    meaning: "つもりだ",
    sentence: "I didn't (   ) to bother you.",
    jp: "邪魔をするつもりじゃなかった。",
    jpBlank: "邪魔をする(   )じゃなかった。",
    jpAnswer: "つもり"
  },
  {
    wordNo: 353,
    word: "mean",
    meaning: "意地悪な",
    sentence: "Don't be so (   ).",
    jp: "そんなに意地悪（意地悪なこと）言わないでよ。",
    jpBlank: "そんなに(   )（意地悪なこと）言わないでよ。",
    jpAnswer: "意地悪"
  },
  {
    wordNo: 354,
    word: "published",
    meaning: "発行される",
    sentence: "This magazine is (   ) twice a year.",
    jp: "この雑誌は年に2回発行されている。",
    jpBlank: "この雑誌は年に2回(   )。",
    jpAnswer: "発行されている"
  },
  {
    wordNo: 354,
    word: "published",
    meaning: "発表される",
    sentence: "The latest results will be (   ) tomorrow.",
    jp: "最新の結果は明日発表される。",
    jpBlank: "最新の結果は明日(   )。",
    jpAnswer: "発表される"
  }
],
355: [
  {
    wordNo: 355,
    word: "display",
    meaning: "展示する",
    sentence: "(   ) the latest fashions",
    jp: "最新のファッションを展示する",
    jpBlank: "最新のファッションを(   )",
    jpAnswer: "展示する"
  },
  {
    wordNo: 355,
    word: "display",
    meaning: "を発揮する",
    sentence: "(   ) my real ability",
    jp: "実力を発揮する",
    jpBlank: "実力(   )",
    jpAnswer: "を発揮する"
  },
  {
    wordNo: 355,
    word: "display",
    meaning: "誇示する",
    sentence: "(   ) my jewelry",
    jp: "宝石を誇示する",
    jpBlank: "宝石を(   )",
    jpAnswer: "誇示する"
  },
  {
    wordNo: 355,
    word: "display",
    meaning: "展示，表現",
    sentence: "a fireworks (   )",
    jp: "花火大会",
    jpBlank: "(   )",
    jpAnswer: "花火大会"
  },
  {
    wordNo: 356,
    word: "trust",
    meaning: "信頼する",
    sentence: "You can (   ) him; he keeps secrets.",
    jp: "彼のことを信頼してよい。彼は秘密を守る。",
    jpBlank: "彼のことを(   )してよい。彼は秘密を守る。",
    jpAnswer: "信頼"
  },
  {
    wordNo: 356,
    word: "trust",
    meaning: "信頼",
    sentence: "put my (   ) in her",
    jp: "彼女を信頼する",
    jpBlank: "彼女を(   )する",
    jpAnswer: "信頼"
  },
  {
    wordNo: 357,
    word: "depends",
    meaning: "〜次第である",
    sentence: "Your success (   ) on how much effort you make.",
    jp: "成功は君の努力（がどれくらい努力するか）次第だ。",
    jpBlank: "成功は君の努力（がどれくらい努力するか）(   )だ。",
    jpAnswer: "次第"
  },
  {
    wordNo: 357,
    word: "depend",
    meaning: "頼る",
    sentence: "I (   ) on my parents for university tuition.",
    jp: "私は両親に大学の学費を頼っている。",
    jpBlank: "私は両親に大学の学費を(   )。",
    jpAnswer: "頼っている"
  },
  {
    wordNo: 358,
    word: "rely",
    meaning: "頼る",
    sentence: "You can (   ) on him.",
    jp: "彼なら頼っても大丈夫。",
    jpBlank: "彼なら(   )も大丈夫。",
    jpAnswer: "頼って"
  },
  {
    wordNo: 359,
    word: "pray",
    meaning: "祈る",
    sentence: "(   ) for her safety",
    jp: "彼女の無事を祈る",
    jpBlank: "彼女の無事を(   )",
    jpAnswer: "祈る"
  },
  {
    wordNo: 360,
    word: "beg",
    meaning: "〜を嘆願する",
    sentence: "(   ) her to overlook my mistakes",
    jp: "ミスを見逃してもらうよう，彼女にお願いする",
    jpBlank: "ミスを見逃してもらうよう，彼女にお願い(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 360,
    word: "beg",
    meaning: "求める",
    sentence: "(   ) for something to eat",
    jp: "食べ物をねだる",
    jpBlank: "食べ物を(   )",
    jpAnswer: "ねだる"
  },
  {
    wordNo: 361,
    word: "prefer",
    meaning: "を好む",
    sentence: "(   ) beef to chicken",
    jp: "鶏肉より牛肉を好む",
    jpBlank: "鶏肉より牛肉(   )",
    jpAnswer: "を好む"
  },
  {
    wordNo: 362,
    word: "wept",
    meaning: "泣く",
    sentence: "All America (   ).",
    jp: "全米が泣いた。",
    jpBlank: "全米が(   )。",
    jpAnswer: "泣いた"
  },
  {
    wordNo: 363,
    word: "hate",
    meaning: "〜を嫌う",
    sentence: "(   ) doing housework",
    jp: "家事をするのが嫌いだ",
    jpBlank: "家事をするの(   )",
    jpAnswer: "が嫌いだ"
  },
  {
    wordNo: 364,
    word: "worry",
    meaning: "心配する",
    sentence: "Don't (   ) about it.",
    jp: "そんなことを気にするな。",
    jpBlank: "そんなことを(   )な。",
    jpAnswer: "気にする"
  },
  {
    wordNo: 364,
    word: "worries",
    meaning: "心配",
    sentence: "Life is full of (   ).",
    jp: "人生は心配事が多い。",
    jpBlank: "人生は(   )事が多い。",
    jpAnswer: "心配"
  },
  {
    wordNo: 365,
    word: "anxious",
    meaning: "（〜を）心配して",
    sentence: "I'm (   ) about her health.",
    jp: "彼女の健康が心配だ。",
    jpBlank: "彼女の健康が(   )。",
    jpAnswer: "心配だ"
  },
  {
    wordNo: 365,
    word: "anxious",
    meaning: "（〜を）切望して",
    sentence: "Ben is (   ) to see you.",
    jp: "ベンは君に会いたがっているよ。",
    jpBlank: "ベンは君に(   )よ。",
    jpAnswer: "会いたがっている"
  },
  {
    wordNo: 366,
    word: "satisfied",
    meaning: "満足させる",
    sentence: "I'm not (   ) with the exam result.",
    jp: "試験結果に満足していない。",
    jpBlank: "試験結果に(   )。",
    jpAnswer: "満足していない"
  },
  {
    wordNo: 366,
    word: "satisfy",
    meaning: "満たす",
    sentence: "(   ) the needs of tourists",
    jp: "旅行者のニーズに応える",
    jpBlank: "旅行者のニーズに(   )",
    jpAnswer: "応える"
  },
  {
    wordNo: 367,
    word: "annoys",
    meaning: "〜をわずらわせる",
    sentence: "It really (   ) me when I see people smoking while (they are) walking.",
    jp: "歩きタバコを見かけると頭にくる（歩きタバコは私を苛立たせる）。",
    jpBlank: "歩きタバコを見かけると(   )（歩きタバコは私を苛立たせる）。",
    jpAnswer: "頭にくる"
  },
  {
    wordNo: 368,
    word: "bother",
    meaning: "〜に面倒をかける",
    sentence: "I'm sorry to (   ) you, but could you give me a hand?",
    jp: "ご迷惑をおかけしてすみませんが，手を貸していただけないでしょうか。",
    jpBlank: "ご迷惑を(   )すみませんが，手を貸していただけないでしょうか。",
    jpAnswer: "おかけして"
  },
  {
    wordNo: 368,
    word: "bother",
    meaning: "わざわざする",
    sentence: "Don't (   ) to gift-wrap it.",
    jp: "わざわざ包装しなくて構いません。",
    jpBlank: "(   )包装しなくて構いません。",
    jpAnswer: "わざわざ"
  },
  {
    wordNo: 368,
    word: "bother",
    meaning: "面倒なこと",
    sentence: "find it a (   ) to go out in the rain",
    jp: "雨の中，外出するのは面倒だと思う",
    jpBlank: "雨の中，外出するのは(   )だと思う",
    jpAnswer: "面倒"
  },
  {
    wordNo: 369,
    word: "disturb",
    meaning: "（うるさくして）〜に迷惑をかける",
    sentence: "Don't (   ) other people.",
    jp: "ほかの人に迷惑をかけないようにしなさい。",
    jpBlank: "ほかの人に(   )ないようにしなさい。",
    jpAnswer: "迷惑をかけ"
  },
  {
    wordNo: 369,
    word: "disturb",
    meaning: "乱す",
    sentence: "(   ) my sleep [concentration]",
    jp: "睡眠［集中］を妨げる",
    jpBlank: "睡眠［集中］を(   )",
    jpAnswer: "妨げる"
  },
  {
    wordNo: 370,
    word: "frightened",
    meaning: "〜を怯えさせる",
    sentence: "I am (   ) of spiders.",
    jp: "クモがこわい（クモに怯えさせられる）。",
    jpBlank: "(   )（クモに怯えさせられる）。",
    jpAnswer: "クモがこわい"
  },
  {
    wordNo: 371,
    word: "regret",
    meaning: "後悔する",
    sentence: "I (   ) that I did not study hard in my teens.",
    jp: "10代のころ一生懸命勉強しなかったことを後悔している。",
    jpBlank: "10代のころ一生懸命勉強しなかったことを(   )。",
    jpAnswer: "後悔している"
  },
  {
    wordNo: 371,
    word: "regret",
    meaning: "残念に思う",
    sentence: "I (   ) to say that I cannot help you.",
    jp: "残念ながらあなたを助けられないと言わなければなりません。",
    jpBlank: "(   )ながらあなたを助けられないと言わなければなりません。",
    jpAnswer: "残念"
  },
  {
    wordNo: 371,
    word: "regrets",
    meaning: "後悔",
    sentence: "I have no (   ).",
    jp: "後悔はない。",
    jpBlank: "(   )はない。",
    jpAnswer: "後悔"
  },
  {
    wordNo: 372,
    word: "favors",
    meaning: "親切な行為",
    sentence: "Could you do me a couple of (   )?",
    jp: "いくつかお願いがあるのですが。",
    jpBlank: "いくつか(   )があるのですが。",
    jpAnswer: "お願い"
  },
  {
    wordNo: 372,
    word: "favor",
    meaning: "支持",
    sentence: "be in (   ) of his proposal",
    jp: "彼の提案に賛成だ",
    jpBlank: "彼の提案に賛(   )",
    jpAnswer: "成だ"
  },
  {
    wordNo: 373,
    word: "interest",
    meaning: "関心",
    sentence: "have [show] an (   ) in history",
    jp: "歴史に興味を持っている",
    jpBlank: "歴史に(   )を持っている",
    jpAnswer: "興味"
  },
  {
    wordNo: 373,
    word: "interests",
    meaning: "利益",
    sentence: "It is in your best (   ) to stay with your grandparents.",
    jp: "祖父母と暮らすのが君たちにとって一番よい。",
    jpBlank: "祖父母と暮らすのが君たちにとって(   )。",
    jpAnswer: "一番よい"
  },
  {
    wordNo: 373,
    word: "interest",
    meaning: "利子",
    sentence: "the (   ) on a loan",
    jp: "ローンの利子",
    jpBlank: "ローンの(   )",
    jpAnswer: "利子"
  },
  {
    wordNo: 374,
    word: "pity",
    meaning: "残念なこと",
    sentence: "It is a (   ) that you missed the movie.",
    jp: "あなたがその映画を見逃したのは残念です。",
    jpBlank: "(   )映画を見逃したのは残念です。",
    jpAnswer: "あなたがその"
  },
  {
    wordNo: 374,
    word: "pity",
    meaning: "哀れみ",
    sentence: "feel (   ) for the child",
    jp: "その子をかわいそうに思う",
    jpBlank: "その子を(   )に思う",
    jpAnswer: "かわいそう"
  },
  {
    wordNo: 375,
    word: "due to",
    meaning: "〜が原因で",
    sentence: "Our flight was delayed (   ) the storm.",
    jp: "嵐のために飛行機が遅れた。",
    jpBlank: "(   )飛行機が遅れた。",
    jpAnswer: "嵐のために"
  },
  {
    wordNo: 375,
    word: "due",
    meaning: "締め切りの",
    sentence: "The report is (   ) on Monday.",
    jp: "報告書は月曜日が締め切りだ。",
    jpBlank: "(   )日が締め切りだ。",
    jpAnswer: "報告書は月曜"
  },
  {
    wordNo: 375,
    word: "due",
    meaning: "到着予定の",
    sentence: "The train is (   ) to arrive at 9:00.",
    jp: "電車は9時に到着予定です。",
    jpBlank: "電車は9時に到着予定(   )。",
    jpAnswer: "です"
  },
  {
    wordNo: 376,
    word: "reasons",
    meaning: "理由",
    sentence: "agree with his opinion for the following (   )",
    jp: "次のような理由で彼の意見に賛成だ",
    jpBlank: "次のような(   )で彼の意見に賛成だ",
    jpAnswer: "理由"
  },
  {
    wordNo: 376,
    word: "reason",
    meaning: "理性",
    sentence: "(   ) and emotion",
    jp: "理性と感情",
    jpBlank: "(   )と感情",
    jpAnswer: "理性"
  },
  {
    wordNo: 376,
    word: "reasoned",
    meaning: "推論する",
    sentence: "He (   ) that he must have left his bag on the bus.",
    jp: "彼はカバンをバスの中に忘れてきたに違いないと推論した。",
    jpBlank: "彼はカバンをバスの中に忘れてきたに違いないと(   )。",
    jpAnswer: "推論した"
  },
  {
    wordNo: 376,
    word: "reason",
    meaning: "思考する",
    sentence: "have the ability to (   )",
    jp: "（論理的に）思考する力がある",
    jpBlank: "（論理的に）(   )力がある",
    jpAnswer: "思考する"
  },
  {
    wordNo: 377,
    word: "result",
    meaning: "結果",
    sentence: "as a (   ) of inflation",
    jp: "インフレの結果として",
    jpBlank: "インフレの(   )として",
    jpAnswer: "結果"
  },
  {
    wordNo: 377,
    word: "resulted",
    meaning: "（〜という結果に）なる",
    sentence: "The project (   ) in success.",
    jp: "その事業は結果として成功した。",
    jpBlank: "その事業は結果として(   )。",
    jpAnswer: "成功した"
  },
  {
    wordNo: 377,
    word: "resulted",
    meaning: "（〜の結果として）起こる",
    sentence: "Serious damage (   ) from the earthquake.",
    jp: "地震の結果，深刻な被害が生じた。",
    jpBlank: "地震の結果，深刻な被害が(   )。",
    jpAnswer: "生じた"
  },
  {
    wordNo: 378,
    word: "effect",
    meaning: "影響",
    sentence: "Drinking too much has a bad (   ) on the brain.",
    jp: "過度の飲酒は脳に悪影響を与える。",
    jpBlank: "過度の飲酒は脳に悪(   )を与える。",
    jpAnswer: "影響"
  },
  {
    wordNo: 379,
    word: "influence",
    meaning: "影響",
    sentence: "have a strong (   ) on them",
    jp: "彼らに強い影響を与える",
    jpBlank: "彼らに強い(   )を与える",
    jpAnswer: "影響"
  },
  {
    wordNo: 379,
    word: "influenced",
    meaning: "影響を与える",
    sentence: "This book deeply (   ) my way of thinking.",
    jp: "この本は私の考え方に深く影響を与えた。",
    jpBlank: "この本は私の考え方に深く(   )。",
    jpAnswer: "影響を与えた"
  },
  {
    wordNo: 380,
    word: "ended up",
    meaning: "結局〜することになる",
    sentence: "We (   ) spending the night at the airport.",
    jp: "私たちは結局，空港で一夜を過ごすことになった。",
    jpBlank: "私たちは結局，空港で一夜を過ごすことに(   )。",
    jpAnswer: "なった"
  },
  {
    wordNo: 380,
    word: "end",
    meaning: "終わり",
    sentence: "at the (   ) of May",
    jp: "5月の終わりに",
    jpBlank: "5月の(   )に",
    jpAnswer: "終わり"
  },
  {
    wordNo: 380,
    word: "end",
    meaning: "目的",
    sentence: "a means to an (   )",
    jp: "目的のための手段",
    jpBlank: "(   )のための手段",
    jpAnswer: "目的"
  },
  {
    wordNo: 381,
    word: "cause",
    meaning: "引き起こす",
    sentence: "(   ) trouble",
    jp: "面倒を引き起こす",
    jpBlank: "面倒を(   )",
    jpAnswer: "引き起こす"
  },
  {
    wordNo: 381,
    word: "cause",
    meaning: "原因",
    sentence: "the root (   ) of the war",
    jp: "その戦争の根本的な原因",
    jpBlank: "その戦争の根本的な(   )",
    jpAnswer: "原因"
  },
  {
    wordNo: 382,
    word: "affects",
    meaning: "〜に影響を与える，作用する",
    sentence: "Lack of sleep seriously (   ) your performance at work.",
    jp: "睡眠不足は仕事（の出来栄え）に悪影響を及ぼす。",
    jpBlank: "睡眠不足は仕事（(   )）に悪影響を及ぼす。",
    jpAnswer: "の出来栄え"
  },
  {
    wordNo: 383,
    word: "way",
    meaning: "方法",
    sentence: "my (   ) of studying",
    jp: "私の勉強の仕方",
    jpBlank: "(   )方",
    jpAnswer: "私の勉強の仕"
  },
  {
    wordNo: 383,
    word: "way",
    meaning: "〜の点で",
    sentence: "We differ in this (   ).",
    jp: "この点において私たちは異なる。",
    jpBlank: "この点において私たちは異(   )。",
    jpAnswer: "なる"
  },
  {
    wordNo: 383,
    word: "way",
    meaning: "道",
    sentence: "go all the (   ) to Tokyo",
    jp: "はるばる（長い道中を）東京まで行く",
    jpBlank: "はるばる（(   )）東京まで行く",
    jpAnswer: "長い道中を"
  },
  {
    wordNo: 383,
    word: "way",
    meaning: "はるかに",
    sentence: "His IQ is (   ) above average.",
    jp: "彼の知能指数は平均よりはるかに上だ。",
    jpBlank: "彼の知能指数は平均より(   )上だ。",
    jpAnswer: "はるかに"
  },
  {
    wordNo: 384,
    word: "manner",
    meaning: "方法",
    sentence: "behave in a responsible (   )",
    jp: "責任ある方法でふるまう",
    jpBlank: "責任ある(   )でふるまう",
    jpAnswer: "方法"
  },
  {
    wordNo: 384,
    word: "manner",
    meaning: "話し方",
    sentence: "his (   ) of speaking",
    jp: "彼の話し方",
    jpBlank: "彼の(   )",
    jpAnswer: "話し方"
  },
  {
    wordNo: 384,
    word: "manners",
    meaning: "マナー",
    sentence: "have [know] no (   )",
    jp: "マナーを知らない",
    jpBlank: "(   )を知らない",
    jpAnswer: "マナー"
  }
],
385: [
  {
    wordNo: 385,
    word: "purpose",
    meaning: "目的",
    sentence: "What is the (   ) of your visit?",
    jp: "あなたの訪問の目的は何ですか。",
    jpBlank: "あなたの訪問の(   )は何ですか。",
    jpAnswer: "目的"
  },
  {
    wordNo: 386,
    word: "sake",
    meaning: "ため",
    sentence: "for the (   ) of your health",
    jp: "健康のため",
    jpBlank: "健康の(   )",
    jpAnswer: "ため"
  },
  {
    wordNo: 386,
    word: "Sake",
    meaning: "日本酒",
    sentence: "(   ) is becoming popular among Europeans.",
    jp: "日本酒はヨーロッパの人々の間で人気が出ている。",
    jpBlank: "(   )はヨーロッパの人々の間で人気が出ている。",
    jpAnswer: "日本酒"
  },
  {
    wordNo: 387,
    word: "right",
    meaning: "ちょうど",
    sentence: "(   ) in front of me",
    jp: "私のちょうど目の前で",
    jpBlank: "私の(   )目の前で",
    jpAnswer: "ちょうど"
  },
  {
    wordNo: 387,
    word: "right",
    meaning: "正しい",
    sentence: "You are (   ).",
    jp: "君が正しいよ。",
    jpBlank: "君が(   )よ。",
    jpAnswer: "正しい"
  },
  {
    wordNo: 387,
    word: "right",
    meaning: "右の",
    sentence: "my (   ) hand",
    jp: "私の右手",
    jpBlank: "(   )",
    jpAnswer: "私の右手"
  },
  {
    wordNo: 387,
    word: "right",
    meaning: "権利",
    sentence: "the (   ) to vote",
    jp: "投票権",
    jpBlank: "(   )",
    jpAnswer: "投票権"
  },
  {
    wordNo: 388,
    word: "complete",
    meaning: "完全な",
    sentence: "a (   ) stranger",
    jp: "見ず知らずの人（完全に知らない人）",
    jpBlank: "(   )人（完全に知らない人）",
    jpAnswer: "見ず知らずの"
  },
  {
    wordNo: 388,
    word: "complete",
    meaning: "〜を完成させる",
    sentence: "This tunnel took ten years to (   ).",
    jp: "このトンネルは完成するのに10年かかった。",
    jpBlank: "このトンネルは完成するのに10(   )。",
    jpAnswer: "年かかった"
  },
  {
    wordNo: 389,
    word: "hardly",
    meaning: "ほとんど〜ない",
    sentence: "I can (   ) wait for the summer.",
    jp: "夏が待ち遠しい（ほとんど待てない）。",
    jpBlank: "(   )い（ほとんど待てない）。",
    jpAnswer: "夏が待ち遠し"
  },
  {
    wordNo: 389,
    word: "hardly",
    meaning: "めったに〜ない",
    sentence: "He (   ) ever smiles.",
    jp: "彼はめったに笑わない。",
    jpBlank: "彼はめったに(   )。",
    jpAnswer: "笑わない"
  },
  {
    wordNo: 390,
    word: "almost",
    meaning: "ほとんど",
    sentence: "I go to the gym (   ) every day.",
    jp: "ほとんど毎日ジムに通っている。",
    jpBlank: "(   )毎日ジムに通っている。",
    jpAnswer: "ほとんど"
  },
  {
    wordNo: 391,
    word: "partly",
    meaning: "ある程度，部分的に",
    sentence: "I am (   ) to blame.",
    jp: "私にも一部責任がある。",
    jpBlank: "私にも一部責(   )。",
    jpAnswer: "任がある"
  },
  {
    wordNo: 392,
    word: "indeed",
    meaning: "本当に",
    sentence: "He is (   ) a kind person.",
    jp: "彼は本当に親切な人です。",
    jpBlank: "彼は(   )親切な人です。",
    jpAnswer: "本当に"
  },
  {
    wordNo: 392,
    word: "Indeed",
    meaning: "確かに",
    sentence: "(   ), he is young, but he is very smart.",
    jp: "確かに彼は若いですが，とても賢い。",
    jpBlank: "(   )彼は若いですが，とても賢い。",
    jpAnswer: "確かに"
  },
  {
    wordNo: 393,
    word: "Even",
    meaning: "〜でさえ",
    sentence: "(   ) Homer sometimes nods.",
    jp: "弘法にも筆の誤り。",
    jpBlank: "弘法にも筆の(   )。",
    jpAnswer: "誤り"
  },
  {
    wordNo: 393,
    word: "even",
    meaning: "さらに",
    sentence: "Things became (   ) more difficult.",
    jp: "事態はさらに難しくなった。",
    jpBlank: "事態は(   )難しくなった。",
    jpAnswer: "さらに"
  },
  {
    wordNo: 393,
    word: "even",
    meaning: "偶数の",
    sentence: "(   ) numbers",
    jp: "偶数",
    jpBlank: "(   )",
    jpAnswer: "偶数"
  },
  {
    wordNo: 393,
    word: "even",
    meaning: "平らな，揃った",
    sentence: "white, (   ) teeth",
    jp: "白くきれいにそろった歯",
    jpBlank: "白くきれいに(   )歯",
    jpAnswer: "そろった"
  },
  {
    wordNo: 393,
    word: "even",
    meaning: "ちょうど",
    sentence: "It cost 10 dollars (   ).",
    jp: "ちょうど10ドルでした。",
    jpBlank: "(   )10ドルでした。",
    jpAnswer: "ちょうど"
  },
  {
    wordNo: 394,
    word: "exactly",
    meaning: "正確に",
    sentence: "Where (   ) did you stay in Australia?",
    jp: "オーストラリアの正確にはどこに滞在したのですか。",
    jpBlank: "オーストラリアの(   )はどこに滞在したのですか。",
    jpAnswer: "正確に"
  },
  {
    wordNo: 394,
    word: "Exactly",
    meaning: "そのとおり",
    sentence: "\"(   ).\" / \"Not exactly.\"",
    jp: "「そのとおりです」「ちょっと違います」。",
    jpBlank: "「(   )です」「ちょっと違います」。",
    jpAnswer: "そのとおり"
  },
  {
    wordNo: 395,
    word: "gradually",
    meaning: "徐々に",
    sentence: "Land prices are (   ) increasing.",
    jp: "土地の値段が徐々に上がっている。",
    jpBlank: "土地の値段が(   )上がっている。",
    jpAnswer: "徐々に"
  },
  {
    wordNo: 396,
    word: "therefore",
    meaning: "それゆえに",
    sentence: "Even experts are only human, and (   ) mistakes sometimes occur.",
    jp: "専門家でもただの人間だ。それゆえ，ミスが時々起きる。",
    jpBlank: "専門家でもただの人間だ。それゆえ，ミスが時々(   )。",
    jpAnswer: "起きる"
  },
  {
    wordNo: 397,
    word: "instead",
    meaning: "代わりに",
    sentence: "If you can't make it, your mother may go (   ).",
    jp: "もし君が行けないのなら，君のお母さんが代わりに行ってもよい。",
    jpBlank: "もし君が行けないのなら，君のお母さんが(   )行ってもよい。",
    jpAnswer: "代わりに"
  },
  {
    wordNo: 397,
    word: "instead of",
    meaning: "代わりに",
    sentence: "take the stairs (   ) the elevator",
    jp: "エレベーターの代わりに階段を使う",
    jpBlank: "エレベーターの(   )階段を使う",
    jpAnswer: "代わりに"
  },
  {
    wordNo: 398,
    word: "until",
    meaning: "〜まで（ずっと）",
    sentence: "We are open (   ) 11 p.m. on weekdays.",
    jp: "平日は午後11時まで営業しています。",
    jpBlank: "平日は午後11時まで営業し(   )。",
    jpAnswer: "ています"
  },
  {
    wordNo: 398,
    word: "until",
    meaning: "〜して初めて",
    sentence: "Stay here (   ) I get back.",
    jp: "私が戻るまでここにいて。",
    jpBlank: "私が戻る(   )ここにいて。",
    jpAnswer: "まで"
  },
  {
    wordNo: 399,
    word: "besides",
    meaning: "〜に加えて",
    sentence: "learn another foreign language (   ) English",
    jp: "英語以外の外国語を勉強する",
    jpBlank: "英語(   )の外国語を勉強する",
    jpAnswer: "以外"
  },
  {
    wordNo: 399,
    word: "besides",
    meaning: "おまけに",
    sentence: "It's too late to go out; (   ), it's snowing.",
    jp: "外出するには遅すぎだし，おまけに，雪が降っている。",
    jpBlank: "外出するには遅すぎだし，(   )，雪が降っている。",
    jpAnswer: "おまけに"
  },
  {
    wordNo: 400,
    word: "except",
    meaning: "〜を除いて",
    sentence: "Everybody was asleep (   ) (for) him.",
    jp: "彼以外は皆眠っていた。",
    jpBlank: "彼(   )は皆眠っていた。",
    jpAnswer: "以外"
  },
  {
    wordNo: 400,
    word: "Except for",
    meaning: "〜を除けば",
    sentence: "(   ) a dog, the park was empty.",
    jp: "1匹のイヌを除いて，公園には誰もいなかった。",
    jpBlank: "1匹のイヌを除(   )，公園には誰もいなかった。",
    jpAnswer: "いて"
  },
  {
    wordNo: 401,
    word: "debate",
    meaning: "討論",
    sentence: "the (   ) on whaling",
    jp: "捕鯨に関する討論",
    jpBlank: "捕鯨に関する(   )",
    jpAnswer: "討論"
  },
  {
    wordNo: 401,
    word: "debate",
    meaning: "〜を討論する",
    sentence: "(   ) the pros and cons of this",
    jp: "この是非について話し合う",
    jpBlank: "この是非について(   )",
    jpAnswer: "話し合う"
  },
  {
    wordNo: 402,
    word: "criticizing",
    meaning: "批判する",
    sentence: "Stop (   ) my cooking!",
    jp: "私の料理を批判するのをやめて。",
    jpBlank: "私の料理を(   )するのをやめて。",
    jpAnswer: "批判"
  },
  {
    wordNo: 403,
    word: "accuse",
    meaning: "非難する",
    sentence: "(   ) her of lying",
    jp: "うそをついたことで彼女を非難する",
    jpBlank: "うそをついたことで彼女を(   )",
    jpAnswer: "非難する"
  },
  {
    wordNo: 403,
    word: "accuse",
    meaning: "告訴する",
    sentence: "(   ) him of murder",
    jp: "殺人で彼を告訴する",
    jpBlank: "殺人で彼を(   )",
    jpAnswer: "告訴する"
  },
  {
    wordNo: 404,
    word: "insist",
    meaning: "言い張る",
    sentence: "(   ) on returning home",
    jp: "家に帰ると言い張る",
    jpBlank: "家に帰ると(   )",
    jpAnswer: "言い張る"
  },
  {
    wordNo: 404,
    word: "insisted",
    meaning: "強く求める",
    sentence: "I (   ) that she wait.",
    jp: "私は彼女が待つように求めた。",
    jpBlank: "私は彼女が待つように(   )。",
    jpAnswer: "求めた"
  },
  {
    wordNo: 405,
    word: "object",
    meaning: "反対する",
    sentence: "(   ) to my studying abroad",
    jp: "私の留学に反対する",
    jpBlank: "私の留学に(   )",
    jpAnswer: "反対する"
  },
  {
    wordNo: 405,
    word: "object",
    meaning: "物",
    sentence: "a solid (   )",
    jp: "硬い物",
    jpBlank: "硬い(   )",
    jpAnswer: "物"
  },
  {
    wordNo: 405,
    word: "object",
    meaning: "目的",
    sentence: "The (   ) of this game is to develop children's vocabulary.",
    jp: "このゲームの目的は子どもの語彙を増やすことだ。",
    jpBlank: "このゲームの(   )は子どもの語彙を増やすことだ。",
    jpAnswer: "目的"
  },
  {
    wordNo: 405,
    word: "object",
    meaning: "対象",
    sentence: "an (   ) of pity",
    jp: "哀れみの対象",
    jpBlank: "哀れみの(   )",
    jpAnswer: "対象"
  },
  {
    wordNo: 406,
    word: "protest",
    meaning: "抗議する",
    sentence: "(   ) against nuclear tests",
    jp: "核実験に抗議する",
    jpBlank: "核実験に(   )",
    jpAnswer: "抗議する"
  },
  {
    wordNo: 406,
    word: "protest",
    meaning: "抗議",
    sentence: "non-violent (   )",
    jp: "非暴力の抗議",
    jpBlank: "非暴力の(   )",
    jpAnswer: "抗議"
  },
  {
    wordNo: 407,
    word: "controversial",
    meaning: "論争を招く，物議をかもす",
    sentence: "a highly (   ) issue",
    jp: "非常に論争になっている問題",
    jpBlank: "(   )なっている問題",
    jpAnswer: "非常に論争に"
  },
  {
    wordNo: 408,
    word: "bound",
    meaning: "きっと〜する",
    sentence: "He is (   ) to be in the classroom now.",
    jp: "今彼はきっと教室にいるはずだ。",
    jpBlank: "今彼はきっと教室にいるは(   )。",
    jpAnswer: "ずだ"
  },
  {
    wordNo: 408,
    word: "bound",
    meaning: "〜行きで",
    sentence: "the Nozomi Superexpress (   ) for Tokyo",
    jp: "東京行きののぞみ号",
    jpBlank: "東京行きのの(   )",
    jpAnswer: "ぞみ号"
  },
  {
    wordNo: 409,
    word: "bet",
    meaning: "きっと〜だと思う",
    sentence: "I'll (   ) (that) he's coming.",
    jp: "きっと彼は来ると思う。",
    jpBlank: "きっと彼は来(   )。",
    jpAnswer: "ると思う"
  },
  {
    wordNo: 409,
    word: "bet",
    meaning: "賭ける",
    sentence: "(   ) 500 yen on a horse",
    jp: "馬に500円を賭ける",
    jpBlank: "馬に500円を(   )",
    jpAnswer: "賭ける"
  },
  {
    wordNo: 410,
    word: "demand",
    meaning: "要求する",
    sentence: "(   ) an apology",
    jp: "謝罪を要求する",
    jpBlank: "謝罪を(   )",
    jpAnswer: "要求する"
  },
  {
    wordNo: 410,
    word: "demand",
    meaning: "需要",
    sentence: "supply and (   )",
    jp: "需要と供給",
    jpBlank: "(   )と供給",
    jpAnswer: "需要"
  },
  {
    wordNo: 411,
    word: "desire",
    meaning: "願望",
    sentence: "have a strong (   ) to study in the U.K.",
    jp: "イギリスに留学したいという強い願望をもつ",
    jpBlank: "イギリスに留学したいという強い(   )をもつ",
    jpAnswer: "願望"
  },
  {
    wordNo: 411,
    word: "desire",
    meaning: "強く望む",
    sentence: "(   ) to marry her",
    jp: "彼女と結婚したいと強く望む",
    jpBlank: "彼女と結婚したいと(   )",
    jpAnswer: "強く望む"
  },
  {
    wordNo: 412,
    word: "praise",
    meaning: "褒める",
    sentence: "(   ) the man for his diligence",
    jp: "その男の勤勉さを褒める",
    jpBlank: "その男の勤勉さを(   )",
    jpAnswer: "褒める"
  },
  {
    wordNo: 412,
    word: "praise",
    meaning: "賞賛",
    sentence: "His novel won high (   ).",
    jp: "彼の小説は絶賛された。",
    jpBlank: "彼の小説は(   )された。",
    jpAnswer: "絶賛"
  },
  {
    wordNo: 413,
    word: "honor",
    meaning: "名誉，栄誉",
    sentence: "It is an (   ) to be here.",
    jp: "お招き頂きありがとうございます。",
    jpBlank: "(   )頂きありがとうございます。",
    jpAnswer: "お招き"
  },
  {
    wordNo: 413,
    word: "honor",
    meaning: "敬う",
    sentence: "(   ) my parents",
    jp: "両親を敬う",
    jpBlank: "両親を(   )",
    jpAnswer: "敬う"
  },
  {
    wordNo: 414,
    word: "chat",
    meaning: "おしゃべりする",
    sentence: "(   ) over tea",
    jp: "お茶を飲みながらおしゃべりする",
    jpBlank: "お茶を飲みながら(   )",
    jpAnswer: "おしゃべりする"
  },
  {
    wordNo: 414,
    word: "chat",
    meaning: "おしゃべり",
    sentence: "enjoy a (   ) with neighbors",
    jp: "近所の人たちとのおしゃべりを楽しむ",
    jpBlank: "近所の人たちとの(   )を楽しむ",
    jpAnswer: "おしゃべり"
  }
],
415: [
  {
    wordNo: 415,
    word: "refer",
    meaning: "言及する，参照する",
    sentence: "(   ) to my childhood",
    jp: "私の子どものころについて触れる",
    jpBlank: "私の子どものころについて(   )",
    jpAnswer: "触れる"
  },
  {
    wordNo: 415,
    word: "refer",
    meaning: "指す",
    sentence: "What does the underlined \"it\" (   ) to?",
    jp: "下線を引いた \"it\" の指すものは何か。",
    jpBlank: "下線を引いた \"it\" の(   )ものは何か。",
    jpAnswer: "指す"
  },
  {
    wordNo: 416,
    word: "mention",
    meaning: "〜について述べる，言及する",
    sentence: "You'd better not (   ) it.",
    jp: "それには触れないほうがいい。",
    jpBlank: "それには(   )ほうがいい。",
    jpAnswer: "触れない"
  },
  {
    wordNo: 417,
    word: "convey",
    meaning: "伝える",
    sentence: "(   ) my feelings by touching her hand",
    jp: "彼女の手に触れて，気持ちを伝える",
    jpBlank: "彼女の手に触れて，気持ちを(   )",
    jpAnswer: "伝える"
  },
  {
    wordNo: 417,
    word: "conveyed",
    meaning: "〜を運ぶ",
    sentence: "Blood is (   ) to the heart by the veins.",
    jp: "血液は静脈から心臓へと運ばれる。",
    jpBlank: "血液は静脈から心臓へと(   )。",
    jpAnswer: "運ばれる"
  },
  {
    wordNo: 418,
    word: "demonstrate",
    meaning: "〜をはっきり示す，実演する",
    sentence: "(   ) my real ability",
    jp: "実力を発揮する（真の実力を示す）",
    jpBlank: "(   )る（真の実力を示す）",
    jpAnswer: "実力を発揮す"
  },
  {
    wordNo: 419,
    word: "emphasize",
    meaning: "強調する",
    sentence: "(   ) the importance of breakfast",
    jp: "朝食の重要性を強調する",
    jpBlank: "朝食の重要性を(   )",
    jpAnswer: "強調する"
  },
  {
    wordNo: 420,
    word: "exaggerate",
    meaning: "〜を誇張する",
    sentence: "greatly (   ) a story",
    jp: "話をとても大げさに言う",
    jpBlank: "話をとても(   )言う",
    jpAnswer: "大げさに"
  },
  {
    wordNo: 420,
    word: "exaggerates",
    meaning: "大げさに言う",
    sentence: "He often (   ) when talking about fish he caught.",
    jp: "彼は釣った魚について話すときに大げさに言う。",
    jpBlank: "彼は釣った魚について話すときに(   )。",
    jpAnswer: "大げさに言う"
  },
  {
    wordNo: 421,
    word: "reply",
    meaning: "返事をする，答える",
    sentence: "I asked him why, but he didn't (   ).",
    jp: "彼になぜかと尋ねたが，彼は返事をしなかった。",
    jpBlank: "彼になぜかと尋ねたが，彼は(   )しなかった。",
    jpAnswer: "返事を"
  },
  {
    wordNo: 421,
    word: "reply",
    meaning: "返事",
    sentence: "I look forward to your (   ).",
    jp: "あなたの返事を楽しみにしています。",
    jpBlank: "あなたの(   )を楽しみにしています。",
    jpAnswer: "返事"
  },
  {
    wordNo: 422,
    word: "respond",
    meaning: "返答する，対応する",
    sentence: "(   ) to a question",
    jp: "質問に回答する",
    jpBlank: "(   )る",
    jpAnswer: "質問に回答す"
  },
  {
    wordNo: 422,
    word: "respond",
    meaning: "反応する",
    sentence: "(   ) quickly to customer complaints",
    jp: "客のクレームに素早く対応する",
    jpBlank: "客のクレームに素早く対応(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 423,
    word: "whisper",
    meaning: "ささやく",
    sentence: "(   ) in her ear",
    jp: "彼女の耳元でささやく",
    jpBlank: "彼女の耳元で(   )",
    jpAnswer: "ささやく"
  },
  {
    wordNo: 423,
    word: "whisper",
    meaning: "ささやき",
    sentence: "talk in a (   )",
    jp: "小声で話す",
    jpBlank: "(   )",
    jpAnswer: "小声で話す"
  },
  {
    wordNo: 424,
    word: "remark",
    meaning: "発言",
    sentence: "his casual (   )",
    jp: "彼の何気なく言った発言",
    jpBlank: "彼の何気なく言った(   )",
    jpAnswer: "発言"
  },
  {
    wordNo: 424,
    word: "remarked",
    meaning: "〜と述べる",
    sentence: "He (   ) that the pot was very old.",
    jp: "そのつぼはとても古いものだと彼は言った。",
    jpBlank: "そのつぼはとても古いものだと彼は(   )。",
    jpAnswer: "言った"
  },
  {
    wordNo: 425,
    word: "observe",
    meaning: "観察する",
    sentence: "(   ) the behavior of birds",
    jp: "鳥の行動を観察する",
    jpBlank: "鳥の行動を(   )",
    jpAnswer: "観察する"
  },
  {
    wordNo: 425,
    word: "observe",
    meaning: "述べる",
    sentence: "(   ) that humans fall into three social classes",
    jp: "人間は3つの社会集団に分かれると述べる",
    jpBlank: "人間は3つの社会集団に分かれると(   )",
    jpAnswer: "述べる"
  },
  {
    wordNo: 425,
    word: "observe",
    meaning: "遵守する",
    sentence: "(   ) the school regulations",
    jp: "校則を守る",
    jpBlank: "(   )",
    jpAnswer: "校則を守る"
  },
  {
    wordNo: 425,
    word: "observe",
    meaning: "祝う",
    sentence: "(   ) Christmas",
    jp: "クリスマスを祝う",
    jpBlank: "クリスマスを(   )",
    jpAnswer: "祝う"
  },
  {
    wordNo: 426,
    word: "theory",
    meaning: "理論",
    sentence: "Your plan is excellent in (   ).",
    jp: "あなたの計画は理論上はすばらしい。",
    jpBlank: "あなたの計画は(   )上はすばらしい。",
    jpAnswer: "理論"
  },
  {
    wordNo: 426,
    word: "theory",
    meaning: "学説",
    sentence: "publish a new (   )",
    jp: "新しい学説を発表する",
    jpBlank: "新しい(   )を発表する",
    jpAnswer: "学説"
  },
  {
    wordNo: 427,
    word: "analysis",
    meaning: "分析",
    sentence: "handwriting (   )",
    jp: "筆跡鑑定（分析）",
    jpBlank: "(   )（分析）",
    jpAnswer: "筆跡鑑定"
  },
  {
    wordNo: 428,
    word: "phenomena",
    meaning: "現象",
    sentence: "natural (   )",
    jp: "自然現象",
    jpBlank: "自然(   )",
    jpAnswer: "現象"
  },
  {
    wordNo: 428,
    word: "phenomenon",
    meaning: "特異なもの，天才",
    sentence: "a child (   )",
    jp: "神童",
    jpBlank: "(   )",
    jpAnswer: "神童"
  },
  {
    wordNo: 429,
    word: "device",
    meaning: "装置",
    sentence: "a drone with a GPS (   )",
    jp: "GPS装置を搭載したドローン",
    jpBlank: "GPS(   )を搭載したドローン",
    jpAnswer: "装置"
  },
  {
    wordNo: 430,
    word: "experiment",
    meaning: "実験",
    sentence: "carry out a chemical (   )",
    jp: "化学の実験をする",
    jpBlank: "化学の(   )をする",
    jpAnswer: "実験"
  },
  {
    wordNo: 430,
    word: "experiment",
    meaning: "実験する",
    sentence: "(   ) with a new medicine",
    jp: "新薬で実験する",
    jpBlank: "新薬で(   )",
    jpAnswer: "実験する"
  },
  {
    wordNo: 431,
    word: "chemicals",
    meaning: "化学物質",
    sentence: "(   ) that are harmful to the environment",
    jp: "環境に有害な化学物質",
    jpBlank: "環境に有害な(   )",
    jpAnswer: "化学物質"
  },
  {
    wordNo: 431,
    word: "chemical",
    meaning: "化学の",
    sentence: "a (   ) symbol",
    jp: "化学記号",
    jpBlank: "(   )記号",
    jpAnswer: "化学"
  },
  {
    wordNo: 432,
    word: "fuels",
    meaning: "燃料",
    sentence: "burn fossil (   )",
    jp: "化石燃料を燃やす",
    jpBlank: "化石(   )を燃やす",
    jpAnswer: "燃料"
  },
  {
    wordNo: 432,
    word: "fuel",
    meaning: "〜を大きくする，煽る",
    sentence: "(   ) her fear",
    jp: "彼女の恐怖を増大させる",
    jpBlank: "彼女の恐怖を(   )",
    jpAnswer: "増大させる"
  },
  {
    wordNo: 433,
    word: "nuclear",
    meaning: "原子力の，核の",
    sentence: "a (   ) power plant",
    jp: "原子力発電所",
    jpBlank: "(   )発電所",
    jpAnswer: "原子力"
  },
  {
    wordNo: 434,
    word: "Statistics",
    meaning: "統計",
    sentence: "(   ) show that younger people prefer football to baseball.",
    jp: "統計によると，若年層は野球よりサッカーを好むようだ。",
    jpBlank: "(   )によると，若年層は野球よりサッカーを好むようだ。",
    jpAnswer: "統計"
  },
  {
    wordNo: 434,
    word: "statistics",
    meaning: "統計学",
    sentence: "mathematical (   )",
    jp: "数理統計学",
    jpBlank: "数理(   )",
    jpAnswer: "統計学"
  },
  {
    wordNo: 435,
    word: "pursue",
    meaning: "〜を追求する",
    sentence: "(   ) a career in journalism",
    jp: "報道関係の道に進む",
    jpBlank: "報道関係の道に(   )",
    jpAnswer: "進む"
  },
  {
    wordNo: 435,
    word: "pursue",
    meaning: "〜を追跡する",
    sentence: "(   ) a criminal",
    jp: "犯人を追いかける",
    jpBlank: "犯人を追いか(   )",
    jpAnswer: "ける"
  },
  {
    wordNo: 436,
    word: "accomplish",
    meaning: "やり遂げる",
    sentence: "(   ) this task",
    jp: "この仕事をやり遂げる",
    jpBlank: "この仕事を(   )",
    jpAnswer: "やり遂げる"
  },
  {
    wordNo: 437,
    word: "overcome",
    meaning: "克服する",
    sentence: "(   ) my shyness",
    jp: "私の内気なところを克服する",
    jpBlank: "私の内気なところを(   )",
    jpAnswer: "克服する"
  },
  {
    wordNo: 438,
    word: "fulfill",
    meaning: "果たす",
    sentence: "(   ) a childhood dream",
    jp: "子どものころの夢を果たす",
    jpBlank: "子どものころの夢を(   )",
    jpAnswer: "果たす"
  },
  {
    wordNo: 438,
    word: "fulfill",
    meaning: "満たす",
    sentence: "(   ) our requirements",
    jp: "私たちの要求を満たす",
    jpBlank: "私たちの要求を(   )",
    jpAnswer: "満たす"
  },
  {
    wordNo: 439,
    word: "devote",
    meaning: "ささげる",
    sentence: "(   ) my life to helping others",
    jp: "人助けに人生をささげる",
    jpBlank: "人助けに人生を(   )",
    jpAnswer: "ささげる"
  },
  {
    wordNo: 440,
    word: "strive",
    meaning: "努力する",
    sentence: "(   ) to cut costs",
    jp: "経費削減に努力する",
    jpBlank: "経費削減に(   )",
    jpAnswer: "努力する"
  },
  {
    wordNo: 441,
    word: "aim",
    meaning: "〜しようとする",
    sentence: "(   ) to finish by Wednesday",
    jp: "水曜日までに終わらせるつもりだ",
    jpBlank: "水曜日までに終わらせる(   )",
    jpAnswer: "つもりだ"
  },
  {
    wordNo: 441,
    word: "aimed",
    meaning: "〜向けだ",
    sentence: "This book is (   ) at teenagers.",
    jp: "この本は10代の若者向けです。",
    jpBlank: "この本は10代の若者向け(   )。",
    jpAnswer: "です"
  },
  {
    wordNo: 441,
    word: "aim",
    meaning: "狙い",
    sentence: "the (   ) of this course",
    jp: "この講座の狙い",
    jpBlank: "この講座の(   )",
    jpAnswer: "狙い"
  },
  {
    wordNo: 442,
    word: "challenge",
    meaning: "課題",
    sentence: "face a big (   )",
    jp: "大きな課題に直面する",
    jpBlank: "大きな(   )に直面する",
    jpAnswer: "課題"
  },
  {
    wordNo: 442,
    word: "challenge",
    meaning: "異議を唱える",
    sentence: "(   ) the decision",
    jp: "その決定に異議を唱える",
    jpBlank: "その決定に(   )",
    jpAnswer: "異議を唱える"
  },
  {
    wordNo: 443,
    word: "trial",
    meaning: "試行",
    sentence: "by (   ) and error",
    jp: "試行錯誤で",
    jpBlank: "(   )錯誤で",
    jpAnswer: "試行"
  },
  {
    wordNo: 443,
    word: "trial",
    meaning: "裁判",
    sentence: "stand (   ) for murder",
    jp: "殺人罪で裁判を受ける",
    jpBlank: "殺人罪で(   )を受ける",
    jpAnswer: "裁判"
  },
  {
    wordNo: 443,
    word: "trial",
    meaning: "試練",
    sentence: "go through a bitter (   )",
    jp: "苦しい試練を受ける",
    jpBlank: "苦しい(   )を受ける",
    jpAnswer: "試練"
  },
  {
    wordNo: 444,
    word: "dizzy",
    meaning: "めまいがして",
    sentence: "I felt (   ) when I stood up.",
    jp: "立ち上がったときにめまいがした。",
    jpBlank: "立ち上がったときにめまい(   )。",
    jpAnswer: "がした"
  }
],
445: [
  {
    wordNo: 445,
    word: "appetite",
    meaning: "食欲",
    sentence: "have a hearty (   )",
    jp: "食欲が旺盛だ",
    jpBlank: "(   )が旺盛だ",
    jpAnswer: "食欲"
  },
  {
    wordNo: 446,
    word: "starving",
    meaning: "飢える",
    sentence: "A lot of people are (   ) to death in Africa.",
    jp: "アフリカでは多くの人が餓死している。",
    jpBlank: "アフリカでは多くの人が(   )している。",
    jpAnswer: "餓死"
  },
  {
    wordNo: 446,
    word: "starving",
    meaning: "とてもお腹が空いている",
    sentence: "I'm (   ). What's for dinner?",
    jp: "お腹がぺこぺこだ。夕食は何？",
    jpBlank: "お腹が(   )だ。夕食は何？",
    jpAnswer: "ぺこぺこ"
  },
  {
    wordNo: 447,
    word: "mental",
    meaning: "精神の",
    sentence: "(   ) and physical health",
    jp: "心身の健康",
    jpBlank: "(   )",
    jpAnswer: "心身の健康"
  },
  {
    wordNo: 447,
    word: "mental",
    meaning: "知的な",
    sentence: "(   ) labor",
    jp: "知的労働",
    jpBlank: "(   )労働",
    jpAnswer: "知的"
  },
  {
    wordNo: 448,
    word: "rest",
    meaning: "休憩",
    sentence: "take a (   )",
    jp: "（ちょっと）休憩する",
    jpBlank: "（ちょっと）(   )する",
    jpAnswer: "休憩"
  },
  {
    wordNo: 448,
    word: "rest",
    meaning: "残り",
    sentence: "the (   ) of the day",
    jp: "その日の残りの時間",
    jpBlank: "その日の(   )の時間",
    jpAnswer: "残り"
  },
  {
    wordNo: 448,
    word: "rest",
    meaning: "休む",
    sentence: "You need to (   ) for a while.",
    jp: "君はしばらく休む必要がある。",
    jpBlank: "君はしばらく(   )必要がある。",
    jpAnswer: "休む"
  },
  {
    wordNo: 448,
    word: "rests",
    meaning: "次第だ",
    sentence: "Our success (   ) on his ability.",
    jp: "私たちの成功は彼の能力次第だ。",
    jpBlank: "私たちの成功は彼の能力(   )。",
    jpAnswer: "次第だ"
  },
  {
    wordNo: 448,
    word: "rest",
    meaning: "休ませる",
    sentence: "(   ) my eyes",
    jp: "目を休ませる",
    jpBlank: "目を(   )",
    jpAnswer: "休ませる"
  },
  {
    wordNo: 449,
    word: "surgery",
    meaning: "手術",
    sentence: "have heart bypass (   )",
    jp: "心臓バイパス手術を受ける",
    jpBlank: "心臓バイパス(   )を受ける",
    jpAnswer: "手術"
  },
  {
    wordNo: 449,
    word: "surgery",
    meaning: "外科",
    sentence: "dental (   )",
    jp: "口腔外科",
    jpBlank: "口腔(   )",
    jpAnswer: "外科"
  },
  {
    wordNo: 450,
    word: "disease",
    meaning: "病気",
    sentence: "the risk of heart (   )",
    jp: "心臓病のリスク",
    jpBlank: "(   )ク",
    jpAnswer: "心臓病のリス"
  },
  {
    wordNo: 451,
    word: "stomachache",
    meaning: "腹痛",
    sentence: "drop out of the race because of a sudden (   )",
    jp: "突然の腹痛でレースを棄権する",
    jpBlank: "突然の(   )でレースを棄権する",
    jpAnswer: "腹痛"
  },
  {
    wordNo: 452,
    word: "symptoms",
    meaning: "症状",
    sentence: "show the (   ) of heatstroke",
    jp: "熱中症の症状が現れる",
    jpBlank: "熱中症の(   )が現れる",
    jpAnswer: "症状"
  },
  {
    wordNo: 452,
    word: "symptom",
    meaning: "兆候",
    sentence: "a (   ) of social inequality",
    jp: "社会的不平等の兆候",
    jpBlank: "社会的不平等の(   )",
    jpAnswer: "兆候"
  },
  {
    wordNo: 453,
    word: "cancer",
    meaning: "がん",
    sentence: "get (   )",
    jp: "がんになる",
    jpBlank: "(   )になる",
    jpAnswer: "がん"
  },
  {
    wordNo: 453,
    word: "Cancer",
    meaning: "かに座",
    sentence: "My star sign is (   ).",
    jp: "私の星座はかに座です。",
    jpBlank: "私の星座は(   )です。",
    jpAnswer: "かに座"
  },
  {
    wordNo: 454,
    word: "ambulances",
    meaning: "救急車",
    sentence: "fire engines and (   )",
    jp: "消防車と救急車",
    jpBlank: "消防車と(   )",
    jpAnswer: "救急車"
  },
  {
    wordNo: 455,
    word: "recover",
    meaning: "回復する",
    sentence: "(   ) from a heart attack",
    jp: "心臓発作から回復する",
    jpBlank: "心臓発作から(   )",
    jpAnswer: "回復する"
  },
  {
    wordNo: 455,
    word: "recover",
    meaning: "取り戻す",
    sentence: "(   ) the paintings stolen from the museum",
    jp: "美術館から盗まれた絵画を取り戻す",
    jpBlank: "美術館から盗まれた絵画を(   )",
    jpAnswer: "取り戻す"
  },
  {
    wordNo: 456,
    word: "sore",
    meaning: "痛い",
    sentence: "I have a (   ) throat from a cold.",
    jp: "かぜでのどが痛い。",
    jpBlank: "かぜでのどが(   )。",
    jpAnswer: "痛い"
  },
  {
    wordNo: 457,
    word: "swelled",
    meaning: "腫れる",
    sentence: "My eyelids (   ) up.",
    jp: "まぶたが腫れ上がった。",
    jpBlank: "まぶたが(   )上がった。",
    jpAnswer: "腫れ"
  },
  {
    wordNo: 457,
    word: "swelling",
    meaning: "膨らむ",
    sentence: "The balloon was (   ) more and more.",
    jp: "その風船はどんどん膨らんでいった。",
    jpBlank: "その風船はどんどん膨らん(   )。",
    jpAnswer: "でいった"
  },
  {
    wordNo: 458,
    word: "cough",
    meaning: "咳をする",
    sentence: "(   ) loudly",
    jp: "大きく咳をする",
    jpBlank: "大きく(   )",
    jpAnswer: "咳をする"
  },
  {
    wordNo: 458,
    word: "cough",
    meaning: "咳",
    sentence: "I have a bad (   ).",
    jp: "咳がひどい。",
    jpBlank: "(   )がひどい。",
    jpAnswer: "咳"
  },
  {
    wordNo: 459,
    word: "bleed",
    meaning: "出血する",
    sentence: "My nose has started to (   ).",
    jp: "鼻血が出てきた。",
    jpBlank: "鼻血が(   )。",
    jpAnswer: "出てきた"
  },
  {
    wordNo: 460,
    word: "faint",
    meaning: "かすかな",
    sentence: "(   ) pencil lines",
    jp: "かすかな鉛筆の跡",
    jpBlank: "(   )鉛筆の跡",
    jpAnswer: "かすかな"
  },
  {
    wordNo: 460,
    word: "faint",
    meaning: "気絶する",
    sentence: "(   ) in the extreme heat",
    jp: "猛暑の中で気絶する",
    jpBlank: "猛暑の中で(   )",
    jpAnswer: "気絶する"
  },
  {
    wordNo: 460,
    word: "faint",
    meaning: "気絶",
    sentence: "fall down in a (   )",
    jp: "気絶して倒れる",
    jpBlank: "(   )して倒れる",
    jpAnswer: "気絶"
  },
  {
    wordNo: 461,
    word: "exhausted",
    meaning: "〜を疲れ果てさせる",
    sentence: "I am (   ) from walking all day.",
    jp: "1日中歩いてくたくただ。",
    jpBlank: "1日中歩いて(   )。",
    jpAnswer: "くたくただ"
  },
  {
    wordNo: 461,
    word: "exhausted",
    meaning: "使い果たす",
    sentence: "I have (   ) my savings.",
    jp: "貯金を使い果たした。",
    jpBlank: "貯金を(   )。",
    jpAnswer: "使い果たした"
  },
  {
    wordNo: 461,
    word: "exhaust",
    meaning: "排気ガス",
    sentence: "automobile (   ) fumes",
    jp: "自動車の排気ガス",
    jpBlank: "自動車の(   )",
    jpAnswer: "排気ガス"
  },
  {
    wordNo: 462,
    word: "cure",
    meaning: "〜を治療する",
    sentence: "(   ) you of your disease",
    jp: "あなたの病気を治す",
    jpBlank: "あなたの病気(   )",
    jpAnswer: "を治す"
  },
  {
    wordNo: 462,
    word: "cure",
    meaning: "治療法",
    sentence: "a (   ) for a headache",
    jp: "頭痛の治療法",
    jpBlank: "頭痛の(   )",
    jpAnswer: "治療法"
  },
  {
    wordNo: 463,
    word: "disabled",
    meaning: "障がいのある",
    sentence: "He is physically (   ).",
    jp: "彼は身体に障がいがある。",
    jpBlank: "彼は身体に障(   )。",
    jpAnswer: "がいがある"
  },
  {
    wordNo: 463,
    word: "disabled",
    meaning: "障がい者",
    sentence: "a toilet for the (   )",
    jp: "障がい者用のトイレ",
    jpBlank: "(   )用のトイレ",
    jpAnswer: "障がい者"
  },
  {
    wordNo: 464,
    word: "stiff",
    meaning: "痛い",
    sentence: "Desk work gives me a (   ) back.",
    jp: "デスクワークで腰が痛い。",
    jpBlank: "デスクワークで腰が(   )。",
    jpAnswer: "痛い"
  },
  {
    wordNo: 464,
    word: "stiff",
    meaning: "堅苦しい",
    sentence: "behave in a (   ) manner",
    jp: "堅苦しい感じにふるまう",
    jpBlank: "(   )感じにふるまう",
    jpAnswer: "堅苦しい"
  },
  {
    wordNo: 465,
    word: "muscles",
    meaning: "筋肉",
    sentence: "develop my arm (   )",
    jp: "腕の筋肉をつける",
    jpBlank: "腕の(   )をつける",
    jpAnswer: "筋肉"
  },
  {
    wordNo: 466,
    word: "tongue",
    meaning: "舌",
    sentence: "stick my (   ) out at him",
    jp: "彼にあかんべえをする。",
    jpBlank: "彼に(   )をする。",
    jpAnswer: "あかんべえ"
  },
  {
    wordNo: 466,
    word: "tongue",
    meaning: "言葉遣い",
    sentence: "Watch your (   ).",
    jp: "言葉遣いに気をつけなさい。",
    jpBlank: "(   )に気をつけなさい。",
    jpAnswer: "言葉遣い"
  },
  {
    wordNo: 466,
    word: "tongue",
    meaning: "口",
    sentence: "have a sharp (   )",
    jp: "口が悪い",
    jpBlank: "(   )が悪い",
    jpAnswer: "口"
  },
  {
    wordNo: 467,
    word: "sense",
    meaning: "感覚",
    sentence: "lose my (   ) of time",
    jp: "時間の感覚をなくす",
    jpBlank: "時間の(   )をなくす",
    jpAnswer: "感覚"
  },
  {
    wordNo: 467,
    word: "sense",
    meaning: "分別",
    sentence: "common (   )",
    jp: "常識",
    jpBlank: "(   )",
    jpAnswer: "常識"
  },
  {
    wordNo: 467,
    word: "sense",
    meaning: "意味",
    sentence: "in a broad [narrow] (   )",
    jp: "広い［狭い］意味では",
    jpBlank: "広い［狭い］(   )では",
    jpAnswer: "意味"
  },
  {
    wordNo: 467,
    word: "sense",
    meaning: "感じる",
    sentence: "(   ) that something is wrong",
    jp: "何かがおかしいと感じる",
    jpBlank: "何かがおかしいと(   )",
    jpAnswer: "感じる"
  },
  {
    wordNo: 468,
    word: "sweat",
    meaning: "汗",
    sentence: "wipe the (   ) off my forehead",
    jp: "額の汗をぬぐう",
    jpBlank: "額の(   )をぬぐう",
    jpAnswer: "汗"
  },
  {
    wordNo: 468,
    word: "sweat",
    meaning: "汗をかく",
    sentence: "(   ) a lot",
    jp: "汗だくになる（たくさん汗をかく）",
    jpBlank: "(   )（たくさん汗をかく）",
    jpAnswer: "汗だくになる"
  },
  {
    wordNo: 469,
    word: "gender",
    meaning: "性別",
    sentence: "regardless of age or (   )",
    jp: "年齢，性別とは無関係に",
    jpBlank: "年齢，(   )とは無関係に",
    jpAnswer: "性別"
  },
  {
    wordNo: 470,
    word: "nationality",
    meaning: "国籍",
    sentence: "\"What is your (   )?\" \"I'm Japanese.\"",
    jp: "「あなたの国籍は？」「日本人です」",
    jpBlank: "「あなたの(   )は？」「日本人です」",
    jpAnswer: "国籍"
  },
  {
    wordNo: 471,
    word: "citizens",
    meaning: "市民",
    sentence: "the population of senior (   )",
    jp: "高齢者人口",
    jpBlank: "(   )",
    jpAnswer: "高齢者人口"
  },
  {
    wordNo: 471,
    word: "citizens",
    meaning: "国民",
    sentence: "British (   ) living in Japan",
    jp: "日本に住むイギリス人",
    jpBlank: "日本に住むイギリス(   )",
    jpAnswer: "人"
  },
  {
    wordNo: 472,
    word: "rights",
    meaning: "公民の",
    sentence: "civil (   )",
    jp: "公民権",
    jpBlank: "(   )権",
    jpAnswer: "公民"
  },
  {
    wordNo: 472,
    word: "War",
    meaning: "国内の",
    sentence: "the Civil (   )",
    jp: "アメリカ南北戦争",
    jpBlank: "アメリカ南北(   )",
    jpAnswer: "戦争"
  },
  {
    wordNo: 472,
    word: "civil",
    meaning: "礼儀正しい",
    sentence: "She is (   ) but not friendly.",
    jp: "彼女は礼儀正しいが友好的ではない。",
    jpBlank: "彼女は(   )が友好的ではない。",
    jpAnswer: "礼儀正しい"
  },
  {
    wordNo: 473,
    word: "discrimination",
    meaning: "人種の",
    sentence: "racial (   )",
    jp: "人種差別",
    jpBlank: "(   )差別",
    jpAnswer: "人種"
  },
  {
    wordNo: 474,
    word: "rural",
    meaning: "田舎の",
    sentence: "show an interest in a (   ) lifestyle",
    jp: "田舎暮らしに興味を示す",
    jpBlank: "(   )暮らしに興味を示す",
    jpAnswer: "田舎"
  }
],
475: [
  {
    wordNo: 475,
    word: "flight",
    meaning: "国内の",
    sentence: "a domestic (   )",
    jp: "国内線",
    jpBlank: "(   )線",
    jpAnswer: "国内"
  },
  {
    wordNo: 475,
    word: "violence",
    meaning: "家庭内の",
    sentence: "domestic (   ) [DV]",
    jp: "家庭内暴力",
    jpBlank: "(   )暴力",
    jpAnswer: "家庭内"
  },
  {
    wordNo: 476,
    word: "global",
    meaning: "全世界的な",
    sentence: "(   ) climate change",
    jp: "世界的な気候変動",
    jpBlank: "世界的な気候(   )",
    jpAnswer: "変動"
  },
  {
    wordNo: 477,
    word: "suburbs",
    meaning: "郊外",
    sentence: "live in the (   ) of Yokohama City",
    jp: "横浜市の郊外に住む",
    jpBlank: "横浜市の(   )に住む",
    jpAnswer: "郊外"
  },
  {
    wordNo: 478,
    word: "border",
    meaning: "国境",
    sentence: "cross the (   )",
    jp: "国境を越える",
    jpBlank: "(   )を越える",
    jpAnswer: "国境"
  },
  {
    wordNo: 478,
    word: "bordered",
    meaning: "〜を縁取る",
    sentence: "The street is (   ) by trees.",
    jp: "その通りは両側に木が植えてある。",
    jpBlank: "その通りは両側に木が(   )。",
    jpAnswer: "植えてある"
  },
  {
    wordNo: 479,
    word: "burden",
    meaning: "負担",
    sentence: "take on a financial (   )",
    jp: "財政的な負担を負う",
    jpBlank: "財政的な(   )を負う",
    jpAnswer: "負担"
  },
  {
    wordNo: 480,
    word: "impact",
    meaning: "影響",
    sentence: "have a negative (   ) on the tourist industry",
    jp: "観光業にマイナスの影響を与える",
    jpBlank: "観光業にマイナスの(   )を与える",
    jpAnswer: "影響"
  },
  {
    wordNo: 480,
    word: "impact",
    meaning: "衝撃",
    sentence: "the (   ) of the explosion",
    jp: "爆発の衝撃",
    jpBlank: "爆発の(   )",
    jpAnswer: "衝撃"
  },
  {
    wordNo: 480,
    word: "impacted",
    meaning: "影響を与える",
    sentence: "This strategy (   ) on sales.",
    jp: "この戦略が売り上げに影響を与えた。",
    jpBlank: "この戦略が売り上げに(   )。",
    jpAnswer: "影響を与えた"
  },
  {
    wordNo: 481,
    word: "status",
    meaning: "地位",
    sentence: "women's social (   )",
    jp: "女性の社会的地位",
    jpBlank: "女性の社会的(   )",
    jpAnswer: "地位"
  },
  {
    wordNo: 481,
    word: "status",
    meaning: "状況",
    sentence: "check the shipment (   )",
    jp: "配送状況を確認する",
    jpBlank: "配送(   )を確認する",
    jpAnswer: "状況"
  },
  {
    wordNo: 482,
    word: "equal",
    meaning: "等しい",
    sentence: "All human beings are created (   ).",
    jp: "すべての人は平等に作られている。",
    jpBlank: "すべての人は(   )に作られている。",
    jpAnswer: "平等"
  },
  {
    wordNo: 482,
    word: "equals",
    meaning: "〜に等しい",
    sentence: "Two plus three (   ) five.",
    jp: "2 + 3 = 5",
    jpBlank: "2 + 3 (   ) 5",
    jpAnswer: "="
  },
  {
    wordNo: 483,
    word: "relationships",
    meaning: "関係",
    sentence: "have good (   ) with other people",
    jp: "他者との良好な人間関係をもつ",
    jpBlank: "他者との良好な人間(   )をもつ",
    jpAnswer: "関係"
  },
  {
    wordNo: 483,
    word: "relationship",
    meaning: "親密な関係",
    sentence: "Are you in a (   ) right now?",
    jp: "今付き合っている人はいるの。",
    jpBlank: "今(   )人はいるの。",
    jpAnswer: "付き合っている"
  },
  {
    wordNo: 484,
    word: "reputation",
    meaning: "評判",
    sentence: "have a good (   ) for its beautiful night view",
    jp: "夜景がきれいなことで評判がよい",
    jpBlank: "夜景がきれいなことで(   )がよい",
    jpAnswer: "評判"
  },
  {
    wordNo: 485,
    word: "trend",
    meaning: "風潮",
    sentence: "a (   ) toward hiring cheap labor",
    jp: "安価な労働者を雇う風潮",
    jpBlank: "安価な労働者を雇う(   )",
    jpAnswer: "風潮"
  },
  {
    wordNo: 485,
    word: "trend",
    meaning: "流行",
    sentence: "the latest (   ) in clothes",
    jp: "服の最新の流行",
    jpBlank: "服の最新の(   )",
    jpAnswer: "流行"
  },
  {
    wordNo: 486,
    word: "services",
    meaning: "事業",
    sentence: "public (   )",
    jp: "公共事業",
    jpBlank: "公共(   )",
    jpAnswer: "事業"
  },
  {
    wordNo: 486,
    word: "service",
    meaning: "事業",
    sentence: "water [gas] (   )",
    jp: "水道［ガス］事業",
    jpBlank: "水道［ガス］(   )",
    jpAnswer: "事業"
  },
  {
    wordNo: 486,
    word: "service",
    meaning: "便",
    sentence: "There is no bus (   ) to that town.",
    jp: "その町へのバスの便はない。",
    jpBlank: "その町へのバスの(   )はない。",
    jpAnswer: "便"
  },
  {
    wordNo: 486,
    word: "service",
    meaning: "サービス",
    sentence: "This restaurant has a (   ) for good service.",
    jp: "このレストランはサービスがよいと評判だ。",
    jpBlank: "このレストランは(   )がよいと評判だ。",
    jpAnswer: "サービス"
  },
  {
    wordNo: 487,
    word: "religion",
    meaning: "宗教",
    sentence: "have a (   )",
    jp: "宗教を信じている",
    jpBlank: "(   )を信じている",
    jpAnswer: "宗教"
  },
  {
    wordNo: 488,
    word: "moral",
    meaning: "道徳的な",
    sentence: "a (   ) responsibility",
    jp: "道徳的責任",
    jpBlank: "(   )責任",
    jpAnswer: "道徳的"
  },
  {
    wordNo: 488,
    word: "morals",
    meaning: "教訓",
    sentence: "the (   ) of Aesop's Fables",
    jp: "イソップ物語の教訓",
    jpBlank: "イソップ物語の(   )",
    jpAnswer: "教訓"
  },
  {
    wordNo: 488,
    word: "morals",
    meaning: "風紀",
    sentence: "public (   )",
    jp: "風紀",
    jpBlank: "(   )",
    jpAnswer: "風紀"
  },
  {
    wordNo: 489,
    word: "standards",
    meaning: "基準",
    sentence: "meet our safety (   )",
    jp: "私たちの安全基準を満たす",
    jpBlank: "私たちの安全(   )を満たす",
    jpAnswer: "基準"
  },
  {
    wordNo: 489,
    word: "standard",
    meaning: "標準の",
    sentence: "a (   ) size",
    jp: "標準サイズ",
    jpBlank: "(   )サイズ",
    jpAnswer: "標準"
  },
  {
    wordNo: 490,
    word: "prosperity",
    meaning: "繁栄",
    sentence: "bring (   ) to our country",
    jp: "我が国に繁栄をもたらす",
    jpBlank: "我が国に(   )をもたらす",
    jpAnswer: "繁栄"
  },
  {
    wordNo: 491,
    word: "crisis",
    meaning: "危機",
    sentence: "face a serious economic (   )",
    jp: "深刻な経済危機に直面する",
    jpBlank: "深刻な経済(   )に直面する",
    jpAnswer: "危機"
  },
  {
    wordNo: 492,
    word: "prejudice",
    meaning: "偏見",
    sentence: "end racial (   )",
    jp: "人種的偏見を終わらせる",
    jpBlank: "人種的(   )を終わらせる",
    jpAnswer: "偏見"
  },
  {
    wordNo: 492,
    word: "prejudiced",
    meaning: "〜に偏見をもたせる",
    sentence: "Don't be (   ) against Muslims.",
    jp: "イスラム教徒に対して偏見をもつな。",
    jpBlank: "イスラム教徒に対して偏見(   )。",
    jpAnswer: "をもつな"
  },
  {
    wordNo: 493,
    word: "discrimination",
    meaning: "差別",
    sentence: "fight racial (   )",
    jp: "人種差別と戦う",
    jpBlank: "人種(   )と戦う",
    jpAnswer: "差別"
  },
  {
    wordNo: 493,
    word: "Discrimination",
    meaning: "識別",
    sentence: "(   ) between L sounds and R sounds is difficult.",
    jp: "LとRの音の識別は難しい。",
    jpBlank: "LとRの音の(   )は難しい。",
    jpAnswer: "識別"
  },
  {
    wordNo: 494,
    word: "charity",
    meaning: "慈善",
    sentence: "do a lot of work for (   )",
    jp: "多くの慈善活動を行う",
    jpBlank: "多くの(   )活動を行う",
    jpAnswer: "慈善"
  },
  {
    wordNo: 494,
    word: "charities",
    meaning: "慈善団体",
    sentence: "give money to several (different) (   )",
    jp: "いくつかの慈善団体に金を寄付する",
    jpBlank: "いくつかの(   )に金を寄付する",
    jpAnswer: "慈善団体"
  },
  {
    wordNo: 494,
    word: "charity",
    meaning: "チャリティーの",
    sentence: "hold a (   ) concert",
    jp: "チャリティーコンサートを開く",
    jpBlank: "(   )コンサートを開く",
    jpAnswer: "チャリティー"
  },
  {
    wordNo: 495,
    word: "benefits",
    meaning: "恩恵",
    sentence: "Tourism has brought great (   ) to this village.",
    jp: "観光がこの村に多大な恩恵をもたらした。",
    jpBlank: "観光がこの村に多大な(   )をもたらした。",
    jpAnswer: "恩恵"
  },
  {
    wordNo: 495,
    word: "benefits",
    meaning: "手当",
    sentence: "salary and other (   )",
    jp: "給与とほかの諸手当",
    jpBlank: "給与とほかの諸(   )",
    jpAnswer: "手当"
  },
  {
    wordNo: 495,
    word: "benefit",
    meaning: "恩恵を得る",
    sentence: "(   ) from the new treatment",
    jp: "新しい治療法から恩恵を受ける",
    jpBlank: "新しい治療法から恩恵を受(   )",
    jpAnswer: "ける"
  },
  {
    wordNo: 495,
    word: "benefit",
    meaning: "恩恵を与える",
    sentence: "The fresh air will (   ) you.",
    jp: "新鮮な空気はあなたによいでしょう。",
    jpBlank: "新鮮な空気はあなたに(   )でしょう。",
    jpAnswer: "よい"
  },
  {
    wordNo: 496,
    word: "welfare",
    meaning: "福祉",
    sentence: "work for social (   )",
    jp: "社会福祉のために働く",
    jpBlank: "社会(   )のために働く",
    jpAnswer: "福祉"
  },
  {
    wordNo: 496,
    word: "welfare",
    meaning: "幸福",
    sentence: "Parents are always concerned about their children's (   ).",
    jp: "親は常に子どもの幸福を気に掛けている。",
    jpBlank: "親は常に子どもの(   )を気に掛けている。",
    jpAnswer: "幸福"
  },
  {
    wordNo: 496,
    word: "welfare",
    meaning: "生活保護",
    sentence: "(   ) benefits",
    jp: "生活保護受給金",
    jpBlank: "(   )受給金",
    jpAnswer: "生活保護"
  },
  {
    wordNo: 497,
    word: "community",
    meaning: "社会",
    sentence: "the Polish (   ) in the U.K.",
    jp: "イギリスのポーランド人社会",
    jpBlank: "イギリスのポーランド人(   )",
    jpAnswer: "社会"
  },
  {
    wordNo: 498,
    word: "individual",
    meaning: "個人",
    sentence: "each (   )'s right to privacy",
    jp: "各個人のプライバシーの権利",
    jpBlank: "各(   )のプライバシーの権利",
    jpAnswer: "個人"
  },
  {
    wordNo: 498,
    word: "individual",
    meaning: "個人の",
    sentence: "(   ) action",
    jp: "個人行動",
    jpBlank: "(   )行動",
    jpAnswer: "個人"
  },
  {
    wordNo: 499,
    word: "official",
    meaning: "役人",
    sentence: "a government (   )",
    jp: "政府の役人",
    jpBlank: "政府の(   )",
    jpAnswer: "役人"
  },
  {
    wordNo: 499,
    word: "official",
    meaning: "公式の",
    sentence: "an (   ) language",
    jp: "公用語",
    jpBlank: "(   )",
    jpAnswer: "公用語"
  },
  {
    wordNo: 500,
    word: "immigrants",
    meaning: "移民",
    sentence: "(   ) from India",
    jp: "インドからの移民",
    jpBlank: "インドからの(   )",
    jpAnswer: "移民"
  },
  {
    wordNo: 501,
    word: "volunteer",
    meaning: "ボランティア",
    sentence: "take part in (   ) activities",
    jp: "ボランティア活動に参加する",
    jpBlank: "(   )活動に参加する",
    jpAnswer: "ボランティア"
  },
  {
    wordNo: 501,
    word: "volunteer",
    meaning: "自発的に申し出る",
    sentence: "(   ) to do the dishes",
    jp: "皿洗いを自発的に申し出る",
    jpBlank: "皿洗いを(   )",
    jpAnswer: "自発的に申し出る"
  },
  {
    wordNo: 502,
    word: "interact",
    meaning: "交流する",
    sentence: "(   ) well with other students",
    jp: "ほかの生徒とうまく付き合う",
    jpBlank: "ほかの生徒とうまく(   )",
    jpAnswer: "付き合う"
  },
  {
    wordNo: 503,
    word: "contribute",
    meaning: "貢献する",
    sentence: "(   ) to world peace",
    jp: "世界平和に貢献する",
    jpBlank: "世界平和に(   )",
    jpAnswer: "貢献する"
  },
  {
    wordNo: 503,
    word: "contribute",
    meaning: "一因となる",
    sentence: "(   ) to global warming",
    jp: "地球温暖化の一因である",
    jpBlank: "地球温暖化の(   )",
    jpAnswer: "一因である"
  },
  {
    wordNo: 503,
    word: "contribute",
    meaning: "寄付する",
    sentence: "(   ) a great deal of money to the church",
    jp: "教会に多額の寄付をする",
    jpBlank: "教会に多額の(   )をする",
    jpAnswer: "寄付"
  },
  {
    wordNo: 504,
    word: "abolish",
    meaning: "廃止する",
    sentence: "(   ) capital punishment",
    jp: "死刑制度を廃止する",
    jpBlank: "死刑制度を(   )",
    jpAnswer: "廃止する"
  }
],
505: [
  {
    wordNo: 505,
    word: "impose",
    meaning: "〜を課す",
    sentence: "The government should (   ) a total ban on cigarette advertising.",
    jp: "政府はタバコの広告を全面的に禁止すべきだ。",
    jpBlank: "政府はタバコの広告を全面的に(   )すべきだ。",
    jpAnswer: "禁止"
  },
  {
    wordNo: 506,
    word: "access",
    meaning: "利用する権利",
    sentence: "have free (   ) to a computer",
    jp: "コンピュータを自由に利用できる。",
    jpBlank: "コンピュータを自由に利用(   )。",
    jpAnswer: "できる"
  },
  {
    wordNo: 506,
    word: "access",
    meaning: "接近方法",
    sentence: "(   ) to the restrooms",
    jp: "トイレへの行き方",
    jpBlank: "トイレへの行(   )",
    jpAnswer: "き方"
  },
  {
    wordNo: 507,
    word: "duties",
    meaning: "義務",
    sentence: "fulfill my (   )",
    jp: "義務を果たす",
    jpBlank: "(   )を果たす",
    jpAnswer: "義務"
  },
  {
    wordNo: 507,
    word: "duty",
    meaning: "関税",
    sentence: "a 6 percent (   ) on imports",
    jp: "輸入品に対する6%の関税",
    jpBlank: "輸入品に対する6%の(   )",
    jpAnswer: "関税"
  },
  {
    wordNo: 508,
    word: "responsible",
    meaning: "責任がある",
    sentence: "I am (   ) for what happens at school.",
    jp: "私は学校で起きることに対して責任がある。",
    jpBlank: "私は学校で起きることに対して(   )。",
    jpAnswer: "責任がある"
  },
  {
    wordNo: 508,
    word: "responsible",
    meaning: "原因となっている",
    sentence: "The typhoon was (   ) for over 100 deaths.",
    jp: "その台風のため100人以上の人が犠牲になった。",
    jpBlank: "その台風のため100人以上の人が(   )。",
    jpAnswer: "犠牲になった"
  },
  {
    wordNo: 509,
    word: "policy",
    meaning: "政策",
    sentence: "China's one-child (   )",
    jp: "中国の一人っ子政策",
    jpBlank: "中国の一人っ子(   )",
    jpAnswer: "政策"
  },
  {
    wordNo: 509,
    word: "policy",
    meaning: "ポリシー",
    sentence: "It is my (   ) not to say bad things about others.",
    jp: "他人の悪口を言わないというのが私のポリシーだ。",
    jpBlank: "他人の悪口を言わないというのが私の(   )だ。",
    jpAnswer: "ポリシー"
  },
  {
    wordNo: 509,
    word: "policy",
    meaning: "保険契約",
    sentence: "renew an insurance (   )",
    jp: "保険契約を更新する",
    jpBlank: "(   )を更新する",
    jpAnswer: "保険契約"
  },
  {
    wordNo: 510,
    word: "elected",
    meaning: "〜を選挙で選ぶ",
    sentence: "I was (   ) a class representative.",
    jp: "私はクラス委員に選ばれた。",
    jpBlank: "(   )員に選ばれた。",
    jpAnswer: "私はクラス委"
  },
  {
    wordNo: 511,
    word: "industry",
    meaning: "業界",
    sentence: "commerce and (   )",
    jp: "商工業",
    jpBlank: "(   )",
    jpAnswer: "商工業"
  },
  {
    wordNo: 511,
    word: "industry",
    meaning: "産業",
    sentence: "the fashion (   )",
    jp: "ファッション業界",
    jpBlank: "ファッション(   )",
    jpAnswer: "業界"
  },
  {
    wordNo: 511,
    word: "Industry",
    meaning: "勤勉",
    sentence: "(   ) is the mother of success.",
    jp: "勤勉は成功の母だ。",
    jpBlank: "(   )は成功の母だ。",
    jpAnswer: "勤勉"
  },
  {
    wordNo: 512,
    word: "income",
    meaning: "収入",
    sentence: "my monthly (   )",
    jp: "私の月収",
    jpBlank: "(   )",
    jpAnswer: "私の月収"
  },
  {
    wordNo: 513,
    word: "profit",
    meaning: "利益",
    sentence: "The restaurant's daily (   ) is about $1,000.",
    jp: "そのレストランの1日の利益はおよそ1,000ドルだ。",
    jpBlank: "そのレストランの1日の(   )はおよそ1,000ドルだ。",
    jpAnswer: "利益"
  },
  {
    wordNo: 514,
    word: "taxes",
    meaning: "税金",
    sentence: "pay (   ) on my income",
    jp: "収入に課された税金を払う",
    jpBlank: "収入に課された(   )を払う",
    jpAnswer: "税金"
  },
  {
    wordNo: 515,
    word: "expenses",
    meaning: "費用",
    sentence: "This money will cover all your (   ).",
    jp: "このお金があなたのすべての費用をまかなうだろう。",
    jpBlank: "このお金があなたのすべての(   )をまかなうだろう。",
    jpAnswer: "費用"
  },
  {
    wordNo: 515,
    word: "expense",
    meaning: "犠牲",
    sentence: "at the (   ) of my health",
    jp: "健康を犠牲にして",
    jpBlank: "健康を(   )にして",
    jpAnswer: "犠牲"
  },
  {
    wordNo: 516,
    word: "debt",
    meaning: "借金",
    sentence: "pay back a (   ) of 100 dollars",
    jp: "100ドルの借金を返す",
    jpBlank: "100ドルの(   )を返す",
    jpAnswer: "借金"
  },
  {
    wordNo: 517,
    word: "deposit",
    meaning: "預金",
    sentence: "have a large (   ) in the bank",
    jp: "銀行に多額の預金がある",
    jpBlank: "銀行に多額の(   )がある",
    jpAnswer: "預金"
  },
  {
    wordNo: 517,
    word: "deposit",
    meaning: "手付金",
    sentence: "pay a (   ) on a house",
    jp: "家の手付金を払う",
    jpBlank: "家の(   )を払う",
    jpAnswer: "手付金"
  },
  {
    wordNo: 517,
    word: "deposit",
    meaning: "堆積物",
    sentence: "a rich (   ) of oil",
    jp: "豊富な石油の埋蔵量",
    jpBlank: "豊富な石油の(   )",
    jpAnswer: "埋蔵量"
  },
  {
    wordNo: 517,
    word: "deposit",
    meaning: "預ける",
    sentence: "(   ) ¥10,000 in a bank",
    jp: "銀行口座に10,000円を預金する",
    jpBlank: "(   )10,000円を預金する",
    jpAnswer: "銀行口座に"
  },
  {
    wordNo: 518,
    word: "charge",
    meaning: "料金",
    sentence: "Goods are delivered free of (   ).",
    jp: "商品は無料でお届けします。",
    jpBlank: "(   )お届けします。",
    jpAnswer: "商品は無料で"
  },
  {
    wordNo: 518,
    word: "charge",
    meaning: "責任",
    sentence: "Who is in (   ) of this shop?",
    jp: "この店の責任者はどなたですか。",
    jpBlank: "この店の(   )者はどなたですか。",
    jpAnswer: "責任"
  },
  {
    wordNo: 518,
    word: "charge",
    meaning: "告発",
    sentence: "a (   ) against the company",
    jp: "会社に対する告発",
    jpBlank: "会社に対する(   )",
    jpAnswer: "告発"
  },
  {
    wordNo: 518,
    word: "charge",
    meaning: "請求する",
    sentence: "(   ) 5,000 yen for a half-hour class",
    jp: "30分の授業で5,000円を請求する",
    jpBlank: "30分の授業で5,000円を(   )",
    jpAnswer: "請求する"
  },
  {
    wordNo: 518,
    word: "charged",
    meaning: "告訴する",
    sentence: "be (   ) with accepting bribes",
    jp: "賄賂を受け取ったとして告発される",
    jpBlank: "賄賂を受け取ったとして(   )される",
    jpAnswer: "告発"
  },
  {
    wordNo: 518,
    word: "charge",
    meaning: "充電する",
    sentence: "(   ) my smartphone",
    jp: "スマートフォンを充電する",
    jpBlank: "スマートフォンを(   )",
    jpAnswer: "充電する"
  },
  {
    wordNo: 519,
    word: "wage",
    meaning: "賃金",
    sentence: "get a daily (   ) of $100",
    jp: "日給100ドルを得る",
    jpBlank: "(   )100ドルを得る",
    jpAnswer: "日給"
  },
  {
    wordNo: 520,
    word: "recession",
    meaning: "不況",
    sentence: "close down my inn because of the continuing (   )",
    jp: "長引く不況のため旅館を閉める。",
    jpBlank: "長引く(   )のため旅館を閉める。",
    jpAnswer: "不況"
  },
  {
    wordNo: 521,
    word: "consume",
    meaning: "消費する",
    sentence: "(   ) a large amount of electricity",
    jp: "大量の電気を消費する。",
    jpBlank: "大量の電気を(   )。",
    jpAnswer: "消費する"
  },
  {
    wordNo: 522,
    word: "waste",
    meaning: "〜を浪費する",
    sentence: "Don't (   ) so much time on video games.",
    jp: "テレビゲームにそんなに多くの時間を費やしてはいけません。",
    jpBlank: "テレビゲームにそんなに多くの時間を(   )はいけません。",
    jpAnswer: "費やして"
  },
  {
    wordNo: 522,
    word: "waste",
    meaning: "無駄",
    sentence: "It is a (   ) of time and money.",
    jp: "それは時間と金の無駄だ。",
    jpBlank: "それは時間と金の(   )だ。",
    jpAnswer: "無駄"
  },
  {
    wordNo: 522,
    word: "waste",
    meaning: "廃棄物",
    sentence: "industrial (   )",
    jp: "産業廃棄物",
    jpBlank: "産業(   )",
    jpAnswer: "廃棄物"
  },
  {
    wordNo: 523,
    word: "invest",
    meaning: "投資する",
    sentence: "(   ) one million yen in stocks",
    jp: "株に100万円を投資する。",
    jpBlank: "株に100万円を(   )。",
    jpAnswer: "投資する"
  },
  {
    wordNo: 523,
    word: "invested",
    meaning: "与える",
    sentence: "He is (   ) with absolute authority.",
    jp: "彼に絶対的権限が与えられている。",
    jpBlank: "彼に絶対的権限が(   )られている。",
    jpAnswer: "与え"
  },
  {
    wordNo: 524,
    word: "import",
    meaning: "輸入する",
    sentence: "(   ) beef from the U.S.",
    jp: "アメリカから牛肉を輸入する。",
    jpBlank: "アメリカから牛肉を(   )。",
    jpAnswer: "輸入する"
  },
  {
    wordNo: 524,
    word: "Imports",
    meaning: "輸入",
    sentence: "(   ) slightly exceeded exports.",
    jp: "輸入が輸出を少し上回った。",
    jpBlank: "(   )が輸出を少し上回った。",
    jpAnswer: "輸入"
  }
],
525: [
  {
    wordNo: 525,
    word: "financial",
    meaning: "財政的な",
    sentence: "receive (   ) support",
    jp: "経済的支援を受ける。",
    jpBlank: "(   )支援を受ける。",
    jpAnswer: "経済的"
  },
  {
    wordNo: 526,
    word: "hire",
    meaning: "〜を雇う",
    sentence: "(   ) movers to do all the work",
    jp: "引越し業者を雇って全部任せる。",
    jpBlank: "引越し業者を雇って全部任(   )。",
    jpAnswer: "せる"
  },
  {
    wordNo: 526,
    word: "hire",
    meaning: "借りる",
    sentence: "(   ) a car",
    jp: "車を借りる。",
    jpBlank: "車を(   )。",
    jpAnswer: "借りる"
  },
  {
    wordNo: 527,
    word: "employ",
    meaning: "雇う",
    sentence: "(   ) minors",
    jp: "未成年者を雇う。",
    jpBlank: "未成年者を(   )。",
    jpAnswer: "雇う"
  },
  {
    wordNo: 527,
    word: "employ",
    meaning: "用いる",
    sentence: "(   ) new technology",
    jp: "新しい技術を用いる。",
    jpBlank: "新しい技術を(   )。",
    jpAnswer: "用いる"
  },
  {
    wordNo: 528,
    word: "resign",
    meaning: "辞職する",
    sentence: "(   ) as a coach",
    jp: "コーチを辞める。",
    jpBlank: "(   )る。",
    jpAnswer: "コーチを辞め"
  },
  {
    wordNo: 528,
    word: "resign",
    meaning: "辞める",
    sentence: "(   ) my post",
    jp: "ポストを辞める。",
    jpBlank: "ポストを(   )。",
    jpAnswer: "辞める"
  },
  {
    wordNo: 529,
    word: "qualify",
    meaning: "資格がある",
    sentence: "(   ) for bank loans",
    jp: "銀行ローンを受ける資格がある。",
    jpBlank: "銀行ローンを受ける(   )。",
    jpAnswer: "資格がある"
  },
  {
    wordNo: 529,
    word: "qualify",
    meaning: "資格を得る",
    sentence: "(   ) as a teacher",
    jp: "教師としての資格を得る。",
    jpBlank: "教師としての(   )。",
    jpAnswer: "資格を得る"
  },
  {
    wordNo: 529,
    word: "qualifying",
    meaning: "資格を与える",
    sentence: "World Cup (   ) game",
    jp: "ワールドカップの予選。",
    jpBlank: "ワールドカップの(   )。",
    jpAnswer: "予選"
  },
  {
    wordNo: 530,
    word: "assign",
    meaning: "割り当てる",
    sentence: "(   ) that important job to him",
    jp: "彼にその大切な仕事を割り当てる。",
    jpBlank: "彼にその大切な仕事を(   )。",
    jpAnswer: "割り当てる"
  },
  {
    wordNo: 530,
    word: "assigned",
    meaning: "配属する",
    sentence: "be (   ) to the head office",
    jp: "本社に配属される。",
    jpBlank: "本社に(   )。",
    jpAnswer: "配属される"
  },
  {
    wordNo: 531,
    word: "occupation",
    meaning: "職業",
    sentence: "my name, address, and (   )",
    jp: "氏名，住所，職業。",
    jpBlank: "氏名，住所，(   )。",
    jpAnswer: "職業"
  },
  {
    wordNo: 531,
    word: "occupation",
    meaning: "占領",
    sentence: "be under (   )",
    jp: "占領下にある。",
    jpBlank: "(   )下にある。",
    jpAnswer: "占領"
  },
  {
    wordNo: 532,
    word: "career",
    meaning: "職業",
    sentence: "start a (   ) as a doctor",
    jp: "医者として働き始める。",
    jpBlank: "医者として(   )始める。",
    jpAnswer: "働き"
  },
  {
    wordNo: 532,
    word: "career",
    meaning: "経歴",
    sentence: "during her long (   ) as a teacher",
    jp: "彼女の長い教員生活の間に。",
    jpBlank: "彼女の長い(   )の間に。",
    jpAnswer: "教員生活"
  },
  {
    wordNo: 533,
    word: "profession",
    meaning: "職業",
    sentence: "enter the legal (   )",
    jp: "法律関係の仕事に就く。",
    jpBlank: "法律関係の仕事に(   )。",
    jpAnswer: "就く"
  },
  {
    wordNo: 533,
    word: "profession",
    meaning: "同業者集団",
    sentence: "the medical (   )",
    jp: "医療従事者。",
    jpBlank: "(   )。",
    jpAnswer: "医療従事者"
  },
  {
    wordNo: 534,
    word: "Unemployment",
    meaning: "失業",
    sentence: "(   ) has fallen.",
    jp: "失業率が下がった。",
    jpBlank: "(   )率が下がった。",
    jpAnswer: "失業"
  },
  {
    wordNo: 535,
    word: "documents",
    meaning: "資料",
    sentence: "look over the (   )",
    jp: "資料に目を通す。",
    jpBlank: "(   )に目を通す。",
    jpAnswer: "資料"
  },
  {
    wordNo: 535,
    word: "document",
    meaning: "記録する",
    sentence: "(   ) how this event happened",
    jp: "この出来事がどのように起きたかを記録する。",
    jpBlank: "この出来事がどのように起きたかを(   )。",
    jpAnswer: "記録する"
  },
  {
    wordNo: 536,
    word: "department",
    meaning: "売り場",
    sentence: "the toy (   )",
    jp: "おもちゃ売り場。",
    jpBlank: "おもちゃ(   )。",
    jpAnswer: "売り場"
  },
  {
    wordNo: 536,
    word: "department",
    meaning: "学科",
    sentence: "the English (   )",
    jp: "英語学科。",
    jpBlank: "英語(   )。",
    jpAnswer: "学科"
  },
  {
    wordNo: 536,
    word: "Department",
    meaning: "省",
    sentence: "the U.S. State (   )",
    jp: "米国国務省。",
    jpBlank: "米国国務(   )。",
    jpAnswer: "省"
  },
  {
    wordNo: 537,
    word: "branch",
    meaning: "支店",
    sentence: "a (   ) of this bank",
    jp: "この銀行の支店。",
    jpBlank: "この銀行の(   )。",
    jpAnswer: "支店"
  },
  {
    wordNo: 537,
    word: "branch",
    meaning: "分野",
    sentence: "a (   ) of biology",
    jp: "生物学の一部門。",
    jpBlank: "(   )門。",
    jpAnswer: "生物学の一部"
  },
  {
    wordNo: 537,
    word: "branches",
    meaning: "枝",
    sentence: "Don't break (   ) off the trees.",
    jp: "木の枝を折ってはいけません。",
    jpBlank: "木の(   )を折ってはいけません。",
    jpAnswer: "枝"
  },
  {
    wordNo: 538,
    word: "retail",
    meaning: "小売り",
    sentence: "recommended (   ) price",
    jp: "希望小売価格。",
    jpBlank: "(   )。",
    jpAnswer: "希望小売価格"
  },
  {
    wordNo: 538,
    word: "retails",
    meaning: "小売りされている",
    sentence: "The vinegar (   ) at 1,000 yen a bottle.",
    jp: "その酢の小売価格は1本千円だ。",
    jpBlank: "その酢の小売(   )1本千円だ。",
    jpAnswer: "価格は"
  },
  {
    wordNo: 539,
    word: "colleague",
    meaning: "同僚",
    sentence: "a (   ) from work",
    jp: "会社の同僚。",
    jpBlank: "会社の(   )。",
    jpAnswer: "同僚"
  },
  {
    wordNo: 540,
    word: "system",
    meaning: "制度",
    sentence: "the tax (   )",
    jp: "税制。",
    jpBlank: "(   )。",
    jpAnswer: "税制"
  },
  {
    wordNo: 540,
    word: "system",
    meaning: "体系",
    sentence: "the solar (   )",
    jp: "太陽系。",
    jpBlank: "(   )。",
    jpAnswer: "太陽系"
  },
  {
    wordNo: 541,
    word: "structure",
    meaning: "建築物",
    sentence: "a wooden (   )",
    jp: "木造建築物。",
    jpBlank: "木造(   )。",
    jpAnswer: "建築物"
  },
  {
    wordNo: 542,
    word: "architecture",
    meaning: "建築様式",
    sentence: "study (   )",
    jp: "建築様式を勉強する。",
    jpBlank: "(   )を勉強する。",
    jpAnswer: "建築様式"
  },
  {
    wordNo: 543,
    word: "construction",
    meaning: "建設",
    sentence: "The new city hall is under (   ).",
    jp: "新しい市役所が建設中です。",
    jpBlank: "新しい市役所が(   )中です。",
    jpAnswer: "建設"
  },
  {
    wordNo: 544,
    word: "functions",
    meaning: "機能",
    sentence: "bodily (   )",
    jp: "身体の機能。",
    jpBlank: "身体の(   )。",
    jpAnswer: "機能"
  },
  {
    wordNo: 544,
    word: "functioning",
    meaning: "機能する",
    sentence: "His heart is (   ) normally.",
    jp: "彼の心臓は正常に機能している。",
    jpBlank: "彼の心臓は正常に(   )。",
    jpAnswer: "機能している"
  }
],
545: [
  {
    wordNo: 545,
    word: "surface",
    meaning: "表面",
    sentence: "the (   ) of the moon",
    jp: "月面。",
    jpBlank: "(   )。",
    jpAnswer: "月面"
  },
  {
    wordNo: 545,
    word: "surfaced",
    meaning: "表面化する",
    sentence: "The rumor (   ) in the press.",
    jp: "そのうわさがメディアで表面化した。",
    jpBlank: "そのうわさがメディアで(   )。",
    jpAnswer: "表面化した"
  },
  {
    wordNo: 546,
    word: "aspects",
    meaning: "側面",
    sentence: "learn about various (   ) of Japanese culture",
    jp: "さまざまな日本文化の側面を学ぶ。",
    jpBlank: "さまざまな日本文化の(   )を学ぶ。",
    jpAnswer: "側面"
  },
  {
    wordNo: 547,
    word: "edge",
    meaning: "端",
    sentence: "sit on the (   ) of the bed",
    jp: "ベッドの端に座る。",
    jpBlank: "ベッドの(   )に座る。",
    jpAnswer: "端"
  },
  {
    wordNo: 547,
    word: "edge",
    meaning: "刃",
    sentence: "This knife has a sharp (   ).",
    jp: "このナイフはよく切れる。",
    jpBlank: "このナイフはよく(   )。",
    jpAnswer: "切れる"
  },
  {
    wordNo: 547,
    word: "edge",
    meaning: "優位",
    sentence: "have the (   ) over my rival",
    jp: "競争相手より優位である。",
    jpBlank: "競争相手より(   )である。",
    jpAnswer: "優位"
  },
  {
    wordNo: 548,
    word: "makeup",
    meaning: "構成",
    sentence: "the (   ) of the team",
    jp: "そのチームの構成。",
    jpBlank: "そのチームの(   )。",
    jpAnswer: "構成"
  },
  {
    wordNo: 548,
    word: "makeup",
    meaning: "資質",
    sentence: "the unique (   ) of each person",
    jp: "1人1人の独自の資質。",
    jpBlank: "1人1人の独自の(   )。",
    jpAnswer: "資質"
  },
  {
    wordNo: 548,
    word: "makeup",
    meaning: "化粧",
    sentence: "wear heavy (   )",
    jp: "厚化粧をしている。",
    jpBlank: "厚(   )をしている。",
    jpAnswer: "化粧"
  },
  {
    wordNo: 548,
    word: "makeup",
    meaning: "追試験",
    sentence: "take a (   ) exam in Latin",
    jp: "ラテン語の追試験を受ける。",
    jpBlank: "ラテン語の(   )を受ける。",
    jpAnswer: "追試験"
  },
  {
    wordNo: 549,
    word: "consisted",
    meaning: "〜で構成されている",
    sentence: "The audience (   ) mainly of young people.",
    jp: "観客は大半が若者だった。",
    jpBlank: "観客は(   )が若者だった。",
    jpAnswer: "大半"
  },
  {
    wordNo: 549,
    word: "consists",
    meaning: "〜にある",
    sentence: "Happiness (   ) in contentment.",
    jp: "幸福の本質は満足にある。",
    jpBlank: "幸福の本質は満足に(   )。",
    jpAnswer: "ある"
  },
  {
    wordNo: 550,
    word: "composed",
    meaning: "構成する",
    sentence: "Water is (   ) of hydrogen and oxygen.",
    jp: "水は水素と酸素から構成される。",
    jpBlank: "水は水素と酸素から(   )。",
    jpAnswer: "構成される"
  },
  {
    wordNo: 550,
    word: "compose",
    meaning: "詠む",
    sentence: "(   ) a haiku",
    jp: "俳句を詠む。",
    jpBlank: "俳句を(   )。",
    jpAnswer: "詠む"
  },
  {
    wordNo: 550,
    word: "composed",
    meaning: "落ち着いている",
    sentence: "remain perfectly (   )",
    jp: "落ち着き払う。",
    jpBlank: "(   )。",
    jpAnswer: "落ち着き払う"
  },
  {
    wordNo: 551,
    word: "attach",
    meaning: "添付する",
    sentence: "(   ) a file to an email",
    jp: "Eメールにファイルを添付する。",
    jpBlank: "Eメールにファイルを(   )。",
    jpAnswer: "添付する"
  },
  {
    wordNo: 551,
    word: "attached",
    meaning: "愛着を持たせる",
    sentence: "feel (   ) to this jacket",
    jp: "この上着に愛着を感じる。",
    jpBlank: "この上着に愛(   )。",
    jpAnswer: "着を感じる"
  },
  {
    wordNo: 552,
    word: "connect",
    meaning: "つなげる",
    sentence: "(   ) the printer to my PC",
    jp: "パソコンにプリンターを接続する。",
    jpBlank: "パソコンにプリンターを接(   )。",
    jpAnswer: "続する"
  },
  {
    wordNo: 552,
    word: "connected",
    meaning: "関連づける",
    sentence: "Exercise is closely (   ) with your health.",
    jp: "運動は健康に密接に関わっている。",
    jpBlank: "運動は健康に密接に(   )いる。",
    jpAnswer: "関わって"
  },
  {
    wordNo: 552,
    word: "connect",
    meaning: "つながる",
    sentence: "(   ) to the internet",
    jp: "インターネットに接続する。",
    jpBlank: "(   )トに接続する。",
    jpAnswer: "インターネッ"
  },
  {
    wordNo: 553,
    word: "related",
    meaning: "関連づける",
    sentence: "These two events are closely (   ).",
    jp: "これら2つの出来事は密接に関連している。",
    jpBlank: "(   )2つの出来事は密接に関連している。",
    jpAnswer: "これら"
  },
  {
    wordNo: 553,
    word: "relate",
    meaning: "話す",
    sentence: "(   ) my adventures",
    jp: "冒険談を語る。",
    jpBlank: "(   )。",
    jpAnswer: "冒険談を語る"
  },
  {
    wordNo: 553,
    word: "relate",
    meaning: "共感する",
    sentence: "cannot (   ) to his way of thinking",
    jp: "彼の考え方が理解できない。",
    jpBlank: "(   )理解できない。",
    jpAnswer: "彼の考え方が"
  },
  {
    wordNo: 554,
    word: "thief",
    meaning: "泥棒",
    sentence: "A (   ) broke into the building.",
    jp: "泥棒がその建物に侵入した。",
    jpBlank: "(   )がその建物に侵入した。",
    jpAnswer: "泥棒"
  },
  {
    wordNo: 555,
    word: "stick",
    meaning: "貼り付ける",
    sentence: "(   ) posters on the wall",
    jp: "壁にポスターを貼る。",
    jpBlank: "壁にポスター(   )。",
    jpAnswer: "を貼る"
  },
  {
    wordNo: 555,
    word: "stick",
    meaning: "突き出す",
    sentence: "(   ) my head out of the window",
    jp: "窓から顔を突き出す。",
    jpBlank: "窓から顔を(   )。",
    jpAnswer: "突き出す"
  },
  {
    wordNo: 555,
    word: "stick",
    meaning: "主義などを守る",
    sentence: "(   ) to my principles",
    jp: "自分の主義を守る。",
    jpBlank: "自分の主義を(   )。",
    jpAnswer: "守る"
  },
  {
    wordNo: 556,
    word: "crime",
    meaning: "犯罪",
    sentence: "combat (   )",
    jp: "犯罪と戦う。",
    jpBlank: "(   )と戦う。",
    jpAnswer: "犯罪"
  },
  {
    wordNo: 557,
    word: "motive",
    meaning: "動機",
    sentence: "his (   ) for the crime",
    jp: "彼の犯行の動機。",
    jpBlank: "彼の犯行の(   )。",
    jpAnswer: "動機"
  },
  {
    wordNo: 558,
    word: "punish",
    meaning: "罰する",
    sentence: "severely (   ) him for breaking the rules",
    jp: "規則を破ったことに対して彼を厳しく罰する。",
    jpBlank: "規則を破ったことに対して彼を厳しく(   )。",
    jpAnswer: "罰する"
  },
  {
    wordNo: 559,
    word: "violate",
    meaning: "違反する",
    sentence: "(   ) international law",
    jp: "国際法を破る。",
    jpBlank: "(   )。",
    jpAnswer: "国際法を破る"
  },
  {
    wordNo: 559,
    word: "violate",
    meaning: "侵害する",
    sentence: "(   ) human rights",
    jp: "人権を侵害する。",
    jpBlank: "人権を(   )。",
    jpAnswer: "侵害する"
  },
  {
    wordNo: 560,
    word: "legal",
    meaning: "合法の",
    sentence: "In Japan, the current (   ) drinking age is 20.",
    jp: "日本では，現在，飲酒が許されているのは20歳からだ。",
    jpBlank: "日本では，現在，飲酒が(   )のは20歳からだ。",
    jpAnswer: "許されている"
  },
  {
    wordNo: 560,
    word: "legal",
    meaning: "法律の",
    sentence: "seek (   ) advice",
    jp: "法的助言を求める。",
    jpBlank: "法的助言を求(   )。",
    jpAnswer: "める"
  },
  {
    wordNo: 561,
    word: "associate",
    meaning: "関連づける",
    sentence: "(   ) brand names with high quality",
    jp: "ブランド名から高品質を連想する。",
    jpBlank: "ブランド名から高品質を(   )する。",
    jpAnswer: "連想"
  },
  {
    wordNo: 561,
    word: "associate",
    meaning: "付き合う",
    sentence: "Don't (   ) with shady people.",
    jp: "怪しいやつらと付き合うな。",
    jpBlank: "怪しいやつらと(   )な。",
    jpAnswer: "付き合う"
  },
  {
    wordNo: 561,
    word: "associates",
    meaning: "同僚",
    sentence: "work with my (   ) till nine",
    jp: "9時まで同僚と働く。",
    jpBlank: "9時まで(   )と働く。",
    jpAnswer: "同僚"
  },
  {
    wordNo: 562,
    word: "enemy",
    meaning: "敵",
    sentence: "fight with the (   )",
    jp: "その敵と戦う。",
    jpBlank: "その(   )と戦う。",
    jpAnswer: "敵"
  },
  {
    wordNo: 562,
    word: "enemy",
    meaning: "敵の",
    sentence: "(   ) soldiers",
    jp: "敵の兵士。",
    jpBlank: "(   )兵士。",
    jpAnswer: "敵の"
  },
  {
    wordNo: 563,
    word: "conflict",
    meaning: "対立",
    sentence: "a (   ) between two parties",
    jp: "2つの政党間の対立。",
    jpBlank: "2つの政党間の(   )。",
    jpAnswer: "対立"
  },
  {
    wordNo: 563,
    word: "conflict",
    meaning: "葛藤",
    sentence: "a psychological (   )",
    jp: "心の葛藤。",
    jpBlank: "心の(   )。",
    jpAnswer: "葛藤"
  },
  {
    wordNo: 563,
    word: "conflicts",
    meaning: "矛盾する",
    sentence: "This (   ) with his theory.",
    jp: "これは彼の理論と矛盾する。",
    jpBlank: "これは彼の理論と(   )。",
    jpAnswer: "矛盾する"
  },
  {
    wordNo: 564,
    word: "compete",
    meaning: "競争する",
    sentence: "(   ) with each other for good grades",
    jp: "よい成績を目指してお互いに競い合う。",
    jpBlank: "よい成績を目指してお互いに(   )合う。",
    jpAnswer: "競い"
  },
  {
    wordNo: 564,
    word: "compete",
    meaning: "参加する",
    sentence: "(   ) in a half marathon",
    jp: "ハーフマラソンに参加する。",
    jpBlank: "ハーフマラソンに(   )。",
    jpAnswer: "参加する"
  }
],
565: [
  {
    wordNo: 565,
    word: "defeated",
    meaning: "打ち負かす",
    sentence: "Our team was completely (   ).",
    jp: "私たちのチームは完敗した。",
    jpBlank: "(   )ムは完敗した。",
    jpAnswer: "私たちのチー"
  },
  {
    wordNo: 565,
    word: "defeat",
    meaning: "敗北",
    sentence: "Japan's (   ) in World War II",
    jp: "第二次世界大戦における日本の敗北。",
    jpBlank: "第二次世界大戦における日本の(   )。",
    jpAnswer: "敗北"
  },
  {
    wordNo: 566,
    word: "victim",
    meaning: "犠牲者，被害者",
    sentence: "Over 30 people fell (   ) to the terrorist attack.",
    jp: "30人以上の人がそのテロの犠牲になった。",
    jpBlank: "30人以上の人がそのテロの犠(   )。",
    jpAnswer: "牲になった"
  },
  {
    wordNo: 567,
    word: "obstacle",
    meaning: "障害",
    sentence: "remove an (   ) to an agreement",
    jp: "合意への障害を取り除く。",
    jpBlank: "合意への(   )を取り除く。",
    jpAnswer: "障害"
  },
  {
    wordNo: 568,
    word: "harm",
    meaning: "害を及ぼす",
    sentence: "Smoking does you (   ).",
    jp: "喫煙は害を及ぼす。",
    jpBlank: "喫煙は(   )。",
    jpAnswer: "害を及ぼす"
  },
  {
    wordNo: 568,
    word: "harm",
    meaning: "害",
    sentence: "(   ) his reputation",
    jp: "彼の評判を悪くする。",
    jpBlank: "彼の評判を(   )する。",
    jpAnswer: "悪く"
  },
  {
    wordNo: 569,
    word: "invade",
    meaning: "侵害する",
    sentence: "(   ) our privacy",
    jp: "私たちのプライバシーを侵害する。",
    jpBlank: "私たちのプライバシーを(   )。",
    jpAnswer: "侵害する"
  },
  {
    wordNo: 569,
    word: "invade",
    meaning: "侵略する",
    sentence: "(   ) a neighboring country",
    jp: "隣接する国に侵略する。",
    jpBlank: "隣接する国に(   )。",
    jpAnswer: "侵略する"
  },
  {
    wordNo: 570,
    word: "endanger",
    meaning: "危険にさらす",
    sentence: "(   ) the lives of the passengers",
    jp: "乗客の命を危険にさらす。",
    jpBlank: "乗客の命を(   )。",
    jpAnswer: "危険にさらす"
  },
  {
    wordNo: 571,
    word: "interrupted",
    meaning: "中断する",
    sentence: "The meeting was temporarily (   ) by a blackout.",
    jp: "停電のため会議は一時中断した。",
    jpBlank: "停電のため会議は一時(   )。",
    jpAnswer: "中断した"
  },
  {
    wordNo: 571,
    word: "interrupt",
    meaning: "遮る",
    sentence: "(   ) a speech with questions",
    jp: "質問して講演を遮る。",
    jpBlank: "質問して講演を(   )。",
    jpAnswer: "遮る"
  },
  {
    wordNo: 571,
    word: "interrupt",
    meaning: "話を遮る",
    sentence: "Don't (   ).",
    jp: "話を遮らないでください。",
    jpBlank: "(   )らないでください。",
    jpAnswer: "話を遮"
  },
  {
    wordNo: 572,
    word: "spoiled",
    meaning: "台無しにする",
    sentence: "Ben's sudden arrival (   ) our plans.",
    jp: "ベンが突然来たので私たちの計画が台無しになった。",
    jpBlank: "ベンが突然来たので私たちの計画が(   )なった。",
    jpAnswer: "台無しに"
  },
  {
    wordNo: 572,
    word: "spoil",
    meaning: "甘やかす",
    sentence: "(   ) the child",
    jp: "子どもを甘やかす。",
    jpBlank: "子どもを(   )。",
    jpAnswer: "甘やかす"
  },
  {
    wordNo: 573,
    word: "spectators",
    meaning: "観客",
    sentence: "The football match attracted more than 10,000 (   ).",
    jp: "そのサッカーの試合には1万人以上の観客が押し寄せた。",
    jpBlank: "そのサッカーの試合には1万人以上の(   )が押し寄せた。",
    jpAnswer: "観客"
  },
  {
    wordNo: 574,
    word: "relatives",
    meaning: "親戚",
    sentence: "one of my (   )",
    jp: "親戚の1人。",
    jpBlank: "(   )の1人。",
    jpAnswer: "親戚"
  },
  {
    wordNo: 574,
    word: "relative",
    meaning: "相対的な",
    sentence: "(   ) merits",
    jp: "相対的な利点。",
    jpBlank: "(   )利点。",
    jpAnswer: "相対的な"
  },
  {
    wordNo: 575,
    word: "departure",
    meaning: "出発",
    sentence: "the flight's (   )",
    jp: "飛行機の出発。",
    jpBlank: "飛行機の(   )。",
    jpAnswer: "出発"
  },
  {
    wordNo: 575,
    word: "departure",
    meaning: "逸脱",
    sentence: "a (   ) from the norm",
    jp: "常識を逸脱したもの。",
    jpBlank: "常識を(   )したもの。",
    jpAnswer: "逸脱"
  },
  {
    wordNo: 576,
    word: "destination",
    meaning: "目的地",
    sentence: "get to my (   )",
    jp: "目的地に到着する。",
    jpBlank: "(   )に到着する。",
    jpAnswer: "目的地"
  },
  {
    wordNo: 577,
    word: "transportation",
    meaning: "公共交通機関",
    sentence: "by public (   )",
    jp: "公共交通機関で。",
    jpBlank: "(   )で。",
    jpAnswer: "公共交通機関"
  },
  {
    wordNo: 578,
    word: "vehicles",
    meaning: "車両",
    sentence: "emergency (   )",
    jp: "緊急車両。",
    jpBlank: "緊急(   )。",
    jpAnswer: "車両"
  },
  {
    wordNo: 578,
    word: "vehicle",
    meaning: "伝達手段",
    sentence: "Poetry is the (   ) of my ideas.",
    jp: "詩は私の思想を伝達する手段です。",
    jpBlank: "詩は私の思想を伝達する手(   )。",
    jpAnswer: "段です"
  },
  {
    wordNo: 579,
    word: "baggage",
    meaning: "手荷物",
    sentence: "How many pieces of (   ) can I take on the airplane with me?",
    jp: "機内へは手荷物は何個まで持ち込むことができますか。",
    jpBlank: "機内へは(   )は何個まで持ち込むことができますか。",
    jpAnswer: "手荷物"
  },
  {
    wordNo: 580,
    word: "via",
    meaning: "経由で",
    sentence: "fly to Zurich (   ) Hong Kong",
    jp: "香港経由でチューリッヒに飛ぶ。",
    jpBlank: "香港(   )チューリッヒに飛ぶ。",
    jpAnswer: "経由で"
  },
  {
    wordNo: 580,
    word: "via",
    meaning: "によって",
    sentence: "send a message to a friend (   ) email",
    jp: "Eメールで友だちにメッセージを送る。",
    jpBlank: "Eメール(   )友だちにメッセージを送る。",
    jpAnswer: "で"
  },
  {
    wordNo: 581,
    word: "leads",
    meaning: "至る",
    sentence: "Laziness (   ) to failure.",
    jp: "怠けることは失敗に至る。",
    jpBlank: "怠けることは失敗に(   )。",
    jpAnswer: "至る"
  },
  {
    wordNo: 581,
    word: "lead",
    meaning: "生活を送る",
    sentence: "(   ) an easy life",
    jp: "楽な生活を送る。",
    jpBlank: "楽な(   )。",
    jpAnswer: "生活を送る"
  },
  {
    wordNo: 581,
    word: "led",
    meaning: "〜させる",
    sentence: "What (   ) you to do it?",
    jp: "なぜそんなことをしたの。",
    jpBlank: "(   )そんなことをしたの。",
    jpAnswer: "なぜ"
  },
  {
    wordNo: 581,
    word: "lead",
    meaning: "鉛",
    sentence: "The pencil (   ) has broken.",
    jp: "鉛筆の芯が折れた。",
    jpBlank: "(   )筆の芯が折れた。",
    jpAnswer: "鉛"
  },
  {
    wordNo: 582,
    word: "rises",
    meaning: "上がる",
    sentence: "The sun (   ) in the east.",
    jp: "太陽は東から昇る。",
    jpBlank: "太陽は東から(   )。",
    jpAnswer: "昇る"
  },
  {
    wordNo: 582,
    word: "rise",
    meaning: "上昇",
    sentence: "a (   ) in sea levels",
    jp: "海面の上昇。",
    jpBlank: "海面の(   )。",
    jpAnswer: "上昇"
  },
  {
    wordNo: 583,
    word: "flows",
    meaning: "流れる",
    sentence: "This river (   ) into the Pacific.",
    jp: "この川は太平洋に流れ込む。",
    jpBlank: "この川は太平洋に(   )込む。",
    jpAnswer: "流れ"
  },
  {
    wordNo: 583,
    word: "flow",
    meaning: "流れ",
    sentence: "the (   ) of conversation",
    jp: "会話の流れ。",
    jpBlank: "会話の(   )。",
    jpAnswer: "流れ"
  },
  {
    wordNo: 584,
    word: "burst",
    meaning: "はじける",
    sentence: "Japan's economic bubble (   ) in the 1990s.",
    jp: "日本のバブル経済は1990年代にはじけた。",
    jpBlank: "日本のバブル経済は1990年代に(   )。",
    jpAnswer: "はじけた"
  },
  {
    wordNo: 584,
    word: "burst",
    meaning: "突然〜し始める",
    sentence: "She (   ) out crying.",
    jp: "彼女は突然泣き始めた。",
    jpBlank: "彼女は突然泣(   )。",
    jpAnswer: "き始めた"
  }
],
585: [
  {
    wordNo: 585,
    word: "melted",
    meaning: "溶ける",
    sentence: "The ice cream quickly (   ).",
    jp: "アイスクリームがすぐに溶けてしまった。",
    jpBlank: "アイスクリームがすぐに(   )しまった。",
    jpAnswer: "溶けて"
  },
  {
    wordNo: 585,
    word: "melt",
    meaning: "溶かす",
    sentence: "(   ) the butter",
    jp: "バターを溶かす。",
    jpBlank: "バターを(   )。",
    jpAnswer: "溶かす"
  },
  {
    wordNo: 586,
    word: "commute",
    meaning: "通勤する",
    sentence: "I (   ) to work by train.",
    jp: "電車を使って通勤する。",
    jpBlank: "電車を使って(   )。",
    jpAnswer: "通勤する"
  },
  {
    wordNo: 586,
    word: "commute",
    meaning: "通勤",
    sentence: "My (   ) takes around one hour.",
    jp: "通勤には1時間くらいかかります。",
    jpBlank: "(   )には1時間くらいかかります。",
    jpAnswer: "通勤"
  },
  {
    wordNo: 587,
    word: "accompany",
    meaning: "同行する",
    sentence: "(   ) my boss to Germany",
    jp: "上司に同行してドイツに行く。",
    jpBlank: "上司に(   )してドイツに行く。",
    jpAnswer: "同行"
  },
  {
    wordNo: 587,
    word: "accompanied",
    meaning: "伴う",
    sentence: "A cold is often (   ) by a fever.",
    jp: "かぜはしばしば熱を伴う。",
    jpBlank: "かぜはしばしば熱を(   )。",
    jpAnswer: "伴う"
  },
  {
    wordNo: 588,
    word: "emit",
    meaning: "排出する",
    sentence: "(   ) greenhouse gas",
    jp: "温室効果ガスを排出する。",
    jpBlank: "温室効果ガスを(   )。",
    jpAnswer: "排出する"
  },
  {
    wordNo: 589,
    word: "progress",
    meaning: "進歩",
    sentence: "make great (   ) in English",
    jp: "英語が格段に上達する。",
    jpBlank: "英語が格段に(   )する。",
    jpAnswer: "上達"
  },
  {
    wordNo: 589,
    word: "progressed",
    meaning: "進む",
    sentence: "As the meeting (   ), I grew more and more tired.",
    jp: "会議が進むにつれて，ますます疲れた。",
    jpBlank: "会議が(   )につれて，ますます疲れた。",
    jpAnswer: "進む"
  },
  {
    wordNo: 590,
    word: "advances",
    meaning: "進歩",
    sentence: "(   ) in technology",
    jp: "科学技術の進歩。",
    jpBlank: "科学技術の(   )。",
    jpAnswer: "進歩"
  },
  {
    wordNo: 590,
    word: "advanced",
    meaning: "前進する",
    sentence: "The team (   ) to the final.",
    jp: "チームは決勝戦に進んだ。",
    jpBlank: "チームは決勝戦に(   )。",
    jpAnswer: "進んだ"
  },
  {
    wordNo: 590,
    word: "advance",
    meaning: "事前の",
    sentence: "an (   ) ticket",
    jp: "前売り券。",
    jpBlank: "(   )。",
    jpAnswer: "前売り券"
  },
  {
    wordNo: 591,
    word: "deal",
    meaning: "扱う",
    sentence: "(   ) with the drunk well",
    jp: "酔っ払いをうまく扱う。",
    jpBlank: "酔っ払いをうまく(   )。",
    jpAnswer: "扱う"
  },
  {
    wordNo: 591,
    word: "deal",
    meaning: "取引",
    sentence: "make a (   ) with the kidnapper",
    jp: "その誘拐犯と取引する。",
    jpBlank: "その誘拐犯と(   )する。",
    jpAnswer: "取引"
  },
  {
    wordNo: 592,
    word: "handle",
    meaning: "対処する",
    sentence: "(   ) stress well",
    jp: "ストレスにうまく対処する。",
    jpBlank: "ストレスにうまく(   )。",
    jpAnswer: "対処する"
  },
  {
    wordNo: 592,
    word: "handle",
    meaning: "手を触れる",
    sentence: "Please do not (   ) the exhibits.",
    jp: "展示品に手を触れないでください。",
    jpBlank: "展示品に(   )ないでください。",
    jpAnswer: "手を触れ"
  },
  {
    wordNo: 592,
    word: "handle",
    meaning: "取っ手",
    sentence: "the (   ) of a mug",
    jp: "マグカップの取っ手。",
    jpBlank: "マグカップの(   )。",
    jpAnswer: "取っ手"
  },
  {
    wordNo: 593,
    word: "treat",
    meaning: "扱う",
    sentence: "(   ) children fairly",
    jp: "公平に子どもを扱う。",
    jpBlank: "公平に子どもを(   )。",
    jpAnswer: "扱う"
  },
  {
    wordNo: 593,
    word: "treat",
    meaning: "治療する",
    sentence: "(   ) patients",
    jp: "患者を治療する。",
    jpBlank: "患者を(   )。",
    jpAnswer: "治療する"
  },
  {
    wordNo: 593,
    word: "treat",
    meaning: "ご馳走する",
    sentence: "Let me (   ) you to dinner tonight.",
    jp: "今夜の食事は私におごらせてください。",
    jpBlank: "今夜の食事は私におごらせ(   )。",
    jpAnswer: "てください"
  },
  {
    wordNo: 593,
    word: "treat",
    meaning: "楽しみ",
    sentence: "The trip was a real (   ).",
    jp: "その旅行は本当に楽しかった。",
    jpBlank: "(   )当に楽しかった。",
    jpAnswer: "その旅行は本"
  },
  {
    wordNo: 594,
    word: "clue",
    meaning: "手がかり",
    sentence: "find a (   ) to his whereabouts",
    jp: "彼の居所の手がかりを見つける。",
    jpBlank: "彼の居所の(   )を見つける。",
    jpAnswer: "手がかり"
  },
  {
    wordNo: 595,
    word: "restrict",
    meaning: "制限する",
    sentence: "(   ) the amount of carbohydrate",
    jp: "炭水化物の量を制限する。",
    jpBlank: "炭水化物の量を(   )。",
    jpAnswer: "制限する"
  },
  {
    wordNo: 596,
    word: "limit",
    meaning: "制限する",
    sentence: "(   ) class size to fifteen",
    jp: "クラスの人数を15名に制限する。",
    jpBlank: "クラスの人数を15名に(   )。",
    jpAnswer: "制限する"
  },
  {
    wordNo: 596,
    word: "limit",
    meaning: "制限",
    sentence: "put a (   ) on the number of participants",
    jp: "参加者の数に制限を設ける。",
    jpBlank: "参加者の数に(   )を設ける。",
    jpAnswer: "制限"
  },
  {
    wordNo: 597,
    word: "forbid",
    meaning: "禁じる",
    sentence: "(   ) employees to accept tips from customers",
    jp: "従業員が客からのチップを受け取ることを禁じる。",
    jpBlank: "従業員が客からのチップを受け取ることを(   )。",
    jpAnswer: "禁じる"
  },
  {
    wordNo: 598,
    word: "ban",
    meaning: "禁止",
    sentence: "impose a total (   ) on smoking in public places",
    jp: "公共の場所での喫煙を全面的に禁止する。",
    jpBlank: "公共の場所での喫煙を全面的に(   )する。",
    jpAnswer: "禁止"
  },
  {
    wordNo: 598,
    word: "ban",
    meaning: "禁止する",
    sentence: "(   ) the illegal downloading of music",
    jp: "音楽の違法ダウンロードを禁止する。",
    jpBlank: "音楽の違法ダウンロードを(   )。",
    jpAnswer: "禁止する"
  },
  {
    wordNo: 599,
    word: "refuse",
    meaning: "拒む",
    sentence: "(   ) to listen to him",
    jp: "彼の話を聞くのを拒む。",
    jpBlank: "彼の話を聞くのを(   )。",
    jpAnswer: "拒む"
  },
  {
    wordNo: 599,
    word: "refuse",
    meaning: "断る",
    sentence: "flatly (   ) the offer",
    jp: "きっぱりとその申し出を断る。",
    jpBlank: "きっぱりとその申し出を(   )。",
    jpAnswer: "断る"
  },
  {
    wordNo: 600,
    word: "reject",
    meaning: "拒絶する",
    sentence: "(   ) the idea",
    jp: "その考えを拒絶する。",
    jpBlank: "その考えを(   )。",
    jpAnswer: "拒絶する"
  },
  {
    wordNo: 600,
    word: "rejected",
    meaning: "のけ者にする",
    sentence: "People in the village (   ) him.",
    jp: "村の人々は彼をのけ者にした。",
    jpBlank: "村の人々は彼を(   )。",
    jpAnswer: "のけ者にした"
  },
  {
    wordNo: 601,
    word: "persuade",
    meaning: "説得して〜させる",
    sentence: "It is no use trying to (   ) him to eat carrots.",
    jp: "ニンジンを食べるよう彼を説得するのは無駄だ。",
    jpBlank: "ニンジンを食べるよう彼を説得するのは(   )。",
    jpAnswer: "無駄だ"
  },
  {
    wordNo: 602,
    word: "convince",
    meaning: "確信させる",
    sentence: "(   ) him that I am right",
    jp: "私が正しいことを彼に確信させる。",
    jpBlank: "私が正しいことを彼に(   )。",
    jpAnswer: "確信させる"
  },
  {
    wordNo: 602,
    word: "convince",
    meaning: "説得して〜させる",
    sentence: "(   ) him to study hard",
    jp: "彼を説得して熱心に勉強させる。",
    jpBlank: "彼を説得して熱心に勉強さ(   )。",
    jpAnswer: "せる"
  },
  {
    wordNo: 603,
    word: "inspired",
    meaning: "奮い立たせる",
    sentence: "His remark (   ) me to study.",
    jp: "彼の言葉で私の勉強のスイッチが入った。",
    jpBlank: "彼の言葉で私の勉強の(   )。",
    jpAnswer: "スイッチが入った"
  },
  {
    wordNo: 603,
    word: "inspired",
    meaning: "ヒントを与えられた",
    sentence: "This novel was (   ) by real events.",
    jp: "この小説は実話をヒントにしている。",
    jpBlank: "この小説は実話を(   )にしている。",
    jpAnswer: "ヒント"
  },
  {
    wordNo: 604,
    word: "discourage",
    meaning: "思いとどまらせる",
    sentence: "(   ) her from buying expensive clothes",
    jp: "彼女に高い服を買うのを思いとどまらせる。",
    jpBlank: "彼女に高い服を買うのを(   )。",
    jpAnswer: "思いとどまらせる"
  }
],
605: [
  {
    wordNo: 605,
    word: "promote",
    meaning: "促進する",
    sentence: "(   ) healthy eating habits",
    jp: "健全な食生活を促進する。",
    jpBlank: "健全な食生活を(   )。",
    jpAnswer: "促進する"
  },
  {
    wordNo: 605,
    word: "promoted",
    meaning: "昇進する",
    sentence: "get (   ) to vice-president",
    jp: "副社長に昇進する。",
    jpBlank: "副社長に(   )。",
    jpAnswer: "昇進する"
  },
  {
    wordNo: 606,
    word: "boost",
    meaning: "高める",
    sentence: "(   ) the team's morale",
    jp: "チームの士気を高める。",
    jpBlank: "チームの士気を(   )。",
    jpAnswer: "高める"
  },
  {
    wordNo: 607,
    word: "expands",
    meaning: "膨張する",
    sentence: "Water (   ) when it freezes.",
    jp: "水は凍ると膨張する。",
    jpBlank: "水は凍ると(   )。",
    jpAnswer: "膨張する"
  },
  {
    wordNo: 607,
    word: "expand",
    meaning: "拡大する",
    sentence: "(   ) my business",
    jp: "ビジネスを拡張する。",
    jpBlank: "ビジネスを拡(   )。",
    jpAnswer: "張する"
  },
  {
    wordNo: 608,
    word: "extend",
    meaning: "延長する",
    sentence: "(   ) the deadline by one week",
    jp: "締め切りを1週間延長する。",
    jpBlank: "締め切りを1週間(   )。",
    jpAnswer: "延長する"
  },
  {
    wordNo: 608,
    word: "extended",
    meaning: "及ぶ",
    sentence: "The meeting (   ) over five hours.",
    jp: "その会議は5時間にも及んだ。",
    jpBlank: "その会議は5時間にも(   )。",
    jpAnswer: "及んだ"
  },
  {
    wordNo: 609,
    word: "broadens",
    meaning: "広げる",
    sentence: "Travel (   ) your horizons.",
    jp: "旅は視野を広げてくれる。",
    jpBlank: "旅は視野を(   )てくれる。",
    jpAnswer: "広げ"
  },
  {
    wordNo: 609,
    word: "broadened",
    meaning: "広がる",
    sentence: "After studying in New Zealand, my outlook on life has (   ).",
    jp: "ニュージーランドに留学して，自分の人生観が広がった。",
    jpBlank: "ニュージーランドに留学して，自分の人生観が(   )。",
    jpAnswer: "広がった"
  },
  {
    wordNo: 610,
    word: "spread",
    meaning: "広げる",
    sentence: "(   ) a handkerchief over my lap",
    jp: "ひざの上にハンカチを広げる。",
    jpBlank: "ひざの上にハンカチを(   )。",
    jpAnswer: "広げる"
  },
  {
    wordNo: 610,
    word: "spread",
    meaning: "広まる",
    sentence: "The news (   ) rapidly.",
    jp: "そのニュースは急速に広まった。",
    jpBlank: "そのニュースは急速に(   )。",
    jpAnswer: "広まった"
  },
  {
    wordNo: 610,
    word: "spread",
    meaning: "蔓延",
    sentence: "the rapid (   ) of cholera",
    jp: "コレラの急速な蔓延。",
    jpBlank: "コレラの急速な(   )。",
    jpAnswer: "蔓延"
  },
  {
    wordNo: 611,
    word: "tie",
    meaning: "縛る",
    sentence: "(   ) up old books with some string",
    jp: "ひもで古本を縛る。",
    jpBlank: "ひもで古本を(   )。",
    jpAnswer: "縛る"
  },
  {
    wordNo: 611,
    word: "tie",
    meaning: "結ぶ",
    sentence: "(   ) my shoelaces",
    jp: "靴ひもを結ぶ。",
    jpBlank: "靴ひもを(   )。",
    jpAnswer: "結ぶ"
  },
  {
    wordNo: 611,
    word: "tie",
    meaning: "ネクタイを直す",
    sentence: "fix my (   )",
    jp: "ネクタイを直す。",
    jpBlank: "(   )。",
    jpAnswer: "ネクタイを直す"
  },
  {
    wordNo: 611,
    word: "ties",
    meaning: "きずな",
    sentence: "parent-child (   )",
    jp: "親子のきずな。",
    jpBlank: "親子の(   )。",
    jpAnswer: "きずな"
  },
  {
    wordNo: 612,
    word: "fasten",
    meaning: "締める",
    sentence: "(   ) my seat belt",
    jp: "シートベルトを締める。",
    jpBlank: "シートベルトを(   )。",
    jpAnswer: "締める"
  },
  {
    wordNo: 612,
    word: "fasten",
    meaning: "留める",
    sentence: "(   ) my coat",
    jp: "コートのボタンを留める。",
    jpBlank: "コートのボタンを(   )。",
    jpAnswer: "留める"
  },
  {
    wordNo: 613,
    word: "fix",
    meaning: "固定する",
    sentence: "(   ) the camera to the tripod",
    jp: "カメラを三脚に固定する。",
    jpBlank: "カメラを三脚に(   )。",
    jpAnswer: "固定する"
  },
  {
    wordNo: 613,
    word: "fix",
    meaning: "修理する",
    sentence: "(   ) the bike",
    jp: "自転車を修理する。",
    jpBlank: "自転車を(   )。",
    jpAnswer: "修理する"
  },
  {
    wordNo: 613,
    word: "fix",
    meaning: "用意する",
    sentence: "(   ) lunch",
    jp: "昼食を用意する。",
    jpBlank: "昼食を(   )。",
    jpAnswer: "用意する"
  },
  {
    wordNo: 614,
    word: "install",
    meaning: "設置する",
    sentence: "(   ) a vending machine in the school cafeteria",
    jp: "学生食堂に自動販売機を設置する。",
    jpBlank: "学生食堂に自動販売機を(   )。",
    jpAnswer: "設置する"
  },
  {
    wordNo: 614,
    word: "install",
    meaning: "インストールする",
    sentence: "(   ) the app on my smartphone",
    jp: "私のスマートフォンにそのアプリをインストールする。",
    jpBlank: "私のスマートフォンにそのアプリを(   )。",
    jpAnswer: "インストールする"
  },
  {
    wordNo: 615,
    word: "resist",
    meaning: "我慢する",
    sentence: "cannot (   ) buying new shoes",
    jp: "ついつい新しい靴を買ってしまう。",
    jpBlank: "ついつい新しい靴を(   )。",
    jpAnswer: "買ってしまう"
  },
  {
    wordNo: 615,
    word: "resists",
    meaning: "抵抗する",
    sentence: "Stainless steel (   ) rust.",
    jp: "ステンレスはさびに抵抗する。",
    jpBlank: "ステンレスはさびに(   )。",
    jpAnswer: "抵抗する"
  },
  {
    wordNo: 616,
    word: "obey",
    meaning: "従う",
    sentence: "(   ) my parents",
    jp: "親の言うことに従う。",
    jpBlank: "親の言うことに(   )。",
    jpAnswer: "従う"
  },
  {
    wordNo: 617,
    word: "engage",
    meaning: "従事する",
    sentence: "(   ) in relief operations",
    jp: "救援活動に従事する。",
    jpBlank: "救援活動に(   )。",
    jpAnswer: "従事する"
  },
  {
    wordNo: 617,
    word: "engage",
    meaning: "関わる",
    sentence: "(   ) with the kids",
    jp: "その子どもたちと関わる。",
    jpBlank: "その子どもたちと(   )。",
    jpAnswer: "関わる"
  },
  {
    wordNo: 617,
    word: "engaged",
    meaning: "引く",
    sentence: "The puzzle (   ) his interest all day.",
    jp: "彼は1日中パズルをしていた。",
    jpBlank: "彼は1日中(   )。",
    jpAnswer: "パズルをしていた"
  },
  {
    wordNo: 618,
    word: "bump",
    meaning: "ぶつかる",
    sentence: "(   ) into a pile of books",
    jp: "本の山にぶつかる。",
    jpBlank: "本の山に(   )。",
    jpAnswer: "ぶつかる"
  },
  {
    wordNo: 618,
    word: "bump",
    meaning: "偶然出会う",
    sentence: "(   ) into my ex-girlfriend in a supermarket",
    jp: "スーパーで前の彼女に偶然出会う。",
    jpBlank: "スーパーで前の彼女に(   )。",
    jpAnswer: "偶然出会う"
  },
  {
    wordNo: 619,
    word: "bend",
    meaning: "身をかがめる",
    sentence: "(   ) down to pick up the pen",
    jp: "ペンを拾い上げるために腰をかがめる。",
    jpBlank: "ペンを拾い上げるために腰を(   )。",
    jpAnswer: "かがめる"
  },
  {
    wordNo: 619,
    word: "bend",
    meaning: "曲げる",
    sentence: "(   ) my knees",
    jp: "ひざを曲げる。",
    jpBlank: "ひざを(   )。",
    jpAnswer: "曲げる"
  },
  {
    wordNo: 619,
    word: "bend",
    meaning: "カーブ",
    sentence: "go around a (   )",
    jp: "カーブを曲がる。",
    jpBlank: "(   )を曲がる。",
    jpAnswer: "カーブ"
  },
  {
    wordNo: 620,
    word: "hugged",
    meaning: "抱き合う",
    sentence: "The players (   ) each other tightly.",
    jp: "選手たちは互いにしっかり抱き合った。",
    jpBlank: "選手たちは互いにしっかり(   )。",
    jpAnswer: "抱き合った"
  },
  {
    wordNo: 620,
    word: "hug",
    meaning: "抱きしめる",
    sentence: "give her a (   )",
    jp: "彼女を抱きしめる。",
    jpBlank: "彼女を(   )。",
    jpAnswer: "抱きしめる"
  },
  {
    wordNo: 621,
    word: "stare",
    meaning: "じっと見つめる",
    sentence: "(   ) at a computer screen",
    jp: "コンピュータの画面をじっと見つめる。",
    jpBlank: "コンピュータの画面を(   )。",
    jpAnswer: "じっと見つめる"
  },
  {
    wordNo: 621,
    word: "stare",
    meaning: "凝視",
    sentence: "give him a long, hard (   )",
    jp: "彼を長い間睨みつける。",
    jpBlank: "彼を長い間(   )。",
    jpAnswer: "睨みつける"
  },
  {
    wordNo: 622,
    word: "gaze",
    meaning: "見つめる",
    sentence: "(   ) at the ceiling",
    jp: "天井を見つめる。",
    jpBlank: "天井を(   )。",
    jpAnswer: "見つめる"
  },
  {
    wordNo: 622,
    word: "gaze",
    meaning: "視線",
    sentence: "attract everybody's (   )",
    jp: "皆の視線を集める。",
    jpBlank: "皆の(   )を集める。",
    jpAnswer: "視線"
  },
  {
    wordNo: 623,
    word: "glance",
    meaning: "ちらりと見る",
    sentence: "(   ) at the clock",
    jp: "時計をちらっと見る。",
    jpBlank: "時計をちらっ(   )。",
    jpAnswer: "と見る"
  },
  {
    wordNo: 623,
    word: "glance",
    meaning: "ちらりと見ること",
    sentence: "have a (   ) at her",
    jp: "彼女をちらっと見る。",
    jpBlank: "彼女をちらっ(   )。",
    jpAnswer: "と見る"
  },
  {
    wordNo: 624,
    word: "glimpse",
    meaning: "ちらりと見える",
    sentence: "(   ) her face",
    jp: "彼女の顔がちらりと見える。",
    jpBlank: "彼女の顔が(   )。",
    jpAnswer: "ちらりと見える"
  },
  {
    wordNo: 624,
    word: "glimpse",
    meaning: "一目見る",
    sentence: "catch a (   ) of the singer",
    jp: "その歌手を一目見る。",
    jpBlank: "その歌手を(   )。",
    jpAnswer: "一目見る"
  }
],
625: [
  {
    wordNo: 625,
    word: "stretch",
    meaning: "伸ばす",
    sentence: "(   ) my arms",
    jp: "腕を伸ばす。",
    jpBlank: "腕を(   )。",
    jpAnswer: "伸ばす"
  },
  {
    wordNo: 625,
    word: "stretch",
    meaning: "広がる",
    sentence: "(   ) to the horizon",
    jp: "地平線まで広がる。",
    jpBlank: "地平線まで(   )。",
    jpAnswer: "広がる"
  },
  {
    wordNo: 625,
    word: "stretch",
    meaning: "広がり",
    sentence: "(   ) of desert",
    jp: "一面の砂漠。",
    jpBlank: "(   )。",
    jpAnswer: "一面の砂漠"
  },
  {
    wordNo: 626,
    word: "stumble",
    meaning: "つまずく",
    sentence: "(   ) over a rock",
    jp: "石につまずく。",
    jpBlank: "石に(   )。",
    jpAnswer: "つまずく"
  },
  {
    wordNo: 626,
    word: "stumble",
    meaning: "偶然出会う",
    sentence: "(   ) across an old friend",
    jp: "旧友と偶然出会う。",
    jpBlank: "旧友と(   )。",
    jpAnswer: "偶然出会う"
  },
  {
    wordNo: 627,
    word: "press",
    meaning: "押す",
    sentence: "(   ) the button",
    jp: "ボタンを押す。",
    jpBlank: "ボタンを(   )。",
    jpAnswer: "押す"
  },
  {
    wordNo: 627,
    word: "press",
    meaning: "無理やり渡す",
    sentence: "(   ) money on him",
    jp: "彼にお金を無理やり渡す。",
    jpBlank: "彼にお金を(   )。",
    jpAnswer: "無理やり渡す"
  },
  {
    wordNo: 627,
    word: "press",
    meaning: "報道",
    sentence: "freedom of the (   )",
    jp: "報道の自由。",
    jpBlank: "(   )の自由。",
    jpAnswer: "報道"
  },
  {
    wordNo: 628,
    word: "drag",
    meaning: "引きずる",
    sentence: "(   ) the table into the kitchen",
    jp: "台所までそのテーブルを引きずる。",
    jpBlank: "台所までそのテーブルを(   )。",
    jpAnswer: "引きずる"
  },
  {
    wordNo: 629,
    word: "lean",
    meaning: "寄りかかる",
    sentence: "(   ) against the wall",
    jp: "壁にもたれる。",
    jpBlank: "(   )。",
    jpAnswer: "壁にもたれる"
  },
  {
    wordNo: 629,
    word: "lean",
    meaning: "身を乗り出す",
    sentence: "(   ) forward over the handrail",
    jp: "手すりから身を乗り出す。",
    jpBlank: "手すりから(   )。",
    jpAnswer: "身を乗り出す"
  },
  {
    wordNo: 629,
    word: "lean",
    meaning: "痩せている",
    sentence: "a tall, (   ) man",
    jp: "背の高い痩せっぽちの男。",
    jpBlank: "背の高い痩せ(   )。",
    jpAnswer: "っぽちの男"
  },
  {
    wordNo: 630,
    word: "scratch",
    meaning: "かく",
    sentence: "(   ) my back",
    jp: "背中をかく。",
    jpBlank: "背中を(   )。",
    jpAnswer: "かく"
  },
  {
    wordNo: 630,
    word: "scratch",
    meaning: "ひっかき傷",
    sentence: "a (   ) on her arm",
    jp: "彼女の腕のひっかき傷。",
    jpBlank: "彼女の腕の(   )。",
    jpAnswer: "ひっかき傷"
  },
  {
    wordNo: 631,
    word: "bow",
    meaning: "おじぎする",
    sentence: "(   ) to each other",
    jp: "お互いにおじぎをする。",
    jpBlank: "お互いに(   )をする。",
    jpAnswer: "おじぎ"
  },
  {
    wordNo: 631,
    word: "bow",
    meaning: "おじぎ",
    sentence: "The singer gave a (   ) to the audience.",
    jp: "その歌手は観客におじぎをした。",
    jpBlank: "その歌手は観客に(   )をした。",
    jpAnswer: "おじぎ"
  },
  {
    wordNo: 632,
    word: "nodded",
    meaning: "うなずく",
    sentence: "She (   ) and smiled.",
    jp: "彼女はうなずき，ほほ笑んだ。",
    jpBlank: "彼女は(   )き，ほほ笑んだ。",
    jpAnswer: "うなず"
  },
  {
    wordNo: 632,
    word: "nod",
    meaning: "うたた寝する",
    sentence: "(   ) off in class",
    jp: "授業中にうたた寝する。",
    jpBlank: "授業中に(   )。",
    jpAnswer: "うたた寝する"
  },
  {
    wordNo: 632,
    word: "nod",
    meaning: "軽くうなずく",
    sentence: "give a slight (   )",
    jp: "軽くうなずく。",
    jpBlank: "(   )。",
    jpAnswer: "軽くうなずく"
  },
  {
    wordNo: 633,
    word: "sighed",
    meaning: "ため息をつく",
    sentence: "He (   ) saying, \"You win.\"",
    jp: "「降参だ」と言って彼はため息をついた。",
    jpBlank: "「降参だ」と言って彼は(   )。",
    jpAnswer: "ため息をついた"
  },
  {
    wordNo: 633,
    word: "sigh",
    meaning: "ため息",
    sentence: "with a (   ) of relief",
    jp: "ほっと安堵のため息をついて。",
    jpBlank: "ほっと安堵の(   )をついて。",
    jpAnswer: "ため息"
  },
  {
    wordNo: 634,
    word: "yawn",
    meaning: "あくびをする",
    sentence: "stretch and (   ) loudly",
    jp: "伸びをして大きな声であくびをする。",
    jpBlank: "伸びをして大きな声で(   )。",
    jpAnswer: "あくびをする"
  },
  {
    wordNo: 634,
    word: "yawn",
    meaning: "あくび",
    sentence: "hold back a (   )",
    jp: "あくびをこらえる。",
    jpBlank: "(   )をこらえる。",
    jpAnswer: "あくび"
  },
  {
    wordNo: 635,
    word: "sneeze",
    meaning: "くしゃみをする",
    sentence: "Cover your mouth when you (   ).",
    jp: "くしゃみをするときには口を覆いなさい。",
    jpBlank: "(   )するときには口を覆いなさい。",
    jpAnswer: "くしゃみを"
  },
  {
    wordNo: 636,
    word: "bury",
    meaning: "埋める",
    sentence: "(   ) a time capsule at the foot of the cherry tree",
    jp: "桜の木の根元にタイムカプセルを埋める。",
    jpBlank: "桜の木の根元にタイムカプセルを(   )。",
    jpAnswer: "埋める"
  },
  {
    wordNo: 636,
    word: "bury",
    meaning: "埋葬する",
    sentence: "(   ) a dead cat in the garden",
    jp: "庭に死んだネコを埋葬する。",
    jpBlank: "庭に死んだネコを(   )。",
    jpAnswer: "埋葬する"
  },
  {
    wordNo: 637,
    word: "perform",
    meaning: "遂行する",
    sentence: "(   ) difficult tasks",
    jp: "困難な仕事を遂行する。",
    jpBlank: "困難な仕事を(   )。",
    jpAnswer: "遂行する"
  },
  {
    wordNo: 637,
    word: "perform",
    meaning: "演じる",
    sentence: "(   ) three plays",
    jp: "3つの劇を演じる。",
    jpBlank: "3つの劇を(   )。",
    jpAnswer: "演じる"
  },
  {
    wordNo: 637,
    word: "performed",
    meaning: "活躍した",
    sentence: "The star player (   ) well.",
    jp: "そのスター選手は活躍した。",
    jpBlank: "そのスター選手は(   )。",
    jpAnswer: "活躍した"
  },
  {
    wordNo: 638,
    word: "adopt",
    meaning: "採用する",
    sentence: "(   ) his plan",
    jp: "彼の計画を採用する。",
    jpBlank: "彼の計画を(   )。",
    jpAnswer: "採用する"
  },
  {
    wordNo: 638,
    word: "adopt",
    meaning: "引き取る",
    sentence: "(   ) a dog from an animal shelter",
    jp: "動物保護施設からイヌを引き取る。",
    jpBlank: "動物保護施設からイヌを(   )。",
    jpAnswer: "引き取る"
  },
  {
    wordNo: 639,
    word: "escape",
    meaning: "逃げる",
    sentence: "(   ) from the burning house",
    jp: "燃える家から逃げる。",
    jpBlank: "燃える家から(   )。",
    jpAnswer: "逃げる"
  },
  {
    wordNo: 639,
    word: "escape",
    meaning: "免れる",
    sentence: "(   ) injury",
    jp: "けがを避ける。",
    jpBlank: "(   )。",
    jpAnswer: "けがを避ける"
  },
  {
    wordNo: 639,
    word: "escape",
    meaning: "逃げ道",
    sentence: "look for an (   ) route",
    jp: "逃げ道を探す。",
    jpBlank: "(   )を探す。",
    jpAnswer: "逃げ道"
  },
  {
    wordNo: 640,
    word: "scattered",
    meaning: "脱ぎ散らかされていた",
    sentence: "His clothes were (   ) all over the floor.",
    jp: "彼の服が部屋中に脱ぎ散らかされていた。",
    jpBlank: "彼の服が部屋中に(   )。",
    jpAnswer: "脱ぎ散らかされていた"
  },
  {
    wordNo: 640,
    word: "scatter",
    meaning: "散る",
    sentence: "(   ) in all directions",
    jp: "四方八方に散る。",
    jpBlank: "四方八方に(   )。",
    jpAnswer: "散る"
  },
  {
    wordNo: 641,
    word: "fold",
    meaning: "折る",
    sentence: "(   ) the paper along the dotted line",
    jp: "点線に沿って紙を折る。",
    jpBlank: "点線に沿って紙を(   )。",
    jpAnswer: "折る"
  },
  {
    wordNo: 641,
    word: "fold up",
    meaning: "たたむ",
    sentence: "(   ) my clothes",
    jp: "服をたたむ。",
    jpBlank: "服を(   )。",
    jpAnswer: "たたむ"
  },
  {
    wordNo: 641,
    word: "folded",
    meaning: "腕組みをして",
    sentence: "with my arms (   )",
    jp: "腕組みをして。",
    jpBlank: "(   )。",
    jpAnswer: "腕組みをして"
  },
  {
    wordNo: 641,
    word: "folds",
    meaning: "折りたためる",
    sentence: "This chair (   ) flat.",
    jp: "この椅子は平たく折りたためる。",
    jpBlank: "この椅子は平たく(   )。",
    jpAnswer: "折りたためる"
  },
  {
    wordNo: 642,
    word: "hang",
    meaning: "掛ける",
    sentence: "(   ) the washing on the pole",
    jp: "物干しざおに洗濯物を掛ける。",
    jpBlank: "物干しざおに洗濯物を(   )。",
    jpAnswer: "掛ける"
  },
  {
    wordNo: 642,
    word: "hanged",
    meaning: "絞首刑になる",
    sentence: "be (   ) for murder",
    jp: "殺人で絞首刑になる。",
    jpBlank: "殺人で(   )。",
    jpAnswer: "絞首刑になる"
  },
  {
    wordNo: 642,
    word: "hanging",
    meaning: "ぶら下がっていた",
    sentence: "An old lamp was (   ) from the ceiling.",
    jp: "古いランプが天井からぶら下がっていた。",
    jpBlank: "古いランプが天井から(   )。",
    jpAnswer: "ぶら下がっていた"
  },
  {
    wordNo: 643,
    word: "release",
    meaning: "解放する",
    sentence: "(   ) the hostages",
    jp: "人質を解放する。",
    jpBlank: "人質を(   )。",
    jpAnswer: "解放する"
  },
  {
    wordNo: 643,
    word: "release",
    meaning: "出す",
    sentence: "(   ) his new album",
    jp: "彼の新しいアルバムを出す。",
    jpBlank: "彼の新しいアルバムを(   )。",
    jpAnswer: "出す"
  },
  {
    wordNo: 643,
    word: "release",
    meaning: "放出する",
    sentence: "(   ) CO2",
    jp: "二酸化炭素を放出する。",
    jpBlank: "二酸化炭素を(   )。",
    jpAnswer: "放出する"
  },
  {
    wordNo: 643,
    word: "release",
    meaning: "解放",
    sentence: "the (   ) of the prisoners",
    jp: "囚人の解放。",
    jpBlank: "囚人の(   )。",
    jpAnswer: "解放"
  },
  {
    wordNo: 644,
    word: "strike",
    meaning: "打つ",
    sentence: "(   ) him on the cheek",
    jp: "彼のほほを打つ。",
    jpBlank: "彼のほほを(   )。",
    jpAnswer: "打つ"
  },
  {
    wordNo: 644,
    word: "struck",
    meaning: "襲った",
    sentence: "The earthquake (   ) the area.",
    jp: "地震がその地域を襲った。",
    jpBlank: "地震がその地域を(   )。",
    jpAnswer: "襲った"
  },
  {
    wordNo: 644,
    word: "struck",
    meaning: "浮かんだ",
    sentence: "A good idea (   ) me.",
    jp: "よい考えが浮かんだ。",
    jpBlank: "よい考えが(   )。",
    jpAnswer: "浮かんだ"
  },
  {
    wordNo: 644,
    word: "struck",
    meaning: "思えた",
    sentence: "His plan (   ) me as impractical.",
    jp: "彼の計画は実用的ではないと思えた。",
    jpBlank: "彼の計画は実用的ではないと(   )。",
    jpAnswer: "思えた"
  },
  {
    wordNo: 644,
    word: "strike",
    meaning: "ストライキ",
    sentence: "go on (   )",
    jp: "ストライキをする。",
    jpBlank: "(   )をする。",
    jpAnswer: "ストライキ"
  },
  {
    wordNo: 645,
    word: "beat",
    meaning: "〜を打つ",
    sentence: "(   ) a drum",
    jp: "太鼓をたたく。",
    jpBlank: "(   )。",
    jpAnswer: "太鼓をたたく"
  },
  {
    wordNo: 645,
    word: "beat",
    meaning: "勝つ",
    sentence: "(   ) the world champion at chess",
    jp: "チェスの世界チャンピオンに勝つ。",
    jpBlank: "チェスの世界チャンピオンに(   )。",
    jpAnswer: "勝つ"
  },
  {
    wordNo: 646,
    word: "protect",
    meaning: "守る",
    sentence: "(   ) our skin from the sun",
    jp: "日差しから肌を守る。",
    jpBlank: "日差しから肌を(   )。",
    jpAnswer: "守る"
  },
  {
    wordNo: 647,
    word: "twist",
    meaning: "ねじ曲げる",
    sentence: "(   ) a wire",
    jp: "針金をねじ曲げる。",
    jpBlank: "針金を(   )。",
    jpAnswer: "ねじ曲げる"
  },
  {
    wordNo: 647,
    word: "twist",
    meaning: "捻挫する",
    sentence: "(   ) my ankle",
    jp: "足首を捻挫する。",
    jpBlank: "足首を(   )。",
    jpAnswer: "捻挫する"
  },
  {
    wordNo: 648,
    word: "skip",
    meaning: "サボる",
    sentence: "(   ) cram school",
    jp: "塾をサボる。",
    jpBlank: "塾を(   )。",
    jpAnswer: "サボる"
  },
  {
    wordNo: 649,
    word: "exposed",
    meaning: "触れる",
    sentence: "Children should be (   ) to different cultures.",
    jp: "子どもはさまざまな文化に触れるべきだ。",
    jpBlank: "子どもはさまざまな文化に(   )べきだ。",
    jpAnswer: "触れる"
  },
  {
    wordNo: 649,
    word: "expose",
    meaning: "暴露する",
    sentence: "(   ) a secret",
    jp: "秘密を暴露する。",
    jpBlank: "秘密を(   )。",
    jpAnswer: "暴露する"
  }
],
650: [
  {
    wordNo: 650,
    word: "stir",
    meaning: "を混ぜる",
    sentence: "(   ) my coffee with a spoon",
    jp: "スプーンでコーヒーを混ぜる",
    jpBlank: "スプーンでコーヒー(   )",
    jpAnswer: "を混ぜる"
  },
  {
    wordNo: 650,
    word: "stir",
    meaning: "を呼び覚ます",
    sentence: "(   ) up childhood memories",
    jp: "子どものころの記憶を呼び覚ます",
    jpBlank: "子どものころの記憶(   )",
    jpAnswer: "を呼び覚ます"
  },
  {
    wordNo: 651,
    word: "shake",
    meaning: "〜を振る",
    sentence: "Don't (   ) the bottle of soda water.",
    jp: "炭酸の瓶を振るな。",
    jpBlank: "炭酸の瓶を(   )な。",
    jpAnswer: "振る"
  },
  {
    wordNo: 651,
    word: "shook",
    meaning: "震える",
    sentence: "The powerful earthquake (   ) the town.",
    jp: "大地震がその町を襲った（その町を揺さぶった）。",
    jpBlank: "大地震がその町を(   )（その町を揺さぶった）。",
    jpAnswer: "襲った"
  },
  {
    wordNo: 651,
    word: "shake",
    meaning: "震える",
    sentence: "My hand began to (   ).",
    jp: "手が震え始めた。",
    jpBlank: "手が(   )始めた。",
    jpAnswer: "震え"
  },
  {
    wordNo: 652,
    word: "polish",
    meaning: "磨く",
    sentence: "(   ) my glasses with a piece of cloth",
    jp: "布で眼鏡（のレンズ）を磨く",
    jpBlank: "布で眼鏡（のレンズ）を(   )",
    jpAnswer: "磨く"
  },
  {
    wordNo: 653,
    word: "attend",
    meaning: "出席する",
    sentence: "(   ) my sister's wedding",
    jp: "姉の結婚式に出席する",
    jpBlank: "姉の結婚式に(   )",
    jpAnswer: "出席する"
  },
  {
    wordNo: 653,
    word: "attend",
    meaning: "注意を向ける",
    sentence: "(   ) to his words",
    jp: "彼の言うことに注意を向ける",
    jpBlank: "彼の言うことに(   )",
    jpAnswer: "注意を向ける"
  },
  {
    wordNo: 653,
    word: "attended",
    meaning: "（to 〜）（〜を）世話する",
    sentence: "A nurse (   ) to his broken arm.",
    jp: "看護師が折れた腕の手当てをした。",
    jpBlank: "看護師が折れた腕の(   )をした。",
    jpAnswer: "手当て"
  },
  {
    wordNo: 654,
    word: "imitate",
    meaning: "まねる",
    sentence: "(   ) the American teacher's English",
    jp: "そのアメリカ人教師の英語をまねる",
    jpBlank: "そのアメリカ人教師の英語を(   )",
    jpAnswer: "まねる"
  },
  {
    wordNo: 655,
    word: "conduct",
    meaning: "行う",
    sentence: "(   ) research",
    jp: "研究を行う",
    jpBlank: "研究を(   )",
    jpAnswer: "行う"
  },
  {
    wordNo: 655,
    word: "conduct",
    meaning: "を伝える",
    sentence: "(   ) electricity",
    jp: "電気を伝える",
    jpBlank: "電気(   )",
    jpAnswer: "を伝える"
  },
  {
    wordNo: 655,
    word: "conduct",
    meaning: "（を）指揮する",
    sentence: "a code of (   )",
    jp: "行動規範",
    jpBlank: "(   )",
    jpAnswer: "行動規範"
  },
  {
    wordNo: 656,
    word: "struggle",
    meaning: "奮闘する，もがく",
    sentence: "(   ) to bring up my children",
    jp: "必死になって子どもたちを育てる",
    jpBlank: "必死になって子どもたちを(   )",
    jpAnswer: "育てる"
  },
  {
    wordNo: 656,
    word: "struggle",
    meaning: "奮闘する，もがく",
    sentence: "a (   ) for existence",
    jp: "生存競争",
    jpBlank: "(   )",
    jpAnswer: "生存競争"
  },
  {
    wordNo: 657,
    word: "burned down",
    meaning: "焼ける",
    sentence: "Kinkakuji Temple has (   ) several times.",
    jp: "金閣寺は何度か焼け落ちている。",
    jpBlank: "金閣寺は何度か(   )落ちている。",
    jpAnswer: "焼け"
  },
  {
    wordNo: 657,
    word: "burn",
    meaning: "燃やす",
    sentence: "(   ) things in a fire",
    jp: "火に入れて物を燃やす",
    jpBlank: "火に入れて物を(   )",
    jpAnswer: "燃やす"
  },
  {
    wordNo: 658,
    word: "cheat",
    meaning: "ごまかす",
    sentence: "(   ) in an exam",
    jp: "試験でカンニングをする",
    jpBlank: "試験で(   )をする",
    jpAnswer: "カンニング"
  },
  {
    wordNo: 658,
    word: "cheat",
    meaning: "〜をだます",
    sentence: "(   ) the woman out of money",
    jp: "その女性をだまして金を取る",
    jpBlank: "(   )まして金を取る",
    jpAnswer: "その女性をだ"
  },
  {
    wordNo: 659,
    word: "participate",
    meaning: "参加する",
    sentence: "(   ) in the National Sports Festival",
    jp: "国民体育大会（国体）に参加する",
    jpBlank: "国民体育大会（国体）に(   )",
    jpAnswer: "参加する"
  },
  {
    wordNo: 660,
    word: "exists",
    meaning: "存在する",
    sentence: "believe that Santa Claus (   )",
    jp: "サンタクロースは存在すると信じる",
    jpBlank: "サンタクロースは(   )すると信じる",
    jpAnswer: "存在"
  },
  {
    wordNo: 661,
    word: "arose",
    meaning: "生じる",
    sentence: "Several problems (   ).",
    jp: "いくつかの問題が生じた。",
    jpBlank: "いくつかの問題が(   )。",
    jpAnswer: "生じた"
  },
  {
    wordNo: 662,
    word: "occurred",
    meaning: "起こる",
    sentence: "The accident (   ) at this intersection at about 10 p.m.",
    jp: "その事故は午後10時ごろにこの交差点で起きた。",
    jpBlank: "(   )後10時ごろにこの交差点で起きた。",
    jpAnswer: "その事故は午"
  },
  {
    wordNo: 662,
    word: "occurred",
    meaning: "（to A）（考えなどが）（Aに）思いつく",
    sentence: "A wonderful idea suddenly (   ) to me.",
    jp: "いい考えが突然浮かんだ。",
    jpBlank: "いい考えが突然(   )。",
    jpAnswer: "浮かんだ"
  },
  {
    wordNo: 663,
    word: "involved",
    meaning: "巻き込まれる",
    sentence: "I was (   ) in a traffic accident.",
    jp: "交通事故に巻き込まれた。",
    jpBlank: "交通事故に(   )。",
    jpAnswer: "巻き込まれた"
  },
  {
    wordNo: 663,
    word: "involved",
    meaning: "参加する",
    sentence: "be (   ) in child-rearing",
    jp: "子育てに参加する",
    jpBlank: "子育てに(   )",
    jpAnswer: "参加する"
  },
  {
    wordNo: 663,
    word: "involve",
    meaning: "〜を伴う",
    sentence: "Traveling abroad may (   ) danger.",
    jp: "海外旅行は危険を伴うかもしれない。",
    jpBlank: "海外旅行は危険を(   )かもしれない。",
    jpAnswer: "伴う"
  },
  {
    wordNo: 664,
    word: "requires",
    meaning: "〜を必要とする",
    sentence: "This job (   ) many years' experience.",
    jp: "この仕事には長年の経験が必要だ。",
    jpBlank: "この仕事には長年の経験が(   )。",
    jpAnswer: "必要だ"
  },
  {
    wordNo: 665,
    word: "counterparts",
    meaning: "（to 〜）（〜に対応する）（〜と同等の）人［物，事］",
    sentence: "The Japanese officials discussed the issue with their French (   ).",
    jp: "日本政府高官はフランス政府の高官（対応する人）とその問題について話し合った。",
    jpBlank: "日本政府高官はフランス政府の高官（(   )）とその問題について話し合った。",
    jpAnswer: "対応する人"
  },
  {
    wordNo: 666,
    word: "advent",
    meaning: "到来",
    sentence: "the (   ) of new technology",
    jp: "新技術の到来",
    jpBlank: "新技術の(   )",
    jpAnswer: "到来"
  }
],
666: [
  {
    wordNo: 666,
    word: "Advent",
    meaning: "（the a〜 of A）（Aの）到来，出現",
    sentence: "the (   ) season",
    jp: "降臨節",
    jpBlank: "(   )",
    jpAnswer: "降臨節"
  },
  {
    wordNo: 667,
    word: "maintain",
    meaning: "維持する",
    sentence: "(   ) a proper work-life balance",
    jp: "適切なワークライフバランスを維持する",
    jpBlank: "適切なワークライフバランスを(   )",
    jpAnswer: "維持する"
  },
  {
    wordNo: 667,
    word: "maintain",
    meaning: "主張する",
    sentence: "(   ) that it is true",
    jp: "それは真実だと主張する",
    jpBlank: "それは真実だと(   )",
    jpAnswer: "主張する"
  },
  {
    wordNo: 668,
    word: "lasted",
    meaning: "続く",
    sentence: "The meeting (   ) (for) three hours.",
    jp: "会議は3時間続いた。",
    jpBlank: "会議は3時間(   )。",
    jpAnswer: "続いた"
  },
  {
    wordNo: 668,
    word: "last",
    meaning: "（服などが）長持ちする",
    sentence: "A quality jacket will (   ) (you) a long time.",
    jp: "よい上着は長持ちするものだ。",
    jpBlank: "よい上着は(   )するものだ。",
    jpAnswer: "長持ち"
  },
  {
    wordNo: 668,
    word: "last",
    meaning: "この前の，最後の",
    sentence: "for the [this / (   )] twenty days",
    jp: "この20日間",
    jpBlank: "(   )20日間",
    jpAnswer: "この"
  },
  {
    wordNo: 668,
    word: "last",
    meaning: "最も〜でない",
    sentence: "the (   ) person to be late",
    jp: "もっとも遅刻しそうにない人",
    jpBlank: "もっとも(   )人",
    jpAnswer: "遅刻しそうにない"
  },
  {
    wordNo: 668,
    word: "At last",
    meaning: "この前の，最後の",
    sentence: "(   ), she passed the exam.",
    jp: "ついに，彼女は試験に合格した。",
    jpBlank: "(   )，彼女は試験に合格した。",
    jpAnswer: "ついに"
  },
  {
    wordNo: 669,
    word: "persists",
    meaning: "持続する",
    sentence: "If your fever (   ), you should see a doctor.",
    jp: "熱が続くようなら，医者に行ったほうがいい。",
    jpBlank: "熱が(   )ようなら，医者に行ったほうがいい。",
    jpAnswer: "続く"
  },
  {
    wordNo: 669,
    word: "persist",
    meaning: "（in [with] 〜）（〜を）しつこく貫く，（〜に）固執する",
    sentence: "(   ) in causing trouble",
    jp: "厄介なことばかり引き起こす（引き起こし続ける）",
    jpBlank: "(   )かり引き起こす（引き起こし続ける）",
    jpAnswer: "厄介なことば"
  },
  {
    wordNo: 670,
    word: "examine",
    meaning: "〜を調査する",
    sentence: "(   ) the old records",
    jp: "古い記録を調べる",
    jpBlank: "古い記録を調(   )",
    jpAnswer: "べる"
  },
  {
    wordNo: 670,
    word: "examined",
    meaning: "検査する",
    sentence: "have my stomach (   )",
    jp: "胃の検査を受ける（胃を検査してもらう）",
    jpBlank: "胃の(   )を受ける（胃を検査してもらう）",
    jpAnswer: "検査"
  },
  {
    wordNo: 671,
    word: "gained",
    meaning: "〜を増やす",
    sentence: "I have (   ) five kilos.",
    jp: "5キロ太った。",
    jpBlank: "5(   )。",
    jpAnswer: "キロ太った"
  },
  {
    wordNo: 671,
    word: "gain",
    meaning: "得る",
    sentence: "(   ) valuable experience",
    jp: "価値ある経験を得る",
    jpBlank: "価値ある経験を(   )",
    jpAnswer: "得る"
  },
  {
    wordNo: 671,
    word: "gain",
    meaning: "利益，増加",
    sentence: "for practical (   )",
    jp: "実益のために",
    jpBlank: "(   )",
    jpAnswer: "実益のために"
  },
  {
    wordNo: 672,
    word: "obtain",
    meaning: "を得る",
    sentence: "(   ) a work visa",
    jp: "就労ビザを得る",
    jpBlank: "就労ビザ(   )",
    jpAnswer: "を得る"
  },
  {
    wordNo: 673,
    word: "acquire",
    meaning: "習得する",
    sentence: "(   ) a foreign language",
    jp: "外国語を習得する",
    jpBlank: "外国語を(   )",
    jpAnswer: "習得する"
  },
  {
    wordNo: 673,
    word: "acquire",
    meaning: "〜を獲得する",
    sentence: "(   ) U.S. citizenship",
    jp: "アメリカ市民権を取得する",
    jpBlank: "(   )権を取得する",
    jpAnswer: "アメリカ市民"
  },
  {
    wordNo: 673,
    word: "acquire",
    meaning: "買収する",
    sentence: "(   ) a software company",
    jp: "ソフトウェアの会社を買収する",
    jpBlank: "ソフトウェアの会社を(   )",
    jpAnswer: "買収する"
  },
  {
    wordNo: 674,
    word: "search",
    meaning: "（for B）（Bを）求めて（A（場所））を捜す",
    sentence: "(   ) the house for my earrings",
    jp: "イヤリングがないか家を捜す",
    jpBlank: "イヤリングがないか家を(   )",
    jpAnswer: "捜す"
  },
  {
    wordNo: 674,
    word: "search",
    meaning: "捜索，調査",
    sentence: "in (   ) of the missing key",
    jp: "なくした鍵を捜して",
    jpBlank: "なくした鍵を(   )",
    jpAnswer: "捜して"
  },
  {
    wordNo: 675,
    word: "logical",
    meaning: "論理的な",
    sentence: "(   ) thinking",
    jp: "論理的な思考",
    jpBlank: "(   )思考",
    jpAnswer: "論理的な"
  },
  {
    wordNo: 676,
    word: "scholarship",
    meaning: "奨学金",
    sentence: "study abroad on a (   )",
    jp: "奨学金で留学する",
    jpBlank: "(   )で留学する",
    jpAnswer: "奨学金"
  },
  {
    wordNo: 676,
    word: "scholarship",
    meaning: "学識",
    sentence: "He is proud of his (   ).",
    jp: "彼は学識を自慢している。",
    jpBlank: "彼は(   )を自慢している。",
    jpAnswer: "学識"
  },
  {
    wordNo: 677,
    word: "instructions",
    meaning: "指示",
    sentence: "follow the on-screen (   )",
    jp: "画面上の指示に従う",
    jpBlank: "画面上の(   )に従う",
    jpAnswer: "指示"
  },
  {
    wordNo: 678,
    word: "determined",
    meaning: "〜を決める",
    sentence: "People's lifestyles are often (   ) by their incomes.",
    jp: "人の生活スタイルは収入で決まることが多い。",
    jpBlank: "人の生活スタイルは収入で決まることが(   )。",
    jpAnswer: "多い"
  },
  {
    wordNo: 678,
    word: "determined",
    meaning: "〜を大きく影響する",
    sentence: "I am (   ) to win the game.",
    jp: "私は試合に勝つ決意をしている。",
    jpBlank: "私は試合に勝つ(   )をしている。",
    jpAnswer: "決意"
  },
  {
    wordNo: 678,
    word: "determine",
    meaning: "を特定する",
    sentence: "(   ) the cause of the accident",
    jp: "その事故の原因を特定する",
    jpBlank: "その事故の原因(   )",
    jpAnswer: "を特定する"
  },
  {
    wordNo: 679,
    word: "conclude",
    meaning: "結論を下す",
    sentence: "(   ) that the factory should be closed",
    jp: "その工場は閉鎖すべきだと結論を下す",
    jpBlank: "その工場は閉鎖すべきだと(   )",
    jpAnswer: "結論を下す"
  },
  {
    wordNo: 680,
    word: "distinguish",
    meaning: "区別する",
    sentence: "(   ) sheep from goats",
    jp: "ヒツジをヤギと区別する",
    jpBlank: "ヒツジをヤギと(   )",
    jpAnswer: "区別する"
  }
],
681: [
  {
    wordNo: 681,
    word: "classify",
    meaning: "分類する",
    sentence: "(   ) the books according to subject [their subject(s)]",
    jp: "テーマで図書を分類する",
    jpBlank: "テーマで図書を(   )",
    jpAnswer: "分類する"
  },
  {
    wordNo: 682,
    word: "estimated",
    meaning: "〜と推定する，見積もる",
    sentence: "It is (   ) that this shrine is over 500 years old.",
    jp: "この神社の歴史は500年以上だと見積もられている。",
    jpBlank: "この神社の歴史は500年以上だと(   )られている。",
    jpAnswer: "見積も"
  },
  {
    wordNo: 682,
    word: "estimate",
    meaning: "（for 〜）（〜の）見積もり",
    sentence: "give an (   ) for fixing the roof",
    jp: "屋根の修理の見積もりを出す",
    jpBlank: "屋根の修理の(   )を出す",
    jpAnswer: "見積もり"
  },
  {
    wordNo: 683,
    word: "organize",
    meaning: "まとめる",
    sentence: "(   ) my thoughts before speaking",
    jp: "話す前に自分の考えをまとめる",
    jpBlank: "話す前に自分の考えを(   )",
    jpAnswer: "まとめる"
  },
  {
    wordNo: 683,
    word: "organize",
    meaning: "取りまとめる",
    sentence: "(   ) an event",
    jp: "イベントを取りまとめる",
    jpBlank: "イベントを(   )",
    jpAnswer: "取りまとめる"
  },
  {
    wordNo: 684,
    word: "recognize",
    meaning: "（知り合いなどだと）わかる",
    sentence: "Do you (   ) me?",
    jp: "私が誰だかわかりますか。",
    jpBlank: "私が誰だか(   )りますか。",
    jpAnswer: "わか"
  },
  {
    wordNo: 684,
    word: "recognize",
    meaning: "認める",
    sentence: "(   ) that I was wrong",
    jp: "私が間違っていたと認める",
    jpBlank: "私が間違っていたと(   )",
    jpAnswer: "認める"
  },
  {
    wordNo: 685,
    word: "supposed",
    meaning: "（be 〜d to 〜）〜することになっている",
    sentence: "You are (   ) to take off your shoes at the door.",
    jp: "玄関では靴を脱ぐことになっています。",
    jpBlank: "玄関では靴を脱ぐことに(   )ます。",
    jpAnswer: "なってい"
  },
  {
    wordNo: 685,
    word: "Suppose",
    meaning: "〜と思う，仮定する",
    sentence: "(   ) you got lost there. What would you do?",
    jp: "そこで迷子になったとします。あなたならどうしますか。",
    jpBlank: "そこで迷子になった(   )。あなたならどうしますか。",
    jpAnswer: "とします"
  },
  {
    wordNo: 686,
    word: "assume",
    meaning: "思い込む",
    sentence: "(   ) (that) all people are the same",
    jp: "人間は皆同じだと思い込む",
    jpBlank: "人間は皆同じだと(   )",
    jpAnswer: "思い込む"
  },
  {
    wordNo: 686,
    word: "assume",
    meaning: "〜を引き受ける",
    sentence: "(   ) responsibility",
    jp: "責任をとる",
    jpBlank: "(   )",
    jpAnswer: "責任をとる"
  },
  {
    wordNo: 687,
    word: "care",
    meaning: "（否定文で）気にする",
    sentence: "I don't (   ) about trivial matters.",
    jp: "私は細かいことを気にしません。",
    jpBlank: "私は細かいことを(   )しません。",
    jpAnswer: "気に"
  },
  {
    wordNo: 687,
    word: "care",
    meaning: "世話をする",
    sentence: "(   ) for orphans",
    jp: "孤児の世話をする",
    jpBlank: "孤児の(   )",
    jpAnswer: "世話をする"
  },
  {
    wordNo: 687,
    word: "care",
    meaning: "世話，心配",
    sentence: "medical (   ) for the elderly",
    jp: "高齢者の医療",
    jpBlank: "(   )",
    jpAnswer: "高齢者の医療"
  },
  {
    wordNo: 688,
    word: "approved",
    meaning: "認める",
    sentence: "Her parents (   ) of her marriage.",
    jp: "彼女の両親は彼女の結婚を認めた。",
    jpBlank: "彼女の両親は彼女の結婚を(   )。",
    jpAnswer: "認めた"
  },
  {
    wordNo: 688,
    word: "approved",
    meaning: "承認する",
    sentence: "Congress (   ) the president's plans.",
    jp: "議会は大統領の計画を承認した。",
    jpBlank: "議会は大統領の計画を(   )。",
    jpAnswer: "承認した"
  },
  {
    wordNo: 689,
    word: "noticed",
    meaning: "〜に気がついている",
    sentence: "I (   ) that there was a hole in my sock.",
    jp: "靴下に穴が空いていることに気がついた。",
    jpBlank: "(   )いていることに気がついた。",
    jpAnswer: "靴下に穴が空"
  },
  {
    wordNo: 689,
    word: "notice",
    meaning: "通知",
    sentence: "(   ) of a change of address",
    jp: "住所変更の通知",
    jpBlank: "住所変更の(   )",
    jpAnswer: "通知"
  },
  {
    wordNo: 690,
    word: "aware",
    meaning: "気づいている",
    sentence: "I am (   ) that my time on earth is limited.",
    jp: "この世の時間には限りがあると思っている。",
    jpBlank: "この世の時間には(   )があると思っている。",
    jpAnswer: "限り"
  },
  {
    wordNo: 691,
    word: "conscious",
    meaning: "意識している",
    sentence: "I was (   ) of the fact that it was an important meeting.",
    jp: "それが重要な会議であるということを意識していた。",
    jpBlank: "それが重要な会議であるということを(   )。",
    jpAnswer: "意識していた"
  },
  {
    wordNo: 691,
    word: "conscious",
    meaning: "意識がある",
    sentence: "He was still (   ) when we arrived.",
    jp: "私たちが到着したとき，彼はまだ意識があった。",
    jpBlank: "私たちが到着したとき，彼はまだ(   )。",
    jpAnswer: "意識があった"
  },
  {
    wordNo: 692,
    word: "concerned",
    meaning: "関心を持っている",
    sentence: "The professor is (   ) with environmental problems.",
    jp: "その教授は環境問題に関心を持っている。",
    jpBlank: "その教授は環境問題に(   )。",
    jpAnswer: "関心を持っている"
  },
  {
    wordNo: 692,
    word: "concerned",
    meaning: "扱っている",
    sentence: "His book is (   ) with environmental problems.",
    jp: "彼の本は環境問題を扱っている。",
    jpBlank: "彼の本は環境問題を(   )。",
    jpAnswer: "扱っている"
  },
  {
    wordNo: 692,
    word: "concerned",
    meaning: "懸念している",
    sentence: "be (   ) about her safety",
    jp: "彼女の安全を懸念している。",
    jpBlank: "彼女の安全を(   )。",
    jpAnswer: "懸念している"
  },
  {
    wordNo: 693,
    word: "regards",
    meaning: "（as B）（AをBと）みなす",
    sentence: "Zack was born in the U.S. but he (   ) Japan as his home.",
    jp: "ザックはアメリカ生まれだが，日本を故郷だと思っている。",
    jpBlank: "ザックはアメリカ生まれだが，日本を(   )だと思っている。",
    jpAnswer: "故郷"
  },
  {
    wordNo: 693,
    word: "regarded",
    meaning: "評価する",
    sentence: "be highly (   ) as a singer",
    jp: "歌手として高く評価されている",
    jpBlank: "歌手として高く(   )",
    jpAnswer: "評価されている"
  },
  {
    wordNo: 693,
    word: "regard",
    meaning: "この点で",
    sentence: "in this (   )",
    jp: "この点で",
    jpBlank: "(   )",
    jpAnswer: "この点で"
  },
  {
    wordNo: 693,
    word: "regards",
    meaning: "よろしくという挨拶",
    sentence: "Please give [send] my (   ) to Mr. Smith.",
    jp: "スミスさんによろしくお伝えください。",
    jpBlank: "スミスさんによろしくお伝(   )。",
    jpAnswer: "えください"
  },
  {
    wordNo: 694,
    word: "committed",
    meaning: "専念する",
    sentence: "We are fully (   ) to the project.",
    jp: "私たちはその計画に専念している。",
    jpBlank: "私たちはその計画に(   )。",
    jpAnswer: "専念している"
  },
  {
    wordNo: 694,
    word: "commit",
    meaning: "記憶する",
    sentence: "(   ) the words to memory",
    jp: "その言葉を記憶する（言葉を記憶に委ねる）",
    jpBlank: "その言葉を(   )（言葉を記憶に委ねる）",
    jpAnswer: "記憶する"
  }
],
694: [
  {
    wordNo: 694,
    word: "commit",
    meaning: "犯す",
    sentence: "(   ) a foul",
    jp: "反則を犯す",
    jpBlank: "反則を(   )",
    jpAnswer: "犯す"
  },
  {
    wordNo: 695,
    word: "doubted",
    meaning: "〜を疑う",
    sentence: "I have never once (   ) him.",
    jp: "彼のことを疑ったことは一度もない。",
    jpBlank: "彼のことを疑ったことは一(   )。",
    jpAnswer: "度もない"
  },
  {
    wordNo: 695,
    word: "doubt",
    meaning: "（that SV）〜とは思わない",
    sentence: "I (   ) that this diamond is real.",
    jp: "このダイヤモンドは本物ではないと思う。",
    jpBlank: "このダイヤモンドは本物では(   )。",
    jpAnswer: "ないと思う"
  },
  {
    wordNo: 695,
    word: "doubt",
    meaning: "疑い",
    sentence: "There is no (   ) that he was happy.",
    jp: "きっと（疑いなく）彼は幸せだった。",
    jpBlank: "きっと（(   )）彼は幸せだった。",
    jpAnswer: "疑いなく"
  },
  {
    wordNo: 696,
    word: "memorize",
    meaning: "暗記する",
    sentence: "(   ) the times tables",
    jp: "九九を暗記する",
    jpBlank: "九九を(   )",
    jpAnswer: "暗記する"
  },
  {
    wordNo: 697,
    word: "forgive",
    meaning: "許す",
    sentence: "(   ) him for what he said",
    jp: "彼の発言に対して彼を許す",
    jpBlank: "彼の発言に対して彼を(   )",
    jpAnswer: "許す"
  },
  {
    wordNo: 698,
    word: "granted",
    meaning: "（take 〜 for granted）〜を当然のことと思う",
    sentence: "take cars for (   )",
    jp: "車の存在を当然と考える",
    jpBlank: "車の存在を当(   )",
    jpAnswer: "然と考える"
  },
  {
    wordNo: 698,
    word: "grant",
    meaning: "を与える",
    sentence: "(   ) permission to visit",
    jp: "訪問の許可を与える",
    jpBlank: "訪問の許可(   )",
    jpAnswer: "を与える"
  },
  {
    wordNo: 698,
    word: "grant",
    meaning: "補助金",
    sentence: "obtain a (   )",
    jp: "補助金を得る",
    jpBlank: "(   )を得る",
    jpAnswer: "補助金"
  },
  {
    wordNo: 699,
    word: "recalled",
    meaning: "思い出す",
    sentence: "I (   ) that I had seen him cheating on the test.",
    jp: "彼がテストでカンニングするのを目撃したことを思い出した。",
    jpBlank: "彼がテストでカンニングするのを目撃したことを(   )。",
    jpAnswer: "思い出した"
  },
  {
    wordNo: 699,
    word: "recall",
    meaning: "回収する",
    sentence: "(   ) cars due to an engine fault",
    jp: "エンジンの欠陥のため車を回収する",
    jpBlank: "エンジンの欠陥のため車を(   )",
    jpAnswer: "回収する"
  },
  {
    wordNo: 700,
    word: "outlook",
    meaning: "人生観",
    sentence: "broaden my (   ) on life",
    jp: "人生観を広げる",
    jpBlank: "(   )を広げる",
    jpAnswer: "人生観"
  },
  {
    wordNo: 700,
    word: "outlook",
    meaning: "見通し",
    sentence: "the economic (   )",
    jp: "経済的な見通し",
    jpBlank: "経済的な(   )",
    jpAnswer: "見通し"
  },
  {
    wordNo: 701,
    word: "perspective",
    meaning: "視点",
    sentence: "gain a fresh (   )",
    jp: "新たな視点を得る",
    jpBlank: "新たな(   )を得る",
    jpAnswer: "視点"
  },
  {
    wordNo: 701,
    word: "perspective",
    meaning: "（大局的な）見方，遠近法",
    sentence: "keep the situation in (   )",
    jp: "状況を大局的に捉える",
    jpBlank: "状況を(   )的に捉える",
    jpAnswer: "大局"
  },
  {
    wordNo: 702,
    word: "abandon",
    meaning: "〜を捨てる，放棄する",
    sentence: "(   ) my dream of studying abroad",
    jp: "留学する夢を諦める",
    jpBlank: "留学する夢を(   )",
    jpAnswer: "諦める"
  },
  {
    wordNo: 703,
    word: "eliminate",
    meaning: "（不要な人，物）を排除する",
    sentence: "(   ) gender discrimination",
    jp: "性差別をなくす",
    jpBlank: "(   )す",
    jpAnswer: "性差別をなく"
  },
  {
    wordNo: 703,
    word: "eliminated",
    meaning: "敗退する",
    sentence: "be (   ) in the second round",
    jp: "2回戦で敗退する",
    jpBlank: "2回戦で(   )",
    jpAnswer: "敗退する"
  },
  {
    wordNo: 704,
    word: "get rid of",
    meaning: "を処分する",
    sentence: "(   ) my old toys",
    jp: "古いおもちゃを処分する",
    jpBlank: "古いおもちゃ(   )",
    jpAnswer: "を処分する"
  },
  {
    wordNo: 704,
    word: "get rid of",
    meaning: "〜を取り除く",
    sentence: "(   ) cockroaches",
    jp: "ゴキブリを駆除する",
    jpBlank: "ゴキブリを駆(   )",
    jpAnswer: "除する"
  },
  {
    wordNo: 705,
    word: "removed",
    meaning: "〜を取り除く，取り去る",
    sentence: "Illegally parked bicycles will be (   ).",
    jp: "放置自転車（不法駐輪された自転車）は撤去される。",
    jpBlank: "放置自転車（不法駐輪された自転車）は(   )。",
    jpAnswer: "撤去される"
  },
  {
    wordNo: 705,
    word: "remove",
    meaning: "を脱ぐ",
    sentence: "(   ) my hat",
    jp: "帽子を脱ぐ",
    jpBlank: "帽子(   )",
    jpAnswer: "を脱ぐ"
  },
  {
    wordNo: 706,
    word: "resources",
    meaning: "資源",
    sentence: "develop natural (   )",
    jp: "天然資源を開発する",
    jpBlank: "天然(   )を開発する",
    jpAnswer: "資源"
  },
  {
    wordNo: 706,
    word: "resources",
    meaning: "蓄え",
    sentence: "sufficient (   ) to survive",
    jp: "生き残るだけの十分な蓄え",
    jpBlank: "生き残るだけの十分な(   )",
    jpAnswer: "蓄え"
  },
  {
    wordNo: 706,
    word: "resource",
    meaning: "手段",
    sentence: "as a last (   )",
    jp: "最後の手段として",
    jpBlank: "最後の(   )として",
    jpAnswer: "手段"
  },
  {
    wordNo: 707,
    word: "conservation",
    meaning: "保護",
    sentence: "(   ) groups",
    jp: "環境保護団体",
    jpBlank: "環境(   )団体",
    jpAnswer: "保護"
  },
  {
    wordNo: 707,
    word: "conservation",
    meaning: "保存",
    sentence: "the law of (   ) of energy",
    jp: "エネルギー保存の法則",
    jpBlank: "エネルギー(   )の法則",
    jpAnswer: "保存"
  },
  {
    wordNo: 708,
    word: "preserve",
    meaning: "保護する",
    sentence: "(   ) endangered species",
    jp: "絶滅危惧種を保護する",
    jpBlank: "絶滅危惧種を(   )",
    jpAnswer: "保護する"
  },
  {
    wordNo: 708,
    word: "preserved",
    meaning: "（景観，平和，食品など）を保つ",
    sentence: "a well-(   ) fossil",
    jp: "保存状態のよい（よく保存されている）化石",
    jpBlank: "(   )状態のよい（よく保存されている）化石",
    jpAnswer: "保存"
  },
  {
    wordNo: 709,
    word: "disasters",
    meaning: "災害",
    sentence: "natural (   ) in Japan",
    jp: "日本の自然災害",
    jpBlank: "日本の自然(   )",
    jpAnswer: "災害"
  }
],
709: [
  {
    wordNo: 709,
    word: "disaster",
    meaning: "大失敗",
    sentence: "My math test was a (   )!",
    jp: "数学の試験は大失敗だった！",
    jpBlank: "数学の試験は(   )だった！",
    jpAnswer: "大失敗"
  },
  {
    wordNo: 710,
    word: "planet",
    meaning: "惑星",
    sentence: "creatures from another (   )",
    jp: "別の惑星から来た生物",
    jpBlank: "別の(   )から来た生物",
    jpAnswer: "惑星"
  },
  {
    wordNo: 710,
    word: "planet",
    meaning: "地球",
    sentence: "on the (   )",
    jp: "地球上で",
    jpBlank: "(   )上で",
    jpAnswer: "地球"
  },
  {
    wordNo: 711,
    word: "environment",
    meaning: "環境",
    sentence: "the natural (   )",
    jp: "自然環境",
    jpBlank: "自然(   )",
    jpAnswer: "環境"
  },
  {
    wordNo: 712,
    word: "horizon",
    meaning: "水平線",
    sentence: "The sun appeared on the (   ).",
    jp: "太陽が水平線上に現れた。",
    jpBlank: "太陽が(   )上に現れた。",
    jpAnswer: "水平線"
  },
  {
    wordNo: 712,
    word: "horizons",
    meaning: "視野",
    sentence: "Traveling broadens your (   ).",
    jp: "旅は視野を広げる。",
    jpBlank: "旅は(   )を広げる。",
    jpAnswer: "視野"
  },
  {
    wordNo: 713,
    word: "layer",
    meaning: "層",
    sentence: "the ozone (   )",
    jp: "オゾン層",
    jpBlank: "オゾン(   )",
    jpAnswer: "層"
  },
  {
    wordNo: 714,
    word: "agriculture",
    meaning: "農業",
    sentence: "organic (   )",
    jp: "有機農業",
    jpBlank: "有機(   )",
    jpAnswer: "農業"
  },
  {
    wordNo: 715,
    word: "crops",
    meaning: "作物",
    sentence: "the main (   ) in this area",
    jp: "この地域の主要な農産物",
    jpBlank: "この地域の主要な(   )",
    jpAnswer: "農産物"
  },
  {
    wordNo: 715,
    word: "crop",
    meaning: "収穫",
    sentence: "this region's rice (   )",
    jp: "この地域の米の収穫（高）",
    jpBlank: "この地域の米の(   )（高）",
    jpAnswer: "収穫"
  },
  {
    wordNo: 715,
    word: "cropped",
    meaning: "生じる",
    sentence: "A new problem (   ) up.",
    jp: "新たな問題が突然生じた。",
    jpBlank: "新たな問題が突然(   )。",
    jpAnswer: "生じた"
  },
  {
    wordNo: 716,
    word: "soil",
    meaning: "土",
    sentence: "cultivate the (   )",
    jp: "土を耕す",
    jpBlank: "(   )を耕す",
    jpAnswer: "土"
  },
  {
    wordNo: 717,
    word: "weeds",
    meaning: "雑草",
    sentence: "pull up (   )",
    jp: "雑草を抜く",
    jpBlank: "(   )を抜く",
    jpAnswer: "雑草"
  },
  {
    wordNo: 717,
    word: "weed",
    meaning: "雑草を抜く",
    sentence: "(   ) the garden",
    jp: "庭の雑草を抜く",
    jpBlank: "庭の(   )",
    jpAnswer: "雑草を抜く"
  },
  {
    wordNo: 718,
    word: "Pollen",
    meaning: "花粉",
    sentence: "(   ) levels are high today.",
    jp: "今日は花粉の量が多い。",
    jpBlank: "今日は(   )の量が多い。",
    jpAnswer: "花粉"
  },
  {
    wordNo: 719,
    word: "drowned",
    meaning: "溺れ死ぬ",
    sentence: "He almost (   ), but luckily he was saved.",
    jp: "彼は溺れかけたが，幸い救助された。",
    jpBlank: "彼は溺れかけ(   )，幸い救助された。",
    jpAnswer: "たが"
  },
  {
    wordNo: 720,
    word: "leaks",
    meaning: "漏れる",
    sentence: "This roof (   ).",
    jp: "雨漏りがする（この屋根は漏れる）。",
    jpBlank: "(   )（この屋根は漏れる）。",
    jpAnswer: "雨漏りがする"
  },
  {
    wordNo: 720,
    word: "leak",
    meaning: "漏らす",
    sentence: "(   ) secret information",
    jp: "秘密の情報を漏らす",
    jpBlank: "秘密の情報を(   )",
    jpAnswer: "漏らす"
  },
  {
    wordNo: 720,
    word: "leak",
    meaning: "漏れ",
    sentence: "a gas (   )",
    jp: "ガス漏れ",
    jpBlank: "ガス(   )",
    jpAnswer: "漏れ"
  },
  {
    wordNo: 721,
    word: "climate",
    meaning: "気候",
    sentence: "This town has a mild [harsh] (   ).",
    jp: "この町の気候は温暖［酷暑］です。",
    jpBlank: "この町の(   )は温暖［酷暑］です。",
    jpAnswer: "気候"
  },
  {
    wordNo: 721,
    word: "climate",
    meaning: "状況",
    sentence: "the present economic (   )",
    jp: "現在の経済状況",
    jpBlank: "現在の経済(   )",
    jpAnswer: "状況"
  },
  {
    wordNo: 722,
    word: "atmosphere",
    meaning: "大気",
    sentence: "ice crystals in the (   )",
    jp: "大気中の氷の結晶",
    jpBlank: "(   )中の氷の結晶",
    jpAnswer: "大気"
  },
  {
    wordNo: 722,
    word: "atmosphere",
    meaning: "雰囲気",
    sentence: "Our workplace has a friendly (   ).",
    jp: "私たちの職場は和やかな雰囲気だ。",
    jpBlank: "私たちの職場は和やかな(   )だ。",
    jpAnswer: "雰囲気"
  },
  {
    wordNo: 722,
    word: "atmosphere",
    meaning: "大気",
    sentence: "re-enter the (   )",
    jp: "大気に再突入する",
    jpBlank: "(   )に再突入する",
    jpAnswer: "大気"
  },
  {
    wordNo: 723,
    word: "forecast",
    meaning: "予報",
    sentence: "according to the weather (   )",
    jp: "天気予報によれば",
    jpBlank: "天気(   )によれば",
    jpAnswer: "予報"
  },
  {
    wordNo: 723,
    word: "forecast",
    meaning: "予報する",
    sentence: "Snow is (   ) for the weekend.",
    jp: "週末は雪の予報だ（雪が予報された）。",
    jpBlank: "週末は雪の(   )だ（雪が予報された）。",
    jpAnswer: "予報"
  },
  {
    wordNo: 724,
    word: "humid",
    meaning: "湿気が多い",
    sentence: "Kyoto is hot and (   ) in summer.",
    jp: "京都の夏は蒸し暑い。",
    jpBlank: "京都の夏は蒸(   )。",
    jpAnswer: "し暑い"
  },
  {
    wordNo: 725,
    word: "rainforests",
    meaning: "熱帯の",
    sentence: "tropical (   )",
    jp: "熱帯雨林",
    jpBlank: "(   )雨林",
    jpAnswer: "熱帯"
  },
  {
    wordNo: 726,
    word: "solar",
    meaning: "太陽の，太陽光線を利用した",
    sentence: "install (   ) panels on the roof",
    jp: "屋根にソーラーパネルを取り付ける",
    jpBlank: "屋根にソーラーパネルを取(   )",
    jpAnswer: "り付ける"
  },
  {
    wordNo: 800,
    word: "available",
    meaning: "手に入る，利用できる",
    sentence: "This T-shirt is (   ) in all sizes.",
    jp: "このTシャツはすべてのサイズでご用意できます（手に入る）。",
    jpBlank: "このTシャツはすべてのサイズでご用意できます（(   )）。",
    jpAnswer: "手に入る"
  }
],
800: [
  {
    wordNo: 800,
    word: "available",
    meaning: "（人の予定が）空いている",
    sentence: "Mr. Rogers is (   ) today.",
    jp: "ロジャース氏は本日時間がとれます。",
    jpBlank: "ロジャース氏は本日(   )。",
    jpAnswer: "時間がとれます"
  },
  {
    wordNo: 801,
    word: "practical",
    meaning: "（人，知識が）現実的な，実務の",
    sentence: "gain (   ) experience",
    jp: "実践経験を積む",
    jpBlank: "(   )む",
    jpAnswer: "実践経験を積"
  },
  {
    wordNo: 801,
    word: "practical",
    meaning: "実践的な",
    sentence: "a (   ) training system",
    jp: "実践的な練習方法",
    jpBlank: "(   )練習方法",
    jpAnswer: "実践的な"
  },
  {
    wordNo: 802,
    word: "abstract",
    meaning: "抽象的な",
    sentence: "an (   ) work of art",
    jp: "抽象的な芸術作品",
    jpBlank: "(   )芸術作品",
    jpAnswer: "抽象的な"
  },
  {
    wordNo: 802,
    word: "abstract",
    meaning: "要旨",
    sentence: "an (   ) of this paper",
    jp: "この論文の要旨",
    jpBlank: "この論文の(   )",
    jpAnswer: "要旨"
  },
  {
    wordNo: 803,
    word: "brand-new",
    meaning: "新品の",
    sentence: "(   ) climbing boots",
    jp: "新品の登山靴",
    jpBlank: "(   )登山靴",
    jpAnswer: "新品の"
  },
  {
    wordNo: 804,
    word: "secondhand",
    meaning: "中古の",
    sentence: "buy (   ) clothes cheaply",
    jp: "古着を安く買う",
    jpBlank: "(   )う",
    jpAnswer: "古着を安く買"
  },
  {
    wordNo: 804,
    word: "secondhand",
    meaning: "間接的な",
    sentence: "(   ) news",
    jp: "又聞きのニュース",
    jpBlank: "又聞きのニュ(   )",
    jpAnswer: "ース"
  },
  {
    wordNo: 805,
    word: "rapid",
    meaning: "急速な",
    sentence: "(   ) economic growth",
    jp: "急速な経済成長",
    jpBlank: "(   )経済成長",
    jpAnswer: "急速な"
  },
  {
    wordNo: 805,
    word: "rapids",
    meaning: "急速な，速い",
    sentence: "shoot the (   ) in our canoe",
    jp: "急流をカヌーで下る",
    jpBlank: "急流をカヌー(   )",
    jpAnswer: "で下る"
  },
  {
    wordNo: 806,
    word: "urgent",
    meaning: "緊急の，差し迫った",
    sentence: "There is an (   ) need for more nursery schools.",
    jp: "もっと多くの保育所が緊急に必要だ。",
    jpBlank: "もっと多くの保育所が緊急(   )。",
    jpAnswer: "に必要だ"
  },
  {
    wordNo: 807,
    word: "shallow",
    meaning: "浅い",
    sentence: "a (   ) bathtub",
    jp: "浅い浴槽",
    jpBlank: "(   )浴槽",
    jpAnswer: "浅い"
  },
  {
    wordNo: 807,
    word: "shallow",
    meaning: "（人，言動などが）浅はかな",
    sentence: "(   ) speech",
    jp: "中身のない演説",
    jpBlank: "(   )説",
    jpAnswer: "中身のない演"
  },
  {
    wordNo: 808,
    word: "sharp",
    meaning: "急激な",
    sentence: "a (   ) increase in prices",
    jp: "急激な物価の上昇",
    jpBlank: "(   )物価の上昇",
    jpAnswer: "急激な"
  },
  {
    wordNo: 808,
    word: "sharp",
    meaning: "（言葉が）きつい",
    sentence: "his (   ) tongue",
    jp: "彼の毒舌（きつい言葉）",
    jpBlank: "(   )（きつい言葉）",
    jpAnswer: "彼の毒舌"
  },
  {
    wordNo: 808,
    word: "sharp",
    meaning: "鋭い",
    sentence: "a (   ) knife",
    jp: "鋭いナイフ",
    jpBlank: "(   )ナイフ",
    jpAnswer: "鋭い"
  },
  {
    wordNo: 808,
    word: "sharp",
    meaning: "（時間）きっかりで",
    sentence: "at ten (o'clock) (   )",
    jp: "10時きっかりに",
    jpBlank: "10(   )",
    jpAnswer: "時きっかりに"
  },
  {
    wordNo: 809,
    word: "calm",
    meaning: "落ち着いた",
    sentence: "The supporters stayed (   ).",
    jp: "サポーターたちは落ち着いていた。",
    jpBlank: "サポーターたちは落ち着い(   )。",
    jpAnswer: "ていた"
  },
  {
    wordNo: 809,
    word: "calm",
    meaning: "落ち着く",
    sentence: "Try and (   ) down.",
    jp: "落ち着きなさい。",
    jpBlank: "(   )きなさい。",
    jpAnswer: "落ち着"
  },
  {
    wordNo: 809,
    word: "calm",
    meaning: "〜を落ち着かせる",
    sentence: "The doctor used medicine to (   ) him down.",
    jp: "医者は彼を落ち着かせるために薬を使った。",
    jpBlank: "医者は彼を(   )ために薬を使った。",
    jpAnswer: "落ち着かせる"
  },
  {
    wordNo: 810,
    word: "naked",
    meaning: "（人が）裸の，むき出しの",
    sentence: "swim (   ) in the river",
    jp: "川で裸で（裸の状態で）泳ぐ",
    jpBlank: "川で裸で（(   )）泳ぐ",
    jpAnswer: "裸の状態で"
  },
  {
    wordNo: 811,
    word: "independent",
    meaning: "独立した，無所属の",
    sentence: "I am (   ) of my parents.",
    jp: "私は両親の世話になっていない（両親から独立している）。",
    jpBlank: "私は両親の世話になってい(   )（両親から独立している）。",
    jpAnswer: "ない"
  },
  {
    wordNo: 811,
    word: "independent",
    meaning: "独立した，無所属の",
    sentence: "run as an (   )",
    jp: "無所属で立候補する",
    jpBlank: "(   )で立候補する",
    jpAnswer: "無所属"
  },
  {
    wordNo: 812,
    word: "tense",
    meaning: "張り詰めた",
    sentence: "a (   ) atmosphere in the waiting room",
    jp: "待合室の張り詰めた雰囲気",
    jpBlank: "待合室の(   )雰囲気",
    jpAnswer: "張り詰めた"
  },
  {
    wordNo: 812,
    word: "tense",
    meaning: "（人が）緊張した",
    sentence: "The examinees looked (   ).",
    jp: "受験生たちは緊張しているようだった。",
    jpBlank: "受験生たちは緊張している(   )。",
    jpAnswer: "ようだった"
  },
  {
    wordNo: 812,
    word: "tense",
    meaning: "時制",
    sentence: "the present (   )",
    jp: "現在時制",
    jpBlank: "現在(   )",
    jpAnswer: "時制"
  },
  {
    wordNo: 813,
    word: "narrow",
    meaning: "狭い",
    sentence: "a (   ) mountain path",
    jp: "狭い山道",
    jpBlank: "(   )山道",
    jpAnswer: "狭い"
  },
  {
    wordNo: 813,
    word: "narrow",
    meaning: "細める",
    sentence: "(   ) my eyes",
    jp: "目を細める",
    jpBlank: "目を(   )",
    jpAnswer: "細める"
  },
  {
    wordNo: 814,
    word: "vacant",
    meaning: "空いている",
    sentence: "The seat next to mine was (   ).",
    jp: "私の隣の席は空いていた。",
    jpBlank: "私の隣の席は(   )。",
    jpAnswer: "空いていた"
  },
  {
    wordNo: 815,
    word: "vivid",
    meaning: "鮮明な",
    sentence: "have (   ) memories of my time in Sydney",
    jp: "シドニーで過ごした日々の鮮明な思い出が残っている。",
    jpBlank: "シドニーで過ごした日々の(   )思い出が残っている。",
    jpAnswer: "鮮明な"
  }
],
815: [
  {
    wordNo: 815,
    word: "vivid",
    meaning: "（色が）鮮やかな",
    sentence: "a (   ) blue sky",
    jp: "目の覚めるような青空。",
    jpBlank: "目の(   )青空。",
    jpAnswer: "覚めるような"
  },
  {
    wordNo: 816,
    word: "awkward",
    meaning: "ぎこちない",
    sentence: "the (   ) movements of the robot",
    jp: "そのロボットのぎこちない動き",
    jpBlank: "そのロボットの(   )動き",
    jpAnswer: "ぎこちない"
  },
  {
    wordNo: 816,
    word: "awkward",
    meaning: "気まずい",
    sentence: "After I laughed out loud, there was an (   ) silence.",
    jp: "私が大声で笑った後，気まずい沈黙があった。",
    jpBlank: "私が大声で笑った後，(   )沈黙があった。",
    jpAnswer: "気まずい"
  },
  {
    wordNo: 816,
    word: "awkward",
    meaning: "扱いにくい",
    sentence: "(   ) questions like \"Where do babies come from?\"",
    jp: "「赤ちゃんはどこから来るの？」といった困った（扱いにくい）質問",
    jpBlank: "「赤ちゃんはどこから来るの？」といった困った（(   )）質問",
    jpAnswer: "扱いにくい"
  },
  {
    wordNo: 817,
    word: "objective",
    meaning: "客観的な",
    sentence: "Historians try to be (   ).",
    jp: "歴史家は客観的であるよう努める。",
    jpBlank: "歴史家は(   )であるよう努める。",
    jpAnswer: "客観的"
  },
  {
    wordNo: 817,
    word: "objective",
    meaning: "目標",
    sentence: "Our main (   ) is to help the homeless.",
    jp: "私たちの主な目的はホームレスの方々に力になることだ。",
    jpBlank: "私たちの主な目的はホームレスの方々に力になるこ(   )。",
    jpAnswer: "とだ"
  },
  {
    wordNo: 818,
    word: "manual",
    meaning: "手を使う，身体を使う",
    sentence: "(   ) work",
    jp: "手仕事（＝頭脳労働）",
    jpBlank: "(   )（＝頭脳労働）",
    jpAnswer: "手仕事"
  },
  {
    wordNo: 818,
    word: "manual",
    meaning: "手動の",
    sentence: "switch to (   ) operation",
    jp: "手動（の操作）に切り替える",
    jpBlank: "手動（(   )）に切り替える",
    jpAnswer: "の操作"
  },
  {
    wordNo: 818,
    word: "manual",
    meaning: "手引書",
    sentence: "a computer (   )",
    jp: "コンピュータの手引書",
    jpBlank: "コンピュータの(   )",
    jpAnswer: "手引書"
  },
  {
    wordNo: 819,
    word: "alike",
    meaning: "似ている",
    sentence: "The twins are very (   ).",
    jp: "その双子はとてもよく似ている。",
    jpBlank: "その双子はとてもよく(   )。",
    jpAnswer: "似ている"
  },
  {
    wordNo: 819,
    word: "alike",
    meaning: "同様に",
    sentence: "Children and parents (   ) can enjoy this book.",
    jp: "この本は子ども共々（子どもも親も）同様に楽しめる。",
    jpBlank: "この本は子ども共々（子どもも親も）(   )楽しめる。",
    jpAnswer: "同様に"
  },
  {
    wordNo: 820,
    word: "alien",
    meaning: "異質な",
    sentence: "a custom that is (   ) to me",
    jp: "私にとって異質な慣習",
    jpBlank: "私にとって(   )慣習",
    jpAnswer: "異質な"
  },
  {
    wordNo: 820,
    word: "alien",
    meaning: "外国の",
    sentence: "(   ) cultures",
    jp: "外国の文化",
    jpBlank: "(   )文化",
    jpAnswer: "外国の"
  },
  {
    wordNo: 821,
    word: "tend",
    meaning: "（to do）〜する傾向にある",
    sentence: "Women (   ) to count calories more than men do.",
    jp: "女性は男性よりカロリー計算をする傾向がある。",
    jpBlank: "女性は男性よりカロリー計算をする傾向(   )。",
    jpAnswer: "がある"
  },
  {
    wordNo: 822,
    word: "deserves",
    meaning: "〜に値する",
    sentence: "Masato has trained so hard that he (   ) to win.",
    jp: "マサトは一生懸命トレーニングしたので，勝ってもおかしくない（勝つのに値する）。",
    jpBlank: "マサトは一生懸命トレーニングしたので，勝ってもおか(   )（勝つのに値する）。",
    jpAnswer: "しくない"
  },
  {
    wordNo: 823,
    word: "fragments",
    meaning: "破片",
    sentence: "glass (   )",
    jp: "ガラスの破片",
    jpBlank: "ガラスの(   )",
    jpAnswer: "破片"
  },
  {
    wordNo: 824,
    word: "range",
    meaning: "範囲",
    sentence: "a wide (   ) of topics",
    jp: "幅広い話題",
    jpBlank: "(   )",
    jpAnswer: "幅広い話題"
  },
  {
    wordNo: 824,
    word: "range",
    meaning: "（from A to B）（AからBの）範囲に及ぶ",
    sentence: "Their ages (   ) from seven to eleven.",
    jp: "彼らの年齢は7歳から11歳にわたっている。",
    jpBlank: "彼らの年齢は7歳から11歳にわたって(   )。",
    jpAnswer: "いる"
  },
  {
    wordNo: 825,
    word: "scale",
    meaning: "規模",
    sentence: "do business on a large (   )",
    jp: "手広く（大規模に）商売をする",
    jpBlank: "手広く（(   )）商売をする",
    jpAnswer: "大規模に"
  },
  {
    wordNo: 825,
    word: "scale(s)",
    meaning: "体重計",
    sentence: "step on the (   )",
    jp: "体重計に乗る",
    jpBlank: "(   )に乗る",
    jpAnswer: "体重計"
  },
  {
    wordNo: 825,
    word: "scales",
    meaning: "うろこ",
    sentence: "remove (   ) from a fish",
    jp: "魚のうろこを落とす",
    jpBlank: "魚の(   )を落とす",
    jpAnswer: "うろこ"
  },
  {
    wordNo: 826,
    word: "unique",
    meaning: "（to 〜）（〜に）特有の，独自の",
    sentence: "This custom is (   ) to Japan.",
    jp: "この慣習は日本特有のものだ。",
    jpBlank: "この慣習は日本(   )ものだ。",
    jpAnswer: "特有の"
  },
  {
    wordNo: 826,
    word: "unique",
    meaning: "ほかに類を見ない",
    sentence: "Her voice is totally (   ).",
    jp: "彼女の声はとても独特だ。",
    jpBlank: "彼女の声はとても(   )だ。",
    jpAnswer: "独特"
  },
  {
    wordNo: 827,
    word: "particular",
    meaning: "ある特定の",
    sentence: "a (   ) situation",
    jp: "特定の状況",
    jpBlank: "(   )",
    jpAnswer: "特定の状況"
  },
  {
    wordNo: 827,
    word: "particular",
    meaning: "こだわりがある",
    sentence: "I am (   ) about pillows.",
    jp: "私は枕にこだわりがある。",
    jpBlank: "私は枕に(   )。",
    jpAnswer: "こだわりがある"
  },
  {
    wordNo: 827,
    word: "particular",
    meaning: "ある特定の",
    sentence: "Nothing in (   ).",
    jp: "（意見や予定などを尋ねられた答えとして）特にないです。",
    jpBlank: "（意見や予定などを尋ねられた答えとして）(   )。",
    jpAnswer: "特にないです"
  },
  {
    wordNo: 828,
    word: "typical",
    meaning: "典型的な",
    sentence: "a (   ) Japanese-style breakfast",
    jp: "典型的な日本の朝食",
    jpBlank: "(   )日本の朝食",
    jpAnswer: "典型的な"
  },
  {
    wordNo: 829,
    word: "general",
    meaning: "一般的な，全体の",
    sentence: "the (   ) public",
    jp: "一般大衆",
    jpBlank: "(   )大衆",
    jpAnswer: "一般"
  },
  {
    wordNo: 829,
    word: "General",
    meaning: "将軍",
    sentence: "(   ) Grant",
    jp: "グラント将軍",
    jpBlank: "グラント(   )",
    jpAnswer: "将軍"
  },
  {
    wordNo: 830,
    word: "ordinary",
    meaning: "平凡な，ふつうの",
    sentence: "the lives of (   ) people",
    jp: "庶民（ふつうの人々）の生活",
    jpBlank: "庶民（(   )）の生活",
    jpAnswer: "ふつうの人々"
  }
],
831: [
  {
    wordNo: 831,
    word: "account",
    meaning: "割合を占める",
    sentence: "Middle-aged and older people (   ) for 70% of the group.",
    jp: "中高年がその集団の70％を占める。",
    jpBlank: "中高年がその(   )70％を占める。",
    jpAnswer: "集団の"
  },
  {
    wordNo: 831,
    word: "accounts",
    meaning: "（〜の）原因を説明する",
    sentence: "Stress (   ) for his failure.",
    jp: "ストレスが彼の失敗の原因だ。",
    jpBlank: "(   )の失敗の原因だ。",
    jpAnswer: "ストレスが彼"
  },
  {
    wordNo: 831,
    word: "account",
    meaning: "説明",
    sentence: "by her (   )",
    jp: "彼女の説明では",
    jpBlank: "彼女の(   )では",
    jpAnswer: "説明"
  },
  {
    wordNo: 831,
    word: "account",
    meaning: "口座",
    sentence: "open a bank (   )",
    jp: "銀行口座を開く",
    jpBlank: "銀行(   )を開く",
    jpAnswer: "口座"
  },
  {
    wordNo: 832,
    word: "calculate",
    meaning: "計算する",
    sentence: "(   ) this month's expenses",
    jp: "今月の出費を計算する",
    jpBlank: "今月の出費を(   )",
    jpAnswer: "計算する"
  },
  {
    wordNo: 833,
    word: "measure",
    meaning: "〜を測る",
    sentence: "Please (   ) your blood pressure.",
    jp: "血圧を測ってください。",
    jpBlank: "血圧を測って(   )。",
    jpAnswer: "ください"
  },
  {
    wordNo: 833,
    word: "measures",
    meaning: "（〜の）寸法がある",
    sentence: "His waist (   ) over a meter.",
    jp: "彼のウエストは1メートルを超えている（寸法がある）。",
    jpBlank: "彼のウエストは1メートルを超えている（(   )）。",
    jpAnswer: "寸法がある"
  },
  {
    wordNo: 833,
    word: "measures",
    meaning: "手段",
    sentence: "take drastic (   ) to pass the bill",
    jp: "法案を通すために強硬手段に出る",
    jpBlank: "法案を通すために強硬(   )に出る",
    jpAnswer: "手段"
  },
  {
    wordNo: 834,
    word: "declining",
    meaning: "減る，衰退する",
    sentence: "Educational standards are (   ).",
    jp: "教育水準が下がっている。",
    jpBlank: "教育水準が(   )。",
    jpAnswer: "下がっている"
  },
  {
    wordNo: 834,
    word: "decline",
    meaning: "断る",
    sentence: "(   ) an invitation to dinner",
    jp: "夕食の誘いを断る",
    jpBlank: "夕食の誘いを(   )",
    jpAnswer: "断る"
  },
  {
    wordNo: 834,
    word: "decline",
    meaning: "減少",
    sentence: "a sharp (   ) in unemployment",
    jp: "失業率の急激な減少",
    jpBlank: "失業率の急激な(   )",
    jpAnswer: "減少"
  },
  {
    wordNo: 835,
    word: "split",
    meaning: "〜を割る",
    sentence: "Let's (   ) the bill.",
    jp: "割り勘にしよう（勘定を割る）。",
    jpBlank: "割り勘にしよう（(   )）。",
    jpAnswer: "勘定を割る"
  },
  {
    wordNo: 835,
    word: "split",
    meaning: "分裂させる",
    sentence: "The issue (   ) the church.",
    jp: "その問題は教会を分裂させた。",
    jpBlank: "その問題は教会を(   )。",
    jpAnswer: "分裂させた"
  },
  {
    wordNo: 835,
    word: "split",
    meaning: "〜を割る",
    sentence: "(   ) into three groups",
    jp: "3つのグループに分かれる",
    jpBlank: "3つのグループ(   )",
    jpAnswer: "に分かれる"
  },
  {
    wordNo: 835,
    word: "split",
    meaning: "分裂",
    sentence: "a (   ) in the party",
    jp: "党の分裂",
    jpBlank: "党の(   )",
    jpAnswer: "分裂"
  },
  {
    wordNo: 836,
    word: "volume",
    meaning: "体積",
    sentence: "the (   ) of a cylinder",
    jp: "円柱の体積",
    jpBlank: "円柱の(   )",
    jpAnswer: "体積"
  },
  {
    wordNo: 836,
    word: "volume",
    meaning: "ボリューム",
    sentence: "turn down the (   ) on the TV",
    jp: "テレビのボリュームを小さくする",
    jpBlank: "テレビの(   )を小さくする",
    jpAnswer: "ボリューム"
  },
  {
    wordNo: 836,
    word: "volumes",
    meaning: "（全集などの）1巻",
    sentence: "an encyclopedia in 30 (   )",
    jp: "30巻からなる百科事典",
    jpBlank: "30(   )からなる百科事典",
    jpAnswer: "巻"
  },
  {
    wordNo: 837,
    word: "proportion",
    meaning: "比率",
    sentence: "The (   ) of boys to girls in my school is five to one.",
    jp: "私の学校の男女比は5：1だ。",
    jpBlank: "私の学校の男(   )5：1だ。",
    jpAnswer: "女比は"
  },
  {
    wordNo: 837,
    word: "proportion",
    meaning: "部分",
    sentence: "a large (   ) of the audience",
    jp: "観客の大部分",
    jpBlank: "観客の大(   )",
    jpAnswer: "部分"
  },
  {
    wordNo: 837,
    word: "proportions",
    meaning: "規模",
    sentence: "a dam of great (   )",
    jp: "大規模なダム",
    jpBlank: "大(   )なダム",
    jpAnswer: "規模"
  },
  {
    wordNo: 838,
    word: "dozen",
    meaning: "1ダース（12個）",
    sentence: "two (   ) eggs",
    jp: "2ダースの卵",
    jpBlank: "2(   )の卵",
    jpAnswer: "ダース"
  },
  {
    wordNo: 838,
    word: "dozens",
    meaning: "（-s of 〜）数〜",
    sentence: "(   ) of people",
    jp: "数十人",
    jpBlank: "(   )",
    jpAnswer: "数十人"
  },
  {
    wordNo: 839,
    word: "amount",
    meaning: "量",
    sentence: "a large (   ) of fat",
    jp: "大量の脂肪",
    jpBlank: "大(   )の脂肪",
    jpAnswer: "量"
  },
  {
    wordNo: 839,
    word: "amount",
    meaning: "（to 〜）（合計が）〜に達する",
    sentence: "My debts (   ) to $200.",
    jp: "私の借金は合計200ドルになる。",
    jpBlank: "私の借金は合計(   )。",
    jpAnswer: "200ドルになる"
  },
  {
    wordNo: 839,
    word: "amount",
    meaning: "結局〜になる",
    sentence: "Our ideas (   ) to the same thing.",
    jp: "私たちの考えは結局同じことだ。",
    jpBlank: "私たちの考えは結局同じこ(   )。",
    jpAnswer: "とだ"
  },
  {
    wordNo: 840,
    word: "mass",
    meaning: "大量",
    sentence: "a huge (   ) of data",
    jp: "非常に多くのデータ",
    jpBlank: "非常に(   )データ",
    jpAnswer: "多くの"
  },
  {
    wordNo: 840,
    word: "masses",
    meaning: "大衆",
    sentence: "a movie aimed at the (   )",
    jp: "大衆向けの映画",
    jpBlank: "(   )向けの映画",
    jpAnswer: "大衆"
  },
  {
    wordNo: 840,
    word: "mass",
    meaning: "かたまり",
    sentence: "a (   ) of concrete",
    jp: "コンクリートのかたまり",
    jpBlank: "コンクリートの(   )",
    jpAnswer: "かたまり"
  },
  {
    wordNo: 840,
    word: "mass",
    meaning: "質量",
    sentence: "the (   ) of our solar system",
    jp: "太陽系の質量",
    jpBlank: "太陽系の(   )",
    jpAnswer: "質量"
  }
],
840: [
  {
    wordNo: 840,
    word: "Mass",
    meaning: "ミサ",
    sentence: "go to (   )",
    jp: "ミサに行く",
    jpBlank: "(   )に行く",
    jpAnswer: "ミサ"
  },
  {
    wordNo: 841,
    word: "shortage",
    meaning: "不足",
    sentence: "There is a water (   ) in this area.",
    jp: "この地域は水が不足している。",
    jpBlank: "この地域は水が(   )している。",
    jpAnswer: "不足"
  },
  {
    wordNo: 842,
    word: "enormous",
    meaning: "莫大な",
    sentence: "an (   ) amount of time",
    jp: "莫大な（量の）時間",
    jpBlank: "(   )（量の）時間",
    jpAnswer: "莫大な"
  },
  {
    wordNo: 843,
    word: "spare",
    meaning: "余分な",
    sentence: "in my (   ) time",
    jp: "余分な時間で",
    jpBlank: "(   )時間で",
    jpAnswer: "余分な"
  },
  {
    wordNo: 843,
    word: "spare",
    meaning: "（時間やお金，労力）を割く",
    sentence: "Could you (   ) me a few minutes?",
    jp: "2，3分割いてもらえませんか？",
    jpBlank: "2，3分(   )もらえませんか？",
    jpAnswer: "割いて"
  },
  {
    wordNo: 843,
    word: "spare",
    meaning: "〜を惜しむ",
    sentence: "(   ) no expense",
    jp: "出費を惜しまない",
    jpBlank: "出費を惜しま(   )",
    jpAnswer: "ない"
  },
  {
    wordNo: 844,
    word: "arrange",
    meaning: "手配する",
    sentence: "(   ) for someone to drive her home",
    jp: "誰かが彼女を家まで車で送ってくれるよう手配する",
    jpBlank: "誰かが彼女を家まで車で送ってくれるよう(   )",
    jpAnswer: "手配する"
  },
  {
    wordNo: 844,
    word: "arrange",
    meaning: "整理する",
    sentence: "(   ) the documents according to size [their size(s)]",
    jp: "大きさに合わせて書類を整理する",
    jpBlank: "大きさに合わせて書類を(   )",
    jpAnswer: "整理する"
  },
  {
    wordNo: 845,
    word: "adapt",
    meaning: "適応する",
    sentence: "(   ) to a new school life",
    jp: "新しい学校生活に適応する",
    jpBlank: "新しい学校生活に(   )",
    jpAnswer: "適応する"
  },
  {
    wordNo: 845,
    word: "adapt",
    meaning: "〜を適応させる",
    sentence: "(   ) the menu to customers' needs",
    jp: "メニューを客の要望に合わせる",
    jpBlank: "メニューを客の要望に(   )",
    jpAnswer: "合わせる"
  },
  {
    wordNo: 846,
    word: "matches",
    meaning: "合う",
    sentence: "This sweater (   ) (= goes with) your skirt.",
    jp: "このセーターは君のスカートによく合っている。",
    jpBlank: "このセーターは君のスカートによく(   )。",
    jpAnswer: "合っている"
  },
  {
    wordNo: 846,
    word: "match",
    meaning: "〜に匹敵する",
    sentence: "No one can (   ) her in tennis.",
    jp: "テニスで彼女にかなう人はいない。",
    jpBlank: "テニスで彼女にかなう人は(   )。",
    jpAnswer: "いない"
  },
  {
    wordNo: 846,
    word: "match",
    meaning: "（釣り合う人，物）好敵手",
    sentence: "He is no (   ) for the champion.",
    jp: "彼はチャンピオンの相手（好敵手）ではない。",
    jpBlank: "彼はチャンピオンの相手（(   )）ではない。",
    jpAnswer: "好敵手"
  },
  {
    wordNo: 847,
    word: "fits",
    meaning: "（サイズが人に）合う",
    sentence: "This dress (   ) you.",
    jp: "このワンピースは（サイズが）君にぴったりだ。",
    jpBlank: "このワンピースは（(   )）君にぴったりだ。",
    jpAnswer: "サイズが"
  },
  {
    wordNo: 847,
    word: "fit",
    meaning: "健康な",
    sentence: "walk every morning to keep (   )",
    jp: "健康維持のため毎朝歩く",
    jpBlank: "(   )維持のため毎朝歩く",
    jpAnswer: "健康"
  },
  {
    wordNo: 847,
    word: "fit",
    meaning: "（to do）〜（するの）に適した",
    sentence: "This mushroom is not (   ) to eat.",
    jp: "このキノコは食用には適さない。",
    jpBlank: "このキノコは食用には適さ(   )。",
    jpAnswer: "ない"
  },
  {
    wordNo: 848,
    word: "emergency",
    meaning: "緊急事態",
    sentence: "An (   ) has arisen.",
    jp: "緊急事態が生じた。",
    jpBlank: "(   )が生じた。",
    jpAnswer: "緊急事態"
  },
  {
    wordNo: 848,
    word: "emergency",
    meaning: "緊急の",
    sentence: "an (   ) room (ER)",
    jp: "救急処置室",
    jpBlank: "(   )",
    jpAnswer: "救急処置室"
  },
  {
    wordNo: 849,
    word: "occasion",
    meaning: "場合",
    sentence: "on this (   )",
    jp: "このような場合には",
    jpBlank: "このような(   )には",
    jpAnswer: "場合"
  },
  {
    wordNo: 849,
    word: "occasions",
    meaning: "行事",
    sentence: "keep the dress for special (   )",
    jp: "その服を特別な行事のためにとっておく",
    jpBlank: "その服を特別な(   )のためにとっておく",
    jpAnswer: "行事"
  },
  {
    wordNo: 850,
    word: "accidental",
    meaning: "偶然の",
    sentence: "an (   ) meeting",
    jp: "偶然の出会い",
    jpBlank: "(   )出会い",
    jpAnswer: "偶然の"
  },
  {
    wordNo: 851,
    word: "current",
    meaning: "最新の，今の",
    sentence: "the (   ) energy crisis",
    jp: "現在のエネルギー危機",
    jpBlank: "(   )のエネルギー危機",
    jpAnswer: "現在"
  },
  {
    wordNo: 851,
    word: "current",
    meaning: "流通して",
    sentence: "according to a (   ) rumor",
    jp: "世間の流通しているうわさによれば",
    jpBlank: "世間の(   )いるうわさによれば",
    jpAnswer: "流通して"
  },
  {
    wordNo: 851,
    word: "current",
    meaning: "流れ，風潮",
    sentence: "a 10 amp electrical (   )",
    jp: "10アンペアの電流",
    jpBlank: "10(   )流",
    jpAnswer: "アンペアの電"
  },
  {
    wordNo: 852,
    word: "temporary",
    meaning: "一時的な",
    sentence: "a (   ) license",
    jp: "仮免許",
    jpBlank: "(   )",
    jpAnswer: "仮免許"
  },
  {
    wordNo: 853,
    word: "permanent",
    meaning: "永久的な",
    sentence: "a (   ) member of the U.N. Security Council",
    jp: "国連安全保障理事会の常任理事国",
    jpBlank: "国連安全保障理事会の(   )理事国",
    jpAnswer: "常任"
  },
  {
    wordNo: 854,
    word: "previous",
    meaning: "前の",
    sentence: "the (   ) morning",
    jp: "（ある日の）前の朝",
    jpBlank: "（ある日の）(   )朝",
    jpAnswer: "前の"
  },
  {
    wordNo: 855,
    word: "former",
    meaning: "前者",
    sentence: "the (   ) and the latter",
    jp: "前者と後者",
    jpBlank: "(   )と後者",
    jpAnswer: "前者"
  },
  {
    wordNo: 855,
    word: "former",
    meaning: "旧",
    sentence: "a (   ) colony of Britain",
    jp: "旧英国植民地",
    jpBlank: "(   )英国植民地",
    jpAnswer: "旧"
  },
  {
    wordNo: 856,
    word: "contemporary",
    meaning: "現代の",
    sentence: "(   ) literature",
    jp: "現代文学",
    jpBlank: "(   )文学",
    jpAnswer: "現代"
  }
],
856: [
  {
    wordNo: 856,
    word: "contemporary",
    meaning: "同時代の",
    sentence: "Shakespeare was (   ) with Tokugawa Ieyasu.",
    jp: "シェイクスピアは徳川家康と同時代の人だった。",
    jpBlank: "シェイクスピアは徳川家康と(   )人だった。",
    jpAnswer: "同時代の"
  },
  {
    wordNo: 856,
    word: "contemporaries",
    meaning: "同時代の人",
    sentence: "We were (   ) at high school.",
    jp: "私たちは高校の同期だった。",
    jpBlank: "(   )の同期だった。",
    jpAnswer: "私たちは高校"
  },
  {
    wordNo: 857,
    word: "lately",
    meaning: "最近",
    sentence: "Have you seen him (   )?",
    jp: "最近彼と会った？",
    jpBlank: "(   )彼と会った？",
    jpAnswer: "最近"
  },
  {
    wordNo: 858,
    word: "immediately",
    meaning: "すぐに",
    sentence: "(   ) after breakfast",
    jp: "朝食後すぐに",
    jpBlank: "朝食後(   )",
    jpAnswer: "すぐに"
  },
  {
    wordNo: 858,
    word: "immediately",
    meaning: "直後に",
    sentence: "(   ) behind the driver",
    jp: "運転手のすぐ後ろに",
    jpBlank: "運転手のすぐ(   )に",
    jpAnswer: "後ろ"
  },
  {
    wordNo: 859,
    word: "deadline",
    meaning: "（〜の）締め切り（日）",
    sentence: "The (   ) for entries is next Monday.",
    jp: "登録の締め切りは次の月曜日だ。",
    jpBlank: "登録の(   )は次の月曜日だ。",
    jpAnswer: "締め切り"
  },
  {
    wordNo: 860,
    word: "decades",
    meaning: "10年",
    sentence: "(   ) of research",
    jp: "数十年にわたる研究",
    jpBlank: "(   )にわたる研究",
    jpAnswer: "数十年"
  },
  {
    wordNo: 861,
    word: "supply",
    meaning: "供給する",
    sentence: "(   ) people with drinking water",
    jp: "人々に飲み水を供給する",
    jpBlank: "人々に飲み水を(   )",
    jpAnswer: "供給する"
  },
  {
    wordNo: 861,
    word: "supply",
    meaning: "供給",
    sentence: "(   ) and demand",
    jp: "需要と供給",
    jpBlank: "需要と(   )",
    jpAnswer: "供給"
  },
  {
    wordNo: 862,
    word: "replaced",
    meaning: "取って代わる",
    sentence: "AI has (   ) humans in many fields.",
    jp: "人工知能が多くの分野で人間に取って代わった。",
    jpBlank: "人工知能が多くの分野で人間に(   )。",
    jpAnswer: "取って代わった"
  },
  {
    wordNo: 862,
    word: "replace",
    meaning: "（A with [by] B）（AをBに）取り替える",
    sentence: "(   ) [exchange] the worn tire with a new one",
    jp: "すり減ったタイヤを新しいタイヤに交換する",
    jpBlank: "すり減ったタイヤを新しいタイヤに交換(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 863,
    word: "exchange",
    meaning: "交換する",
    sentence: "(   ) Japanese yen for U.S. dollars",
    jp: "日本円を米ドルと交換する",
    jpBlank: "日本円を米ドルと(   )",
    jpAnswer: "交換する"
  },
  {
    wordNo: 863,
    word: "exchange",
    meaning: "交換",
    sentence: "go abroad on a student (   ) program",
    jp: "学生交換プログラムで留学する",
    jpBlank: "学生(   )プログラムで留学する",
    jpAnswer: "交換"
  },
  {
    wordNo: 864,
    word: "substitute",
    meaning: "（A for B）（Bの代わりにA）を用いる",
    sentence: "(   ) honey for sugar",
    jp: "砂糖の代わりにはちみつを使う",
    jpBlank: "砂糖の代わりにはちみつを(   )",
    jpAnswer: "使う"
  },
  {
    wordNo: 864,
    word: "substitute",
    meaning: "〜を代わりにする",
    sentence: "(   ) for her",
    jp: "彼女の代役をする",
    jpBlank: "彼女の代役を(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 864,
    word: "substitute",
    meaning: "身代わり，代用品",
    sentence: "a (   ) national holiday",
    jp: "振替休日",
    jpBlank: "(   )",
    jpAnswer: "振替休日"
  },
  {
    wordNo: 864,
    word: "substitute",
    meaning: "（for 〜）（〜の）代わりになる",
    sentence: "There is no (   ) for experience.",
    jp: "経験に代わるものはない。",
    jpBlank: "経験に代わる(   )。",
    jpAnswer: "ものはない"
  },
  {
    wordNo: 865,
    word: "submit",
    meaning: "提出する",
    sentence: "(   ) an application form",
    jp: "申込用紙を提出する",
    jpBlank: "申込用紙を(   )",
    jpAnswer: "提出する"
  },
  {
    wordNo: 865,
    word: "submit",
    meaning: "（to 〜）（〜に）屈服する",
    sentence: "(   ) to authority",
    jp: "権力に屈する",
    jpBlank: "(   )",
    jpAnswer: "権力に屈する"
  },
  {
    wordNo: 866,
    word: "alternative",
    meaning: "（to 〜）（〜の）代わり（のもの）",
    sentence: "an (   ) to nuclear power",
    jp: "原子力の代わりになるもの",
    jpBlank: "原子力の(   )になるもの",
    jpAnswer: "代わり"
  },
  {
    wordNo: 866,
    word: "alternative",
    meaning: "選択肢",
    sentence: "There is no other (   ).",
    jp: "ほかの選択肢がない。",
    jpBlank: "ほかの(   )がない。",
    jpAnswer: "選択肢"
  },
  {
    wordNo: 866,
    word: "alternative",
    meaning: "代替エネルギー源",
    sentence: "(   ) energy sources",
    jp: "代替エネルギー源",
    jpBlank: "(   )",
    jpAnswer: "代替エネルギー源"
  },
  {
    wordNo: 867,
    word: "deliver",
    meaning: "配達する",
    sentence: "(   ) pizzas",
    jp: "ピザを配達する",
    jpBlank: "ピザを(   )",
    jpAnswer: "配達する"
  },
  {
    wordNo: 867,
    word: "deliver",
    meaning: "をする",
    sentence: "(   ) his inaugural address",
    jp: "（彼の）就任演説をする",
    jpBlank: "（彼の）就任演説(   )",
    jpAnswer: "をする"
  },
  {
    wordNo: 868,
    word: "enclose",
    meaning: "同封する",
    sentence: "(   ) several photos",
    jp: "何枚かの写真を同封する",
    jpBlank: "何枚かの写真を(   )",
    jpAnswer: "同封する"
  },
  {
    wordNo: 868,
    word: "enclosed",
    meaning: "〜を囲む，閉じ込める",
    sentence: "be (   ) by high walls",
    jp: "高い塀に囲まれている",
    jpBlank: "高い塀に囲ま(   )",
    jpAnswer: "れている"
  },
  {
    wordNo: 869,
    word: "envelope",
    meaning: "封筒",
    sentence: "put a stamp on the (   )",
    jp: "封筒に切手を貼る",
    jpBlank: "(   )に切手を貼る",
    jpAnswer: "封筒"
  },
  {
    wordNo: 870,
    word: "tricks",
    meaning: "（悪意のない）いたずら",
    sentence: "play (   ) on Kevin",
    jp: "ケビンにいたずらをする",
    jpBlank: "ケビンに(   )をする",
    jpAnswer: "いたずら"
  },
  {
    wordNo: 870,
    word: "tricks",
    meaning: "（巧妙な）手口，策略",
    sentence: "use cheap (   ) to get promoted",
    jp: "出世のために小細工をする",
    jpBlank: "出世のために(   )をする",
    jpAnswer: "小細工"
  },
  {
    wordNo: 870,
    word: "tricks",
    meaning: "芸",
    sentence: "teach a dog some (   )",
    jp: "イヌに芸を教える",
    jpBlank: "イヌに(   )を教える",
    jpAnswer: "芸"
  }
],
870: [
  {
    wordNo: 870,
    word: "tricks",
    meaning: "（of 〜）秘訣",
    sentence: "learn the (   ) of the trade",
    jp: "商売のコツをつかむ",
    jpBlank: "商売の(   )をつかむ",
    jpAnswer: "コツ"
  },
  {
    wordNo: 870,
    word: "trick",
    meaning: "〜をだます",
    sentence: "(   ) him out of his money",
    jp: "彼をだまして金を巻き上げる",
    jpBlank: "(   )金を巻き上げる",
    jpAnswer: "彼をだまして"
  },
  {
    wordNo: 871,
    word: "load",
    meaning: "荷",
    sentence: "carry a heavy (   ) on my back",
    jp: "重い荷物を背負う",
    jpBlank: "重い(   )物を背負う",
    jpAnswer: "荷"
  },
  {
    wordNo: 871,
    word: "loaded",
    meaning: "（A with B）（AにB（荷））を積む",
    sentence: "be (   ) with timber",
    jp: "材木が積まれている",
    jpBlank: "材木が(   )",
    jpAnswer: "積まれている"
  },
  {
    wordNo: 872,
    word: "contents",
    meaning: "中身",
    sentence: "the (   ) of her bag",
    jp: "彼女のかばんの中身",
    jpBlank: "彼女のかばんの(   )",
    jpAnswer: "中身"
  },
  {
    wordNo: 872,
    word: "content",
    meaning: "（〜に）満足して",
    sentence: "I'm (   ) with my current job.",
    jp: "今の仕事に満足している。",
    jpBlank: "今の仕事に(   )いる。",
    jpAnswer: "満足して"
  },
  {
    wordNo: 873,
    word: "households",
    meaning: "世帯",
    sentence: "a survey of 2,000 (   )",
    jp: "2,000世帯の調査",
    jpBlank: "2,000(   )の調査",
    jpAnswer: "世帯"
  },
  {
    wordNo: 873,
    word: "household",
    meaning: "家庭の",
    sentence: "do (   ) chores",
    jp: "家事（家庭の雑事）をする",
    jpBlank: "家事（(   )）をする",
    jpAnswer: "家庭の雑事"
  },
  {
    wordNo: 874,
    word: "goods",
    meaning: "（-s）商品",
    sentence: "antibacterial (   )",
    jp: "抗菌グッズ",
    jpBlank: "(   )",
    jpAnswer: "抗菌グッズ"
  },
  {
    wordNo: 874,
    word: "good",
    meaning: "利益",
    sentence: "Walking will do you (   ).",
    jp: "歩くのはいいよ（あなたに利益をもたらす）。",
    jpBlank: "(   )よ（あなたに利益をもたらす）。",
    jpAnswer: "歩くのはいい"
  },
  {
    wordNo: 874,
    word: "good",
    meaning: "かなりの",
    sentence: "a (   ) many hours",
    jp: "かなりの時間",
    jpBlank: "(   )時間",
    jpAnswer: "かなりの"
  },
  {
    wordNo: 875,
    word: "luxuries",
    meaning: "ぜいたく品",
    sentence: "spend a lot of money on (   )",
    jp: "ぜいたく品に多額のお金を使う",
    jpBlank: "(   )に多額のお金を使う",
    jpAnswer: "ぜいたく品"
  },
  {
    wordNo: 875,
    word: "luxury",
    meaning: "豪華な",
    sentence: "a (   ) hotel",
    jp: "豪華なホテル",
    jpBlank: "(   )ホテル",
    jpAnswer: "豪華な"
  },
  {
    wordNo: 876,
    word: "credit",
    meaning: "クレジットカード",
    sentence: "Do you accept (   ) cards?",
    jp: "クレジットカードは使えますか。",
    jpBlank: "(   )は使えますか。",
    jpAnswer: "クレジットカード"
  },
  {
    wordNo: 876,
    word: "credit",
    meaning: "手柄",
    sentence: "All the (   ) goes to him.",
    jp: "すべての彼の手柄（功績）だ。",
    jpBlank: "すべての彼の(   )（功績）だ。",
    jpAnswer: "手柄"
  },
  {
    wordNo: 876,
    word: "credits",
    meaning: "単位",
    sentence: "cannot get (   ) simply by attending class",
    jp: "授業に出るだけでは単位はもらえない。",
    jpBlank: "授業に出るだけでは(   )はもらえない。",
    jpAnswer: "単位"
  },
  {
    wordNo: 876,
    word: "credited",
    meaning: "〜の功績を認める",
    sentence: "He is (   ) with that invention.",
    jp: "その発明は彼の功績だ（彼はその発明の功績があると認められる）。",
    jpBlank: "その発明は彼(   )（彼はその発明の功績があると認められる）。",
    jpAnswer: "の功績だ"
  },
  {
    wordNo: 877,
    word: "questionnaire",
    meaning: "アンケート",
    sentence: "a survey using a (   )",
    jp: "アンケート（を用いた）調査",
    jpBlank: "(   )（を用いた）調査",
    jpAnswer: "アンケート"
  },
  {
    wordNo: 878,
    word: "reservation",
    meaning: "予約",
    sentence: "make a (   ) under the name of Sophie",
    jp: "ソフィーの名前で予約する",
    jpBlank: "ソフィーの名前で(   )する",
    jpAnswer: "予約"
  },
  {
    wordNo: 878,
    word: "reservations",
    meaning: "慎重な姿勢",
    sentence: "have (   ) about the proposal",
    jp: "その提案に対して慎重な姿勢を保つ",
    jpBlank: "その提案に対して(   )を保つ",
    jpAnswer: "慎重な姿勢"
  },
  {
    wordNo: 879,
    word: "fuss",
    meaning: "大騒ぎ",
    sentence: "make a (   ) about trivial things",
    jp: "くだらないことで大騒ぎする",
    jpBlank: "くだらないことで(   )する",
    jpAnswer: "大騒ぎ"
  },
  {
    wordNo: 880,
    word: "reward",
    meaning: "報酬",
    sentence: "the (   ) for the job",
    jp: "その仕事に対する報酬",
    jpBlank: "その仕事に対する(   )",
    jpAnswer: "報酬"
  },
  {
    wordNo: 880,
    word: "reward",
    meaning: "〜に褒美を与える，報いる",
    sentence: "(   ) children for behaving well",
    jp: "いい子にしていた子どもたちにご褒美をあげる",
    jpBlank: "いい子にしていた子どもたちにご褒美を(   )",
    jpAnswer: "あげる"
  },
  {
    wordNo: 881,
    word: "farewell",
    meaning: "別れのあいさつ",
    sentence: "have a (   ) party",
    jp: "送別会を開く",
    jpBlank: "(   )",
    jpAnswer: "送別会を開く"
  },
  {
    wordNo: 882,
    word: "reception",
    meaning: "（受付の）もてなし，歓迎会",
    sentence: "receive a warm (   )",
    jp: "温かい歓迎を受ける",
    jpBlank: "温かい歓迎を(   )",
    jpAnswer: "受ける"
  },
  {
    wordNo: 882,
    word: "reception",
    meaning: "フロント",
    sentence: "leave the key at the (   ) desk",
    jp: "（ホテルの）フロントに鍵を預ける",
    jpBlank: "（ホテルの）(   )に鍵を預ける",
    jpAnswer: "フロント"
  },
  {
    wordNo: 882,
    word: "reception",
    meaning: "受信状況",
    sentence: "The phone (   ) is not good here.",
    jp: "ここは電波（の受信状況）がよくない。",
    jpBlank: "ここは電波（(   )）がよくない。",
    jpAnswer: "の受信状況"
  },
  {
    wordNo: 883,
    word: "portion",
    meaning: "（食事の）1盛り",
    sentence: "a large (   ) of roast beef",
    jp: "大盛りのローストビーフ",
    jpBlank: "(   )のローストビーフ",
    jpAnswer: "大盛り"
  },
  {
    wordNo: 883,
    word: "portions",
    meaning: "食事の分",
    sentence: "eat two (   ) of spaghetti",
    jp: "スパゲッティを2人前食べる",
    jpBlank: "スパゲッティを2(   )",
    jpAnswer: "人前食べる"
  },
  {
    wordNo: 883,
    word: "portion",
    meaning: "（全体の）一部分",
    sentence: "a (   ) of his income",
    jp: "彼の収入の一部",
    jpBlank: "(   )部",
    jpAnswer: "彼の収入の一"
  }
],
884: [
  {
    wordNo: 884,
    word: "laundry",
    meaning: "（集中的に）洗濯物",
    sentence: "cook, clean, and do the (   )",
    jp: "料理，掃除，洗濯をする",
    jpBlank: "(   )，掃除，洗濯をする",
    jpAnswer: "料理"
  },
  {
    wordNo: 884,
    word: "laundry",
    meaning: "洗濯物",
    sentence: "bring the (   ) in",
    jp: "洗濯物を取り込む",
    jpBlank: "(   )を取り込む",
    jpAnswer: "洗濯物"
  },
  {
    wordNo: 884,
    word: "laundry",
    meaning: "（集中的に）洗濯物",
    sentence: "a coin-operated (   )",
    jp: "コインランドリー",
    jpBlank: "コインランド(   )",
    jpAnswer: "リー"
  },
  {
    wordNo: 885,
    word: "nap",
    meaning: "昼寝",
    sentence: "I'll just take a little (   ).",
    jp: "ちょっと昼寝をします。",
    jpBlank: "ちょっと(   )をします。",
    jpAnswer: "昼寝"
  },
  {
    wordNo: 885,
    word: "nap",
    meaning: "昼寝をする",
    sentence: "(   ) after lunch",
    jp: "昼食後に昼寝をする",
    jpBlank: "昼食後に(   )",
    jpAnswer: "昼寝をする"
  },
  {
    wordNo: 886,
    word: "woke",
    meaning: "目が覚める",
    sentence: "I (   ) up at six a.m., but did not get up.",
    jp: "午前6時に目が覚めたが，起きなかった。",
    jpBlank: "午前6時に(   )たが，起きなかった。",
    jpAnswer: "目が覚め"
  },
  {
    wordNo: 886,
    word: "Wake",
    meaning: "（寝ている人）を起こす",
    sentence: "(   ) me up at five a.m.",
    jp: "午前5時に起こしてください。",
    jpBlank: "午前5時に(   )ください。",
    jpAnswer: "起こして"
  },
  {
    wordNo: 887,
    word: "vending machine",
    meaning: "自動販売機",
    sentence: "a soft drink (   )",
    jp: "清涼飲料水の自動販売機",
    jpBlank: "清涼飲料水の(   )",
    jpAnswer: "自動販売機"
  },
  {
    wordNo: 888,
    word: "grocery",
    meaning: "食料雑貨店",
    sentence: "a local (   ) (store)",
    jp: "地元の食料雑貨店",
    jpBlank: "地元の(   )",
    jpAnswer: "食料雑貨店"
  },
  {
    wordNo: 888,
    word: "groceries",
    meaning: "（-ies）食料雑貨類",
    sentence: "put my (   ) in a plastic bag",
    jp: "食料品をビニール袋に入れる",
    jpBlank: "(   )ール袋に入れる",
    jpAnswer: "食料品をビニ"
  },
  {
    wordNo: 889,
    word: "appointment",
    meaning: "予約",
    sentence: "I have an (   ) to see the dentist at five.",
    jp: "5時に歯医者の予約を入れている。",
    jpBlank: "5時に歯医者の(   )を入れている。",
    jpAnswer: "予約"
  },
  {
    wordNo: 889,
    word: "appointment",
    meaning: "任命",
    sentence: "the (   ) of new ministers",
    jp: "新たな大臣の任命",
    jpBlank: "新たな大臣の(   )",
    jpAnswer: "任命"
  },
  {
    wordNo: 890,
    word: "consult",
    meaning: "〜に相談する",
    sentence: "You'd better (   ) your doctor.",
    jp: "医者に診てもらいなさい。",
    jpBlank: "医者に診ても(   )。",
    jpAnswer: "らいなさい"
  },
  {
    wordNo: 890,
    word: "consult",
    meaning: "引く",
    sentence: "(   ) a dictionary",
    jp: "辞書を引く",
    jpBlank: "辞書を(   )",
    jpAnswer: "引く"
  },
  {
    wordNo: 890,
    word: "consult",
    meaning: "相談する",
    sentence: "(   ) with a friend about study methods",
    jp: "勉強の仕方について友達に相談する",
    jpBlank: "勉強の仕方について友達に(   )",
    jpAnswer: "相談する"
  },
  {
    wordNo: 891,
    word: "registered",
    meaning: "登録する",
    sentence: "Koyasan is (   ) as a World Heritage Site.",
    jp: "高野山は世界遺産に登録されている。",
    jpBlank: "高野山は世界遺産に(   )。",
    jpAnswer: "登録されている"
  },
  {
    wordNo: 891,
    word: "register",
    meaning: "登録する",
    sentence: "(   ) for the first semester",
    jp: "前期の履修を登録する",
    jpBlank: "前期の履修を(   )",
    jpAnswer: "登録する"
  },
  {
    wordNo: 891,
    word: "register",
    meaning: "記帳する",
    sentence: "(   ) at the reception desk",
    jp: "フロントで記帳する",
    jpBlank: "フロントで(   )",
    jpAnswer: "記帳する"
  },
  {
    wordNo: 891,
    word: "register",
    meaning: "名簿",
    sentence: "a class (   )",
    jp: "クラス名簿",
    jpBlank: "クラス(   )",
    jpAnswer: "名簿"
  },
  {
    wordNo: 892,
    word: "dye",
    meaning: "染める",
    sentence: "(   ) my hair brown",
    jp: "髪を茶色に染める",
    jpBlank: "髪を茶色に(   )",
    jpAnswer: "染める"
  },
  {
    wordNo: 892,
    word: "dye",
    meaning: "染料",
    sentence: "an acid (   )",
    jp: "酸性染料",
    jpBlank: "酸性(   )",
    jpAnswer: "染料"
  },
  {
    wordNo: 893,
    word: "subscribe",
    meaning: "定期購読する",
    sentence: "(   ) to the magazine",
    jp: "雑誌を定期購読する",
    jpBlank: "雑誌を(   )",
    jpAnswer: "定期購読する"
  },
  {
    wordNo: 893,
    word: "subscribe",
    meaning: "（主に否定文で）（to 〜）（考えなどを）支持する",
    sentence: "cannot (   ) to that opinion",
    jp: "その意見には賛成（支持）できない。",
    jpBlank: "その意見には賛成（(   )）できない。",
    jpAnswer: "支持"
  },
  {
    wordNo: 894,
    word: "guaranteed",
    meaning: "保証する",
    sentence: "Freedom of speech is (   ) under the Constitution of Japan.",
    jp: "言論の自由は日本国憲法で保証されている。",
    jpBlank: "言論の自由は日本国憲法で(   )。",
    jpAnswer: "保証されている"
  },
  {
    wordNo: 894,
    word: "guarantee",
    meaning: "保証",
    sentence: "a PC with a one-year (   )",
    jp: "1年間の保証つきパソコン",
    jpBlank: "1年間の(   )つきパソコン",
    jpAnswer: "保証"
  },
  {
    wordNo: 895,
    word: "wipe",
    meaning: "拭く",
    sentence: "(   ) the table",
    jp: "テーブルを拭く",
    jpBlank: "テーブルを(   )",
    jpAnswer: "拭く"
  },
  {
    wordNo: 895,
    word: "wiped",
    meaning: "壊滅させる",
    sentence: "The entire village was (   ) out by the tornado.",
    jp: "村全体が竜巻によって壊滅させられた。",
    jpBlank: "村全体が竜巻によって(   )。",
    jpAnswer: "壊滅させられた"
  },
  {
    wordNo: 896,
    word: "sweep",
    meaning: "掃く",
    sentence: "(   ) the floor with a broom",
    jp: "ほうきで床を掃く",
    jpBlank: "ほうきで床を(   )",
    jpAnswer: "掃く"
  },
  {
    wordNo: 896,
    word: "swept",
    meaning: "押し流す",
    sentence: "The flood (   ) away the bridge.",
    jp: "洪水が橋を押し流した。",
    jpBlank: "洪水が橋を(   )。",
    jpAnswer: "押し流した"
  },
  {
    wordNo: 897,
    word: "transfer",
    meaning: "乗り換える",
    sentence: "(   ) at Rome",
    jp: "ローマで乗り換える",
    jpBlank: "ローマで(   )",
    jpAnswer: "乗り換える"
  }
],
897: [
  {
    wordNo: 897,
    word: "transferred",
    meaning: "（転勤，転校，移動）させる",
    sentence: "be (   ) to the London branch",
    jp: "ロンドン支店に転勤する",
    jpBlank: "ロンドン支店(   )",
    jpAnswer: "に転勤する"
  },
  {
    wordNo: 897,
    word: "transferred",
    meaning: "（転勤，転校，移動）させる",
    sentence: "be (   ) to another department",
    jp: "別の部署に異動する（異動させられる）",
    jpBlank: "別の部署に異(   )（異動させられる）",
    jpAnswer: "動する"
  },
  {
    wordNo: 897,
    word: "transfer",
    meaning: "振り込む",
    sentence: "(   ) 100,000 yen to his bank account",
    jp: "彼の銀行口座に10万円を振り込む",
    jpBlank: "彼の銀行口座に10万円を(   )",
    jpAnswer: "振り込む"
  },
  {
    wordNo: 898,
    word: "divorced",
    meaning: "離婚する",
    sentence: "They have (   ).",
    jp: "彼らは離婚した。",
    jpBlank: "彼らは(   )。",
    jpAnswer: "離婚した"
  },
  {
    wordNo: 898,
    word: "divorce",
    meaning: "離婚する",
    sentence: "(   ) my wife",
    jp: "妻と離婚する",
    jpBlank: "妻と(   )",
    jpAnswer: "離婚する"
  },
  {
    wordNo: 898,
    word: "divorce",
    meaning: "離婚",
    sentence: "a rise in the (   ) rate",
    jp: "離婚率の増加",
    jpBlank: "(   )率の増加",
    jpAnswer: "離婚"
  },
  {
    wordNo: 899,
    word: "fate",
    meaning: "運命",
    sentence: "A terrible (   ) awaited them.",
    jp: "恐ろしい運命が彼らを待ち受けていた。",
    jpBlank: "恐ろしい(   )が彼らを待ち受けていた。",
    jpAnswer: "運命"
  },
  {
    wordNo: 900,
    word: "destiny",
    meaning: "運命",
    sentence: "It was his (   ) to save his nation.",
    jp: "国を救うことが彼の運命だった。",
    jpBlank: "国を救うことが彼の(   )だった。",
    jpAnswer: "運命"
  },
  {
    wordNo: 901,
    word: "flavor",
    meaning: "味",
    sentence: "ice cream with a green tea (   )",
    jp: "抹茶味のアイスクリーム",
    jpBlank: "抹茶(   )のアイスクリーム",
    jpAnswer: "味"
  },
  {
    wordNo: 902,
    word: "perfume",
    meaning: "香水",
    sentence: "the (   ) of roses",
    jp: "バラの香り",
    jpBlank: "(   )",
    jpAnswer: "バラの香り"
  },
  {
    wordNo: 902,
    word: "perfume",
    meaning: "香水",
    sentence: "wear a cheap (   )",
    jp: "安物の香水をつけている",
    jpBlank: "安物の(   )をつけている",
    jpAnswer: "香水"
  },
  {
    wordNo: 903,
    word: "ingredients",
    meaning: "材料",
    sentence: "the (   ) of lasagne",
    jp: "ラザニアの材料",
    jpBlank: "ラザニアの(   )",
    jpAnswer: "材料"
  },
  {
    wordNo: 903,
    word: "ingredient",
    meaning: "（何かを達成するための）要因",
    sentence: "the essential (   ) of a great team",
    jp: "すばらしいチームに不可欠な要素",
    jpBlank: "すばらしいチームに不可欠(   )",
    jpAnswer: "な要素"
  },
  {
    wordNo: 903,
    word: "ingredients",
    meaning: "成分",
    sentence: "active (   ) in these cosmetics",
    jp: "これらの化粧品の有効成分",
    jpBlank: "これらの化粧品の有効(   )",
    jpAnswer: "成分"
  },
  {
    wordNo: 904,
    word: "bitter",
    meaning: "つらい",
    sentence: "a (   ) experience",
    jp: "つらい経験",
    jpBlank: "(   )経験",
    jpAnswer: "つらい"
  },
  {
    wordNo: 904,
    word: "bitter",
    meaning: "憤慨して",
    sentence: "feel (   ) about the way I have been treated",
    jp: "今までの扱われ方に憤慨する",
    jpBlank: "(   )れ方に憤慨する",
    jpAnswer: "今までの扱わ"
  },
  {
    wordNo: 905,
    word: "aisle",
    meaning: "通路",
    sentence: "prefer an (   ) seat to a window seat",
    jp: "窓側の席より通路側の席のほうが好きだ",
    jpBlank: "窓側の席より(   )側の席のほうが好きだ",
    jpAnswer: "通路"
  },
  {
    wordNo: 906,
    word: "track",
    meaning: "足跡，小道",
    sentence: "keep (   ) of my schedule",
    jp: "スケジュール管理をする（スケジュールの経過を追う）",
    jpBlank: "スケジュール(   )をする（スケジュールの経過を追う）",
    jpAnswer: "管理"
  },
  {
    wordNo: 906,
    word: "track",
    meaning: "（鉄道の）線路，プラットホーム",
    sentence: "This train leaves from (   ) 5.",
    jp: "この電車は5番線から発車します。",
    jpBlank: "この電車は5番線から発車(   )。",
    jpAnswer: "します"
  },
  {
    wordNo: 906,
    word: "track",
    meaning: "追跡する",
    sentence: "(   ) the plane with radar",
    jp: "レーダーで飛行機を追跡する",
    jpBlank: "レーダーで飛行機を(   )",
    jpAnswer: "追跡する"
  },
  {
    wordNo: 907,
    word: "district",
    meaning: "地区",
    sentence: "an election (   )",
    jp: "選挙区",
    jpBlank: "(   )",
    jpAnswer: "選挙区"
  },
  {
    wordNo: 908,
    word: "facilities",
    meaning: "施設",
    sentence: "indoor sports (   )",
    jp: "室内スポーツ施設",
    jpBlank: "室内スポーツ(   )",
    jpAnswer: "施設"
  },
  {
    wordNo: 908,
    word: "facility",
    meaning: "能力，器用さ",
    sentence: "have a great (   ) for language",
    jp: "語学のすぐれた才能がある",
    jpBlank: "(   )た才能がある",
    jpAnswer: "語学のすぐれ"
  },
  {
    wordNo: 909,
    word: "height",
    meaning: "高さ",
    sentence: "line up in order of (   )",
    jp: "身長順に並ぶ",
    jpBlank: "(   )",
    jpAnswer: "身長順に並ぶ"
  },
  {
    wordNo: 909,
    word: "heights",
    meaning: "高い所",
    sentence: "I am scared of (   ).",
    jp: "私は高所恐怖症です。",
    jpBlank: "私は高所恐怖(   )。",
    jpAnswer: "症です"
  },
  {
    wordNo: 909,
    word: "height",
    meaning: "最盛期",
    sentence: "at the (   ) of the tourist season",
    jp: "観光シーズンの最盛期に",
    jpBlank: "観光シーズンの(   )に",
    jpAnswer: "最盛期"
  },
  {
    wordNo: 910,
    word: "distant",
    meaning: "遠い",
    sentence: "a (   ) [far] island",
    jp: "遠い島",
    jpBlank: "(   )島",
    jpAnswer: "遠い"
  },
  {
    wordNo: 911,
    word: "located",
    meaning: "（be 〜d）〜に位置している",
    sentence: "New Mexico is (   ) 2,240 meters above sea level.",
    jp: "ニューメキシコは海抜2,240メートルの位置にある。",
    jpBlank: "ニューメキシ(   )2,240メートルの位置にある。",
    jpAnswer: "コは海抜"
  },
  {
    wordNo: 911,
    word: "locate",
    meaning: "場所を見つける",
    sentence: "(   ) the restaurant on the map",
    jp: "地図でレストランの場所を見つける",
    jpBlank: "地図でレストランの(   )",
    jpAnswer: "場所を見つける"
  },
  {
    wordNo: 912,
    word: "occupy",
    meaning: "〜を占める",
    sentence: "(   ) two seats on the train",
    jp: "電車で2つの席を占有する",
    jpBlank: "電車で2つの席を占有(   )",
    jpAnswer: "する"
  }
],
913: [
  {
    wordNo: 913,
    word: "surrounded",
    meaning: "〜を取り囲む，包囲する",
    sentence: "a mansion (   ) by red brick walls",
    jp: "赤れんがの塀に囲まれたお屋敷",
    jpBlank: "赤れんがの塀に(   )お屋敷",
    jpAnswer: "囲まれた"
  },
  {
    wordNo: 914,
    word: "classical",
    meaning: "（音楽，バレエなどで）クラシックの",
    sentence: "(   ) music",
    jp: "クラシック音楽",
    jpBlank: "(   )音楽",
    jpAnswer: "クラシック"
  },
  {
    wordNo: 914,
    word: "classical",
    meaning: "古典的な",
    sentence: "(   ) literature",
    jp: "（ギリシャ，ローマの）古典文学",
    jpBlank: "（ギリシャ，ローマの）(   )文学",
    jpAnswer: "古典"
  },
  {
    wordNo: 915,
    word: "civilization",
    meaning: "文明",
    sentence: "an advanced (   )",
    jp: "高度な文明",
    jpBlank: "高度な(   )",
    jpAnswer: "文明"
  },
  {
    wordNo: 916,
    word: "heritage",
    meaning: "遺産",
    sentence: "the cultural (   ) of Japan",
    jp: "日本の文化遺産",
    jpBlank: "日本の文化(   )",
    jpAnswer: "遺産"
  },
  {
    wordNo: 917,
    word: "script",
    meaning: "台本",
    sentence: "a film (   )",
    jp: "映画の台本",
    jpBlank: "映画の(   )",
    jpAnswer: "台本"
  },
  {
    wordNo: 917,
    word: "script",
    meaning: "文字",
    sentence: "in Arabic (   )",
    jp: "アラビア文字で",
    jpBlank: "アラビア(   )で",
    jpAnswer: "文字"
  },
  {
    wordNo: 917,
    word: "scripts",
    meaning: "文字",
    sentence: "try to read his badly written (   )",
    jp: "彼の下手な文字を読もうとする",
    jpBlank: "彼の下手な(   )を読もうとする",
    jpAnswer: "文字"
  },
  {
    wordNo: 918,
    word: "tale",
    meaning: "話",
    sentence: "a Japanese folk (   )",
    jp: "日本の民話",
    jpBlank: "日本の民(   )",
    jpAnswer: "話"
  },
  {
    wordNo: 919,
    word: "literature",
    meaning: "文学",
    sentence: "the Nobel Prize in (   )",
    jp: "ノーベル文学賞",
    jpBlank: "ノーベル(   )賞",
    jpAnswer: "文学"
  },
  {
    wordNo: 919,
    word: "literature",
    meaning: "文献",
    sentence: "the medical (   )",
    jp: "医学に関わる文献",
    jpBlank: "医学に関わる(   )",
    jpAnswer: "文献"
  },
  {
    wordNo: 920,
    word: "tragedy",
    meaning: "悲劇",
    sentence: "9/11 was a terrible (   ).",
    jp: "9/11（同時多発テロ）は本当に悲劇だった。",
    jpBlank: "9/11（同時多発テロ）は本当に(   )だった。",
    jpAnswer: "悲劇"
  },
  {
    wordNo: 921,
    word: "poetry",
    meaning: "詩",
    sentence: "learn a lot of (   ) by heart",
    jp: "多くの詩を暗記する",
    jpBlank: "多くの(   )を暗記する",
    jpAnswer: "詩"
  },
  {
    wordNo: 921,
    word: "poem",
    meaning: "個々の詩",
    sentence: "learn a (   ) by heart",
    jp: "1つの詩を暗記する",
    jpBlank: "1つの詩を暗記(   )",
    jpAnswer: "する"
  },
  {
    wordNo: 922,
    word: "biography",
    meaning: "伝記",
    sentence: "a (   ) of Helen Keller",
    jp: "ヘレン・ケラーの伝記",
    jpBlank: "ヘレン・ケラーの(   )",
    jpAnswer: "伝記"
  },
  {
    wordNo: 923,
    word: "term",
    meaning: "言葉",
    sentence: "the (   ) \"digital native\"",
    jp: "「デジタルネイティブ」という言葉",
    jpBlank: "「デジタルネイティブ」という(   )",
    jpAnswer: "言葉"
  },
  {
    wordNo: 923,
    word: "term",
    meaning: "学期",
    sentence: "our autumn (   )",
    jp: "秋学期",
    jpBlank: "秋(   )",
    jpAnswer: "学期"
  },
  {
    wordNo: 923,
    word: "terms",
    meaning: "関係にある",
    sentence: "I am on good (   ) with her after our divorce.",
    jp: "離婚後も彼女と良好な関係にある。",
    jpBlank: "離婚後も彼女と良好な(   )。",
    jpAnswer: "関係にある"
  },
  {
    wordNo: 923,
    word: "terms",
    meaning: "契約などの条件",
    sentence: "I'll only take the job on my own (   ).",
    jp: "私の条件を受け入れていただけないなら，その仕事はやれません。",
    jpBlank: "私の(   )を受け入れていただけないなら，その仕事はやれません。",
    jpAnswer: "条件"
  },
  {
    wordNo: 924,
    word: "proverb",
    meaning: "ことわざ",
    sentence: "As the (   ) goes [says], time flies.",
    jp: "諺にもあるように，光陰矢の如しだ。",
    jpBlank: "(   )にもあるように，光陰矢の如しだ。",
    jpAnswer: "諺"
  },
  {
    wordNo: 925,
    word: "dialect",
    meaning: "方言",
    sentence: "speak in the Kansai (   )",
    jp: "関西弁で話す",
    jpBlank: "(   )",
    jpAnswer: "関西弁で話す"
  },
  {
    wordNo: 926,
    word: "fluent",
    meaning: "流暢な",
    sentence: "He speaks (   ) Spanish.",
    jp: "彼はスペイン語が流暢だ。",
    jpBlank: "彼はスペイン語が(   )。",
    jpAnswer: "流暢だ"
  },
  {
    wordNo: 927,
    word: "translate",
    meaning: "〜を翻訳する",
    sentence: "(   ) a sentence literally",
    jp: "文を直訳する（文字どおりに文を訳す）",
    jpBlank: "(   )（文字どおりに文を訳す）",
    jpAnswer: "文を直訳する"
  },
  {
    wordNo: 927,
    word: "translate",
    meaning: "（into 〜）（結果として）〜に変わる",
    sentence: "Anger can (   ) into violence.",
    jp: "怒りは暴力に変わり得る。",
    jpBlank: "怒りは暴力に(   )り得る。",
    jpAnswer: "変わ"
  },
  {
    wordNo: 928,
    word: "defined",
    meaning: "定義する",
    sentence: "Obesity is (   ) as a BMI of 30 or above.",
    jp: "肥満はBMI30以上と定義されている。",
    jpBlank: "肥満はBMI30以上と(   )。",
    jpAnswer: "定義されている"
  },
  {
    wordNo: 928,
    word: "define",
    meaning: "規定する",
    sentence: "(   ) our duties",
    jp: "私たちの任務を規定する",
    jpBlank: "私たちの任務を(   )",
    jpAnswer: "規定する"
  },
  {
    wordNo: 929,
    word: "interpret",
    meaning: "解釈する",
    sentence: "(   ) his silence as a refusal",
    jp: "彼の沈黙を拒絶と解釈する",
    jpBlank: "彼の沈黙を拒絶と(   )",
    jpAnswer: "解釈する"
  },
  {
    wordNo: 929,
    word: "interpret",
    meaning: "通訳する",
    sentence: "(   ) foreign languages",
    jp: "外国語を通訳する",
    jpBlank: "外国語を(   )",
    jpAnswer: "通訳する"
  },
  {
    wordNo: 929,
    word: "interpret",
    meaning: "通訳する",
    sentence: "I'll (   ) for you.",
    jp: "僕が君のために通訳をします。",
    jpBlank: "僕が君のために(   )をします。",
    jpAnswer: "通訳"
  },
  {
    wordNo: 930,
    word: "quote",
    meaning: "引用する",
    sentence: "(   ) a passage from the Bible",
    jp: "聖書の一節を引用する",
    jpBlank: "聖書の一節を(   )",
    jpAnswer: "引用する"
  }
],
930: [
  {
    wordNo: 930,
    word: "quote",
    meaning: "価格を提示する",
    sentence: "(   ) $100 for this table",
    jp: "このテーブルに100ドルの価格を提示する",
    jpBlank: "このテーブルに100ドルの(   )",
    jpAnswer: "価格を提示する"
  },
  {
    wordNo: 930,
    word: "quote",
    meaning: "引用",
    sentence: "a (   ) from a paper",
    jp: "論文からの引用",
    jpBlank: "論文からの(   )",
    jpAnswer: "引用"
  },
  {
    wordNo: 930,
    word: "quote",
    meaning: "提示価格",
    sentence: "the original (   )",
    jp: "最初の提示価格",
    jpBlank: "最初の(   )",
    jpAnswer: "提示価格"
  },
  {
    wordNo: 931,
    word: "literally",
    meaning: "文字どおりに",
    sentence: "The word bōnen-kai (   ) means \"a forget-the-year party.\"",
    jp: "「忘年会」は文字どおりには「年を忘れる会」を意味する。",
    jpBlank: "「忘年会」は(   )は「年を忘れる会」を意味する。",
    jpAnswer: "文字どおりに"
  },
  {
    wordNo: 932,
    word: "indicates",
    meaning: "示す",
    sentence: "Research (   ) that the medicine can be harmful to children.",
    jp: "研究はその薬が子どもに害があるかもしれないことを示している。",
    jpBlank: "研究はその薬が子どもに害があるかもしれないことを(   )。",
    jpAnswer: "示している"
  },
  {
    wordNo: 932,
    word: "indicate",
    meaning: "〜を指し示す",
    sentence: "(   ) a place on a map",
    jp: "地図上の場所を指す",
    jpBlank: "地図上の場所(   )",
    jpAnswer: "を指す"
  },
  {
    wordNo: 933,
    word: "reveal",
    meaning: "〜を明らかにする，暴露する",
    sentence: "(   ) a secret to her",
    jp: "彼女に秘密を漏らす",
    jpBlank: "彼女に秘密を(   )",
    jpAnswer: "漏らす"
  },
  {
    wordNo: 934,
    word: "announce",
    meaning: "発表する",
    sentence: "(   ) the results of the election",
    jp: "選挙の結果を発表する",
    jpBlank: "選挙の結果を(   )",
    jpAnswer: "発表する"
  },
  {
    wordNo: 935,
    word: "broadcast",
    meaning: "放送する",
    sentence: "The interview with him was (   ) live.",
    jp: "彼のインタビューは生放送された。",
    jpBlank: "彼のインタビューは生(   )。",
    jpAnswer: "放送された"
  },
  {
    wordNo: 935,
    word: "broadcast",
    meaning: "放送",
    sentence: "watch a live (   ) of a baseball game",
    jp: "野球の試合の生放送を見る",
    jpBlank: "野球の試合の生(   )を見る",
    jpAnswer: "放送"
  },
  {
    wordNo: 936,
    word: "prove",
    meaning: "証明する",
    sentence: "(   ) (that) it is false",
    jp: "それが偽物だと証明する",
    jpBlank: "それが偽物だと(   )",
    jpAnswer: "証明する"
  },
  {
    wordNo: 936,
    word: "proved",
    meaning: "（to be 〜）〜だと判明する",
    sentence: "The rumor (   ) (to be) true.",
    jp: "そのうわさは本当だとわかった。",
    jpBlank: "そのうわさは本当だとわか(   )。",
    jpAnswer: "った"
  },
  {
    wordNo: 937,
    word: "advertise",
    meaning: "宣伝する",
    sentence: "(   ) the concert",
    jp: "コンサートを宣伝する",
    jpBlank: "コンサートを(   )",
    jpAnswer: "宣伝する"
  },
  {
    wordNo: 938,
    word: "clarify",
    meaning: "〜を明らかにする",
    sentence: "Let me (   ) my point.",
    jp: "言いたいことを明確にします。",
    jpBlank: "(   )を明確にします。",
    jpAnswer: "言いたいこと"
  },
  {
    wordNo: 939,
    word: "seek",
    meaning: "求める",
    sentence: "(   ) specialist advice",
    jp: "専門家の意見を求める",
    jpBlank: "専門家の意見を(   )",
    jpAnswer: "求める"
  },
  {
    wordNo: 939,
    word: "seek",
    meaning: "しようと努める",
    sentence: "(   ) to achieve a goal",
    jp: "目的を達成しようと努める",
    jpBlank: "目的を達成(   )",
    jpAnswer: "しようと努める"
  },
  {
    wordNo: 940,
    word: "entertain",
    meaning: "楽しませる",
    sentence: "(   ) an audience",
    jp: "観客を楽しませる",
    jpBlank: "観客を(   )",
    jpAnswer: "楽しませる"
  },
  {
    wordNo: 940,
    word: "entertain",
    meaning: "もてなす",
    sentence: "(   ) them with Italian cuisine",
    jp: "イタリア料理で彼らをもてなす",
    jpBlank: "イタリア料理で彼らを(   )",
    jpAnswer: "もてなす"
  },
  {
    wordNo: 941,
    word: "amused",
    meaning: "を楽しませる",
    sentence: "The clown (   ) us all.",
    jp: "そのピエロは私たちみんなを楽しませた。",
    jpBlank: "そのピエロは私たちみんな(   )。",
    jpAnswer: "を楽しませた"
  },
  {
    wordNo: 942,
    word: "attracted",
    meaning: "引きつける",
    sentence: "The pop star's marriage (   ) media attention.",
    jp: "人気スターの結婚はマスコミの関心を引きつけた。",
    jpBlank: "人気スターの結婚はマスコミの関心を(   )。",
    jpAnswer: "引きつけた"
  },
  {
    wordNo: 943,
    word: "fascinated",
    meaning: "魅了する",
    sentence: "I was (   ) by the Sagrada Familia.",
    jp: "サグラダ・ファミリアに魅了された。",
    jpBlank: "サグラダ・ファミリアに(   )。",
    jpAnswer: "魅了された"
  },
  {
    wordNo: 944,
    word: "absorbed",
    meaning: "（be 〜ed in 〜）〜に没頭する",
    sentence: "I was (   ) in a book.",
    jp: "私は本に夢中になっていた。",
    jpBlank: "私は本に(   )。",
    jpAnswer: "夢中になっていた"
  },
  {
    wordNo: 944,
    word: "absorb",
    meaning: "吸収する",
    sentence: "(   ) water",
    jp: "水を吸収する",
    jpBlank: "水を(   )",
    jpAnswer: "吸収する"
  },
  {
    wordNo: 945,
    word: "fond",
    meaning: "好きだ",
    sentence: "I am very (   ) of ramen.",
    jp: "私はラーメンが大好きだ。",
    jpBlank: "私はラーメンが大(   )。",
    jpAnswer: "好きだ"
  },
  {
    wordNo: 945,
    word: "fond",
    meaning: "懐かしい",
    sentence: "bring back (   ) memories",
    jp: "懐かしい思い出をよみがえらせる",
    jpBlank: "(   )思い出をよみがえらせる",
    jpAnswer: "懐かしい"
  },
  {
    wordNo: 946,
    word: "scared",
    meaning: "〜を怯えさせる",
    sentence: "Oh! You (   ) me!",
    jp: "もう，びっくりしたじゃない（あなたは私を怯えさせた）。",
    jpBlank: "(   )，びっくりしたじゃない（あなたは私を怯えさせた）。",
    jpAnswer: "もう"
  },
  {
    wordNo: 947,
    word: "alarmed",
    meaning: "〜をぎょっとさせる",
    sentence: "I was (   ) to hear a man shout.",
    jp: "男が叫ぶのを聞いて，ぎょっとした。",
    jpBlank: "男が叫ぶのを(   )，ぎょっとした。",
    jpAnswer: "聞いて"
  },
  {
    wordNo: 947,
    word: "alarm",
    meaning: "恐怖",
    sentence: "cry out in (   )",
    jp: "恐怖を感じて叫ぶ",
    jpBlank: "(   )を感じて叫ぶ",
    jpAnswer: "恐怖"
  },
  {
    wordNo: 948,
    word: "amazed",
    meaning: "驚かせる",
    sentence: "Sam (   ) me with his cooking skills.",
    jp: "サムはその料理の腕で私を驚かせた。",
    jpBlank: "サムはその料理の腕で私を(   )。",
    jpAnswer: "驚かせた"
  },
  {
    wordNo: 949,
    word: "irritates",
    meaning: "いらいらさせる",
    sentence: "Her habit of biting her nails (   ) me.",
    jp: "彼女の爪を噛む癖は私をいらいらさせる。",
    jpBlank: "彼女の爪を噛む癖は私を(   )。",
    jpAnswer: "いらいらさせる"
  }
],
950: [
  {
    wordNo: 950,
    word: "upset",
    meaning: "動揺させる",
    sentence: "The news (   ) her.",
    jp: "その知らせは彼女を動揺させた。",
    jpBlank: "その知らせは彼女を(   )。",
    jpAnswer: "動揺させた"
  },
  {
    wordNo: 950,
    word: "upset",
    meaning: "乱す",
    sentence: "(   ) the environmental balance",
    jp: "環境のバランスを乱す",
    jpBlank: "環境のバランスを(   )",
    jpAnswer: "乱す"
  },
  {
    wordNo: 950,
    word: "upset",
    meaning: "当惑した，動揺した",
    sentence: "be (   ) about a friend's death",
    jp: "友だちの死に動揺する",
    jpBlank: "友だちの死に(   )",
    jpAnswer: "動揺する"
  },
  {
    wordNo: 951,
    word: "puzzles",
    meaning: "〜を当惑させる",
    sentence: "What (   ) me is why she can't understand me.",
    jp: "私を当惑させるのは，なぜ彼女が私の言うことが理解できないかだ。",
    jpBlank: "私を(   )のは，なぜ彼女が私の言うことが理解できないかだ。",
    jpAnswer: "当惑させる"
  },
  {
    wordNo: 951,
    word: "puzzle",
    meaning: "パズル",
    sentence: "a 2,000-piece jigsaw (   )",
    jp: "2,000ピースのジグソーパズル",
    jpBlank: "2,000ピースのジグソー(   )",
    jpAnswer: "パズル"
  },
  {
    wordNo: 952,
    word: "confused",
    meaning: "困惑させる",
    sentence: "His reply (   ) me.",
    jp: "彼の返答は私を困惑させた。",
    jpBlank: "彼の返答は私を(   )。",
    jpAnswer: "困惑させた"
  },
  {
    wordNo: 952,
    word: "confuse",
    meaning: "混同する",
    sentence: "(   ) Nancy with her twin sister",
    jp: "ナンシーを双子の姉妹と混同する",
    jpBlank: "ナンシーを双子の姉妹と(   )",
    jpAnswer: "混同する"
  },
  {
    wordNo: 953,
    word: "bored",
    meaning: "〜をうんざりさせる，退屈させる",
    sentence: "I was (   ) with his long speech.",
    jp: "彼の長い話にうんざりした。",
    jpBlank: "(   )うんざりした。",
    jpAnswer: "彼の長い話に"
  },
  {
    wordNo: 954,
    word: "frustrated",
    meaning: "〜を欲求不満にさせる",
    sentence: "I felt (   ) because I could not express myself well.",
    jp: "うまく表現できなくてもどかしい思いをした。",
    jpBlank: "うまく表現できなくて(   )思いをした。",
    jpAnswer: "もどかしい"
  },
  {
    wordNo: 954,
    word: "frustrated",
    meaning: "（計画などを）挫折させる",
    sentence: "His plan was (   ) by a lack of money.",
    jp: "彼の計画はお金がなかったため頓挫した。",
    jpBlank: "彼の計画はお金がなかったため(   )した。",
    jpAnswer: "頓挫"
  },
  {
    wordNo: 955,
    word: "disappointed",
    meaning: "〜を失望させる",
    sentence: "I was (   ) with the soccer game.",
    jp: "サッカーの試合にがっかりした。",
    jpBlank: "サッカーの試合に(   )した。",
    jpAnswer: "がっかり"
  },
  {
    wordNo: 956,
    word: "embarrassed",
    meaning: "〜に恥ずかしい思いをさせる，困惑させる",
    sentence: "I was (   ) about using the wrong fork at dinner.",
    jp: "夕食時，フォークを使い間違えて恥ずかしかった。",
    jpBlank: "(   )，フォークを使い間違えて恥ずかしかった。",
    jpAnswer: "夕食時"
  },
  {
    wordNo: 957,
    word: "ashamed",
    meaning: "恥ずかしい",
    sentence: "I'm (   ) of hurting her feelings.",
    jp: "彼女の気持ちを傷つけたことを恥じている。",
    jpBlank: "(   )を傷つけたことを恥じている。",
    jpAnswer: "彼女の気持ち"
  },
  {
    wordNo: 958,
    word: "uneasy",
    meaning: "不安な",
    sentence: "feel (   ) about living alone",
    jp: "ひとり暮らしは不安だ",
    jpBlank: "ひとり暮らしは(   )",
    jpAnswer: "不安だ"
  },
  {
    wordNo: 959,
    word: "hesitate",
    meaning: "ためらう",
    sentence: "Please do not (   ) to contact me if you have any questions.",
    jp: "質問があればどうぞご遠慮なく（連絡するのをためらわないで）ご連絡ください。",
    jpBlank: "質問があればどうぞご遠慮なく（連絡するのをためらわないで）ご連絡く(   )。",
    jpAnswer: "ださい"
  },
  {
    wordNo: 960,
    word: "reluctant",
    meaning: "気が進まない",
    sentence: "I was (   ) to go with him.",
    jp: "彼と一緒に行くのは気が進まなかった。",
    jpBlank: "彼と一緒に行くのは(   )。",
    jpAnswer: "気が進まなかった"
  },
  {
    wordNo: 961,
    word: "trembling",
    meaning: "震える",
    sentence: "The little girl was (   ) with fear.",
    jp: "その少女は恐怖で震えていた。",
    jpBlank: "その少女は恐怖で(   )。",
    jpAnswer: "震えていた"
  },
  {
    wordNo: 962,
    word: "boast",
    meaning: "自慢する",
    sentence: "(   ) about how clever my son is",
    jp: "私の息子がどれほど賢いかを自慢する",
    jpBlank: "私の息子がどれほど賢いかを(   )",
    jpAnswer: "自慢する"
  },
  {
    wordNo: 962,
    word: "boasts",
    meaning: "（場所や組織が）〜を誇りにしている",
    sentence: "Our school (   ) a long history of 110 years.",
    jp: "我が校は110年という長い歴史を誇っている。",
    jpBlank: "我が校は110年という長い歴史を誇って(   )。",
    jpAnswer: "いる"
  },
  {
    wordNo: 963,
    word: "jealous",
    meaning: "（of 〜）（〜に）嫉妬した",
    sentence: "be (   ) of his promotion",
    jp: "彼の昇進に嫉妬している。",
    jpBlank: "彼の昇進に嫉(   )。",
    jpAnswer: "妬している"
  },
  {
    wordNo: 964,
    word: "envy",
    meaning: "〜をうらやましく思う",
    sentence: "(   ) him for his wealth",
    jp: "財産のことで彼を羨ましく思う",
    jpBlank: "財産のことで彼を羨ましく(   )",
    jpAnswer: "思う"
  },
  {
    wordNo: 964,
    word: "envy",
    meaning: "羨望",
    sentence: "feel (   ) at her success",
    jp: "彼女の成功を羨む（羨望を感じる）",
    jpBlank: "彼女の成功を(   )（羨望を感じる）",
    jpAnswer: "羨む"
  },
  {
    wordNo: 965,
    word: "yell",
    meaning: "叫ぶ",
    sentence: "(   ) at the children to be quiet",
    jp: "子どもたちに静かにさせようと叫ぶ（大声で言う）",
    jpBlank: "子どもたちに静かにさせようと(   )（大声で言う）",
    jpAnswer: "叫ぶ"
  },
  {
    wordNo: 965,
    word: "yell",
    meaning: "叫び，わめき声",
    sentence: "let out a (   ) of delight",
    jp: "喜びの叫びをあげる",
    jpBlank: "喜びの(   )をあげる",
    jpAnswer: "叫び"
  },
  {
    wordNo: 966,
    word: "respect",
    meaning: "を尊敬する",
    sentence: "(   ) Gandhi",
    jp: "ガンジーを尊敬する",
    jpBlank: "ガンジー(   )",
    jpAnswer: "を尊敬する"
  },
  {
    wordNo: 966,
    word: "respect",
    meaning: "を尊重する",
    sentence: "(   ) his judgement",
    jp: "彼の判断を尊重する",
    jpBlank: "彼の判断(   )",
    jpAnswer: "を尊重する"
  },
  {
    wordNo: 966,
    word: "respect",
    meaning: "敬意",
    sentence: "a deep (   ) for the aged",
    jp: "老人への深い敬意",
    jpBlank: "老人への深い(   )",
    jpAnswer: "敬意"
  },
  {
    wordNo: 966,
    word: "respect",
    meaning: "点で",
    sentence: "differ in this (   )",
    jp: "この点で異なる",
    jpBlank: "この(   )異なる",
    jpAnswer: "点で"
  },
  {
    wordNo: 967,
    word: "despair",
    meaning: "絶望",
    sentence: "a deep sense of (   )",
    jp: "深い絶望感",
    jpBlank: "深い(   )感",
    jpAnswer: "絶望"
  },
  {
    wordNo: 968,
    word: "emotions",
    meaning: "感情",
    sentence: "show my (   )",
    jp: "感情を表に出す",
    jpBlank: "(   )を表に出す",
    jpAnswer: "感情"
  }
],
969: [
  {
    wordNo: 969,
    word: "sympathy",
    meaning: "同情",
    sentence: "have deep (   ) for the victims",
    jp: "犠牲者たちに本当に同情する",
    jpBlank: "犠牲者たちに本当に(   )する",
    jpAnswer: "同情"
  },
  {
    wordNo: 969,
    word: "sympathy",
    meaning: "共感",
    sentence: "be in (   ) with his opinion",
    jp: "彼の考えに共感する",
    jpBlank: "彼の考えに(   )する",
    jpAnswer: "共感"
  },
  {
    wordNo: 970,
    word: "shame",
    meaning: "残念なこと",
    sentence: "It is a (   ) that you didn't see that movie.",
    jp: "あなたがその映画を見ていないのは残念です。",
    jpBlank: "あなたがその映画を見ていないのは残念(   )。",
    jpAnswer: "です"
  },
  {
    wordNo: 970,
    word: "shame",
    meaning: "恥",
    sentence: "To my (   ), I lied to him.",
    jp: "恥ずかしながら，私は彼にうそをついた。",
    jpBlank: "(   )ずかしながら，私は彼にうそをついた。",
    jpAnswer: "恥"
  },
  {
    wordNo: 971,
    word: "confidence",
    meaning: "自信",
    sentence: "boost my (   )",
    jp: "（私の）自信を高める",
    jpBlank: "（私の）(   )を高める",
    jpAnswer: "自信"
  },
  {
    wordNo: 971,
    word: "confidence",
    meaning: "信頼",
    sentence: "I have great (   ) in my staff.",
    jp: "私は職員を全面的に信頼している。",
    jpBlank: "私は職員を全面的に(   )している。",
    jpAnswer: "信頼"
  },
  {
    wordNo: 972,
    word: "courage",
    meaning: "勇気",
    sentence: "have the (   ) to say no",
    jp: "断る勇気を持つ",
    jpBlank: "断る(   )を持つ",
    jpAnswer: "勇気"
  },
  {
    wordNo: 973,
    word: "passion",
    meaning: "情熱",
    sentence: "have a (   ) for music",
    jp: "音楽への情熱を持っている",
    jpBlank: "音楽への(   )を持っている",
    jpAnswer: "情熱"
  },
  {
    wordNo: 974,
    word: "sorrows",
    meaning: "悲しみ",
    sentence: "experience the joys and (   ) of life",
    jp: "人生の苦楽を経験する",
    jpBlank: "人生の(   )を経験する",
    jpAnswer: "苦楽"
  },
  {
    wordNo: 975,
    word: "ignore",
    meaning: "無視する",
    sentence: "completely (   ) him",
    jp: "完全に彼を無視する",
    jpBlank: "完全に彼を(   )",
    jpAnswer: "無視する"
  },
  {
    wordNo: 976,
    word: "offended",
    meaning: "を怒らせる",
    sentence: "His jokes (   ) Irish people.",
    jp: "彼のジョークはアイルランドの人たちを怒らせた。",
    jpBlank: "彼のジョークはアイルランドの人たち(   )。",
    jpAnswer: "を怒らせた"
  },
  {
    wordNo: 977,
    word: "depressed",
    meaning: "〜を憂うつにさせる，落ち込ませる",
    sentence: "The rainy weather (   ) me.",
    jp: "雨ですっかり気がめいってしまった（私を落ち込ませた）。",
    jpBlank: "雨ですっかり気がめいって(   )（私を落ち込ませた）。",
    jpAnswer: "しまった"
  },
  {
    wordNo: 978,
    word: "owe",
    meaning: "おかげだ",
    sentence: "I (   ) my success to him.",
    jp: "私の成功は彼のおかげだ。",
    jpBlank: "私の成功は彼の(   )。",
    jpAnswer: "おかげだ"
  },
  {
    wordNo: 978,
    word: "owe",
    meaning: "借りている",
    sentence: "I (   ) 2,000 yen to him.",
    jp: "彼に2000円を借りている。",
    jpBlank: "彼に2000円を(   )。",
    jpAnswer: "借りている"
  },
  {
    wordNo: 978,
    word: "owe",
    meaning: "借りている",
    sentence: "I (   ) him 2,000 yen.",
    jp: "彼に2000円を借りている。",
    jpBlank: "彼に2000円を(   )。",
    jpAnswer: "借りている"
  },
  {
    wordNo: 979,
    word: "fear",
    meaning: "恐怖",
    sentence: "overcome my (   ) of snakes",
    jp: "ヘビに対する恐怖を克服する",
    jpBlank: "ヘビに対する(   )を克服する",
    jpAnswer: "恐怖"
  },
  {
    wordNo: 979,
    word: "fear",
    meaning: "恐れる",
    sentence: "(   ) that we may not receive a pension",
    jp: "年金をもらえないかもしれないと恐れる",
    jpBlank: "年金をもらえないかもしれないと(   )",
    jpAnswer: "恐れる"
  },
  {
    wordNo: 979,
    word: "fear",
    meaning: "心配する",
    sentence: "(   ) that it will rain tomorrow",
    jp: "明日雨が降らないかを心配する",
    jpBlank: "明日雨が降らないかを(   )",
    jpAnswer: "心配する"
  },
  {
    wordNo: 980,
    word: "method",
    meaning: "方法",
    sentence: "a (   ) for reducing stress",
    jp: "ストレスを減らすやり方",
    jpBlank: "ストレスを減(   )",
    jpAnswer: "らすやり方"
  },
  {
    wordNo: 981,
    word: "media",
    meaning: "メディア",
    sentence: "receive a great deal of (   ) attention",
    jp: "メディアにとても注目される",
    jpBlank: "(   )にとても注目される",
    jpAnswer: "メディア"
  },
  {
    wordNo: 981,
    word: "medium",
    meaning: "中間の",
    sentence: "What size shirt do you wear — small, (   ), or large?",
    jp: "あなたのシャツのサイズは，小，中，大のどれですか。",
    jpBlank: "(   )ツのサイズは，小，中，大のどれですか。",
    jpAnswer: "あなたのシャ"
  },
  {
    wordNo: 982,
    word: "means",
    meaning: "手段",
    sentence: "a (   ) of communication",
    jp: "意思疎通の手段",
    jpBlank: "意思疎通の(   )",
    jpAnswer: "手段"
  },
  {
    wordNo: 982,
    word: "means",
    meaning: "収入",
    sentence: "live beyond my (   )",
    jp: "収入以上の暮らしをする",
    jpBlank: "(   )以上の暮らしをする",
    jpAnswer: "収入"
  },
  {
    wordNo: 983,
    word: "extent",
    meaning: "程度",
    sentence: "You are correct to some (   ).",
    jp: "君はある程度正しい。",
    jpBlank: "君はある(   )正しい。",
    jpAnswer: "程度"
  },
  {
    wordNo: 984,
    word: "extremely",
    meaning: "極度に，非常に",
    sentence: "It's (   ) hot outside.",
    jp: "外はひどく暑い。",
    jpBlank: "(   )い。",
    jpAnswer: "外はひどく暑"
  },
  {
    wordNo: 985,
    word: "total",
    meaning: "全体の",
    sentence: "the (   ) cost",
    jp: "総費用",
    jpBlank: "(   )",
    jpAnswer: "総費用"
  },
  {
    wordNo: 985,
    word: "total",
    meaning: "まったったくの",
    sentence: "a (   ) stranger",
    jp: "赤の（まったくの）他人",
    jpBlank: "赤の（(   )）他人",
    jpAnswer: "まったくの"
  },
  {
    wordNo: 985,
    word: "total",
    meaning: "合計",
    sentence: "The (   ) comes to 50 dollars.",
    jp: "合計50ドルです。",
    jpBlank: "(   )50ドルです。",
    jpAnswer: "合計"
  },
  {
    wordNo: 986,
    word: "largely",
    meaning: "大部分は",
    sentence: "Our customers are (   ) women.",
    jp: "私たちのお客様は大部分が女性だ。",
    jpBlank: "私たちのお客様は大部分が(   )。",
    jpAnswer: "女性だ"
  },
  {
    wordNo: 986,
    word: "largely",
    meaning: "主に",
    sentence: "(   ) because of its beauty",
    jp: "主にその美しさのために",
    jpBlank: "(   )その美しさのために",
    jpAnswer: "主に"
  },
  {
    wordNo: 987,
    word: "moderate",
    meaning: "適度な",
    sentence: "get (   ) exercise",
    jp: "適度な運動をする",
    jpBlank: "(   )運動をする",
    jpAnswer: "適度な"
  }
],
988: [
  {
    wordNo: 988,
    word: "somewhat",
    meaning: "いくぶん",
    sentence: "feel (   ) sad",
    jp: "いくぶん悲しい気分だ",
    jpBlank: "(   )悲しい気分だ",
    jpAnswer: "いくぶん"
  },
  {
    wordNo: 989,
    word: "subtle",
    meaning: "かすかな",
    sentence: "a (   ) difference in meaning",
    jp: "かすかな意味の違い",
    jpBlank: "(   )意味の違い",
    jpAnswer: "かすかな"
  },
  {
    wordNo: 990,
    word: "possibly",
    meaning: "ひょっとすると",
    sentence: "It will take two weeks, (   ) longer.",
    jp: "2週間，ひょっとしたらそれ以上かかるかもしれない。",
    jpBlank: "2(   )，ひょっとしたらそれ以上かかるかもしれない。",
    jpAnswer: "週間"
  },
  {
    wordNo: 990,
    word: "possibly",
    meaning: "どうしても",
    sentence: "I cannot (   ) solve this problem.",
    jp: "この問題はどうしても解けない。",
    jpBlank: "この問題は(   )解けない。",
    jpAnswer: "どうしても"
  },
  {
    wordNo: 991,
    word: "eventually",
    meaning: "最終的に",
    sentence: "After changing jobs many times, I (   ) found a job in a bank.",
    jp: "何度も転職を繰り返した後，最終的に，銀行に就職しました。",
    jpBlank: "何度も転職を繰り返した後，(   )，銀行に就職しました。",
    jpAnswer: "最終的に"
  },
  {
    wordNo: 992,
    word: "necessarily",
    meaning: "必ずしも",
    sentence: "Rich people are not (   ) happy.",
    jp: "金持ちが必ずしも幸せとは限らない。",
    jpBlank: "金持ちが(   )幸せとは限らない。",
    jpAnswer: "必ずしも"
  },
  {
    wordNo: 993,
    word: "frankly",
    meaning: "率率に",
    sentence: "talk (   ) with a friend",
    jp: "友だちと率直に話そう",
    jpBlank: "友だちと率直(   )",
    jpAnswer: "に話そう"
  },
  {
    wordNo: 994,
    word: "Ironically",
    meaning: "皮肉なことに",
    sentence: "(   ), my car was stolen right in front of the police station.",
    jp: "皮肉なことに，私の車は警察署の真ん前で盗まれた。",
    jpBlank: "(   )，私の車は警察署の真ん前で盗まれた。",
    jpAnswer: "皮肉なことに"
  },
  {
    wordNo: 995,
    word: "Moreover",
    meaning: "そのうえ，さらに",
    sentence: "Smoking is bad for you. (   ), it costs a lot.",
    jp: "喫煙は体に悪い。そのうえお金がかかる。",
    jpBlank: "喫煙は体に悪い。(   )お金がかかる。",
    jpAnswer: "そのうえ"
  },
  {
    wordNo: 996,
    word: "otherwise",
    meaning: "さもなければ",
    sentence: "Hurry up; (   ) you'll be late.",
    jp: "急げ！さもないと遅れるぞ。",
    jpBlank: "(   )！さもないと遅れるぞ。",
    jpAnswer: "急げ"
  },
  {
    wordNo: 996,
    word: "otherwise",
    meaning: "ほかの点では",
    sentence: "This room is small but (   ) perfect.",
    jp: "この部屋は狭いが，ほかの点では申し分ない。",
    jpBlank: "この部屋は狭いが，(   )申し分ない。",
    jpAnswer: "ほかの点では"
  },
  {
    wordNo: 996,
    word: "otherwise",
    meaning: "違うと思うように",
    sentence: "They say that the movie is wonderful, but I think (   ).",
    jp: "その映画はすばらしいと言うが，私は違うと思う（違うように考える）。",
    jpBlank: "その映画はすばらしいと言(   )，私は違うと思う（違うように考える）。",
    jpAnswer: "うが"
  },
  {
    wordNo: 997,
    word: "regardless",
    meaning: "とは無関係に",
    sentence: "(   ) of gender, race, or nationality",
    jp: "性別，民族，国籍とは無関係に",
    jpBlank: "性別，民族，国籍(   )",
    jpAnswer: "とは無関係に"
  },
  {
    wordNo: 998,
    word: "worth",
    meaning: "価値がある",
    sentence: "This ring is (   ) over two million dollars.",
    jp: "この指輪は200万ドル以上の価値がある。",
    jpBlank: "この指輪は200万ドル以上の(   )。",
    jpAnswer: "価値がある"
  },
  {
    wordNo: 998,
    word: "worth",
    meaning: "価値がある",
    sentence: "The film is (   ) seeing.",
    jp: "その映画は見る価値がある。",
    jpBlank: "その映画は見る(   )。",
    jpAnswer: "価値がある"
  },
  {
    wordNo: 998,
    word: "worth",
    meaning: "価値，（〜相当）",
    sentence: "$100,000 (   ) of damage",
    jp: "10万ドル相当の被害",
    jpBlank: "10万ドル(   )の被害",
    jpAnswer: "相当"
  },
  {
    wordNo: 999,
    word: "according to",
    meaning: "（調査，人の話など）によれば",
    sentence: "(   ) a public poll",
    jp: "世論調査によると",
    jpBlank: "世論調査によ(   )",
    jpAnswer: "ると"
  },
  {
    wordNo: 999,
    word: "according to",
    meaning: "（調査，人の話など）によれば",
    sentence: "Charges vary (   ) size.",
    jp: "料金は大きさによって変わります。",
    jpBlank: "料金は大きさによって変わ(   )。",
    jpAnswer: "ります"
  },
  {
    wordNo: 1000,
    word: "despite",
    meaning: "もかかわらず",
    sentence: "The soccer match was held, (   ) the heavy rain.",
    jp: "大雨にもかかわらず，そのサッカーの試合が行われた。",
    jpBlank: "大雨に(   )，そのサッカーの試合が行われた。",
    jpAnswer: "もかかわらず"
  }
],
1001: [
  {
    wordNo: 1001,
    word: "propose",
    meaning: "提案する",
    sentence: "(   ) a new program",
    jp: "新しい計画を提案する",
    jpBlank: "新しい計画を(   )",
    jpAnswer: "提案する"
  },
  {
    wordNo: 1001,
    word: "propose",
    meaning: "（〜に）結婚を申し込む",
    sentence: "get down on my knee to (   ) to her",
    jp: "片膝ついて彼女にプロポーズする",
    jpBlank: "片膝ついて彼女に(   )",
    jpAnswer: "プロポーズする"
  },
  {
    wordNo: 1002,
    word: "dismiss",
    meaning: "を退ける",
    sentence: "(   ) his proposal as unrealistic",
    jp: "非現実的だとして彼の提案を退ける",
    jpBlank: "非現実的だとして彼の提案(   )",
    jpAnswer: "を退ける"
  },
  {
    wordNo: 1002,
    word: "dismiss",
    meaning: "解雇する",
    sentence: "(   ) the employees",
    jp: "従業員を解雇する",
    jpBlank: "従業員を(   )",
    jpAnswer: "解雇する"
  },
  {
    wordNo: 1003,
    word: "bless",
    meaning: "～を祝福する",
    sentence: "(God) (   ) you!",
    jp: "お大事に（神があなたを祝福しますように）。",
    jpBlank: "お大事に（神があなたを(   )ますように）。",
    jpAnswer: "祝福し"
  },
  {
    wordNo: 1004,
    word: "glory",
    meaning: "栄光",
    sentence: "his (   ) days as a college basketball star",
    jp: "大学バスケットボールのスター選手としての彼の栄光の日々",
    jpBlank: "大学バスケットボールのスター選手としての彼の(   )の日々",
    jpAnswer: "栄光"
  },
  {
    wordNo: 1005,
    word: "compliments",
    meaning: "褒め言葉",
    sentence: "(   ) on his shoes",
    jp: "彼の靴への褒め言葉",
    jpBlank: "彼の靴への(   )",
    jpAnswer: "褒め言葉"
  },
  {
    wordNo: 1005,
    word: "compliment",
    meaning: "褒める",
    sentence: "(   ) her on her new hairstyle",
    jp: "新しい髪型について彼女を褒める",
    jpBlank: "新しい髪型について彼女を(   )",
    jpAnswer: "褒める"
  },
  {
    wordNo: 1006,
    word: "feast",
    meaning: "宴会",
    sentence: "the wedding (   )",
    jp: "結婚式の宴会",
    jpBlank: "結婚式の(   )",
    jpAnswer: "宴会"
  },
  {
    wordNo: 1006,
    word: "feast",
    meaning: "とても楽しいこと，喜ばせるもの",
    sentence: "This movie festival is a (   ) for cinema-goers.",
    jp: "この映画祭は映画好きにはたまらない。",
    jpBlank: "この映画祭は映画好きには(   )。",
    jpAnswer: "たまらない"
  },
  {
    wordNo: 1007,
    word: "declared",
    meaning: "～を宣言する",
    sentence: "He (   ) that he was innocent.",
    jp: "彼は無実だとはっきりと述べた。",
    jpBlank: "彼は無実だとはっきりと(   )。",
    jpAnswer: "述べた"
  },
  {
    wordNo: 1007,
    word: "declare",
    meaning: "申告する",
    sentence: "Do you have anything to (   )?",
    jp: "申告するものはありますか？",
    jpBlank: "(   )するものはありますか？",
    jpAnswer: "申告"
  },
  {
    wordNo: 1008,
    word: "highlight",
    meaning: "強調する",
    sentence: "(   ) the issue of global warming",
    jp: "地球温暖化の問題を強調する",
    jpBlank: "地球温暖化の問題を(   )",
    jpAnswer: "強調する"
  },
  {
    wordNo: 1008,
    word: "highlight",
    meaning: "見所",
    sentence: "the (   ) of the show",
    jp: "そのショーの見所",
    jpBlank: "そのショーの(   )",
    jpAnswer: "見所"
  },
  {
    wordNo: 1009,
    word: "implied",
    meaning: "ほのめかす",
    sentence: "Alex (   ) that he would resign.",
    jp: "アレックスは辞意をほのめかした。",
    jpBlank: "アレックスは辞意を(   )。",
    jpAnswer: "ほのめかした"
  },
  {
    wordNo: 1010,
    word: "recite",
    meaning: "暗誦する",
    sentence: "(   ) a poem",
    jp: "詩を暗誦する",
    jpBlank: "詩を(   )",
    jpAnswer: "暗誦する"
  },
  {
    wordNo: 1011,
    word: "radiation",
    meaning: "放射線",
    sentence: "The workers were exposed to (   ).",
    jp: "その労働者たちは被ばくした（放射線にさらされた）。",
    jpBlank: "その労働者たちは被ばくした（(   )にさらされた）。",
    jpAnswer: "放射線"
  },
  {
    wordNo: 1012,
    word: "rays",
    meaning: "光線",
    sentence: "the sun's (   )",
    jp: "太陽光線",
    jpBlank: "太陽(   )",
    jpAnswer: "光線"
  },
  {
    wordNo: 1012,
    word: "ray",
    meaning: "わずかな",
    sentence: "a (   ) of hope",
    jp: "一縷の望み",
    jpBlank: "一縷の(   )",
    jpAnswer: "望み"
  },
  {
    wordNo: 1013,
    word: "laboratory",
    meaning: "研究所，実験室",
    sentence: "(   ) experiments",
    jp: "研究室での実験",
    jpBlank: "(   )での実験",
    jpAnswer: "研究室"
  },
  {
    wordNo: 1014,
    word: "oxygen",
    meaning: "酸素",
    sentence: "Water is made up of (   ) and hydrogen.",
    jp: "水は酸素と水素からできている。",
    jpBlank: "水は(   )と水素からできている。",
    jpAnswer: "酸素"
  },
  {
    wordNo: 1015,
    word: "molecule",
    meaning: "分子",
    sentence: "a water (   )",
    jp: "水分子",
    jpBlank: "水(   )",
    jpAnswer: "分子"
  },
  {
    wordNo: 1016,
    word: "compound",
    meaning: "化合物",
    sentence: "a chemical (   )",
    jp: "化合物",
    jpBlank: "(   )",
    jpAnswer: "化合物"
  },
  {
    wordNo: 1016,
    word: "compound",
    meaning: "複合的な",
    sentence: "\"Duty-free\" is a (   ) word.",
    jp: "「免税の」は複合語だ。",
    jpBlank: "「免税の」は(   )語だ。",
    jpAnswer: "複合"
  },
  {
    wordNo: 1017,
    word: "tissue",
    meaning: "組織",
    sentence: "nerve (   )",
    jp: "神経組織",
    jpBlank: "神経(   )",
    jpAnswer: "組織"
  },
  {
    wordNo: 1017,
    word: "tissue",
    meaning: "ティッシュペーパー",
    sentence: "take a (   )",
    jp: "ティッシュペーパーを取る",
    jpBlank: "(   )を取る",
    jpAnswer: "ティッシュペーパー"
  },
  {
    wordNo: 1018,
    word: "cells",
    meaning: "細胞",
    sentence: "remove the cancerous (   )",
    jp: "がん細胞を除去する",
    jpBlank: "がん(   )を除去する",
    jpAnswer: "細胞"
  },
  {
    wordNo: 1018,
    word: "cell",
    meaning: "電池",
    sentence: "a fuel (   )",
    jp: "燃料電池",
    jpBlank: "燃料(   )",
    jpAnswer: "電池"
  },
  {
    wordNo: 1018,
    word: "cell",
    meaning: "小個室",
    sentence: "spend a week in a (   )",
    jp: "独房で1週間過ごす",
    jpBlank: "(   )で1週間過ごす",
    jpAnswer: "独房"
  },
  {
    wordNo: 1019,
    word: "gene",
    meaning: "遺伝子",
    sentence: "the (   ) for black hair",
    jp: "黒い髪の遺伝子",
    jpBlank: "黒い髪の(   )",
    jpAnswer: "遺伝子"
  },
  {
    wordNo: 1020,
    word: "substance",
    meaning: "物質",
    sentence: "a cancer-causing (   )",
    jp: "発がん性物質",
    jpBlank: "発がん性(   )",
    jpAnswer: "物質"
  },
  {
    wordNo: 1020,
    word: "substance",
    meaning: "根拠",
    sentence: "a rumor with no (   )",
    jp: "根拠のないうわさ",
    jpBlank: "(   )のないうわさ",
    jpAnswer: "根拠"
  },
  {
    wordNo: 1021,
    word: "solid",
    meaning: "固体の",
    sentence: "(   ) fuel",
    jp: "固形燃料",
    jpBlank: "(   )燃料",
    jpAnswer: "固形"
  },
  {
    wordNo: 1021,
    word: "solid",
    meaning: "がっしりした",
    sentence: "(   ) gold",
    jp: "純金（ぎっしり詰まった金）",
    jpBlank: "純金（(   )詰まった金）",
    jpAnswer: "ぎっしり"
  },
  {
    wordNo: 1021,
    word: "solids",
    meaning: "固体",
    sentence: "change from (   ) to liquids",
    jp: "固体から液体に変化する",
    jpBlank: "(   )から液体に変化する",
    jpAnswer: "固体"
  },
  {
    wordNo: 1022,
    word: "satellite",
    meaning: "衛星",
    sentence: "Jupiter's sixth (   )",
    jp: "木星の6番目の衛星",
    jpBlank: "木星の6番目の(   )",
    jpAnswer: "衛星"
  },
  {
    wordNo: 1022,
    word: "satellite",
    meaning: "人工衛星",
    sentence: "a communications (   )",
    jp: "通信衛星",
    jpBlank: "通信(   )",
    jpAnswer: "衛星"
  },
  {
    wordNo: 1023,
    word: "orbit",
    meaning: "軌道",
    sentence: "the moon's (   ) around the earth",
    jp: "地球を回る月の軌道",
    jpBlank: "地球を回る月の(   )",
    jpAnswer: "軌道"
  },
  {
    wordNo: 1023,
    word: "orbit",
    meaning: "～の周りを回る",
    sentence: "The earth takes one year to (   ) the sun.",
    jp: "地球は太陽の周りを1年で1周する。",
    jpBlank: "地球は太陽の(   )りを1年で1周する。",
    jpAnswer: "周"
  },
  {
    wordNo: 1024,
    word: "launch",
    meaning: "を打ち上げる",
    sentence: "(   ) a Sun probe",
    jp: "太陽探査機を打ち上げる",
    jpBlank: "太陽探査機(   )",
    jpAnswer: "を打ち上げる"
  },
  {
    wordNo: 1024,
    word: "launch",
    meaning: "を始める",
    sentence: "(   ) a campaign against smoking",
    jp: "禁煙運動を始める",
    jpBlank: "禁煙運動(   )",
    jpAnswer: "を始める"
  },
  {
    wordNo: 1024,
    word: "launch",
    meaning: "発売",
    sentence: "the (   ) of a new product",
    jp: "新製品の発売",
    jpBlank: "新製品の(   )",
    jpAnswer: "発売"
  },
  {
    wordNo: 1025,
    word: "attempt",
    meaning: "試み",
    sentence: "make an (   ) to break his record",
    jp: "彼の記録を破ろうとする試み",
    jpBlank: "彼の記録を破ろうとする(   )",
    jpAnswer: "試み"
  },
  {
    wordNo: 1025,
    word: "attempt",
    meaning: "～しようと試みる",
    sentence: "(   ) to escape",
    jp: "逃げようと試みる",
    jpBlank: "逃げようと(   )る",
    jpAnswer: "試み"
  },
  {
    wordNo: 1026,
    word: "capacity",
    meaning: "能力",
    sentence: "have a remarkable (   ) to learn language",
    jp: "目立った言語学習能力を有している",
    jpBlank: "目立った言語学習(   )を有している",
    jpAnswer: "能力"
  },
  {
    wordNo: 1026,
    word: "capacity",
    meaning: "容量",
    sentence: "be packed to (   )",
    jp: "超満員（収容力いっぱいで）",
    jpBlank: "超満員（(   )いっぱいで）",
    jpAnswer: "収容力"
  },
  {
    wordNo: 1027,
    word: "capable",
    meaning: "（～する）能力がある",
    sentence: "This factory is (   ) of producing 100 cars per hour.",
    jp: "この工場では1時間に100台の車を生産できる。",
    jpBlank: "この工場では1時間に100台の車を生産(   )。",
    jpAnswer: "できる"
  },
  {
    wordNo: 1027,
    word: "capable",
    meaning: "有能な",
    sentence: "a (   ) attorney",
    jp: "有能な弁護士",
    jpBlank: "(   )弁護士",
    jpAnswer: "有能な"
  },
  {
    wordNo: 1028,
    word: "attained",
    meaning: "～を達成する",
    sentence: "I have (   ) my ideal weight.",
    jp: "私は理想とする体重に達した。",
    jpBlank: "私は理想とする体重に(   )。",
    jpAnswer: "達した"
  },
  {
    wordNo: 1028,
    word: "attain",
    meaning: "（～に）到達する",
    sentence: "(   ) the age of 18",
    jp: "18歳になる",
    jpBlank: "18歳に(   )",
    jpAnswer: "なる"
  },
  {
    wordNo: 1029,
    word: "desperate",
    meaning: "必死の",
    sentence: "make a (   ) effort to succeed",
    jp: "成功するために必死の努力をする",
    jpBlank: "成功するために(   )努力をする",
    jpAnswer: "必死の"
  },
  {
    wordNo: 1029,
    word: "desperate",
    meaning: "絶望的な",
    sentence: "a (   ) shortage of water",
    jp: "絶望的な水不足",
    jpBlank: "(   )水不足",
    jpAnswer: "絶望的な"
  },
  {
    wordNo: 1030,
    word: "dedicated",
    meaning: "（A）を（Bに）捧げる",
    sentence: "She (   ) herself to her work.",
    jp: "彼女は仕事に没頭した（仕事に自分自身を捧げた）。",
    jpBlank: "彼女は仕事に(   )した（仕事に自分自身を捧げた）。",
    jpAnswer: "没頭"
  },
  {
    wordNo: 1031,
    word: "pain",
    meaning: "苦痛",
    sentence: "Do you feel any (   )?",
    jp: "痛みはありますか？",
    jpBlank: "(   )はありますか？",
    jpAnswer: "痛み"
  },
  {
    wordNo: 1031,
    word: "pains",
    meaning: "（～する）苦労",
    sentence: "take (   ) to improve my image",
    jp: "イメージアップに苦心する",
    jpBlank: "イメージアップに(   )する",
    jpAnswer: "苦心"
  },
  {
    wordNo: 1032,
    word: "strain",
    meaning: "負担",
    sentence: "work under a lot of (   )",
    jp: "過度の負担の下で働く",
    jpBlank: "過度の(   )の下で働く",
    jpAnswer: "負担"
  },
  {
    wordNo: 1032,
    word: "strain",
    meaning: "を痛める",
    sentence: "(   ) a muscle in my leg",
    jp: "足の筋肉を痛める",
    jpBlank: "足の筋肉(   )",
    jpAnswer: "を痛める"
  },
  {
    wordNo: 1033,
    word: "remedy",
    meaning: "治療法",
    sentence: "a (   ) for colds",
    jp: "かぜの治療法",
    jpBlank: "かぜの(   )",
    jpAnswer: "治療法"
  },
  {
    wordNo: 1034,
    word: "pharmacy",
    meaning: "薬局",
    sentence: "buy medicine at a nearby (   )",
    jp: "近くの薬局で薬を買う",
    jpBlank: "近くの(   )で薬を買う",
    jpAnswer: "薬局"
  },
  {
    wordNo: 1035,
    word: "physicians",
    meaning: "（英）内科医",
    sentence: "emergency (   )",
    jp: "救急医",
    jpBlank: "救急(   )",
    jpAnswer: "医"
  },
  {
    wordNo: 1036,
    word: "disorders",
    meaning: "（心身の）不調",
    sentence: "eating (   )",
    jp: "摂食障害",
    jpBlank: "摂食(   )",
    jpAnswer: "障害"
  },
  {
    wordNo: 1037,
    word: "pregnant",
    meaning: "妊娠した",
    sentence: "Terry is three-months (   ).",
    jp: "テリーは妊娠3か月だ。",
    jpBlank: "テリーは(   )3か月だ。",
    jpAnswer: "妊娠"
  },
  {
    wordNo: 1038,
    word: "clinical",
    meaning: "臨床の",
    sentence: "a (   ) test",
    jp: "臨床試験",
    jpBlank: "(   )試験",
    jpAnswer: "臨床"
  },
  {
    wordNo: 1039,
    word: "heal",
    meaning: "を治す",
    sentence: "(   ) people by laying my hands on their bodies",
    jp: "体に手を当てて人々を治す",
    jpBlank: "体に手を当てて人々(   )",
    jpAnswer: "を治す"
  },
  {
    wordNo: 1039,
    word: "heal",
    meaning: "（傷などが）治る",
    sentence: "The injury will (   ) quickly.",
    jp: "傷はすぐに治るだろう。",
    jpBlank: "傷はすぐに(   )だろう。",
    jpAnswer: "治る"
  },
  {
    wordNo: 1040,
    word: "infected",
    meaning: "～を感染させる，伝染する",
    sentence: "My dog was (   ) with a virus.",
    jp: "うちの犬はウイルスに感染した。",
    jpBlank: "うちの犬はウイルスに(   )した。",
    jpAnswer: "感染"
  },
  {
    wordNo: 1041,
    word: "ankle",
    meaning: "足首",
    sentence: "twist my (   )",
    jp: "足首をひねる",
    jpBlank: "(   )をひねる",
    jpAnswer: "足首"
  },
  {
    wordNo: 1042,
    word: "thumb",
    meaning: "親指",
    sentence: "stick up my (   )",
    jp: "親指を立てる",
    jpBlank: "(   )を立てる",
    jpAnswer: "親指"
  },
  {
    wordNo: 1043,
    word: "forehead",
    meaning: "額，おでこ",
    sentence: "I've got a pimple on my (   ).",
    jp: "私のおでこににきびができた。",
    jpBlank: "私の(   )ににきびができた。",
    jpAnswer: "おでこ"
  },
  {
    wordNo: 1044,
    word: "chin",
    meaning: "下あご，あごの先",
    sentence: "stick out my (   )",
    jp: "あごを突き出す",
    jpBlank: "(   )を突き出す",
    jpAnswer: "あご"
  },
  {
    wordNo: 1045,
    word: "chest",
    meaning: "胸",
    sentence: "have a (   ) X-ray examination",
    jp: "胸部のレントゲン検査を受ける",
    jpBlank: "(   )部のレントゲン検査を受ける",
    jpAnswer: "胸"
  },
  {
    wordNo: 1045,
    word: "chest",
    meaning: "大きな箱",
    sentence: "a large wooden (   )",
    jp: "大きな木の箱",
    jpBlank: "大きな木の(   )",
    jpAnswer: "箱"
  },
  {
    wordNo: 1046,
    word: "breast",
    meaning: "（主に女性の）胸，乳房",
    sentence: "early detection of (   ) cancer",
    jp: "乳がんの早期発見",
    jpBlank: "(   )がんの早期発見",
    jpAnswer: "乳"
  },
  {
    wordNo: 1047,
    word: "lungs",
    meaning: "肺",
    sentence: "the heart and the (   )",
    jp: "（ヒトの）心肺",
    jpBlank: "（ヒトの）心(   )",
    jpAnswer: "肺"
  },
  {
    wordNo: 1048,
    word: "organ",
    meaning: "臓器",
    sentence: "wait for an (   ) transplant",
    jp: "臓器移植を待つ",
    jpBlank: "(   )移植を待つ",
    jpAnswer: "臓器"
  },
  {
    wordNo: 1048,
    word: "organ",
    meaning: "オルガン",
    sentence: "play the (   )",
    jp: "オルガンを弾く",
    jpBlank: "(   )を弾く",
    jpAnswer: "オルガン"
  },
  {
    wordNo: 1049,
    word: "vision",
    meaning: "視力",
    sentence: "have good [normal, poor] (   )",
    jp: "視力が良い [正常だ，悪い]",
    jpBlank: "(   )が良い [正常だ，悪い]",
    jpAnswer: "視力"
  },
  {
    wordNo: 1049,
    word: "vision",
    meaning: "未来を見通す力",
    sentence: "his (   ) for Japan's future",
    jp: "日本の未来の彼の予想図",
    jpBlank: "日本の未来の彼の(   )",
    jpAnswer: "予想図"
  },
  {
    wordNo: 1050,
    word: "skeleton",
    meaning: "骸骨",
    sentence: "a model of the human (   )",
    jp: "ヒトの骸骨の模型",
    jpBlank: "ヒトの(   )の模型",
    jpAnswer: "骸骨"
  },
  {
    wordNo: 1051,
    word: "sensation",
    meaning: "感覚",
    sentence: "I lose all (   ) in my toes.",
    jp: "足の指の感覚がなくなる",
    jpBlank: "足の指の(   )がなくなる",
    jpAnswer: "感覚"
  },
  {
    wordNo: 1051,
    word: "sensation",
    meaning: "（社会を驚かせる）感じ",
    sentence: "I had the (   ) that I was being followed.",
    jp: "後をつけられているのではないかという感じがした。",
    jpBlank: "後をつけられているのではないかという(   )がした。",
    jpAnswer: "感じ"
  },
  {
    wordNo: 1052,
    word: "code",
    meaning: "規定",
    sentence: "Does this restaurant have a dress (   )?",
    jp: "そのレストランには服装規定はありますか？",
    jpBlank: "そのレストランには服装(   )はありますか？",
    jpAnswer: "規定"
  },
  {
    wordNo: 1052,
    word: "code",
    meaning: "暗号",
    sentence: "write in (   )",
    jp: "暗号で書く",
    jpBlank: "(   )で書く",
    jpAnswer: "暗号"
  },
  {
    wordNo: 1053,
    word: "agenda",
    meaning: "議題",
    sentence: "the (   ) for today's meeting",
    jp: "本日の会議の議題",
    jpBlank: "本日の会議の(   )",
    jpAnswer: "議題"
  },
  {
    wordNo: 1054,
    word: "liberty",
    meaning: "自由",
    sentence: "fight for (   ) and equality",
    jp: "自由と平等のために戦う",
    jpBlank: "(   )と平等のために戦う",
    jpAnswer: "自由"
  },
  {
    wordNo: 1055,
    word: "Committee",
    meaning: "委員会",
    sentence: "the International Olympic (   )",
    jp: "国際オリンピック委員会",
    jpBlank: "国際オリンピック(   )",
    jpAnswer: "委員会"
  },
  {
    wordNo: 1056,
    word: "humanity",
    meaning: "人類",
    sentence: "a crime against (   )",
    jp: "人類に対する犯罪",
    jpBlank: "(   )に対する犯罪",
    jpAnswer: "人類"
  },
  {
    wordNo: 1056,
    word: "humanities",
    meaning: "人文科学",
    sentence: "a student of the (   )",
    jp: "文系の学生",
    jpBlank: "文系の(   )",
    jpAnswer: "学生"
  },
  {
    wordNo: 1057,
    word: "mankind",
    meaning: "人類",
    sentence: "in the history of (   )",
    jp: "人類の歴史において",
    jpBlank: "(   )の歴史において",
    jpAnswer: "人類"
  },
  {
    wordNo: 1058,
    word: "authority",
    meaning: "権威",
    sentence: "an (   ) on orthodontics",
    jp: "歯科矯正学の権威",
    jpBlank: "歯科矯正学の(   )",
    jpAnswer: "権威"
  },
  {
    wordNo: 1058,
    word: "authority",
    meaning: "権力",
    sentence: "someone in (   )",
    jp: "権力のある人",
    jpBlank: "(   )のある人",
    jpAnswer: "権力"
  },
  {
    wordNo: 1059,
    word: "justice",
    meaning: "正義",
    sentence: "have a strong sense of (   )",
    jp: "正義感が強い",
    jpBlank: "(   )感が強い",
    jpAnswer: "正義"
  },
  {
    wordNo: 1060,
    word: "insurance",
    meaning: "保険",
    sentence: "have [buy] health (   )",
    jp: "健康保険に入っている",
    jpBlank: "健康(   )に入っている",
    jpAnswer: "保険"
  },
  {
    wordNo: 1061,
    word: "hardship",
    meaning: "苦労",
    sentence: "suffer financial (   )",
    jp: "お金で苦労する（経済的苦境に苦しむ）",
    jpBlank: "お金で(   )する（経済的苦境に苦しむ）",
    jpAnswer: "苦労"
  },
  {
    wordNo: 1062,
    word: "poverty",
    meaning: "貧困",
    sentence: "live below the (   ) line",
    jp: "最低（貧困）水準以下の暮らしをする",
    jpBlank: "最低（(   )）水準以下の暮らしをする",
    jpAnswer: "貧困"
  },
  {
    wordNo: 1063,
    word: "chaos",
    meaning: "大混乱，混沌",
    sentence: "The kitchen is in (   ).",
    jp: "台所がめちゃくちゃだ（大混乱だ）。",
    jpBlank: "台所がめちゃくちゃだ（(   )だ）。",
    jpAnswer: "大混乱"
  },
  {
    wordNo: 1064,
    word: "isolation",
    meaning: "孤立",
    sentence: "in (   ) from society",
    jp: "社会から孤立して",
    jpBlank: "社会から(   )して",
    jpAnswer: "孤立"
  },
  {
    wordNo: 1065,
    word: "region",
    meaning: "地域",
    sentence: "a wine-producing (   )",
    jp: "ワインの生産地域",
    jpBlank: "ワインの生産(   )",
    jpAnswer: "地域"
  },
  {
    wordNo: 1066,
    word: "proof",
    meaning: "証拠",
    sentence: "There is no (   ) that she was home at that time.",
    jp: "彼女がその時家にいたという証拠はない。",
    jpBlank: "彼女がその時家にいたという(   )はない。",
    jpAnswer: "証拠"
  },
  {
    wordNo: 1067,
    word: "warranty",
    meaning: "保証",
    sentence: "My microwave oven was under (   ), so the repair was free.",
    jp: "私の電子レンジは保証期間中だったので，修理は無料だった。",
    jpBlank: "私の電子レンジは(   )期間中だったので，修理は無料だった。",
    jpAnswer: "保証"
  },
  {
    wordNo: 1068,
    word: "principle",
    meaning: "原則",
    sentence: "in (   )",
    jp: "原則的には",
    jpBlank: "(   )的には",
    jpAnswer: "原則"
  },
  {
    wordNo: 1068,
    word: "principle",
    meaning: "信念",
    sentence: "a guiding (   ) in my life",
    jp: "人生の指針となる信念",
    jpBlank: "人生の指針となる(   )",
    jpAnswer: "信念"
  },
  {
    wordNo: 1069,
    word: "origin",
    meaning: "起源",
    sentence: "the (   ) of life on Earth",
    jp: "地球上の生命の起源",
    jpBlank: "地球上の生命の(   )",
    jpAnswer: "起源"
  },
  {
    wordNo: 1070,
    word: "setting",
    meaning: "環境",
    sentence: "a perfect (   ) for a picnic",
    jp: "ピクニックにはうってつけの環境",
    jpBlank: "ピクニックにはうってつけの(   )",
    jpAnswer: "環境"
  },
  {
    wordNo: 1070,
    word: "setting",
    meaning: "舞台",
    sentence: "the (   ) for the novel",
    jp: "その小説の舞台",
    jpBlank: "その小説の(   )",
    jpAnswer: "舞台"
  },
  {
    wordNo: 1071,
    word: "mission",
    meaning: "任務",
    sentence: "a (   ) to Saturn",
    jp: "土星への（飛行）任務",
    jpBlank: "土星への（飛行）(   )",
    jpAnswer: "任務"
  },
  {
    wordNo: 1072,
    word: "project",
    meaning: "企画",
    sentence: "the outline of the new (   )",
    jp: "新企画の概要",
    jpBlank: "新(   )の概要",
    jpAnswer: "企画"
  },
  {
    wordNo: 1072,
    word: "projected",
    meaning: "（目標達成などのために）～を（将来に）向かって投げる",
    sentence: "The cost was (   ) onto a big screen.",
    jp: "費用は1億ドルと見積もられた。",
    jpBlank: "費用は1億ドルと(   )れた。",
    jpAnswer: "見積もら"
  },
  {
    wordNo: 1073,
    word: "monument",
    meaning: "記念碑",
    sentence: "put up a (   )",
    jp: "記念碑を建てる",
    jpBlank: "(   )を建てる",
    jpAnswer: "記念碑"
  },
  {
    wordNo: 1074,
    word: "revolution",
    meaning: "革命",
    sentence: "a (   ) in health care",
    jp: "医療の大改革",
    jpBlank: "医療の(   )",
    jpAnswer: "大改革"
  },
  {
    wordNo: 1075,
    word: "contract",
    meaning: "契約",
    sentence: "sign a (   ) with the team",
    jp: "そのチームと契約をする",
    jpBlank: "そのチームと(   )をする",
    jpAnswer: "契約"
  },
  {
    wordNo: 1075,
    word: "contract",
    meaning: "契約する",
    sentence: "(   ) a loan",
    jp: "ローンを契約する",
    jpBlank: "ローンを(   )",
    jpAnswer: "契約する"
  },
  {
    wordNo: 1075,
    word: "contract",
    meaning: "に感染する",
    sentence: "(   ) a killer virus",
    jp: "致死ウイルスに感染する",
    jpBlank: "致死ウイルス(   )",
    jpAnswer: "に感染する"
  },
  {
    wordNo: 1076,
    word: "infrastructure",
    meaning: "インフラ",
    sentence: "improve the tourism (   )",
    jp: "観光インフラを整備する",
    jpBlank: "観光(   )を整備する",
    jpAnswer: "インフラ"
  },
  {
    wordNo: 1077,
    word: "Negotiate",
    meaning: "交渉する",
    sentence: "(   ) with kidnappers",
    jp: "誘拐犯と交渉する",
    jpBlank: "誘拐犯と(   )",
    jpAnswer: "交渉する"
  },
  {
    wordNo: 1077,
    word: "negotiate",
    meaning: "取り決める",
    sentence: "(   ) a trade agreement",
    jp: "貿易協定を取り決める",
    jpBlank: "貿易協定を(   )",
    jpAnswer: "取り決める"
  },
  {
    wordNo: 1078,
    word: "cooperated",
    meaning: "協力する",
    sentence: "We all (   ) in preparing for the cultural festival.",
    jp: "私たちは全員で協力して文化祭の準備をした。",
    jpBlank: "私たちは全員で(   )して文化祭の準備をした。",
    jpAnswer: "協力"
  },
  {
    wordNo: 1079,
    word: "Restore",
    meaning: "を回復する",
    sentence: "(   ) peace in the Middle East",
    jp: "中東での平和を回復する",
    jpBlank: "中東での平和(   )",
    jpAnswer: "を回復する"
  },
  {
    wordNo: 1079,
    word: "restore",
    meaning: "を修復する",
    sentence: "(   ) the old church",
    jp: "その古い教会を修復する",
    jpBlank: "その古い教会(   )",
    jpAnswer: "を修復する"
  },
  {
    wordNo: 1080,
    word: "founded",
    meaning: "創立する",
    sentence: "Our school was (   ) in 1918.",
    jp: "我が校は1918年に創立された。",
    jpBlank: "我が校は1918年に(   )。",
    jpAnswer: "創立された"
  },
  {
    wordNo: 1081,
    word: "Conservative",
    meaning: "保守的な",
    sentence: "the (   ) Party",
    jp: "保守党",
    jpBlank: "(   )党",
    jpAnswer: "保守"
  },
  {
    wordNo: 1082,
    word: "affairs",
    meaning: "情勢",
    sentence: "international (   )",
    jp: "国際情勢",
    jpBlank: "国際(   )",
    jpAnswer: "情勢"
  },
  {
    wordNo: 1082,
    word: "affair",
    meaning: "事件",
    sentence: "the spy (   )",
    jp: "スパイ事件",
    jpBlank: "スパイ(   )",
    jpAnswer: "事件"
  },
  {
    wordNo: 1082,
    word: "affair",
    meaning: "（〜s）情勢，事件",
    sentence: "a triangular love (   )",
    jp: "男女の三角関係（三角形の情事）",
    jpBlank: "男女の三角関係（三角形の(   )）",
    jpAnswer: "情事"
  },
  {
    wordNo: 1083,
    word: "Agency",
    meaning: "（政府）機関",
    sentence: "the Central Intelligence (   ) (CIA)",
    jp: "アメリカ中央情報局",
    jpBlank: "アメリカ中央情報(   )",
    jpAnswer: "局"
  },
  {
    wordNo: 1083,
    word: "agency",
    meaning: "代理店",
    sentence: "a travel (   )",
    jp: "旅行代理店",
    jpBlank: "旅行(   )",
    jpAnswer: "代理店"
  },
  {
    wordNo: 1084,
    word: "council",
    meaning: "議会",
    sentence: "the city (   )",
    jp: "市議会",
    jpBlank: "市(   )",
    jpAnswer: "議会"
  },
  {
    wordNo: 1085,
    word: "kingdom",
    meaning: "王国",
    sentence: "the animal (   )",
    jp: "動物界",
    jpBlank: "動物(   )",
    jpAnswer: "界"
  },
  {
    wordNo: 1085,
    word: "Kingdom",
    meaning: "王国",
    sentence: "the United (   )",
    jp: "連合王国（＝英国）",
    jpBlank: "連合(   )（＝英国）",
    jpAnswer: "王国"
  },
  {
    wordNo: 1086,
    word: "Republic",
    meaning: "共和国",
    sentence: "the People's (   ) of China",
    jp: "中華人民共和国",
    jpBlank: "中華人民(   )",
    jpAnswer: "共和国"
  },
  {
    wordNo: 1087,
    word: "Empire",
    meaning: "帝国",
    sentence: "the fall of the Roman (   )",
    jp: "ローマ帝国の崩壊",
    jpBlank: "ローマ(   )の崩壊",
    jpAnswer: "帝国"
  },
  {
    wordNo: 1088,
    word: "aid",
    meaning: "援助",
    sentence: "give economic (   ) to developing countries",
    jp: "発展途上国へ経済援助を行う",
    jpBlank: "発展途上国へ経済(   )を行う",
    jpAnswer: "援助"
  },
  {
    wordNo: 1089,
    word: "reform(s)",
    meaning: "改革",
    sentence: "the government's educational (   )",
    jp: "政府の教育改革",
    jpBlank: "政府の教育(   )",
    jpAnswer: "改革"
  },
  {
    wordNo: 1090,
    word: "minister",
    meaning: "大臣",
    sentence: "the foreign (   )",
    jp: "外務大臣",
    jpBlank: "外務(   )",
    jpAnswer: "大臣"
  },
  {
    wordNo: 1090,
    word: "minister",
    meaning: "牧師",
    sentence: "a Baptist (   )",
    jp: "バプティスト派の牧師",
    jpBlank: "バプティスト派の(   )",
    jpAnswer: "牧師"
  },
  {
    wordNo: 1091,
    word: "parliament",
    meaning: "国会",
    sentence: "summon [dissolve] a (   )",
    jp: "国会を招集する [解散する]",
    jpBlank: "(   )を招集する [解散する]",
    jpAnswer: "国会"
  },
  {
    wordNo: 1092,
    word: "Territories",
    meaning: "領土",
    sentence: "the issue of the Northern (   )",
    jp: "北方領土問題",
    jpBlank: "北方(   )問題",
    jpAnswer: "領土"
  },
  {
    wordNo: 1092,
    word: "territory",
    meaning: "（動物の）縄張り",
    sentence: "Dogs use urine to mark their (   ).",
    jp: "イヌはオシッコをすることで自分の縄張りを示す。",
    jpBlank: "イヌはオシッコをすることで自分の(   )を示す。",
    jpAnswer: "縄張り"
  },
  {
    wordNo: 1093,
    word: "polls",
    meaning: "世論調査",
    sentence: "recent opinion (   )",
    jp: "最近の世論調査",
    jpBlank: "最近の(   )",
    jpAnswer: "世論調査"
  },
  {
    wordNo: 1093,
    word: "polls",
    meaning: "投票",
    sentence: "go to the (   )",
    jp: "投票に行く",
    jpBlank: "(   )に行く",
    jpAnswer: "投票"
  },
  {
    wordNo: 1093,
    word: "poll",
    meaning: "～の得票を得る",
    sentence: "(   ) 30,000 votes",
    jp: "3万票を獲得する",
    jpBlank: "3万票を(   )する",
    jpAnswer: "獲得"
  },
  {
    wordNo: 1094,
    word: "fortune",
    meaning: "財産",
    sentence: "make a (   ) in real estate",
    jp: "不動産で一財産を作る",
    jpBlank: "不動産で一(   )を作る",
    jpAnswer: "財産"
  },
  {
    wordNo: 1094,
    word: "fortune",
    meaning: "運勢",
    sentence: "tell his (   )",
    jp: "トランプで彼の運勢を占う",
    jpBlank: "トランプで彼の(   )を占う",
    jpAnswer: "運勢"
  },
  {
    wordNo: 1095,
    word: "property",
    meaning: "財産",
    sentence: "intellectual (   )",
    jp: "知的財産",
    jpBlank: "知的(   )",
    jpAnswer: "財産"
  },
  {
    wordNo: 1095,
    word: "property",
    meaning: "特性",
    sentence: "the (   ) of dissolving in water",
    jp: "水に溶ける特性",
    jpBlank: "水に溶ける(   )",
    jpAnswer: "特性"
  },
  {
    wordNo: 1095,
    word: "property's",
    meaning: "所有地",
    sentence: "a fence marking the (   ) boundaries",
    jp: "所有地の境界を示す柵",
    jpBlank: "(   )の境界を示す柵",
    jpAnswer: "所有地"
  },
  {
    wordNo: 1096,
    word: "funds",
    meaning: "資金",
    sentence: "manage (   ) effectively",
    jp: "資金を有効に活用する",
    jpBlank: "(   )を有効に活用する",
    jpAnswer: "資金"
  },
  {
    wordNo: 1096,
    word: "Fund",
    meaning: "基金",
    sentence: "the International Monetary (   ) (IMF)",
    jp: "国際通貨基金",
    jpBlank: "国際通貨(   )",
    jpAnswer: "基金"
  },
  {
    wordNo: 1096,
    word: "funded",
    meaning: "～に資金を出す",
    sentence: "The museum is (   ) by local people.",
    jp: "その博物館は地元市民が資金を出し合って（運営して）いる。",
    jpBlank: "その博物館は地元市民が(   )を出し合って（運営して）いる。",
    jpAnswer: "資金"
  },
  {
    wordNo: 1097,
    word: "stock",
    meaning: "株式",
    sentence: "make money on the (   ) market",
    jp: "（株式市場）で儲ける",
    jpBlank: "（(   )市場）で儲ける",
    jpAnswer: "株式"
  },
  {
    wordNo: 1097,
    word: "stock",
    meaning: "在庫品",
    sentence: "goods in (   )",
    jp: "在庫品",
    jpBlank: "(   )",
    jpAnswer: "在庫品"
  },
  {
    wordNo: 1098,
    word: "labor",
    meaning: "労働",
    sentence: "manual (   )",
    jp: "肉体労働",
    jpBlank: "肉体(   )",
    jpAnswer: "労働"
  },
  {
    wordNo: 1098,
    word: "labor",
    meaning: "労働者",
    sentence: "skilled (   )",
    jp: "熟練した労働者",
    jpBlank: "熟練した(   )",
    jpAnswer: "労働者"
  },
  {
    wordNo: 1098,
    word: "labor",
    meaning: "分娩，産みの苦しみ",
    sentence: "go into (   )",
    jp: "陣痛が始まる",
    jpBlank: "陣痛が(   )",
    jpAnswer: "始まる"
  },
  {
    wordNo: 1099,
    word: "overworking",
    meaning: "働きすぎ",
    sentence: "stop (   )",
    jp: "働きすぎるのをやめる",
    jpBlank: "(   )るのをやめる",
    jpAnswer: "働きすぎ"
  },
  {
    wordNo: 1099,
    word: "overwork",
    meaning: "働かせすぎる",
    sentence: "(   ) the employees",
    jp: "従業員を働かせすぎる",
    jpBlank: "従業員を(   )",
    jpAnswer: "働かせすぎる"
  },
  {
    wordNo: 1099,
    word: "Overwork",
    meaning: "過労",
    sentence: "(   ) made him ill.",
    jp: "彼は過労で病気になった。",
    jpBlank: "彼は(   )で病気になった。",
    jpAnswer: "過労"
  },
  {
    wordNo: 1100,
    word: "firm",
    meaning: "会社",
    sentence: "a law (   )",
    jp: "法律事務所",
    jpBlank: "法律(   )",
    jpAnswer: "事務所"
  },
  {
    wordNo: 1100,
    word: "firm",
    meaning: "（土台，信念などが）固い",
    sentence: "I am a (   ) believer in fate.",
    jp: "私は運命をとても強く信じている。",
    jpBlank: "私は運命をとても(   )信じている。",
    jpAnswer: "強く"
  },
  {
    wordNo: 1100,
    word: "firm",
    meaning: "引き締まった",
    sentence: "(   ) muscles",
    jp: "引き締まった筋肉",
    jpBlank: "(   )筋肉",
    jpAnswer: "引き締まった"
  }
],
1101: [
  {
    wordNo: 1101,
    word: "union",
    meaning: "労働組合",
    sentence: "a (   ) member",
    jp: "労働組合員",
    jpBlank: "(   )員",
    jpAnswer: "労働組合"
  },
  {
    wordNo: 1101,
    word: "union",
    meaning: "合併",
    sentence: "a (   ) of two cities",
    jp: "2都市の合併",
    jpBlank: "2都市の(   )",
    jpAnswer: "合併"
  },
  {
    wordNo: 1101,
    word: "Union",
    meaning: "連邦",
    sentence: "the former Soviet (   )",
    jp: "旧ソビエト連邦",
    jpBlank: "旧ソビエト(   )",
    jpAnswer: "連邦"
  },
  {
    wordNo: 1102,
    word: "administration",
    meaning: "運営",
    sentence: "school (   )",
    jp: "学校運営",
    jpBlank: "学校(   )",
    jpAnswer: "運営"
  },
  {
    wordNo: 1102,
    word: "administration",
    meaning: "行政",
    sentence: "municipal (   )",
    jp: "市政（市の行政）",
    jpBlank: "市(   )（市の行政）",
    jpAnswer: "政"
  },
  {
    wordNo: 1102,
    word: "administration",
    meaning: "政権",
    sentence: "the Trump (   )",
    jp: "トランプ政権",
    jpBlank: "トランプ(   )",
    jpAnswer: "政権"
  },
  {
    wordNo: 1103,
    word: "secretary",
    meaning: "秘書",
    sentence: "a (   ) to the president",
    jp: "社長秘書",
    jpBlank: "社長(   )",
    jpAnswer: "秘書"
  },
  {
    wordNo: 1103,
    word: "Secretary",
    meaning: "事務総長",
    sentence: "the (   ) General",
    jp: "（国連などの）事務総長",
    jpBlank: "（国連などの）(   )",
    jpAnswer: "事務総長"
  },
  {
    wordNo: 1104,
    word: "editor",
    meaning: "編集者",
    sentence: "the (   ) of The Japan News",
    jp: "「ジャパンニューズ」の編集者",
    jpBlank: "「ジャパンニューズ」の(   )",
    jpAnswer: "編集者"
  },
  {
    wordNo: 1105,
    word: "client",
    meaning: "依頼人",
    sentence: "The lawyer met a (   ) yesterday.",
    jp: "その弁護士は依頼人と昨日会った。",
    jpBlank: "その弁護士は(   )と昨日会った。",
    jpAnswer: "依頼人"
  },
  {
    wordNo: 1105,
    word: "clients",
    meaning: "取引先",
    sentence: "One of our oldest (   )",
    jp: "最も古くからの取引先の1つ",
    jpBlank: "最も古くからの(   )の1つ",
    jpAnswer: "取引先"
  },
  {
    wordNo: 1106,
    word: "recruit",
    meaning: "～を新規採用する",
    sentence: "(   ) a new band member",
    jp: "新人のバンドのメンバーを入れる",
    jpBlank: "新人のバンドのメンバーを(   )",
    jpAnswer: "入れる"
  },
  {
    wordNo: 1106,
    word: "recruits",
    meaning: "新兵",
    sentence: "a training camp for (   )",
    jp: "新兵訓練所",
    jpBlank: "(   )訓練所",
    jpAnswer: "新兵"
  },
  {
    wordNo: 1107,
    word: "basis",
    meaning: "基礎",
    sentence: "on the (   ) of a new theory",
    jp: "新しい理論を根拠にして",
    jpBlank: "新しい理論を(   )にして",
    jpAnswer: "根拠"
  },
  {
    wordNo: 1107,
    word: "basis",
    meaning: "基準",
    sentence: "The wages are paid on a weekly (   ).",
    jp: "賃金は毎週（週を基準にして）支払われる。",
    jpBlank: "賃金は毎週（週を(   )にして）支払われる。",
    jpAnswer: "基準"
  },
  {
    wordNo: 1108,
    word: "element",
    meaning: "要素",
    sentence: "a key (   ) of his success",
    jp: "彼の成功のかぎとなる要素",
    jpBlank: "彼の成功のかぎとなる(   )",
    jpAnswer: "要素"
  },
  {
    wordNo: 1108,
    word: "elements",
    meaning: "自然の力",
    sentence: "be exposed to the (   )",
    jp: "悪天候にさらされる",
    jpBlank: "(   )にさらされる",
    jpAnswer: "悪天候"
  },
  {
    wordNo: 1108,
    word: "element",
    meaning: "真理",
    sentence: "an (   ) of truth",
    jp: "いくらかの真理",
    jpBlank: "いくらかの(   )",
    jpAnswer: "真理"
  },
  {
    wordNo: 1109,
    word: "constitute",
    meaning: "構成する",
    sentence: "Fifty states (   ) the USA.",
    jp: "50の州が米国を構成している。",
    jpBlank: "50の州が米国を(   )。",
    jpAnswer: "構成している"
  },
  {
    wordNo: 1109,
    word: "constitutes",
    meaning: "～である",
    sentence: "The rise in internet crime (   ) a threat to society.",
    jp: "インターネット犯罪の増加は社会に対する脅威である。",
    jpBlank: "インターネット犯罪の増加は社会に対する(   )である。",
    jpAnswer: "脅威"
  },
  {
    wordNo: 1110,
    word: "unify",
    meaning: "統一する",
    sentence: "(   ) the country",
    jp: "国を統一する",
    jpBlank: "国を(   )",
    jpAnswer: "統一する"
  },
  {
    wordNo: 1111,
    word: "combine",
    meaning: "(A)を(B)と結びつける",
    sentence: "(   ) a diet with exercise",
    jp: "ダイエットを運動と結びつける",
    jpBlank: "ダイエットを運動と(   )",
    jpAnswer: "結びつける"
  },
  {
    wordNo: 1111,
    word: "combine",
    meaning: "結びつく",
    sentence: "Hydrogen and oxygen (   ) to form water.",
    jp: "水素と酸素が結びついて水を作る。",
    jpBlank: "水素と酸素が(   )水を作る。",
    jpAnswer: "結びついて"
  },
  {
    wordNo: 1112,
    word: "unite",
    meaning: "団結する",
    sentence: "(   ) in fighting poverty",
    jp: "貧困撲滅で団結する",
    jpBlank: "貧困撲滅で(   )",
    jpAnswer: "団結する"
  },
  {
    wordNo: 1112,
    word: "united",
    meaning: "～を団結させる",
    sentence: "Our party is closely (   ).",
    jp: "我が党は結束が固い（きっちりと団結させられている）。",
    jpBlank: "我が党は結束が(   )（きっちりと団結させられている）。",
    jpAnswer: "固い"
  },
  {
    wordNo: 1113,
    word: "link",
    meaning: "関連",
    sentence: "a strong (   ) between reading and academic success",
    jp: "読書と学業の成功との間の強い関連",
    jpBlank: "読書と学業の成功との間の強い(   )",
    jpAnswer: "関連"
  },
  {
    wordNo: 1113,
    word: "linked",
    meaning: "～を関連づける",
    sentence: "Physical health is closely (   ) to mental health.",
    jp: "肉体の健康は精神の健康と密接に関連している。",
    jpBlank: "肉体の健康は精神の健康と密接に(   )している。",
    jpAnswer: "関連"
  },
  {
    wordNo: 1114,
    word: "relevant",
    meaning: "関連のある",
    sentence: "Your arguments are not (   ) to this discussion.",
    jp: "君の主張はこの議論と関連がない。",
    jpBlank: "君の主張はこの議論と(   )がない。",
    jpAnswer: "関連"
  },
  {
    wordNo: 1115,
    word: "murder",
    meaning: "殺人",
    sentence: "a brutal (   )",
    jp: "残酷な殺人",
    jpBlank: "残酷な(   )",
    jpAnswer: "殺人"
  },
  {
    wordNo: 1115,
    word: "murder",
    meaning: "(計画的に)～を殺す",
    sentence: "a (   ) case",
    jp: "殺人事件",
    jpBlank: "(   )事件",
    jpAnswer: "殺人"
  },
  {
    wordNo: 1115,
    word: "murdered",
    meaning: "(計画的に)～を殺す",
    sentence: "The king was (   ).",
    jp: "その王は殺された。",
    jpBlank: "その王は(   )。",
    jpAnswer: "殺された"
  },
  {
    wordNo: 1116,
    word: "arrest",
    meaning: "逮捕する",
    sentence: "(   ) a man for shoplifting",
    jp: "万引きで男を逮捕する",
    jpBlank: "万引きで男を(   )",
    jpAnswer: "逮捕する"
  },
  {
    wordNo: 1116,
    word: "arrest",
    meaning: "停止",
    sentence: "go into cardiopulmonary (   )",
    jp: "心肺停止に陥る",
    jpBlank: "心肺(   )に陥る",
    jpAnswer: "停止"
  },
  {
    wordNo: 1117,
    word: "prison",
    meaning: "刑務所",
    sentence: "Eric is in (   ).",
    jp: "エリックは服役中（刑務所の中）だ。",
    jpBlank: "エリックは(   )（刑務所の中）だ。",
    jpAnswer: "服役中"
  },
  {
    wordNo: 1118,
    word: "vice",
    meaning: "悪徳",
    sentence: "fight against (   ) on the streets",
    jp: "街の犯罪と戦う",
    jpBlank: "街の(   )と戦う",
    jpAnswer: "犯罪"
  },
  {
    wordNo: 1118,
    word: "vice",
    meaning: "(悪い)習慣",
    sentence: "Gambling is his only (   ).",
    jp: "ギャンブルが彼の唯一の悪い癖だ。",
    jpBlank: "ギャンブルが彼の唯一の(   )だ。",
    jpAnswer: "悪い癖"
  },
  {
    wordNo: 1118,
    word: "vice",
    meaning: "副～",
    sentence: "the (   ) president",
    jp: "副大統領",
    jpBlank: "(   )大統領",
    jpAnswer: "副"
  },
  {
    wordNo: 1119,
    word: "witness",
    meaning: "目撃者",
    sentence: "the only (   ) to the murder",
    jp: "その殺人の唯一の目撃者",
    jpBlank: "その殺人の唯一の(   )",
    jpAnswer: "目撃者"
  },
  {
    wordNo: 1119,
    word: "witness",
    meaning: "～を目撃する",
    sentence: "give [bear] (   )",
    jp: "証言する",
    jpBlank: "(   )する",
    jpAnswer: "証言"
  },
  {
    wordNo: 1119,
    word: "witness",
    meaning: "目撃する",
    sentence: "(   ) the accident",
    jp: "その事故を目撃する",
    jpBlank: "その事故を(   )",
    jpAnswer: "目撃する"
  },
  {
    wordNo: 1120,
    word: "bullet",
    meaning: "弾丸",
    sentence: "The (   ) passed through his right leg.",
    jp: "弾丸は彼の右足を貫通した。",
    jpBlank: "(   )は彼の右足を貫通した。",
    jpAnswer: "弾丸"
  },
  {
    wordNo: 1121,
    word: "sword",
    meaning: "剣",
    sentence: "a double-edged (   )",
    jp: "諸刃の剣",
    jpBlank: "諸刃の(   )",
    jpAnswer: "剣"
  },
  {
    wordNo: 1122,
    word: "wound",
    meaning: "傷",
    sentence: "The (   ) still hurts.",
    jp: "傷がまだ痛む。",
    jpBlank: "(   )がまだ痛む。",
    jpAnswer: "傷"
  },
  {
    wordNo: 1122,
    word: "wounded",
    meaning: "～を負傷させる",
    sentence: "(   ) soldiers",
    jp: "傷を負った兵士たち",
    jpBlank: "(   )を負った兵士たち",
    jpAnswer: "傷"
  },
  {
    wordNo: 1123,
    word: "triumph",
    meaning: "勝利",
    sentence: "her (   ) in the election",
    jp: "選挙での彼女の勝利",
    jpBlank: "選挙での彼女の(   )",
    jpAnswer: "勝利"
  },
  {
    wordNo: 1123,
    word: "triumphs",
    meaning: "勝利する",
    sentence: "Virtue always (   ) over vice.",
    jp: "善は常に悪に勝つ。",
    jpBlank: "善は常に悪に(   )。",
    jpAnswer: "勝つ"
  },
  {
    wordNo: 1124,
    word: "military",
    meaning: "軍事的な",
    sentence: "use (   ) forces",
    jp: "軍事力を使う",
    jpBlank: "(   )力を使う",
    jpAnswer: "軍事"
  },
  {
    wordNo: 1125,
    word: "strategy",
    meaning: "戦略",
    sentence: "a (   ) for winning the game",
    jp: "その試合に勝つための戦略",
    jpBlank: "その試合に勝つための(   )",
    jpAnswer: "戦略"
  },
  {
    wordNo: 1126,
    word: "conquered",
    meaning: "征服する",
    sentence: "The Normans (   ) England in 1066.",
    jp: "1066年，ノルマン人はイングランドを征服した。",
    jpBlank: "1066年，ノルマン人はイングランドを(   )。",
    jpAnswer: "征服した"
  },
  {
    wordNo: 1126,
    word: "conquer",
    meaning: "克服する",
    sentence: "(   ) my fear of the dark",
    jp: "暗闇に対する恐怖を克服する。",
    jpBlank: "暗闇に対する恐怖を(   )。",
    jpAnswer: "克服する"
  },
  {
    wordNo: 1127,
    word: "defend",
    meaning: "(A)を(Bから)守る",
    sentence: "learn karate to (   ) myself",
    jp: "自分の身を守るために空手を習う",
    jpBlank: "自分の身を(   )ために空手を習う",
    jpAnswer: "守る"
  },
  {
    wordNo: 1128,
    word: "dominated",
    meaning: "～を支配する",
    sentence: "Donald is (   ) by his wife.",
    jp: "ドナルドは奥さんの尻に敷かれている（奥さんに支配されている）。",
    jpBlank: "ドナルドは奥さんの(   )（奥さんに支配されている）。",
    jpAnswer: "尻に敷かれている"
  },
  {
    wordNo: 1129,
    word: "robbed",
    meaning: "を襲う",
    sentence: "The pirates (   ) the ship.",
    jp: "海賊はその船を襲った。",
    jpBlank: "海賊はその船(   )。",
    jpAnswer: "を襲った"
  },
  {
    wordNo: 1129,
    word: "robbed",
    meaning: "(人)から(物を)奪う",
    sentence: "They (   ) her of her handbag.",
    jp: "彼らは彼女からハンドバッグを奪った。",
    jpBlank: "彼らは彼女からハンドバッグを(   )。",
    jpAnswer: "奪った"
  },
  {
    wordNo: 1130,
    word: "deprived",
    meaning: "(人)から(権利など)を奪う",
    sentence: "Diana was (   ) of her civil rights.",
    jp: "ダイアナは公民権を剥奪された。",
    jpBlank: "ダイアナは公民権を(   )された。",
    jpAnswer: "剥奪"
  },
  {
    wordNo: 1131,
    word: "devastated",
    meaning: "（町など）を破壊させる",
    sentence: "The city was (   ) by a big earthquake.",
    jp: "その都市は大地震で壊滅した（壊滅させられた）。",
    jpBlank: "その都市は大地震で(   )した（壊滅させられた）。",
    jpAnswer: "壊滅"
  },
  {
    wordNo: 1131,
    word: "devastated",
    meaning: "（人）を打ちのめす",
    sentence: "He was (   ) by the news of her death.",
    jp: "彼は彼女の死の知らせに打ちのめされた。",
    jpBlank: "彼は彼女の死の知らせに(   )。",
    jpAnswer: "打ちのめされた"
  },
  {
    wordNo: 1132,
    word: "crash",
    meaning: "激突する",
    sentence: "(   ) into the barrier",
    jp: "ガードレールに激突する",
    jpBlank: "ガードレールに(   )",
    jpAnswer: "激突する"
  },
  {
    wordNo: 1132,
    word: "crashed",
    meaning: "墜落する",
    sentence: "The plane (   ) and caught fire.",
    jp: "その飛行機は墜落し，炎上した。",
    jpBlank: "その飛行機は(   )，炎上した。",
    jpAnswer: "墜落し"
  },
  {
    wordNo: 1132,
    word: "crash",
    meaning: "激突",
    sentence: "the site of the plane (   )",
    jp: "飛行機の墜落現場",
    jpBlank: "飛行機の(   )現場",
    jpAnswer: "墜落"
  },
  {
    wordNo: 1133,
    word: "hazard",
    meaning: "危険",
    sentence: "Steep stairs can be a (   ) for elderly people.",
    jp: "急な階段は高齢者にとって危険（なもの）になり得る。",
    jpBlank: "急な階段は高齢者にとって(   )（なもの）になり得る。",
    jpAnswer: "危険"
  },
  {
    wordNo: 1134,
    word: "debris",
    meaning: "破片，残骸",
    sentence: "clear space (   )",
    jp: "宇宙ゴミを片付ける",
    jpBlank: "宇宙(   )を片付ける",
    jpAnswer: "ゴミ"
  },
  {
    wordNo: 1135,
    word: "orphan",
    meaning: "孤児",
    sentence: "a war (   )",
    jp: "戦災孤児",
    jpBlank: "戦災(   )",
    jpAnswer: "孤児"
  },
  {
    wordNo: 1136,
    word: "slaves",
    meaning: "奴隷",
    sentence: "free the (   )",
    jp: "奴隷を解放する",
    jpBlank: "(   )を解放する",
    jpAnswer: "奴隷"
  },
  {
    wordNo: 1136,
    word: "slave",
    meaning: "奴隷",
    sentence: "a (   ) to work",
    jp: "仕事の奴隷",
    jpBlank: "仕事の(   )",
    jpAnswer: "奴隷"
  },
  {
    wordNo: 1137,
    word: "acquaintance",
    meaning: "知人",
    sentence: "an old (   )",
    jp: "昔からの知り合い",
    jpBlank: "昔からの(   )",
    jpAnswer: "知り合い"
  },
  {
    wordNo: 1137,
    word: "acquaintance",
    meaning: "面識",
    sentence: "have some (   ) with Latin",
    jp: "ラテン語を多少知っている（少し知識がある）",
    jpBlank: "ラテン語を(   )（少し知識がある）",
    jpAnswer: "多少知っている"
  },
  {
    wordNo: 1138,
    word: "merchant",
    meaning: "商人",
    sentence: "a wine (   )",
    jp: "ワイン店を営む人",
    jpBlank: "ワイン店を(   )",
    jpAnswer: "営む人"
  },
  {
    wordNo: 1139,
    word: "residents",
    meaning: "住民",
    sentence: "Parking spaces are for (   ) only.",
    jp: "駐車スペースは居住者専用です。",
    jpBlank: "駐車スペースは(   )専用です。",
    jpAnswer: "居住者"
  },
  {
    wordNo: 1139,
    word: "resident",
    meaning: "居住者",
    sentence: "a foreign (   ) of Japan",
    jp: "在日外国人（外国人の日本滞在者）",
    jpBlank: "在日(   )（外国人の日本滞在者）",
    jpAnswer: "外国人"
  },
  {
    wordNo: 1139,
    word: "resident",
    meaning: "住んでいる",
    sentence: "be (   ) in Tokyo",
    jp: "東京に住んでいる",
    jpBlank: "東京に(   )",
    jpAnswer: "住んでいる"
  },
  {
    wordNo: 1140,
    word: "crew",
    meaning: "乗組員",
    sentence: "passengers and (   ) on the plane",
    jp: "飛行機の乗客と乗組員",
    jpBlank: "飛行機の乗客と(   )",
    jpAnswer: "乗組員"
  },
  {
    wordNo: 1140,
    word: "crew",
    meaning: "チーム",
    sentence: "a camera (   )",
    jp: "テレビカメラ班",
    jpBlank: "テレビカメラ(   )",
    jpAnswer: "班"
  },
  {
    wordNo: 1141,
    word: "chased",
    meaning: "追いかける",
    sentence: "Police (   ) the stolen car.",
    jp: "警察はその盗難車を追いかけた。",
    jpBlank: "警察はその盗難車を(   )。",
    jpAnswer: "追いかけた"
  },
  {
    wordNo: 1141,
    word: "chase",
    meaning: "～を追いかける",
    sentence: "After a long (   ), I finally caught the thief.",
    jp: "長い追跡の末，私はようやくその泥棒を捕まえた。",
    jpBlank: "長い(   )の末，私はようやくその泥棒を捕まえた。",
    jpAnswer: "追跡"
  },
  {
    wordNo: 1142,
    word: "proceed",
    meaning: "進む",
    sentence: "First, please (   ) to Gate 3.",
    jp: "まず，3番ゲートへお進みください。",
    jpBlank: "まず，3番ゲートへ(   )ください。",
    jpAnswer: "お進み"
  },
  {
    wordNo: 1142,
    word: "proceeded",
    meaning: "(to do)さらに続けて～する",
    sentence: "He took off his jacket and (   ) to untie his shoelaces.",
    jp: "彼は上着を脱ぎ，さらに靴ひもをゆるめた。",
    jpBlank: "彼は上着を脱ぎ，(   )靴ひもをゆるめた。",
    jpAnswer: "さらに"
  },
  {
    wordNo: 1143,
    word: "fade",
    meaning: "(色，記憶などが)消えていく",
    sentence: "Childhood memories (   ) as time passes.",
    jp: "時が過ぎるとともに子どものころの記憶は薄れる。",
    jpBlank: "時が過ぎるとともに子どものころの記憶は(   )。",
    jpAnswer: "薄れる"
  },
  {
    wordNo: 1144,
    word: "dissolves",
    meaning: "溶ける",
    sentence: "Salt (   ) in hot water.",
    jp: "塩が熱湯に溶ける。",
    jpBlank: "塩が熱湯に(   )。",
    jpAnswer: "溶ける"
  },
  {
    wordNo: 1144,
    word: "dissolve",
    meaning: "溶かす",
    sentence: "(   ) salt in hot water",
    jp: "熱湯で塩を溶かす",
    jpBlank: "熱湯で塩を(   )",
    jpAnswer: "溶かす"
  },
  {
    wordNo: 1144,
    word: "dissolve",
    meaning: "解散する",
    sentence: "(   ) the Diet",
    jp: "国会を解散する",
    jpBlank: "国会を(   )",
    jpAnswer: "解散する"
  },
  {
    wordNo: 1145,
    word: "float",
    meaning: "浮かぶ",
    sentence: "(   ) on the sea",
    jp: "海面に浮かぶ",
    jpBlank: "海面に(   )",
    jpAnswer: "浮かぶ"
  },
  {
    wordNo: 1145,
    word: "float",
    meaning: "浮かべる",
    sentence: "(   ) a raft on the river",
    jp: "川にいかだを浮かべる",
    jpBlank: "川にいかだを(   )",
    jpAnswer: "浮かべる"
  },
  {
    wordNo: 1146,
    word: "sink",
    meaning: "沈む",
    sentence: "Oil does not (   ) in water.",
    jp: "油は水に沈まない。",
    jpBlank: "油は水に(   )。",
    jpAnswer: "沈まない"
  },
  {
    wordNo: 1146,
    word: "sink",
    meaning: "沈める",
    sentence: "(   ) enemy ships",
    jp: "敵艦を沈める",
    jpBlank: "敵艦を(   )",
    jpAnswer: "沈める"
  },
  {
    wordNo: 1146,
    word: "sink",
    meaning: "（台所の）流し",
    sentence: "unwashed dishes in the (   )",
    jp: "流しの中の洗っていない皿",
    jpBlank: "(   )の中の洗っていない皿",
    jpAnswer: "流し"
  },
  {
    wordNo: 1147,
    word: "bounced",
    meaning: "（ボールなどが）跳ねる",
    sentence: "The ball (   ) over the wall.",
    jp: "ボールは跳ねて壁を越えた。",
    jpBlank: "ボールは(   )て壁を越えた。",
    jpAnswer: "跳ね"
  },
  {
    wordNo: 1147,
    word: "bounced",
    meaning: "返送する",
    sentence: "My email was (   ) back.",
    jp: "私のメールが返送されてきた。",
    jpBlank: "私のメールが(   )されてきた。",
    jpAnswer: "返送"
  },
  {
    wordNo: 1148,
    word: "transform",
    meaning: "～を（大幅に）変える",
    sentence: "(   ) the old house into a restaurant",
    jp: "古い家を改装してレストランにする",
    jpBlank: "古い家を(   )してレストランにする",
    jpAnswer: "改装"
  },
  {
    wordNo: 1148,
    word: "transform",
    meaning: "変身する",
    sentence: "This car can (   ) into a robot.",
    jp: "この車はロボットに変身できる。",
    jpBlank: "この車はロボットに(   )できる。",
    jpAnswer: "変身"
  },
  {
    wordNo: 1149,
    word: "shift",
    meaning: "（考え方の）転換",
    sentence: "a paradigm (   )",
    jp: "パラダイムシフト（理論的枠組の転換）",
    jpBlank: "パラダイム(   )（理論的枠組の転換）",
    jpAnswer: "シフト"
  },
  {
    wordNo: 1149,
    word: "shift",
    meaning: "（勤務の）交代",
    sentence: "work on the night[day] (   )",
    jp: "夜間［昼間］（交替）勤務で働く",
    jpBlank: "夜間［昼間］（(   )）勤務で働く",
    jpAnswer: "交替"
  },
  {
    wordNo: 1150,
    word: "modified",
    meaning: "～を修正する",
    sentence: "genetically (   ) (GM) foods",
    jp: "遺伝子組み換え（遺伝子上修正された）食品",
    jpBlank: "遺伝子(   )（遺伝子上修正された）食品",
    jpAnswer: "組み換え"
  },
  {
    wordNo: 1151,
    word: "revise",
    meaning: "～を修正する",
    sentence: "(   ) the education system",
    jp: "教育制度を改正する",
    jpBlank: "教育制度を(   )する",
    jpAnswer: "改正"
  },
  {
    wordNo: 1152,
    word: "enhance",
    meaning: "～を高める",
    sentence: "(   ) my aesthetic sense",
    jp: "美意識を磨く（向上させる）",
    jpBlank: "美意識を(   )（向上させる）",
    jpAnswer: "磨く"
  },
  {
    wordNo: 1153,
    word: "lower",
    meaning: "下げる",
    sentence: "(   ) the voting age from 20 to 18",
    jp: "選挙権年齢を20歳から18歳に引き下げる",
    jpBlank: "選挙権年齢を20歳から18歳に引き(   )",
    jpAnswer: "下げる"
  },
  {
    wordNo: 1154,
    word: "voyage",
    meaning: "船旅",
    sentence: "make a (   ) around the world",
    jp: "世界一周の船旅をする",
    jpBlank: "世界一周の(   )をする",
    jpAnswer: "船旅"
  },
  {
    wordNo: 1155,
    word: "confirm",
    meaning: "確認する",
    sentence: "(   ) the booking",
    jp: "予約を確認する",
    jpBlank: "予約を(   )",
    jpAnswer: "確認する"
  },
  {
    wordNo: 1155,
    word: "confirm",
    meaning: "裏付ける",
    sentence: "(   ) his theory",
    jp: "彼の理論を裏付ける",
    jpBlank: "彼の理論を(   )",
    jpAnswer: "裏付ける"
  },
  {
    wordNo: 1156,
    word: "ensure",
    meaning: "～を確実にする",
    sentence: "Please (   ) that you leave nothing behind.",
    jp: "忘れ物をしないように気をつけて（確実にして）ください。",
    jpBlank: "忘れ物をしないように(   )（確実にして）ください。",
    jpAnswer: "気をつけて"
  },
  {
    wordNo: 1157,
    word: "address",
    meaning: "取り組む",
    sentence: "(   ) an environmental problem",
    jp: "環境問題に取り組む",
    jpBlank: "環境問題に(   )",
    jpAnswer: "取り組む"
  },
  {
    wordNo: 1157,
    word: "address",
    meaning: "呼びかける",
    sentence: "(   ) the nation",
    jp: "国民に呼びかける",
    jpBlank: "国民に(   )",
    jpAnswer: "呼びかける"
  },
  {
    wordNo: 1157,
    word: "address",
    meaning: "演説",
    sentence: "an opening (   )",
    jp: "開会の辞（演説）",
    jpBlank: "開会の(   )（演説）",
    jpAnswer: "辞"
  },
  {
    wordNo: 1157,
    word: "address",
    meaning: "住所",
    sentence: "the sender's (   )",
    jp: "差出人の住所",
    jpBlank: "差出人の(   )",
    jpAnswer: "住所"
  },
  {
    wordNo: 1158,
    word: "approach",
    meaning: "(to ~)への取り組み方",
    sentence: "a new (   ) to teaching languages",
    jp: "言語教育の新たな取り組み方",
    jpBlank: "言語教育の新たな(   )",
    jpAnswer: "取り組み方"
  },
  {
    wordNo: 1158,
    word: "approach",
    meaning: "取り組む",
    sentence: "(   ) the problem carefully",
    jp: "その問題に慎重に取り組む",
    jpBlank: "その問題に慎重に(   )",
    jpAnswer: "取り組む"
  },
  {
    wordNo: 1159,
    word: "resolve",
    meaning: "解決する",
    sentence: "(   ) the problem on my own",
    jp: "自分でその問題を解決する",
    jpBlank: "自分でその問題を(   )",
    jpAnswer: "解決する"
  },
  {
    wordNo: 1159,
    word: "resolved",
    meaning: "(to do)～する決心をする",
    sentence: "After his divorce, he (   ) to remain single for the rest of his life.",
    jp: "彼は離婚後，一生独身でいる決心をした。",
    jpBlank: "彼は離婚後，一生独身でいる(   )をした。",
    jpAnswer: "決心"
  },
  {
    wordNo: 1160,
    word: "settle",
    meaning: "解決する",
    sentence: "(   ) the dispute",
    jp: "その紛争を解決する",
    jpBlank: "その紛争を(   )",
    jpAnswer: "解決する"
  },
  {
    wordNo: 1160,
    word: "settle",
    meaning: "～を置く",
    sentence: "(   ) a bag on my shoulder",
    jp: "バッグを肩にかける（置く）",
    jpBlank: "バッグを肩に(   )（置く）",
    jpAnswer: "かける"
  },
  {
    wordNo: 1160,
    word: "settle",
    meaning: "定住する",
    sentence: "(   ) (down) in Brazil",
    jp: "ブラジルに定住する",
    jpBlank: "ブラジルに(   )",
    jpAnswer: "定住する"
  },
  {
    wordNo: 1160,
    word: "settle",
    meaning: "決める",
    sentence: "(   ) on a name for our new dog",
    jp: "私たちの新しい犬の名前を決める",
    jpBlank: "私たちの新しい犬の名前を(   )",
    jpAnswer: "決める"
  },
  {
    wordNo: 1161,
    word: "enrich",
    meaning: "豊かにする",
    sentence: "(   ) the soil",
    jp: "その土壌を豊かにする",
    jpBlank: "その土壌を(   )",
    jpAnswer: "豊かにする"
  },
  {
    wordNo: 1162,
    word: "warn",
    meaning: "警告する",
    sentence: "(   ) him to follow the rules",
    jp: "規則に従うように彼に警告する",
    jpBlank: "規則に従うように彼に(   )",
    jpAnswer: "警告する"
  },
  {
    wordNo: 1162,
    word: "warn",
    meaning: "警告する",
    sentence: "(   ) of global warming",
    jp: "地球温暖化を警告する",
    jpBlank: "地球温暖化を(   )",
    jpAnswer: "警告する"
  },
  {
    wordNo: 1163,
    word: "forced",
    meaning: "強いる",
    sentence: "The older kids (   ) him to shoplift.",
    jp: "年上の子たちが彼に万引きするように強いた。",
    jpBlank: "年上の子たちが彼に万引きするように(   )。",
    jpAnswer: "強いた"
  },
  {
    wordNo: 1163,
    word: "forces",
    meaning: "武力",
    sentence: "the (   ) of nature",
    jp: "自然の（種々の）力",
    jpBlank: "自然の（種々の）(   )",
    jpAnswer: "力"
  },
  {
    wordNo: 1164,
    word: "appeal",
    meaning: "訴える",
    sentence: "(   ) to our emotions",
    jp: "私たちの感情に訴える",
    jpBlank: "私たちの感情に(   )",
    jpAnswer: "訴える"
  },
  {
    wordNo: 1164,
    word: "appeal",
    meaning: "魅力",
    sentence: "have a wide (   ) among young people",
    jp: "若者に幅広い人気がある",
    jpBlank: "若者に幅広い(   )がある",
    jpAnswer: "人気"
  },
  {
    wordNo: 1164,
    word: "appeal",
    meaning: "(for ~)～に対する訴え",
    sentence: "a UN (   ) for a ceasefire",
    jp: "国連による停戦の訴え",
    jpBlank: "国連による停戦の(   )",
    jpAnswer: "訴え"
  },
  {
    wordNo: 1165,
    word: "applause",
    meaning: "拍手",
    sentence: "receive hearty (   )",
    jp: "心からの拍手をもらう",
    jpBlank: "心からの(   )をもらう",
    jpAnswer: "拍手"
  },
  {
    wordNo: 1166,
    word: "leapt",
    meaning: "跳ぶ",
    sentence: "A fish (   ) out of a pond.",
    jp: "魚が池の中から飛び出た。",
    jpBlank: "魚が池の中から(   )。",
    jpAnswer: "飛び出た"
  },
  {
    wordNo: 1166,
    word: "leaps",
    meaning: "飛躍的に",
    sentence: "by [in] (   ) and bounds",
    jp: "飛躍的に",
    jpBlank: "(   )",
    jpAnswer: "飛躍的に"
  },
  {
    wordNo: 1167,
    word: "grab",
    meaning: "つかむ",
    sentence: "(   ) him by the neck",
    jp: "彼の首根っこをつかむ",
    jpBlank: "彼の首根っこを(   )",
    jpAnswer: "つかむ"
  },
  {
    wordNo: 1167,
    word: "grab",
    meaning: "～を急いで食べる",
    sentence: "(   ) a hamburger for lunch",
    jp: "昼食にハンバーガーをさっと食べる",
    jpBlank: "昼食にハンバーガーを(   )食べる",
    jpAnswer: "さっと"
  },
  {
    wordNo: 1168,
    word: "seize",
    meaning: "つかむ",
    sentence: "(   ) her by the shoulder",
    jp: "彼女の肩をつかむ",
    jpBlank: "彼女の肩を(   )",
    jpAnswer: "つかむ"
  },
  {
    wordNo: 1168,
    word: "seize",
    meaning: "没収する",
    sentence: "(   ) drugs",
    jp: "麻薬を没収する",
    jpBlank: "麻薬を(   )",
    jpAnswer: "没収する"
  },
  {
    wordNo: 1169,
    word: "cast",
    meaning: "～を投げる",
    sentence: "(   ) a net around a school of tuna",
    jp: "マグロの群れに網を投げ入れる",
    jpBlank: "マグロの群れに網を(   )",
    jpAnswer: "投げ入れる"
  },
  {
    wordNo: 1169,
    word: "cast",
    meaning: "投げかける",
    sentence: "(   ) a new light on the problem",
    jp: "その問題に新たな光を投げかける",
    jpBlank: "その問題に新たな光を(   )",
    jpAnswer: "投げかける"
  },
  {
    wordNo: 1169,
    word: "cast",
    meaning: "役を与える",
    sentence: "(   ) him in the part of Romeo",
    jp: "彼にロミオの役を与える",
    jpBlank: "彼にロミオの(   )",
    jpAnswer: "役を与える"
  },
  {
    wordNo: 1170,
    word: "stun",
    meaning: "気絶させる",
    sentence: "(   ) him with a blow",
    jp: "殴って彼を気絶させる",
    jpBlank: "殴って彼を(   )",
    jpAnswer: "気絶させる"
  },
  {
    wordNo: 1170,
    word: "stunned",
    meaning: "～を驚かせる",
    sentence: "be (   ) at [by] the news",
    jp: "その知らせを聞いて呆然とする",
    jpBlank: "その知らせを聞いて(   )とする",
    jpAnswer: "呆然"
  },
  {
    wordNo: 1171,
    word: "illuminated",
    meaning: "～を照らす",
    sentence: "a beautifully (   ) castle",
    jp: "美しく照らされた城",
    jpBlank: "美しく(   )された城",
    jpAnswer: "照ら"
  },
  {
    wordNo: 1171,
    word: "illuminate",
    meaning: "を解明する",
    sentence: "(   ) the difficult issue",
    jp: "その難しい問題を解明する",
    jpBlank: "その難しい問題(   )",
    jpAnswer: "を解明する"
  },
  {
    wordNo: 1172,
    word: "uncover",
    meaning: "暴く",
    sentence: "(   ) a scandal",
    jp: "不祥事を暴く",
    jpBlank: "不祥事を(   )",
    jpAnswer: "暴く"
  },
  {
    wordNo: 1173,
    word: "mend",
    meaning: "修復する",
    sentence: "(   ) a tear in my jacket",
    jp: "上着のほころびを修復する",
    jpBlank: "上着のほころびを(   )",
    jpAnswer: "修復する"
  },
  {
    wordNo: 1174,
    word: "react",
    meaning: "(to ~)に反応する",
    sentence: "(   ) angrily to the news",
    jp: "その知らせに怒りの反応を示す（怒って反応する）",
    jpBlank: "その知らせに怒りの(   )を示す（怒って反応する）",
    jpAnswer: "反応"
  },
  {
    wordNo: 1175,
    word: "endure",
    meaning: "耐える",
    sentence: "(   ) years of suffering",
    jp: "長年の苦労に耐える",
    jpBlank: "長年の苦労に(   )",
    jpAnswer: "耐える"
  },
  {
    wordNo: 1176,
    word: "bind",
    meaning: "結びつける",
    sentence: "(   ) two communities together",
    jp: "2つの社会を結びつける",
    jpBlank: "2つの社会を(   )",
    jpAnswer: "結びつける"
  },
  {
    wordNo: 1177,
    word: "encounter",
    meaning: "に偶然出会う",
    sentence: "(   ) a bear in the woods",
    jp: "森の中でクマに遭遇する",
    jpBlank: "森の中でクマに(   )する",
    jpAnswer: "遭遇"
  },
  {
    wordNo: 1177,
    word: "encounter",
    meaning: "(問題，反対など)に遭う",
    sentence: "(   ) serious problems",
    jp: "深刻な問題にぶつかる",
    jpBlank: "深刻な問題に(   )",
    jpAnswer: "ぶつかる"
  },
  {
    wordNo: 1177,
    word: "encounter",
    meaning: "出会い",
    sentence: "my first (   ) with her",
    jp: "私と彼女の最初の出会い",
    jpBlank: "私と彼女の最初の(   )",
    jpAnswer: "出会い"
  },
  {
    wordNo: 1178,
    word: "trace",
    meaning: "捜し出す",
    sentence: "(   ) a missing person",
    jp: "行方不明の人を捜し出す",
    jpBlank: "行方不明の人を(   )",
    jpAnswer: "捜し出す"
  },
  {
    wordNo: 1178,
    word: "trace",
    meaning: "(～の)足跡をたどる",
    sentence: "(   ) my family tree back 100 years",
    jp: "家族の系譜を100年さかのぼる",
    jpBlank: "家族の系譜を100年(   )",
    jpAnswer: "さかのぼる"
  },
  {
    wordNo: 1178,
    word: "trace",
    meaning: "形跡",
    sentence: "disappear without (   )",
    jp: "跡形もなく消える",
    jpBlank: "(   )もなく消える",
    jpAnswer: "跡形"
  },
  {
    wordNo: 1179,
    word: "undergo",
    meaning: "～を経験する",
    sentence: "(   ) cosmetic surgery",
    jp: "美容整形手術を受ける",
    jpBlank: "美容整形手術を(   )",
    jpAnswer: "受ける"
  },
  {
    wordNo: 1180,
    word: "sealed",
    meaning: "密閉する",
    sentence: "a (   ) container",
    jp: "密閉容器",
    jpBlank: "(   )容器",
    jpAnswer: "密閉"
  },
  {
    wordNo: 1180,
    word: "seal",
    meaning: "印鑑，ハンコ",
    sentence: "Could you put your personal (   ) here?",
    jp: "ここに捺印していただけますか。",
    jpBlank: "ここに(   )していただけますか。",
    jpAnswer: "捺印"
  },
  {
    wordNo: 1181,
    word: "incorporated",
    meaning: "取り入れる",
    sentence: "Many words have been (   ) into English from Latin.",
    jp: "多くの単語がラテン語から英語に取り入れられた。",
    jpBlank: "多くの単語がラテン語から英語に(   )。",
    jpAnswer: "取り入れられた"
  },
  {
    wordNo: 1182,
    word: "emerge",
    meaning: "現れる",
    sentence: "(   ) from the darkness",
    jp: "暗闇から現れる",
    jpBlank: "暗闇から(   )",
    jpAnswer: "現れる"
  },
  {
    wordNo: 1182,
    word: "emerged",
    meaning: "現れる",
    sentence: "Japan (   ) as a modern state.",
    jp: "日本は近代国家として台頭した。",
    jpBlank: "日本は近代国家として(   )した。",
    jpAnswer: "台頭"
  },
  {
    wordNo: 1183,
    word: "unfold",
    meaning: "展開する",
    sentence: "How will that drama (   )?",
    jp: "そのドラマはどのように展開するのだろう。",
    jpBlank: "そのドラマはどのように(   )するのだろう。",
    jpAnswer: "展開"
  },
  {
    wordNo: 1183,
    word: "unfold",
    meaning: "広げる",
    sentence: "(   ) a map",
    jp: "地図を広げる",
    jpBlank: "地図を(   )",
    jpAnswer: "広げる"
  },
  {
    wordNo: 1184,
    word: "derives",
    meaning: "由来する",
    sentence: "This word (   ) from Latin.",
    jp: "この単語はラテン語に由来する。",
    jpBlank: "この単語はラテン語に(   )。",
    jpAnswer: "由来する"
  },
  {
    wordNo: 1184,
    word: "derive",
    meaning: "～を引き出す",
    sentence: "(   ) pleasure from reading",
    jp: "読書から楽しみを得る",
    jpBlank: "読書から楽しみを(   )",
    jpAnswer: "得る"
  },
  {
    wordNo: 1185,
    word: "generate",
    meaning: "生み出す",
    sentence: "(   ) electricity",
    jp: "電気を生み出す",
    jpBlank: "電気を(   )",
    jpAnswer: "生み出す"
  },
  {
    wordNo: 1186,
    word: "possesses",
    meaning: "所有している",
    sentence: "Every child (   ) a range of abilities.",
    jp: "どの子も多彩な才能を所有している。",
    jpBlank: "どの子も多彩な才能を(   )。",
    jpAnswer: "所有している"
  },
  {
    wordNo: 1187,
    word: "retain",
    meaning: "保持する",
    sentence: "(   ) her beauty",
    jp: "彼女の美しさを保持する",
    jpBlank: "彼女の美しさを(   )",
    jpAnswer: "保持する"
  },
  {
    wordNo: 1188,
    word: "secure",
    meaning: "確保する",
    sentence: "(   ) a window seat",
    jp: "窓側の席を確保する",
    jpBlank: "窓側の席を(   )",
    jpAnswer: "確保する"
  },
  {
    wordNo: 1188,
    word: "secure",
    meaning: "安全で",
    sentence: "feel (   ) about the future",
    jp: "将来に対して安心感をもつ",
    jpBlank: "将来に対して(   )感をもつ",
    jpAnswer: "安心"
  },
  {
    wordNo: 1189,
    word: "captured",
    meaning: "～を捕らえる",
    sentence: "The monkey that escaped from the zoo was (   ).",
    jp: "動物園から逃げたサルが捕獲された。",
    jpBlank: "動物園から逃げたサルが(   )された。",
    jpAnswer: "捕獲"
  },
  {
    wordNo: 1189,
    word: "capture",
    meaning: "捕獲",
    sentence: "avoid (   )",
    jp: "逮捕を逃れる",
    jpBlank: "(   )を逃れる",
    jpAnswer: "逮捕"
  },
  {
    wordNo: 1190,
    word: "monitor",
    meaning: "～を監視する",
    sentence: "(   ) my blood pressure",
    jp: "（一定期間）血圧をチェックする",
    jpBlank: "（一定期間）血圧を(   )する",
    jpAnswer: "チェック"
  },
  {
    wordNo: 1190,
    word: "monitor",
    meaning: "モニター",
    sentence: "a high-resolution (   )",
    jp: "高解像度のモニター",
    jpBlank: "高解像度の(   )",
    jpAnswer: "モニター"
  },
  {
    wordNo: 1191,
    word: "investigate",
    meaning: "調査する",
    sentence: "(   ) the ecology of eels",
    jp: "ウナギの生態を調査する",
    jpBlank: "ウナギの生態を(   )",
    jpAnswer: "調査する"
  },
  {
    wordNo: 1191,
    word: "investigate",
    meaning: "～を調査する",
    sentence: "(   ) the murder case",
    jp: "その殺人事件を捜査する",
    jpBlank: "その殺人事件を(   )する",
    jpAnswer: "捜査"
  },
  {
    wordNo: 1192,
    word: "detect",
    meaning: "～を察知する",
    sentence: "(   ) a small amount of drug",
    jp: "微量の麻薬を検出する",
    jpBlank: "微量の麻薬を(   )する",
    jpAnswer: "検出"
  },
  {
    wordNo: 1193,
    word: "inquiry",
    meaning: "調査",
    sentence: "an (   ) into his background",
    jp: "彼の身元調査",
    jpBlank: "彼の身元(   )",
    jpAnswer: "調査"
  },
  {
    wordNo: 1193,
    word: "inquiries",
    meaning: "質問，問い合わせ",
    sentence: "receive (   ) from several companies",
    jp: "いくつかの会社から問い合わせがある",
    jpBlank: "いくつかの会社から(   )がある",
    jpAnswer: "問い合わせ"
  },
  {
    wordNo: 1194,
    word: "specialize",
    meaning: "(in ~)～を専門にする",
    sentence: "(   ) in business administration",
    jp: "経営学を専攻する",
    jpBlank: "経営学を(   )する",
    jpAnswer: "専攻"
  },
  {
    wordNo: 1194,
    word: "specialize",
    meaning: "専門にする",
    sentence: "(   ) in imported groceries",
    jp: "輸入食料品雑貨を専門に扱う",
    jpBlank: "輸入食料品雑貨を(   )扱う",
    jpAnswer: "専門に"
  },
  {
    wordNo: 1195,
    word: "semester",
    meaning: "学期",
    sentence: "the first (   )",
    jp: "前期（前期）",
    jpBlank: "(   )（前期）",
    jpAnswer: "前期"
  },
  {
    wordNo: 1196,
    word: "biology",
    meaning: "生物学",
    sentence: "(   ) is the scientific study of living things.",
    jp: "生物学は生物の科学的な研究です。",
    jpBlank: "(   )は生物の科学的な研究です。",
    jpAnswer: "生物学"
  },
  {
    wordNo: 1197,
    word: "ecology",
    meaning: "生態",
    sentence: "the (   ) of jellyfish",
    jp: "クラゲの生態",
    jpBlank: "クラゲの(   )",
    jpAnswer: "生態"
  },
  {
    wordNo: 1198,
    word: "philosophy",
    meaning: "哲学",
    sentence: "the (   ) of Aristotle",
    jp: "アリストテレスの哲学",
    jpBlank: "アリストテレスの(   )",
    jpAnswer: "哲学"
  },
  {
    wordNo: 1198,
    word: "philosophy",
    meaning: "人生観",
    sentence: "my (   ) of life",
    jp: "私の人生哲学",
    jpBlank: "私の人生(   )",
    jpAnswer: "哲学"
  },
  {
    wordNo: 1199,
    word: "geography",
    meaning: "地理学",
    sentence: "a great discovery in (   )",
    jp: "地理上の偉大な発見",
    jpBlank: "(   )上の偉大な発見",
    jpAnswer: "地理"
  },
  {
    wordNo: 1200,
    word: "institutions",
    meaning: "機関",
    sentence: "educational (   )",
    jp: "教育機関",
    jpBlank: "教育(   )",
    jpAnswer: "機関"
  },
  {
    wordNo: 1200,
    word: "institutions",
    meaning: "制度",
    sentence: "social (   ) such as marriage",
    jp: "結婚などの社会制度",
    jpBlank: "結婚などの社会(   )",
    jpAnswer: "制度"
  }
],
1201: [
  {
    wordNo: 1201,
    word: "faculty",
    meaning: "能力",
    sentence: "have a remarkable (   ) for learning languages",
    jp: "言語学習の並外れた能力がある",
    jpBlank: "言語学習の並外れた(   )がある",
    jpAnswer: "能力"
  },
  {
    wordNo: 1201,
    word: "Faculty",
    meaning: "学部",
    sentence: "the (   ) of Engineering",
    jp: "工学部",
    jpBlank: "工(   )",
    jpAnswer: "学部"
  },
  {
    wordNo: 1201,
    word: "faculty",
    meaning: "教員",
    sentence: "a (   ) meeting",
    jp: "教授会",
    jpBlank: "(   )会",
    jpAnswer: "教授"
  },
  {
    wordNo: 1202,
    word: "intermediate",
    meaning: "中級の",
    sentence: "an (   ) course",
    jp: "中級の講座",
    jpBlank: "(   )の講座",
    jpAnswer: "中級"
  },
  {
    wordNo: 1202,
    word: "intermediate",
    meaning: "中間の，中級の",
    sentence: "Gray is (   ) between black and white.",
    jp: "灰色は黒と白の中間だ。",
    jpBlank: "灰色は黒と白の(   )だ。",
    jpAnswer: "中間"
  },
  {
    wordNo: 1203,
    word: "notion",
    meaning: "考え",
    sentence: "the (   ) that smoking is cool",
    jp: "タバコを吸うのは格好いいという考え",
    jpBlank: "タバコを吸うのは格好いいという(   )",
    jpAnswer: "考え"
  },
  {
    wordNo: 1204,
    word: "concept",
    meaning: "概念",
    sentence: "the (   ) of time",
    jp: "時間の概念",
    jpBlank: "時間の(   )",
    jpAnswer: "概念"
  },
  {
    wordNo: 1205,
    word: "meditation",
    meaning: "瞑想",
    sentence: "sit in Zen (   )",
    jp: "座禅を組む",
    jpBlank: "(   )を組む",
    jpAnswer: "座禅"
  },
  {
    wordNo: 1205,
    word: "meditation",
    meaning: "熟考",
    sentence: "(   ) on my life",
    jp: "人生についての熟考",
    jpBlank: "人生についての(   )",
    jpAnswer: "熟考"
  },
  {
    wordNo: 1206,
    word: "insight",
    meaning: "（into ～）に対する洞察（力）",
    sentence: "an (   ) into human nature",
    jp: "人間性への洞察",
    jpBlank: "人間性への(   )",
    jpAnswer: "洞察"
  },
  {
    wordNo: 1206,
    word: "insight",
    meaning: "洞察力",
    sentence: "a woman of great (   )",
    jp: "見識の高い女性",
    jpBlank: "(   )の高い女性",
    jpAnswer: "見識"
  },
  {
    wordNo: 1207,
    word: "caution",
    meaning: "用心",
    sentence: "act with (   )",
    jp: "用心して行動する",
    jpBlank: "(   )して行動する",
    jpAnswer: "用心"
  },
  {
    wordNo: 1207,
    word: "Caution",
    meaning: "警告",
    sentence: "(   )! Roadworks!",
    jp: "注意！道路工事中！",
    jpBlank: "(   )！道路工事中！",
    jpAnswer: "注意"
  },
  {
    wordNo: 1207,
    word: "cautioned",
    meaning: "～に注意［警告］を与える",
    sentence: "The coach (   ) all the players.",
    jp: "監督は全選手に注意を与えた。",
    jpBlank: "監督は全選手に(   )を与えた。",
    jpAnswer: "注意"
  },
  {
    wordNo: 1208,
    word: "will",
    meaning: "意志",
    sentence: "against my (   )",
    jp: "意志に反して",
    jpBlank: "(   )に反して",
    jpAnswer: "意志"
  },
  {
    wordNo: 1208,
    word: "will",
    meaning: "遺書",
    sentence: "make a (   )",
    jp: "遺言書を作成する",
    jpBlank: "(   )を作成する",
    jpAnswer: "遺言書"
  },
  {
    wordNo: 1209,
    word: "options",
    meaning: "選択",
    sentence: "consider other (   )",
    jp: "ほかの選択肢を考える",
    jpBlank: "ほかの(   )肢を考える",
    jpAnswer: "選択"
  },
  {
    wordNo: 1210,
    word: "prospect",
    meaning: "見通し，展望",
    sentence: "the (   ) of becoming a father",
    jp: "自分が父親になることを考えると（父親になることの見通し）",
    jpBlank: "自分が父親になることを(   )（父親になることの見通し）",
    jpAnswer: "考えると"
  },
  {
    wordNo: 1211,
    word: "cherish",
    meaning: "大切にする",
    sentence: "(   ) the memories of that day",
    jp: "その日の思い出を大切にする",
    jpBlank: "その日の思い出を(   )",
    jpAnswer: "大切にする"
  },
  {
    wordNo: 1212,
    word: "intend",
    meaning: "（to do）～するつもりだ",
    sentence: "(   ) to see the movie",
    jp: "その映画を見るつもりだ",
    jpBlank: "その映画を見る(   )だ",
    jpAnswer: "つもり"
  },
  {
    wordNo: 1213,
    word: "suspect",
    meaning: "はないかと思う",
    sentence: "The police (   ) that she stole the money.",
    jp: "警察は彼女がそのお金を盗んだのではないかと思っている。",
    jpBlank: "警察は彼女がそのお金を盗んだので(   )。",
    jpAnswer: "はないかと思っている"
  },
  {
    wordNo: 1213,
    word: "suspect",
    meaning: "～を疑う",
    sentence: "We (   ) that man.",
    jp: "あの男が怪しいと思っている（疑っている）。",
    jpBlank: "あの男が(   )と思っている（疑っている）。",
    jpAnswer: "怪しい"
  },
  {
    wordNo: 1213,
    word: "suspect",
    meaning: "容疑者",
    sentence: "the prime (   )",
    jp: "有力な容疑者",
    jpBlank: "有力な(   )",
    jpAnswer: "容疑者"
  },
  {
    wordNo: 1214,
    word: "identify",
    meaning: "特定する",
    sentence: "(   ) the fingerprints",
    jp: "その指紋を特定する",
    jpBlank: "その指紋を(   )",
    jpAnswer: "特定する"
  },
  {
    wordNo: 1214,
    word: "identify",
    meaning: "同一視する",
    sentence: "Never (   ) happiness with money.",
    jp: "幸福を金と同一視するな。",
    jpBlank: "幸福を金と(   )するな。",
    jpAnswer: "同一視"
  },
  {
    wordNo: 1214,
    word: "identify",
    meaning: "共感する",
    sentence: "(   ) with that character",
    jp: "そのキャラクターに共感する",
    jpBlank: "そのキャラクターに(   )",
    jpAnswer: "共感する"
  },
  {
    wordNo: 1215,
    word: "permitted",
    meaning: "許可する",
    sentence: "Parking is not (   ) here.",
    jp: "ここでは駐車は許可されていない。",
    jpBlank: "ここでは駐車は(   )されていない。",
    jpAnswer: "許可"
  },
  {
    wordNo: 1215,
    word: "permit",
    meaning: "許可証",
    sentence: "a work (   )",
    jp: "就業許可証",
    jpBlank: "就業(   )",
    jpAnswer: "許可証"
  },
  {
    wordNo: 1216,
    word: "acknowledge",
    meaning: "認める",
    sentence: "(   ) the need for change",
    jp: "変化の必要性を認める",
    jpBlank: "変化の必要性を(   )",
    jpAnswer: "認める"
  },
  {
    wordNo: 1217,
    word: "perceive",
    meaning: "認識する",
    sentence: "(   ) the discovery as a major breakthrough",
    jp: "その発見を飛躍的な進歩と認識する",
    jpBlank: "その発見を飛躍的な進歩と(   )",
    jpAnswer: "認識する"
  },
  {
    wordNo: 1217,
    word: "perceive",
    meaning: "気づく",
    sentence: "(   ) a change in his expression",
    jp: "彼の表情の変化に気づく",
    jpBlank: "彼の表情の変化に(   )",
    jpAnswer: "気づく"
  },
  {
    wordNo: 1218,
    word: "evaluate",
    meaning: "評価する",
    sentence: "(   ) the employees' performances",
    jp: "従業員の仕事ぶりを評価する",
    jpBlank: "従業員の仕事ぶりを(   )",
    jpAnswer: "評価する"
  },
  {
    wordNo: 1219,
    word: "cultivate",
    meaning: "耕す",
    sentence: "(   ) the land",
    jp: "土地を耕す",
    jpBlank: "土地を(   )",
    jpAnswer: "耕す"
  },
  {
    wordNo: 1219,
    word: "cultivate",
    meaning: "を育む",
    sentence: "(   ) a relationship with her",
    jp: "彼女との人間関係を育む",
    jpBlank: "彼女との人間関係(   )",
    jpAnswer: "を育む"
  },
  {
    wordNo: 1219,
    word: "cultivate",
    meaning: "を磨く",
    sentence: "(   ) a sense of beauty",
    jp: "美の感覚を磨く",
    jpBlank: "美の感覚(   )",
    jpAnswer: "を磨く"
  },
  {
    wordNo: 1220,
    word: "shade",
    meaning: "日陰",
    sentence: "sit in the (   )",
    jp: "日陰に座る",
    jpBlank: "(   )に座る",
    jpAnswer: "日陰"
  },
  {
    wordNo: 1220,
    word: "shades",
    meaning: "違い",
    sentence: "\"Shade\" has several (   ) of meaning.",
    jp: "「shade」にはいくつかの微細な違いがある。",
    jpBlank: "「shade」にはいくつかの微細な(   )がある。",
    jpAnswer: "違い"
  },
  {
    wordNo: 1221,
    word: "breeze",
    meaning: "そよ風",
    sentence: "feel a sea (   )",
    jp: "海のそよ風を感じる",
    jpBlank: "海の(   )を感じる",
    jpAnswer: "そよ風"
  },
  {
    wordNo: 1222,
    word: "Desert",
    meaning: "砂漠",
    sentence: "the Sahara (   )",
    jp: "サハラ砂漠",
    jpBlank: "サハラ(   )",
    jpAnswer: "砂漠"
  },
  {
    wordNo: 1222,
    word: "deserted",
    meaning: "見捨てる",
    sentence: "She (   ) her children.",
    jp: "彼女は子供たちを見捨てた。",
    jpBlank: "彼女は子供たちを(   )。",
    jpAnswer: "見捨てた"
  },
  {
    wordNo: 1223,
    word: "fog",
    meaning: "霧",
    sentence: "The dense (   ) cleared.",
    jp: "濃い霧が晴れた。",
    jpBlank: "濃い(   )が晴れた。",
    jpAnswer: "霧"
  },
  {
    wordNo: 1224,
    word: "Moisture",
    meaning: "湿気",
    sentence: "(   ) is essential for keeping your skin youthful.",
    jp: "湿気は皮膚を若々しく保つのに不可欠だ。",
    jpBlank: "(   )は皮膚を若々しく保つのに不可欠だ。",
    jpAnswer: "湿気"
  },
  {
    wordNo: 1225,
    word: "damp",
    meaning: "湿った，じとじとした",
    sentence: "My shirt is still (   ).",
    jp: "シャツがまだ湿っている。",
    jpBlank: "シャツがまだ(   )いる。",
    jpAnswer: "湿って"
  },
  {
    wordNo: 1226,
    word: "path",
    meaning: "道",
    sentence: "follow a (   ) to the mountaintop",
    jp: "山頂への道をたどる",
    jpBlank: "山頂への(   )をたどる",
    jpAnswer: "道"
  },
  {
    wordNo: 1226,
    word: "path",
    meaning: "道",
    sentence: "a (   ) to success",
    jp: "成功への道",
    jpBlank: "成功への(   )",
    jpAnswer: "道"
  },
  {
    wordNo: 1227,
    word: "trail",
    meaning: "山道",
    sentence: "a hiking (   )",
    jp: "ハイキングコース［山道］",
    jpBlank: "ハイキングコース［(   )］",
    jpAnswer: "山道"
  },
  {
    wordNo: 1227,
    word: "trail",
    meaning: "跡",
    sentence: "be on the (   ) of a bear",
    jp: "クマを追跡している（クマの跡を追っている）",
    jpBlank: "クマを追(   )している（クマの跡を追っている）",
    jpAnswer: "跡"
  },
  {
    wordNo: 1227,
    word: "trail",
    meaning: "爪痕",
    sentence: "Hurricane Noel left a (   ) of destruction behind it.",
    jp: "ハリケーン・ノエルは被害の爪痕を残した。",
    jpBlank: "ハリケーン・ノエルは被害の(   )を残した。",
    jpAnswer: "爪痕"
  },
  {
    wordNo: 1228,
    word: "stream",
    meaning: "小川",
    sentence: "a mountain (   )",
    jp: "谷川",
    jpBlank: "谷(   )",
    jpAnswer: "川"
  },
  {
    wordNo: 1228,
    word: "stream",
    meaning: "流れ",
    sentence: "an endless (   ) of visitors",
    jp: "途切れることのない訪問客の流れ",
    jpBlank: "途切れることのない訪問客の(   )",
    jpAnswer: "流れ"
  },
  {
    wordNo: 1229,
    word: "tide",
    meaning: "潮",
    sentence: "The (   ) is in [out].",
    jp: "満［干］潮である。",
    jpBlank: "満［干］(   )である。",
    jpAnswer: "潮"
  },
  {
    wordNo: 1229,
    word: "tide",
    meaning: "時流",
    sentence: "go with the (   ) of the times",
    jp: "時流に乗る",
    jpBlank: "(   )に乗る",
    jpAnswer: "時流"
  },
  {
    wordNo: 1230,
    word: "reefs",
    meaning: "礁",
    sentence: "coral (   )",
    jp: "サンゴ礁",
    jpBlank: "サンゴ(   )",
    jpAnswer: "礁"
  },
  {
    wordNo: 1231,
    word: "habitat",
    meaning: "生息地",
    sentence: "the natural (   ) of sea lions",
    jp: "アシカの自然生息地",
    jpBlank: "アシカの自然(   )",
    jpAnswer: "生息地"
  },
  {
    wordNo: 1232,
    word: "volcano",
    meaning: "火山",
    sentence: "That (   ) erupted last year.",
    jp: "その火山は昨年噴火した。",
    jpBlank: "その(   )は昨年噴火した。",
    jpAnswer: "火山"
  },
  {
    wordNo: 1233,
    word: "mine",
    meaning: "鉱山",
    sentence: "work in a coal (   )",
    jp: "炭鉱で働く",
    jpBlank: "炭(   )で働く",
    jpAnswer: "鉱"
  },
  {
    wordNo: 1233,
    word: "mines",
    meaning: "地雷",
    sentence: "lay (   )",
    jp: "地雷を仕掛ける",
    jpBlank: "(   )を仕掛ける",
    jpAnswer: "地雷"
  },
  {
    wordNo: 1234,
    word: "swallow",
    meaning: "ツバメ",
    sentence: "One (   ) does not make a summer.",
    jp: "《ことわざ》一羽のツバメが来たからといって夏になるわけではない。",
    jpBlank: "《ことわざ》一羽の(   )が来たからといって夏になるわけではない。",
    jpAnswer: "ツバメ"
  },
  {
    wordNo: 1234,
    word: "swallow",
    meaning: "飲み込む",
    sentence: "(   ) a capsule",
    jp: "カプセルを飲み込む",
    jpBlank: "カプセルを(   )",
    jpAnswer: "飲み込む"
  },
  {
    wordNo: 1235,
    word: "web",
    meaning: "巣",
    sentence: "weave a (   )",
    jp: "クモが巣を張る",
    jpBlank: "クモが(   )を張る",
    jpAnswer: "巣"
  },
  {
    wordNo: 1235,
    word: "Web",
    meaning: "インターネット",
    sentence: "via the (   )",
    jp: "インターネット経由で",
    jpBlank: "(   )経由で",
    jpAnswer: "インターネット"
  },
  {
    wordNo: 1236,
    word: "mosquito",
    meaning: "蚊",
    sentence: "I was bitten by a (   ).",
    jp: "蚊に刺された。",
    jpBlank: "(   )に刺された。",
    jpAnswer: "蚊"
  },
  {
    wordNo: 1237,
    word: "cattle",
    meaning: "ウシ",
    sentence: "(   ), sheep, and other domestic animals",
    jp: "ウシ，ヒツジとそれ以外の家畜",
    jpBlank: "(   )，ヒツジとそれ以外の家畜",
    jpAnswer: "ウシ"
  },
  {
    wordNo: 1238,
    word: "kitten",
    meaning: "子ネコ",
    sentence: "a lost (   )",
    jp: "迷子の子ネコ",
    jpBlank: "迷子の(   )",
    jpAnswer: "子ネコ"
  },
  {
    wordNo: 1239,
    word: "organisms",
    meaning: "生物",
    sentence: "microscopic (   )",
    jp: "微生物",
    jpBlank: "微(   )",
    jpAnswer: "生物"
  },
  {
    wordNo: 1240,
    word: "wildlife",
    meaning: "野生動物",
    sentence: "the (   ) of the Galapagos Islands",
    jp: "ガラパゴス諸島の野生生物",
    jpBlank: "ガラパゴス諸島の(   )",
    jpAnswer: "野生生物"
  },
  {
    wordNo: 1241,
    word: "beasts",
    meaning: "野獣",
    sentence: "the lion, the king of (   )",
    jp: "百獣の王ライオン",
    jpBlank: "百(   )の王ライオン",
    jpAnswer: "獣"
  },
  {
    wordNo: 1242,
    word: "apes",
    meaning: "類人猿",
    sentence: "great (   )",
    jp: "大型の［遺大な］類人猿",
    jpBlank: "大型の［遺大な］(   )",
    jpAnswer: "類人猿"
  },
  {
    wordNo: 1243,
    word: "flock",
    meaning: "群れ",
    sentence: "a (   ) of crows",
    jp: "カラスの群れ",
    jpBlank: "カラスの(   )",
    jpAnswer: "群れ"
  },
  {
    wordNo: 1243,
    word: "flock",
    meaning: "群れる",
    sentence: "Birds of a feather (   ) together.",
    jp: "《ことわざ》類は友を呼ぶ（同じ羽の鳥は一緒に群れる）。",
    jpBlank: "《ことわざ》類は友を呼ぶ（同じ羽の鳥は一緒に(   )）。",
    jpAnswer: "群れる"
  },
  {
    wordNo: 1244,
    word: "vein",
    meaning: "静脈",
    sentence: "inject a medicine into a (   )",
    jp: "静脈に薬を注射する",
    jpBlank: "(   )に薬を注射する",
    jpAnswer: "静脈"
  },
  {
    wordNo: 1245,
    word: "breed",
    meaning: "繁殖する",
    sentence: "Rabbits (   ) all year round.",
    jp: "ウサギは年中繁殖する。",
    jpBlank: "ウサギは年中(   )。",
    jpAnswer: "繁殖する"
  },
  {
    wordNo: 1245,
    word: "breed",
    meaning: "繁殖させる",
    sentence: "(   ) sheep for the market",
    jp: "出荷用にヒツジを繁殖させる",
    jpBlank: "出荷用にヒツジを(   )",
    jpAnswer: "繁殖させる"
  },
  {
    wordNo: 1245,
    word: "breeds",
    meaning: "を生み出す",
    sentence: "Poverty (   ) terrorism.",
    jp: "貧困がテロを生み出す。",
    jpBlank: "貧困がテロ(   )。",
    jpAnswer: "を生み出す"
  },
  {
    wordNo: 1245,
    word: "breed",
    meaning: "品種",
    sentence: "Shiba-inu is my favorite (   ).",
    jp: "柴犬は私の好きな血統（品種）だ。",
    jpBlank: "柴犬は私の好きな血統（(   )）だ。",
    jpAnswer: "品種"
  },
  {
    wordNo: 1246,
    word: "reproduce",
    meaning: "繁殖する",
    sentence: "The virus can (   ) rapidly.",
    jp: "ウイルスは急速に繁殖する。",
    jpBlank: "ウイルスは急速に(   )。",
    jpAnswer: "繁殖する"
  },
  {
    wordNo: 1246,
    word: "reproduce",
    meaning: "～を複製する",
    sentence: "(   ) bacteria",
    jp: "バクテリアを繁殖させる（複製する）",
    jpBlank: "バクテリアを(   )させる（複製する）",
    jpAnswer: "繁殖"
  },
  {
    wordNo: 1246,
    word: "reproduce",
    meaning: "～を再生成する",
    sentence: "permission to (   ) the cartoon",
    jp: "そのマンガを転載（複製）する許可",
    jpBlank: "そのマンガを(   )（複製）する許可",
    jpAnswer: "転載"
  },
  {
    wordNo: 1247,
    word: "talkative",
    meaning: "おしゃべりの",
    sentence: "a (   ) taxi driver",
    jp: "おしゃべりなタクシー運転手",
    jpBlank: "(   )なタクシー運転手",
    jpAnswer: "おしゃべり"
  },
  {
    wordNo: 1248,
    word: "earnest",
    meaning: "真面目な",
    sentence: "make an (   ) effort",
    jp: "真面目に努力する",
    jpBlank: "(   )努力する",
    jpAnswer: "真面目に"
  },
  {
    wordNo: 1248,
    word: "earnest",
    meaning: "真面目な",
    sentence: "work in (   )",
    jp: "真面目に働く",
    jpBlank: "(   )働く",
    jpAnswer: "真面目に"
  },
  {
    wordNo: 1249,
    word: "diligent",
    meaning: "勤勉な",
    sentence: "a (   ) student",
    jp: "勤勉な学生",
    jpBlank: "(   )学生",
    jpAnswer: "勤勉な"
  },
  {
    wordNo: 1250,
    word: "principal",
    meaning: "主要な",
    sentence: "the country's (   ) exports",
    jp: "その国の主な輸出品",
    jpBlank: "その国の(   )輸出品",
    jpAnswer: "主な"
  },
  {
    wordNo: 1250,
    word: "principal's",
    meaning: "校長",
    sentence: "the (   ) office",
    jp: "校長室",
    jpBlank: "(   )室",
    jpAnswer: "校長"
  },
  {
    wordNo: 1251,
    word: "prime",
    meaning: "最も重要な",
    sentence: "the (   ) minister of Japan",
    jp: "日本の首相",
    jpBlank: "日本の(   )",
    jpAnswer: "首相"
  },
  {
    wordNo: 1251,
    word: "prime",
    meaning: "最も重要な",
    sentence: "1 is not a (   ) number.",
    jp: "1は素数（主要な数）ではない。",
    jpBlank: "1は(   )（主要な数）ではない。",
    jpAnswer: "素数"
  },
  {
    wordNo: 1252,
    word: "definite",
    meaning: "明確な",
    sentence: "a (   ) answer",
    jp: "明確な答え",
    jpBlank: "(   )答え",
    jpAnswer: "明確な"
  },
  {
    wordNo: 1253,
    word: "evident",
    meaning: "明らかな",
    sentence: "It was (   ) that he was not telling the truth.",
    jp: "彼が真実を言っていないのは明らかだった。",
    jpBlank: "彼が真実を言っていないのは(   )だった。",
    jpAnswer: "明らか"
  },
  {
    wordNo: 1254,
    word: "prominent",
    meaning: "目立った",
    sentence: "The statue stood in a (   ) position.",
    jp: "その像は目立つ場所にあった。",
    jpBlank: "その像は(   )場所にあった。",
    jpAnswer: "目立つ"
  },
  {
    wordNo: 1254,
    word: "prominent",
    meaning: "著名な",
    sentence: "a (   ) Japanese scientist",
    jp: "著名な日本人科学者",
    jpBlank: "(   )日本人科学者",
    jpAnswer: "著名な"
  },
  {
    wordNo: 1255,
    word: "marked",
    meaning: "際立った",
    sentence: "a (   ) change in his behavior",
    jp: "彼の行動の際立った変化",
    jpBlank: "彼の行動の(   )変化",
    jpAnswer: "際立った"
  },
  {
    wordNo: 1256,
    word: "grace",
    meaning: "優雅さ",
    sentence: "the (   ) of the dancer",
    jp: "そのダンサーの優雅さ",
    jpBlank: "そのダンサーの(   )",
    jpAnswer: "優雅さ"
  },
  {
    wordNo: 1256,
    word: "grace",
    meaning: "（食事の前の）感謝の祈り",
    sentence: "say (   ) before meals",
    jp: "食事の前にお祈りをする",
    jpBlank: "食事の前に(   )をする",
    jpAnswer: "お祈り"
  },
  {
    wordNo: 1257,
    word: "charm",
    meaning: "魅力",
    sentence: "have enormous (   )",
    jp: "大きな魅力がある",
    jpBlank: "大きな(   )がある",
    jpAnswer: "魅力"
  },
  {
    wordNo: 1257,
    word: "charm",
    meaning: "お守り",
    sentence: "wear a good-luck (   )",
    jp: "お守りを身につけている",
    jpBlank: "(   )を身につけている",
    jpAnswer: "お守り"
  },
  {
    wordNo: 1258,
    word: "fancy",
    meaning: "高級な",
    sentence: "a (   ) French restaurant",
    jp: "高級なフレンチレストラン",
    jpBlank: "(   )フレンチレストラン",
    jpAnswer: "高級な"
  },
  {
    wordNo: 1258,
    word: "fancy",
    meaning: "高級な",
    sentence: "I (   ) some cheesecake.",
    jp: "チーズケーキが食べたい。",
    jpBlank: "チーズケーキが(   )。",
    jpAnswer: "食べたい"
  },
  {
    wordNo: 1258,
    word: "fancy",
    meaning: "高級な",
    sentence: "I (   ) that I have seen him.",
    jp: "彼を見かけた気がする。",
    jpBlank: "彼を見かけた(   )。",
    jpAnswer: "気がする"
  },
  {
    wordNo: 1259,
    word: "rational",
    meaning: "理性的な",
    sentence: "make a (   ) decision",
    jp: "理性的な決定をする",
    jpBlank: "(   )決定をする",
    jpAnswer: "理性的な"
  },
  {
    wordNo: 1260,
    word: "magnificent",
    meaning: "壮大な",
    sentence: "a (   ) view of Mt. Fuji",
    jp: "富士山の壮大な眺め",
    jpBlank: "富士山の(   )眺め",
    jpAnswer: "壮大な"
  },
  {
    wordNo: 1261,
    word: "superior",
    meaning: "より優れている",
    sentence: "Your bike is (   ) to mine.",
    jp: "君の自転車は私のより優れている。",
    jpBlank: "君の自転車は私の(   )。",
    jpAnswer: "より優れている"
  },
  {
    wordNo: 1261,
    word: "superior",
    meaning: "上司",
    sentence: "his immediate (   )",
    jp: "彼の直属の上司",
    jpBlank: "彼の直属の(   )",
    jpAnswer: "上司"
  },
  {
    wordNo: 1262,
    word: "loyal",
    meaning: "忠実な",
    sentence: "a (   ) supporter of the team",
    jp: "そのチームの忠実な支持者",
    jpBlank: "そのチームの(   )支持者",
    jpAnswer: "忠実な"
  },
  {
    wordNo: 1263,
    word: "horrible",
    meaning: "とてもひどい",
    sentence: "That fish looks (   ) but tastes terrific.",
    jp: "その魚は見かけはひどいが，味はすばらしい。",
    jpBlank: "その魚は見かけは(   )が，味はすばらしい。",
    jpAnswer: "ひどい"
  },
  {
    wordNo: 1264,
    word: "miserable",
    meaning: "悲惨な",
    sentence: "lead a (   ) life",
    jp: "悲惨な生活を送る",
    jpBlank: "(   )生活を送る",
    jpAnswer: "悲惨な"
  },
  {
    wordNo: 1265,
    word: "dull",
    meaning: "退屈な",
    sentence: "a (   ) TV program",
    jp: "退屈なテレビ番組",
    jpBlank: "(   )テレビ番組",
    jpAnswer: "退屈な"
  },
  {
    wordNo: 1265,
    word: "dull",
    meaning: "悪い",
    sentence: "a (   ) knife",
    jp: "切れ味の悪いナイフ",
    jpBlank: "切れ味の(   )ナイフ",
    jpAnswer: "悪い"
  },
  {
    wordNo: 1265,
    word: "dull",
    meaning: "鈍痛",
    sentence: "a (   ) pain in my back",
    jp: "腰の鈍痛",
    jpBlank: "腰の(   )",
    jpAnswer: "鈍痛"
  },
  {
    wordNo: 1266,
    word: "nasty",
    meaning: "不快な",
    sentence: "leave a (   ) taste in my mouth",
    jp: "後味が悪い（口の中に嫌な味を残す）",
    jpBlank: "後味が(   )（口の中に嫌な味を残す）",
    jpAnswer: "悪い"
  },
  {
    wordNo: 1267,
    word: "insane",
    meaning: "正気でない",
    sentence: "Have you gone (   )?",
    jp: "正気を失ったか？",
    jpBlank: "正気を(   )か？",
    jpAnswer: "失った"
  },
  {
    wordNo: 1268,
    word: "ridiculous",
    meaning: "馬鹿げた",
    sentence: "I believe that lowering the voting age is a (   ) idea.",
    jp: "選挙年齢を引き下げるのはばかげた考えだと思う。",
    jpBlank: "選挙年齢を引き下げるのは(   )考えだと思う。",
    jpAnswer: "ばかげた"
  },
  {
    wordNo: 1269,
    word: "rotten",
    meaning: "腐った",
    sentence: "(   ) eggs",
    jp: "腐った卵",
    jpBlank: "(   )卵",
    jpAnswer: "腐った"
  },
  {
    wordNo: 1270,
    word: "notorious",
    meaning: "で悪名高い",
    sentence: "That clothing shop is (   ) for its poor quality.",
    jp: "その服屋は低品質で悪名高い。",
    jpBlank: "その服屋は低品質(   )。",
    jpAnswer: "で悪名高い"
  },
  {
    wordNo: 1271,
    word: "evil",
    meaning: "悪い",
    sentence: "an (   ) spirit",
    jp: "悪霊",
    jpBlank: "(   )霊",
    jpAnswer: "悪"
  },
  {
    wordNo: 1271,
    word: "evil",
    meaning: "悪",
    sentence: "Racism is a social (   ).",
    jp: "人種差別は社会的悪だ。",
    jpBlank: "人種差別は社会的(   )だ。",
    jpAnswer: "悪"
  },
  {
    wordNo: 1272,
    word: "mess",
    meaning: "散らかった状態",
    sentence: "make a (   ) of the room",
    jp: "部屋をめちゃくちゃにする",
    jpBlank: "部屋を(   )にする",
    jpAnswer: "めちゃくちゃ"
  },
  {
    wordNo: 1272,
    word: "mess",
    meaning: "散らかった状態",
    sentence: "Don't (   ) with me!",
    jp: "ふざけるな（私をからかうな）！",
    jpBlank: "(   )な（私をからかうな）！",
    jpAnswer: "ふざける"
  },
  {
    wordNo: 1273,
    word: "vast",
    meaning: "広大な",
    sentence: "a (   ) palace",
    jp: "広大な宮殿",
    jpBlank: "(   )宮殿",
    jpAnswer: "広大な"
  },
  {
    wordNo: 1273,
    word: "vast",
    meaning: "莫大な",
    sentence: "a (   ) amount of money",
    jp: "巨額のお金（莫大な量のお金）",
    jpBlank: "(   )のお金（莫大な量のお金）",
    jpAnswer: "巨額"
  },
  {
    wordNo: 1274,
    word: "huge",
    meaning: "巨大な",
    sentence: "a (   ) elephant",
    jp: "巨大なゾウ",
    jpBlank: "(   )ゾウ",
    jpAnswer: "巨大な"
  },
  {
    wordNo: 1275,
    word: "tiny",
    meaning: "とても小さな",
    sentence: "a (   ) hole in the wall",
    jp: "壁にあいたとても小さな穴",
    jpBlank: "壁にあいた(   )穴",
    jpAnswer: "とても小さな"
  },
  {
    wordNo: 1276,
    word: "sphere",
    meaning: "球体",
    sentence: "a perfect (   )",
    jp: "完全な球体",
    jpBlank: "完全な(   )",
    jpAnswer: "球体"
  },
  {
    wordNo: 1276,
    word: "sphere",
    meaning: "領域",
    sentence: "his achievements in the diplomatic (   )",
    jp: "外交面（領域）での彼の業績",
    jpBlank: "外交(   )（領域）での彼の業績",
    jpAnswer: "面"
  },
  {
    wordNo: 1277,
    word: "strip",
    meaning: "細長い一片",
    sentence: "a (   ) of paper",
    jp: "細長い紙片",
    jpBlank: "細長い(   )",
    jpAnswer: "紙片"
  },
  {
    wordNo: 1277,
    word: "strip",
    meaning: "～を脱ぐ",
    sentence: "(   ) (down) to the waist",
    jp: "上半身裸になる（腰まで脱ぐ）",
    jpBlank: "上半身(   )になる（腰まで脱ぐ）",
    jpAnswer: "裸"
  },
  {
    wordNo: 1277,
    word: "strip",
    meaning: "奪う",
    sentence: "(   ) him of his rank",
    jp: "彼から地位を奪う",
    jpBlank: "彼から地位を(   )",
    jpAnswer: "奪う"
  },
  {
    wordNo: 1278,
    word: "vessel",
    meaning: "管",
    sentence: "a blood (   ) in the brain",
    jp: "脳内の血管",
    jpBlank: "脳内の血(   )",
    jpAnswer: "管"
  },
  {
    wordNo: 1278,
    word: "vessel",
    meaning: "船",
    sentence: "a cargo (   )",
    jp: "貨物船",
    jpBlank: "貨物(   )",
    jpAnswer: "船"
  },
  {
    wordNo: 1279,
    word: "internal",
    meaning: "内部の",
    sentence: "(   ) organs",
    jp: "内臓（内部の臓器）",
    jpBlank: "内(   )（内部の臓器）",
    jpAnswer: "臓"
  },
  {
    wordNo: 1279,
    word: "internal",
    meaning: "国内の",
    sentence: "the (   ) problems of Japan",
    jp: "日本の国内問題",
    jpBlank: "日本の(   )問題",
    jpAnswer: "国内"
  },
  {
    wordNo: 1280,
    word: "mobile",
    meaning: "流動的な",
    sentence: "a (   ) society",
    jp: "流動的な社会",
    jpBlank: "(   )社会",
    jpAnswer: "流動的な"
  },
  {
    wordNo: 1280,
    word: "mobile",
    meaning: "携帯電話",
    sentence: "Call me on my (   ).",
    jp: "私の携帯電話に電話してください。",
    jpBlank: "私の(   )に電話してください。",
    jpAnswer: "携帯電話"
  },
  {
    wordNo: 1281,
    word: "steep",
    meaning: "険しい",
    sentence: "climb (   ) stone steps",
    jp: "急な石段を上る",
    jpBlank: "(   )石段を上る",
    jpAnswer: "急な"
  },
  {
    wordNo: 1281,
    word: "steep",
    meaning: "（増減が）急激な",
    sentence: "a (   ) price rise",
    jp: "物価の急騰",
    jpBlank: "物価の(   )",
    jpAnswer: "急騰"
  },
  {
    wordNo: 1282,
    word: "intense",
    meaning: "強烈な",
    sentence: "(   ) pressure to succeed",
    jp: "成功しなければという強烈な重圧",
    jpBlank: "成功しなければという(   )重圧",
    jpAnswer: "強烈な"
  },
  {
    wordNo: 1283,
    word: "inevitable",
    meaning: "避けられない",
    sentence: "an (   ) result",
    jp: "避けられない結果",
    jpBlank: "(   )結果",
    jpAnswer: "避けられない"
  },
  {
    wordNo: 1284,
    word: "neutral",
    meaning: "中立の",
    sentence: "a demilitarized (   ) zone",
    jp: "非武装中立地帯",
    jpBlank: "非武装(   )地帯",
    jpAnswer: "中立"
  },
  {
    wordNo: 1284,
    word: "neutral",
    meaning: "（炭素）中立の",
    sentence: "carbon (   )",
    jp: "炭素中立",
    jpBlank: "炭素(   )",
    jpAnswer: "中立"
  },
  {
    wordNo: 1285,
    word: "brief",
    meaning: "短い，簡潔な",
    sentence: "have a (   ) conversation with her",
    jp: "彼女と少し話し（手短な会話）をする",
    jpBlank: "彼女と(   )（手短な会話）をする",
    jpAnswer: "少し話し"
  },
  {
    wordNo: 1285,
    word: "brief",
    meaning: "要約",
    sentence: "in (   )",
    jp: "要するに（手短に言えば）",
    jpBlank: "要するに（(   )に言えば）",
    jpAnswer: "手短"
  },
  {
    wordNo: 1286,
    word: "bare",
    meaning: "むき出しの",
    sentence: "Her arms were (   ).",
    jp: "彼女の腕はむき出しだった。",
    jpBlank: "彼女の腕は(   )だった。",
    jpAnswer: "むき出し"
  },
  {
    wordNo: 1286,
    word: "bare",
    meaning: "最低限の",
    sentence: "the (   ) necessities of life",
    jp: "最低限の生活必需品",
    jpBlank: "(   )生活必需品",
    jpAnswer: "最低限の"
  },
  {
    wordNo: 1287,
    word: "mutual",
    meaning: "相互の",
    sentence: "promote (   ) understanding",
    jp: "相互の理解を促進させる",
    jpBlank: "(   )理解を促進させる",
    jpAnswer: "相互の"
  },
  {
    wordNo: 1287,
    word: "mutual",
    meaning: "共通の",
    sentence: "a (   ) friend",
    jp: "共通の友だち",
    jpBlank: "(   )友だち",
    jpAnswer: "共通の"
  },
  {
    wordNo: 1288,
    word: "potential",
    meaning: "潜在的な",
    sentence: "a (   ) customer",
    jp: "将来の（潜在的な）顧客",
    jpBlank: "将来の（(   )な）顧客",
    jpAnswer: "潜在的"
  },
  {
    wordNo: 1288,
    word: "potential",
    meaning: "可能性",
    sentence: "That child actor has a lot of (   ).",
    jp: "あの子役は大きな可能性がある。",
    jpBlank: "あの子役は大きな(   )がある。",
    jpAnswer: "可能性"
  },
  {
    wordNo: 1289,
    word: "tough",
    meaning: "たくましい",
    sentence: "a (   ) soldier",
    jp: "たくましい兵士",
    jpBlank: "(   )兵士",
    jpAnswer: "たくましい"
  },
  {
    wordNo: 1289,
    word: "tough",
    meaning: "厳しい",
    sentence: "have a (   ) time",
    jp: "厳しい時間を過ごす",
    jpBlank: "(   )時間を過ごす",
    jpAnswer: "厳しい"
  },
  {
    wordNo: 1290,
    word: "conventional",
    meaning: "従来の",
    sentence: "(   ) weapons",
    jp: "通常兵器（従来の兵器）",
    jpBlank: "通常兵器（(   )の兵器）",
    jpAnswer: "従来"
  },
  {
    wordNo: 1291,
    word: "Supreme",
    meaning: "最高位の",
    sentence: "the (   ) Court",
    jp: "最高裁判所",
    jpBlank: "(   )裁判所",
    jpAnswer: "最高"
  },
  {
    wordNo: 1292,
    word: "resembles",
    meaning: "似ている",
    sentence: "Peter (   ) his father in every way.",
    jp: "ピーターはあらゆる点で父親に似ている。",
    jpBlank: "ピーターはあらゆる点で父親に(   )。",
    jpAnswer: "似ている"
  },
  {
    wordNo: 1293,
    word: "contrary",
    meaning: "それどころか",
    sentence: "Roger is not stupid; on the (   ), he is a genius.",
    jp: "ロジャーはばかではない。それどころか天才だ。",
    jpBlank: "ロジャーはばかではない。(   )天才だ。",
    jpAnswer: "それどころか"
  },
  {
    wordNo: 1293,
    word: "Contrary",
    meaning: "（to ～）～とは反対に",
    sentence: "(   ) to popular belief",
    jp: "世間の考えとは逆に",
    jpBlank: "世間の考えとは(   )に",
    jpAnswer: "逆"
  },
  {
    wordNo: 1293,
    word: "contrary",
    meaning: "逆の",
    sentence: "evidence to the (   )",
    jp: "その逆の証拠",
    jpBlank: "その(   )証拠",
    jpAnswer: "逆の"
  },
  {
    wordNo: 1294,
    word: "category",
    meaning: "範疇",
    sentence: "fall into the same (   )",
    jp: "同じ範疇に属する",
    jpBlank: "同じ(   )に属する",
    jpAnswer: "範疇"
  },
  {
    wordNo: 1295,
    word: "scope",
    meaning: "範囲",
    sentence: "limit the (   ) of our activities",
    jp: "私たちの活動範囲を制限する",
    jpBlank: "私たちの活動(   )を制限する",
    jpAnswer: "範囲"
  },
  {
    wordNo: 1296,
    word: "given",
    meaning: "定められた",
    sentence: "a (   ) period of time",
    jp: "ある一定の期間",
    jpBlank: "ある(   )期間",
    jpAnswer: "一定の"
  },
  {
    wordNo: 1296,
    word: "Given",
    meaning: "（～を）考慮すると",
    sentence: "(   ) the situation, you did well.",
    jp: "状況を考慮すれば，君はよくやった。",
    jpBlank: "状況を(   )すれば，君はよくやった。",
    jpAnswer: "考慮"
  },
  {
    wordNo: 1297,
    word: "peculiar",
    meaning: "固有の",
    sentence: "a custom (   ) to Japan",
    jp: "日本固有の習慣",
    jpBlank: "日本(   )習慣",
    jpAnswer: "固有の"
  },
  {
    wordNo: 1297,
    word: "peculiar",
    meaning: "独特な",
    sentence: "a (   ) smell of garlic",
    jp: "にんにく独特な臭い",
    jpBlank: "にんにく(   )臭い",
    jpAnswer: "独特な"
  },
  {
    wordNo: 1298,
    word: "sufficient",
    meaning: "十分な",
    sentence: "(   ) food for everyone",
    jp: "全員に行き渡る十分な食料",
    jpBlank: "全員に行き渡る(   )食料",
    jpAnswer: "十分な"
  },
  {
    wordNo: 1299,
    word: "numerous",
    meaning: "多くの",
    sentence: "on (   ) occasions",
    jp: "多くの場面で",
    jpBlank: "(   )場面で",
    jpAnswer: "多くの"
  },
  {
    wordNo: 1300,
    word: "substantial",
    meaning: "かなりの，たくさんの",
    sentence: "a (   ) breakfast",
    jp: "ボリュームのある（たくさんの）朝食",
    jpBlank: "ボリュームのある（(   )）朝食",
    jpAnswer: "たくさんの"
  },
  {
    wordNo: 1300,
    word: "substantial",
    meaning: "内容のある",
    sentence: "a (   ) workshop",
    jp: "内容のある勉強会",
    jpBlank: "(   )勉強会",
    jpAnswer: "内容のある"
  },
  {
    wordNo: 1301,
    word: "unit",
    meaning: "単位",
    sentence: "The family is the smallest (   ) of society.",
    jp: "家族は社会の最小単位だ。",
    jpBlank: "家族は社会の最小(   )だ。",
    jpAnswer: "単位"
  },
  {
    wordNo: 1302,
    word: "diameter",
    meaning: "直径",
    sentence: "two meters in (   )",
    jp: "直径2メートル",
    jpBlank: "(   )2メートル",
    jpAnswer: "直径"
  },
  {
    wordNo: 1303,
    word: "arithmetic",
    meaning: "算数",
    sentence: "reading, writing, and (   )",
    jp: "読み，書き，算盤（＝算術）",
    jpBlank: "読み，書き，(   )（＝算術）",
    jpAnswer: "算盤"
  },
  {
    wordNo: 1304,
    word: "quantity",
    meaning: "分量，数量",
    sentence: "Quality is more important than (   ).",
    jp: "量より質が重要だ。",
    jpBlank: "(   )より質が重要だ。",
    jpAnswer: "量"
  },
  {
    wordNo: 1305,
    word: "deficiency",
    meaning: "欠乏",
    sentence: "a vitamin (   )",
    jp: "ビタミンの欠乏",
    jpBlank: "ビタミンの(   )",
    jpAnswer: "欠乏"
  },
  {
    wordNo: 1306,
    word: "maximum",
    meaning: "最大限",
    sentence: "This will cost a (   ) of 1,000 dollars.",
    jp: "これは最大で1,000ドルかかります。",
    jpBlank: "これは(   )で1,000ドルかかります。",
    jpAnswer: "最大"
  },
  {
    wordNo: 1307,
    word: "bunch",
    meaning: "束",
    sentence: "a (   ) of flowers",
    jp: "花束",
    jpBlank: "花(   )",
    jpAnswer: "束"
  },
  {
    wordNo: 1308,
    word: "lessen",
    meaning: "～を減らす",
    sentence: "(   ) the risk of human error",
    jp: "人為的ミスのリスクを軽減する",
    jpBlank: "人為的ミスのリスクを(   )する",
    jpAnswer: "軽減"
  },
  {
    wordNo: 1309,
    word: "era",
    meaning: "時代",
    sentence: "the dawn of a new (   )",
    jp: "新たな時代の幕開け",
    jpBlank: "新たな(   )の幕開け",
    jpAnswer: "時代"
  }
],
1310: [
  {
    wordNo: 1310,
    word: "session",
    meaning: "（活動の）期間",
    sentence: "a Q&A (   )",
    jp: "質疑応答の時間",
    jpBlank: "質疑応答の(   )",
    jpAnswer: "時間"
  },
  {
    wordNo: 1310,
    word: "session",
    meaning: "（活動の）期間",
    sentence: "during the Diet (   )",
    jp: "国会会期中に",
    jpBlank: "国会(   )中に",
    jpAnswer: "会期"
  },
  {
    wordNo: 1310,
    word: "session",
    meaning: "（活動の）期間",
    sentence: "a recording (   )",
    jp: "レコーディング（のための集まり）",
    jpBlank: "レコーディング（のための(   )）",
    jpAnswer: "集まり"
  },
  {
    wordNo: 1311,
    word: "pause",
    meaning: "休止",
    sentence: "begin to speak after a long (   )",
    jp: "長い休止の後に話し始める",
    jpBlank: "長い(   )の後に話し始める",
    jpAnswer: "休止"
  },
  {
    wordNo: 1311,
    word: "pause",
    meaning: "休止する",
    sentence: "(   ) and look up",
    jp: "（手を）休めて，顔を上げる",
    jpBlank: "（手を）(   )て，顔を上げる",
    jpAnswer: "休め"
  },
  {
    wordNo: 1312,
    word: "annual",
    meaning: "年に1度の",
    sentence: "the (   ) report",
    jp: "年次報告書",
    jpBlank: "(   )報告書",
    jpAnswer: "年次"
  },
  {
    wordNo: 1312,
    word: "annual",
    meaning: "1年間の",
    sentence: "an (   ) membership fee",
    jp: "年会費",
    jpBlank: "(   )会費",
    jpAnswer: "年"
  },
  {
    wordNo: 1313,
    word: "eternal",
    meaning: "永遠の",
    sentence: "Do you believe in (   ) life?",
    jp: "永遠の命を信じますか？",
    jpBlank: "(   )命を信じますか？",
    jpAnswer: "永遠の"
  },
  {
    wordNo: 1314,
    word: "initial",
    meaning: "最初の",
    sentence: "the (   ) stages of the disease",
    jp: "その病気の初期（最初）の段階",
    jpBlank: "その病気の(   )（最初）の段階",
    jpAnswer: "初期"
  },
  {
    wordNo: 1314,
    word: "initials",
    meaning: "イニシャル",
    sentence: "Her (   ) are A.N.",
    jp: "彼女のイニシャルはA.N.です。",
    jpBlank: "彼女の(   )はA.N.です。",
    jpAnswer: "イニシャル"
  },
  {
    wordNo: 1315,
    word: "prior",
    meaning: "（～より）前の",
    sentence: "(   ) to the meeting",
    jp: "会議の前に",
    jpBlank: "会議の(   )に",
    jpAnswer: "前"
  },
  {
    wordNo: 1315,
    word: "prior",
    meaning: "事前の",
    sentence: "without (   ) knowledge",
    jp: "予備知識なしに",
    jpBlank: "(   )知識なしに",
    jpAnswer: "予備"
  },
  {
    wordNo: 1316,
    word: "subsequent",
    meaning: "あとに続く",
    sentence: "(   ) events",
    jp: "続いて起こった出来事",
    jpBlank: "(   )出来事",
    jpAnswer: "続いて起こった"
  },
  {
    wordNo: 1317,
    word: "Meanwhile",
    meaning: "その間に",
    sentence: "My wife was shopping. (   ), I was waiting in the car.",
    jp: "妻は買い物をしていた。その間，私は車で待っていた。",
    jpBlank: "妻は買い物をしていた。(   )，私は車で待っていた。",
    jpAnswer: "その間"
  },
  {
    wordNo: 1317,
    word: "Meanwhile",
    meaning: "その一方で",
    sentence: "Imports increased by 20%. (   ), exports decreased by 30%.",
    jp: "輸入は20%増加した。その一方で，輸出は30%減少した。",
    jpBlank: "輸入は20%増加した。(   )，輸出は30%減少した。",
    jpAnswer: "その一方で"
  },
  {
    wordNo: 1318,
    word: "routine",
    meaning: "決まりきった仕事",
    sentence: "Sweeping the street in front of my house is part of my daily (   ).",
    jp: "家の前の道を掃くことは日課の一部です。",
    jpBlank: "家の前の道を掃くことは(   )の一部です。",
    jpAnswer: "日課"
  },
  {
    wordNo: 1318,
    word: "routine",
    meaning: "日常の",
    sentence: "be busy with my (   ) work",
    jp: "日常の業務で忙しい",
    jpBlank: "(   )業務で忙しい",
    jpAnswer: "日常の"
  },
  {
    wordNo: 1319,
    word: "souvenir",
    meaning: "記念品",
    sentence: "a (   ) of my trip to France",
    jp: "（私の）フランス旅行の記念品",
    jpBlank: "（私の）フランス旅行の(   )",
    jpAnswer: "記念品"
  },
  {
    wordNo: 1320,
    word: "brick",
    meaning: "れんが",
    sentence: "a (   ) house",
    jp: "れんが造りの家",
    jpBlank: "(   )造りの家",
    jpAnswer: "れんが"
  },
  {
    wordNo: 1320,
    word: "bricks",
    meaning: "積み木",
    sentence: "use my (   ) to make a castle",
    jp: "積み木を使って城を作る",
    jpBlank: "(   )を使って城を作る",
    jpAnswer: "積み木"
  },
  {
    wordNo: 1321,
    word: "pole",
    meaning: "棒，さお",
    sentence: "a 10-foot bamboo (   )",
    jp: "10フィートの竹ざお",
    jpBlank: "10フィートの竹(   )",
    jpAnswer: "ざお"
  },
  {
    wordNo: 1321,
    word: "Pole",
    meaning: "極",
    sentence: "head for the North (   )",
    jp: "北極点を目指す",
    jpBlank: "北(   )点を目指す",
    jpAnswer: "極"
  },
  {
    wordNo: 1322,
    word: "mischief",
    meaning: "いたずら",
    sentence: "a child who loves (   )",
    jp: "いたずら好きな子ども",
    jpBlank: "(   )好きな子ども",
    jpAnswer: "いたずら"
  },
  {
    wordNo: 1323,
    word: "superstition",
    meaning: "迷信",
    sentence: "the (   ) that rooms numbered 4 are unlucky",
    jp: "4号室は不吉であるという迷信",
    jpBlank: "4号室は不吉であるという(   )",
    jpAnswer: "迷信"
  },
  {
    wordNo: 1324,
    word: "storage",
    meaning: "貯蔵",
    sentence: "I need more (   ) space.",
    jp: "もっと多くの貯蔵スペースが必要だ。",
    jpBlank: "もっと多くの(   )スペースが必要だ。",
    jpAnswer: "貯蔵"
  },
  {
    wordNo: 1325,
    word: "shelter",
    meaning: "避難（所）",
    sentence: "take (   ) from the rain",
    jp: "雨宿りする（雨から避難する）",
    jpBlank: "雨宿りする（雨から(   )する）",
    jpAnswer: "避難"
  },
  {
    wordNo: 1325,
    word: "shelter",
    meaning: "住居",
    sentence: "food, clothing, and (   )",
    jp: "衣食住",
    jpBlank: "衣食(   )",
    jpAnswer: "住"
  },
  {
    wordNo: 1326,
    word: "garments",
    meaning: "衣類",
    sentence: "Delicate (   ) should be handwashed.",
    jp: "傷みやすい衣類は手洗いしなければならない。",
    jpBlank: "傷みやすい(   )は手洗いしなければならない。",
    jpAnswer: "衣類"
  },
  {
    wordNo: 1327,
    word: "Canal",
    meaning: "運河",
    sentence: "the Suez (   )",
    jp: "スエズ運河",
    jpBlank: "スエズ(   )",
    jpAnswer: "運河"
  },
  {
    wordNo: 1328,
    word: "cabinet",
    meaning: "戸棚",
    sentence: "put the forms in the filing (   )",
    jp: "書類整理棚にその書類をしまおう",
    jpBlank: "書類整理(   )にその書類をしまおう",
    jpAnswer: "棚"
  },
  {
    wordNo: 1328,
    word: "Cabinet",
    meaning: "内閣",
    sentence: "a member of the (   )",
    jp: "内閣の一員",
    jpBlank: "(   )の一員",
    jpAnswer: "内閣"
  },
  {
    wordNo: 1329,
    word: "incident",
    meaning: "出来事",
    sentence: "The (   ) occurred at around 3 a.m.",
    jp: "その出来事は午前3時ごろに起きた。",
    jpBlank: "その(   )は午前3時ごろに起きた。",
    jpAnswer: "出来事"
  },
  {
    wordNo: 1330,
    word: "circumstances",
    meaning: "状況",
    sentence: "The (   ) are changing minute by minute.",
    jp: "状況は一刻一刻と変化している。",
    jpBlank: "(   )は一刻一刻と変化している。",
    jpAnswer: "状況"
  },
  {
    wordNo: 1331,
    word: "fetch",
    meaning: "（行って）～を取ってくる，（行って）戻る",
    sentence: "(   ) the children from the kindergarten",
    jp: "幼稚園に子どものお迎えに行く",
    jpBlank: "幼稚園に子どもの(   )に行く",
    jpAnswer: "お迎え"
  },
  {
    wordNo: 1332,
    word: "distribute",
    meaning: "～を分配する",
    sentence: "(   ) handouts",
    jp: "プリントを配る",
    jpBlank: "プリントを(   )",
    jpAnswer: "配る"
  },
  {
    wordNo: 1332,
    word: "distributed",
    meaning: "～を分配する",
    sentence: "a widely (   ) plant",
    jp: "広く分布している植物",
    jpBlank: "広く(   )している植物",
    jpAnswer: "分布"
  },
  {
    wordNo: 1333,
    word: "purchase",
    meaning: "購入する",
    sentence: "(   ) an apartment in N.Y.",
    jp: "ニューヨークでマンションを購入する",
    jpBlank: "ニューヨークでマンションを(   )",
    jpAnswer: "購入する"
  },
  {
    wordNo: 1333,
    word: "purchase",
    meaning: "購入",
    sentence: "the (   ) of a luxury car",
    jp: "高級車の購入",
    jpBlank: "高級車の(   )",
    jpAnswer: "購入"
  },
  {
    wordNo: 1334,
    word: "statue",
    meaning: "像",
    sentence: "Let's meet at the Hachiko (   ) at ten.",
    jp: "10時にハチ公（像）の前で会いましょう。",
    jpBlank: "10時にハチ公（(   )）の前で会いましょう。",
    jpAnswer: "像"
  },
  {
    wordNo: 1335,
    word: "sculpture",
    meaning: "彫刻",
    sentence: "The Thinker is a (   ) by Rodin.",
    jp: "「考える人」はロダンの彫刻だ。",
    jpBlank: "「考える人」はロダンの(   )だ。",
    jpAnswer: "彫刻"
  },
  {
    wordNo: 1336,
    word: "myth",
    meaning: "神話",
    sentence: "a (   ) about the safety of nuclear power plants",
    jp: "原子力発電所の安全神話",
    jpBlank: "原子力発電所の安全(   )",
    jpAnswer: "神話"
  },
  {
    wordNo: 1336,
    word: "myths",
    meaning: "神話",
    sentence: "ancient Greek (   )",
    jp: "古代ギリシャ神話",
    jpBlank: "古代ギリシャ(   )",
    jpAnswer: "神話"
  },
  {
    wordNo: 1337,
    word: "crafts",
    meaning: "工芸品",
    sentence: "traditional (   ) of this region",
    jp: "この地域の伝統的な民芸品",
    jpBlank: "この地域の伝統的な(   )",
    jpAnswer: "民芸品"
  },
  {
    wordNo: 1337,
    word: "craft",
    meaning: "（職人の）技術",
    sentence: "the carpenter's (   )",
    jp: "その大工の技",
    jpBlank: "その大工の(   )",
    jpAnswer: "技"
  },
  {
    wordNo: 1337,
    word: "craft",
    meaning: "船",
    sentence: "enemy (   )",
    jp: "敵の船",
    jpBlank: "敵の(   )",
    jpAnswer: "船"
  },
  {
    wordNo: 1338,
    word: "journal",
    meaning: "学会誌",
    sentence: "an academic (   )",
    jp: "学会誌",
    jpBlank: "(   )",
    jpAnswer: "学会誌"
  },
  {
    wordNo: 1338,
    word: "journal",
    meaning: "日記",
    sentence: "keep a (   )",
    jp: "日記をつける",
    jpBlank: "(   )をつける",
    jpAnswer: "日記"
  },
  {
    wordNo: 1339,
    word: "encyclopedia",
    meaning: "百科事典",
    sentence: "a thirty-volume (   )",
    jp: "30巻からなる百科事典",
    jpBlank: "30巻からなる(   )",
    jpAnswer: "百科事典"
  },
  {
    wordNo: 1340,
    word: "heaven",
    meaning: "天国",
    sentence: "go to (   )",
    jp: "天国に行く",
    jpBlank: "(   )に行く",
    jpAnswer: "天国"
  },
  {
    wordNo: 1340,
    word: "heavens",
    meaning: "空",
    sentence: "use a telescope to observe the (   )",
    jp: "望遠鏡を使って空を観察する",
    jpBlank: "望遠鏡を使って(   )を観察する",
    jpAnswer: "空"
  },
  {
    wordNo: 1341,
    word: "funeral",
    meaning: "葬式",
    sentence: "attend a (   )",
    jp: "葬式に出席する",
    jpBlank: "(   )に出席する",
    jpAnswer: "葬式"
  },
  {
    wordNo: 1342,
    word: "souls",
    meaning: "魂",
    sentence: "the (   ) of the dead",
    jp: "死者の魂",
    jpBlank: "死者の(   )",
    jpAnswer: "魂"
  },
  {
    wordNo: 1342,
    word: "soul",
    meaning: "魂",
    sentence: "There was not a (   ) in sight.",
    jp: "人の姿は見えなかった。",
    jpBlank: "人の(   )は見えなかった。",
    jpAnswer: "姿"
  },
  {
    wordNo: 1343,
    word: "priest",
    meaning: "聖職者",
    sentence: "The (   ) crossed himself, saying \"Amen.\"",
    jp: "神父は「アーメン」と言いながら十字を切った。",
    jpBlank: "(   )は「アーメン」と言いながら十字を切った。",
    jpAnswer: "神父"
  },
  {
    wordNo: 1344,
    word: "faith",
    meaning: "信仰",
    sentence: "my (   ) in God",
    jp: "私の神への信仰",
    jpBlank: "私の神への(   )",
    jpAnswer: "信仰"
  },
  {
    wordNo: 1344,
    word: "faith",
    meaning: "信頼",
    sentence: "have [lose] (   ) in him",
    jp: "彼を信頼する [彼への信頼を失う]",
    jpBlank: "彼を(   )する [彼への信頼を失う]",
    jpAnswer: "信頼"
  },
  {
    wordNo: 1345,
    word: "sacred",
    meaning: "神聖な",
    sentence: "Cows are (   ) animals to the Hindus.",
    jp: "ウシはヒンドゥー教徒にとって神聖な動物だ。",
    jpBlank: "ウシはヒンドゥー教徒にとって(   )動物だ。",
    jpAnswer: "神聖な"
  },
  {
    wordNo: 1346,
    word: "divine",
    meaning: "神の",
    sentence: "a (   ) message",
    jp: "神のお告げ",
    jpBlank: "(   )お告げ",
    jpAnswer: "神の"
  },
  {
    wordNo: 1347,
    word: "Muslims",
    meaning: "イスラム教徒",
    sentence: "(   ) fast during Ramadan.",
    jp: "イスラム教徒はラマダンの間，断食をする。",
    jpBlank: "(   )はラマダンの間，断食をする。",
    jpAnswer: "イスラム教徒"
  },
  {
    wordNo: 1348,
    word: "context",
    meaning: "文脈",
    sentence: "The meaning of \"charge\" depends on the (   ).",
    jp: "\"charge\"の意味は文脈によって決まる。",
    jpBlank: "\"charge\"の意味は(   )によって決まる。",
    jpAnswer: "文脈"
  },
  {
    wordNo: 1348,
    word: "context",
    meaning: "状況",
    sentence: "look at the issue in a historical (   )",
    jp: "歴史的状況に照らして，その問題を考える",
    jpBlank: "歴史的(   )に照らして，その問題を考える",
    jpAnswer: "状況"
  },
  {
    wordNo: 1349,
    word: "singular",
    meaning: "単数形の",
    sentence: "a (   ) form",
    jp: "単数形",
    jpBlank: "単数(   )",
    jpAnswer: "形"
  },
  {
    wordNo: 1349,
    word: "singular",
    meaning: "比類なき",
    sentence: "the (   ) beauty of sunset",
    jp: "夕日の比類なき美しさ",
    jpBlank: "夕日の(   )美しさ",
    jpAnswer: "比類なき"
  },
  {
    wordNo: 1349,
    word: "singular",
    meaning: "奇妙な",
    sentence: "a (   ) design",
    jp: "奇妙なデザイン",
    jpBlank: "(   )デザイン",
    jpAnswer: "奇妙な"
  },
  {
    wordNo: 1350,
    word: "command",
    meaning: "言語を操る力",
    sentence: "have a good (   ) of Chinese",
    jp: "中国語が堪能だ（操る力がある）",
    jpBlank: "中国語が(   )だ（操る力がある）",
    jpAnswer: "堪能"
  },
  {
    wordNo: 1350,
    word: "command",
    meaning: "命令",
    sentence: "give the (   ) to attack",
    jp: "攻撃命令を出す",
    jpBlank: "攻撃(   )を出す",
    jpAnswer: "命令"
  },
  {
    wordNo: 1350,
    word: "command",
    meaning: "～を集める",
    sentence: "(   ) great respect",
    jp: "とても尊敬されている（尊敬を集める）",
    jpBlank: "とても尊敬されている（尊敬を(   )）",
    jpAnswer: "集める"
  },
  {
    wordNo: 1350,
    word: "commands",
    meaning: "～を見渡せる",
    sentence: "This hill (   ) a fine view.",
    jp: "この丘からよい景色が見られる。",
    jpBlank: "この丘からよい景色が(   )。",
    jpAnswer: "見られる"
  },
  {
    wordNo: 1351,
    word: "instance",
    meaning: "例",
    sentence: "Take Lucy, for (   ).",
    jp: "たとえばルーシーを例に取り上げよう。",
    jpBlank: "たとえばルーシーを(   )に取り上げよう。",
    jpAnswer: "例"
  },
  {
    wordNo: 1352,
    word: "dialogues",
    meaning: "会話",
    sentence: "a book of English (   )",
    jp: "英会話集",
    jpBlank: "英(   )集",
    jpAnswer: "会話"
  },
  {
    wordNo: 1352,
    word: "dialogue",
    meaning: "対話，会話",
    sentence: "a (   ) between two baseball players",
    jp: "野球選手2人の対談",
    jpBlank: "野球選手2人の(   )",
    jpAnswer: "対談"
  },
  {
    wordNo: 1353,
    word: "usage",
    meaning: "語法",
    sentence: "grammar and (   )",
    jp: "文法と語法",
    jpBlank: "文法と(   )",
    jpAnswer: "語法"
  },
  {
    wordNo: 1354,
    word: "vowels",
    meaning: "母音",
    sentence: "\"banana\" has three (   ).",
    jp: "\"banana\"には母音が3つある。",
    jpBlank: "\"banana\"には(   )が3つある。",
    jpAnswer: "母音"
  },
  {
    wordNo: 1355,
    word: "pronoun",
    meaning: "代名詞",
    sentence: "a personal (   )",
    jp: "人称代名詞",
    jpBlank: "人称(   )",
    jpAnswer: "代名詞"
  },
  {
    wordNo: 1356,
    word: "accent",
    meaning: "なまり",
    sentence: "He speaks English with a strong German (   ).",
    jp: "彼は強いドイツ語のアクセントを話す。",
    jpBlank: "彼は強いドイツ語の(   )を話す。",
    jpAnswer: "アクセント"
  },
  {
    wordNo: 1356,
    word: "accent",
    meaning: "アクセント",
    sentence: "put the (   ) on the first syllable",
    jp: "第1音節にアクセントを置く",
    jpBlank: "第1音節に(   )を置く",
    jpAnswer: "アクセント"
  },
  {
    wordNo: 1357,
    word: "outline",
    meaning: "～の要点を述べる，～の輪郭を描く",
    sentence: "(   ) the plan to him",
    jp: "彼にその計画の概要を説明する",
    jpBlank: "彼にその計画の(   )を説明する",
    jpAnswer: "概要"
  },
  {
    wordNo: 1358,
    word: "remote",
    meaning: "地理的に辺鄙な，遠い",
    sentence: "live in a (   ) village",
    jp: "辺鄙な村に住んでいる",
    jpBlank: "(   )な村に住んでいる",
    jpAnswer: "辺鄙"
  },
  {
    wordNo: 1358,
    word: "remote",
    meaning: "遠い",
    sentence: "the (   ) past",
    jp: "遠い過去",
    jpBlank: "(   )過去",
    jpAnswer: "遠い"
  },
  {
    wordNo: 1359,
    word: "ambition",
    meaning: "（強い）願望，野心",
    sentence: "fulfill [realize] my (   ) to be a pilot",
    jp: "パイロットになるという望みを叶える",
    jpBlank: "パイロットになるという(   )を叶える",
    jpAnswer: "望み"
  },
  {
    wordNo: 1360,
    word: "temper",
    meaning: "気質",
    sentence: "have a violent (   )",
    jp: "荒い気性だ",
    jpBlank: "荒い(   )だ",
    jpAnswer: "気性"
  },
  {
    wordNo: 1360,
    word: "temper",
    meaning: "平静",
    sentence: "keep [lose] my (   )",
    jp: "平静を保つ [平静を失う]",
    jpBlank: "(   )を保つ [平静を失う]",
    jpAnswer: "平静"
  },
  {
    wordNo: 1361,
    word: "affection",
    meaning: "愛情",
    sentence: "feel great (   ) for my grandfather",
    jp: "祖父に強い愛情を感じる",
    jpBlank: "祖父に強い(   )を感じる",
    jpAnswer: "愛情"
  },
  {
    wordNo: 1362,
    word: "enthusiasm",
    meaning: "熱意",
    sentence: "with great (   )",
    jp: "やる気満々で",
    jpBlank: "(   )満々で",
    jpAnswer: "やる気"
  },
  {
    wordNo: 1363,
    word: "rage",
    meaning: "激怒",
    sentence: "Allan was red with (   ).",
    jp: "アランは怒りで顔が真っ赤になっていた。",
    jpBlank: "アランは(   )で顔が真っ赤になっていた。",
    jpAnswer: "怒り"
  },
  {
    wordNo: 1363,
    word: "raging",
    meaning: "激しく続く，猛威をふるう",
    sentence: "The war is (   ).",
    jp: "戦争が続いている。",
    jpBlank: "戦争が(   )いる。",
    jpAnswer: "続いて"
  },
  {
    wordNo: 1364,
    word: "incredible",
    meaning: "信じられない",
    sentence: "(   ) news",
    jp: "信じられない知らせ",
    jpBlank: "(   )知らせ",
    jpAnswer: "信じられない"
  },
  {
    wordNo: 1365,
    word: "chuckle",
    meaning: "くすくす笑う",
    sentence: "(   ) at the memory",
    jp: "思い出し笑いをする",
    jpBlank: "思い出し(   )をする",
    jpAnswer: "笑い"
  },
  {
    wordNo: 1365,
    word: "chuckle",
    meaning: "くすくす笑うこと",
    sentence: "give a (   ) at his joke",
    jp: "彼の冗談にくすくす笑う",
    jpBlank: "彼の冗談に(   )笑う",
    jpAnswer: "くすくす"
  },
  {
    wordNo: 1366,
    word: "dared",
    meaning: "思い切って～する",
    sentence: "No one (   ) to argue.",
    jp: "言い争う勇気がある人はいなかった（思い切って言い争わなかった）。",
    jpBlank: "言い争う(   )がある人はいなかった（思い切って言い争わなかった）。",
    jpAnswer: "勇気"
  },
  {
    wordNo: 1367,
    word: "scream",
    meaning: "悲鳴を上げる",
    sentence: "(   ) in horror",
    jp: "恐怖で悲鳴を上げる",
    jpBlank: "恐怖で(   )",
    jpAnswer: "悲鳴を上げる"
  },
  {
    wordNo: 1367,
    word: "scream",
    meaning: "叫び",
    sentence: "give a (   ) for help",
    jp: "助けを求めて叫ぶ（悲鳴を上げる）",
    jpBlank: "助けを求めて叫ぶ（(   )を上げる）",
    jpAnswer: "悲鳴"
  },
  {
    wordNo: 1368,
    word: "soothe",
    meaning: "をなだめる",
    sentence: "(   ) a crying baby",
    jp: "泣いている赤ん坊をなだめる",
    jpBlank: "泣いている赤ん坊(   )",
    jpAnswer: "をなだめる"
  },
  {
    wordNo: 1368,
    word: "soothe",
    meaning: "（痛みなど）をやわらげる",
    sentence: "This medicine will (   ) your headache.",
    jp: "この薬は頭痛をやわらげます。",
    jpBlank: "この薬は頭痛を(   )ます。",
    jpAnswer: "やわらげ"
  },
  {
    wordNo: 1369,
    word: "tempted",
    meaning: "誘惑する",
    sentence: "The sunny weather (   ) me to go out.",
    jp: "晴れていたので，外出したいような誘惑を感じた（外出したい気にさせた）。",
    jpBlank: "晴れていたので，外出したいような(   )を感じた（外出したい気にさせた）。",
    jpAnswer: "誘惑"
  },
  {
    wordNo: 1370,
    word: "scold",
    meaning: "叱る",
    sentence: "(   ) my son for making a mess of his room",
    jp: "部屋を散らかしたことに対して息子を叱る",
    jpBlank: "部屋を散らかしたことに対して息子を(   )",
    jpAnswer: "叱る"
  },
  {
    wordNo: 1371,
    word: "oppressed",
    meaning: "虐げる",
    sentence: "The dictator (   ) his people for many years.",
    jp: "その独裁者は長年にわたり人民を虐げた。",
    jpBlank: "その独裁者は長年にわたり人民を(   )。",
    jpAnswer: "虐げた"
  },
  {
    wordNo: 1372,
    word: "threaten",
    meaning: "脅かす",
    sentence: "(   ) the survival of wildlife",
    jp: "野生生物の生存を脅かす",
    jpBlank: "野生生物の生存を(   )",
    jpAnswer: "脅かす"
  },
  {
    wordNo: 1372,
    word: "threaten",
    meaning: "すると脅す",
    sentence: "(   ) to report it to the police",
    jp: "それを警察に通報すると脅す",
    jpBlank: "それを警察に通報(   )",
    jpAnswer: "すると脅す"
  },
  {
    wordNo: 1372,
    word: "threatening",
    meaning: "（～の）恐れがある",
    sentence: "It is (   ) to rain.",
    jp: "雨が降りそうだ。",
    jpBlank: "雨が(   )そうだ。",
    jpAnswer: "降り"
  },
  {
    wordNo: 1373,
    word: "mourn",
    meaning: "悼む",
    sentence: "(   ) the death of the Pope",
    jp: "ローマ教皇の死を悼む",
    jpBlank: "ローマ教皇の死を(   )",
    jpAnswer: "悼む"
  },
  {
    wordNo: 1374,
    word: "sacrifice",
    meaning: "犠牲にする",
    sentence: "(   ) my family for my career",
    jp: "仕事のために家族を犠牲にする",
    jpBlank: "仕事のために家族を(   )",
    jpAnswer: "犠牲にする"
  },
  {
    wordNo: 1374,
    word: "sacrifices",
    meaning: "犠牲",
    sentence: "make (   ) for my company",
    jp: "会社のために犠牲を払う",
    jpBlank: "会社のために(   )を払う",
    jpAnswer: "犠牲"
  },
  {
    wordNo: 1375,
    word: "curse",
    meaning: "災いの元",
    sentence: "Gambling is a (   ) on his life.",
    jp: "ギャンブルは彼にとって災いの元だ。",
    jpBlank: "ギャンブルは彼にとって(   )だ。",
    jpAnswer: "災いの元"
  },
  {
    wordNo: 1375,
    word: "curse",
    meaning: "呪い",
    sentence: "put a (   ) on her",
    jp: "彼女に呪いをかける",
    jpBlank: "彼女に(   )をかける",
    jpAnswer: "呪い"
  },
  {
    wordNo: 1375,
    word: "cursed",
    meaning: "呪われた",
    sentence: "be (   ) with bad luck",
    jp: "不運にたたられる",
    jpBlank: "不運に(   )",
    jpAnswer: "たたられる"
  },
  {
    wordNo: 1376,
    word: "stems",
    meaning: "（from ～）～が原因である",
    sentence: "Diabetes often (   ) from an unhealthy lifestyle.",
    jp: "糖尿病は不健康な生活習慣が原因であることが多い。",
    jpBlank: "糖尿病は不健康な生活習慣が(   )であることが多い。",
    jpAnswer: "原因"
  },
  {
    wordNo: 1376,
    word: "stem",
    meaning: "茎",
    sentence: "the (   ) of a plant",
    jp: "植物の茎",
    jpBlank: "植物の(   )",
    jpAnswer: "茎"
  },
  {
    wordNo: 1377,
    word: "trigger",
    meaning: "誘発する",
    sentence: "(   ) an allergic reaction",
    jp: "アレルギー反応を引き起こす",
    jpBlank: "アレルギー反応を(   )",
    jpAnswer: "引き起こす"
  },
  {
    wordNo: 1377,
    word: "trigger",
    meaning: "引き金",
    sentence: "pull the (   )",
    jp: "引き金を引く",
    jpBlank: "(   )を引く",
    jpAnswer: "引き金"
  },
  {
    wordNo: 1377,
    word: "trigger",
    meaning: "きっかけ",
    sentence: "the (   ) for the riot",
    jp: "暴動のきっかけ",
    jpBlank: "暴動の(   )",
    jpAnswer: "きっかけ"
  },
  {
    wordNo: 1378,
    word: "consequences",
    meaning: "結果",
    sentence: "have serious (   )",
    jp: "深刻な結果を招く",
    jpBlank: "深刻な(   )を招く",
    jpAnswer: "結果"
  },
  {
    wordNo: 1378,
    word: "consequence",
    meaning: "重要性",
    sentence: "It is of little (   ) to me.",
    jp: "それは私にとってどうでもよい（ほとんど重要ではない）。",
    jpBlank: "それは私にとってどうでもよい（ほとんど(   )ではない）。",
    jpAnswer: "重要"
  },
  {
    wordNo: 1379,
    word: "process",
    meaning: "過程",
    sentence: "The production (   ) is fully automated.",
    jp: "生産過程は完全オートメーション化されている。",
    jpBlank: "生産(   )は完全オートメーション化されている。",
    jpAnswer: "過程"
  },
  {
    wordNo: 1379,
    word: "process",
    meaning: "処理する",
    sentence: "(   ) the data",
    jp: "そのデータを処理する",
    jpBlank: "そのデータを(   )",
    jpAnswer: "処理する"
  },
  {
    wordNo: 1380,
    word: "resort",
    meaning: "に訴える",
    sentence: "(   ) to violence",
    jp: "暴力に訴える",
    jpBlank: "暴力(   )",
    jpAnswer: "に訴える"
  },
  {
    wordNo: 1380,
    word: "resort",
    meaning: "行楽地",
    sentence: "a hot spring (   )",
    jp: "温泉地",
    jpBlank: "温泉(   )",
    jpAnswer: "地"
  },
  {
    wordNo: 1380,
    word: "resort",
    meaning: "手段",
    sentence: "as a last (   )",
    jp: "最後の手段として",
    jpBlank: "最後の(   )として",
    jpAnswer: "手段"
  },
  {
    wordNo: 1381,
    word: "formula",
    meaning: "方法",
    sentence: "a new (   )",
    jp: "新しい方法",
    jpBlank: "新しい(   )",
    jpAnswer: "方法"
  },
  {
    wordNo: 1381,
    word: "formula",
    meaning: "成功の秘訣",
    sentence: "a (   ) for success",
    jp: "成功のための秘訣",
    jpBlank: "成功のための(   )",
    jpAnswer: "秘訣"
  },
  {
    wordNo: 1381,
    word: "formula",
    meaning: "公式",
    sentence: "the (   ) for finding the area of a circle",
    jp: "円の面積を求める公式",
    jpBlank: "円の面積を求める(   )",
    jpAnswer: "公式"
  },
  {
    wordNo: 1382,
    word: "procedure",
    meaning: "手順",
    sentence: "the (   ) for applying for a passport",
    jp: "パスポート申請の手順",
    jpBlank: "パスポート申請の(   )",
    jpAnswer: "手順"
  },
  {
    wordNo: 1383,
    word: "extraordinary",
    meaning: "並外れた",
    sentence: "have an (   ) memory",
    jp: "並外れた記憶力を有する",
    jpBlank: "(   )記憶力を有する",
    jpAnswer: "並外れた"
  },
  {
    wordNo: 1383,
    word: "extraordinary",
    meaning: "臨時",
    sentence: "an (   ) Diet session",
    jp: "臨時国会",
    jpBlank: "(   )国会",
    jpAnswer: "臨時"
  },
  {
    wordNo: 1383,
    word: "extraordinary",
    meaning: "特命",
    sentence: "an (   ) ambassador",
    jp: "特命大使",
    jpBlank: "(   )大使",
    jpAnswer: "特命"
  },
  {
    wordNo: 1384,
    word: "absolute",
    meaning: "絶対的な",
    sentence: "in (   ) silence",
    jp: "静粛に（絶対的な沈黙で）",
    jpBlank: "静粛に（(   )な沈黙で）",
    jpAnswer: "絶対的"
  },
  {
    wordNo: 1385,
    word: "overwhelming",
    meaning: "圧倒的な",
    sentence: "an (   ) majority",
    jp: "圧倒的多数",
    jpBlank: "(   )多数",
    jpAnswer: "圧倒的"
  },
  {
    wordNo: 1386,
    word: "altogether",
    meaning: "完全に，すっかり",
    sentence: "This old custom has vanished (   ).",
    jp: "この古い習慣は完全になくなった。",
    jpBlank: "この古い習慣は(   )になくなった。",
    jpAnswer: "完全"
  },
  {
    wordNo: 1386,
    word: "altogether",
    meaning: "全部で",
    sentence: "That'll be $120 (   ), please.",
    jp: "全部で120ドルになります。",
    jpBlank: "(   )120ドルになります。",
    jpAnswer: "全部で"
  },
  {
    wordNo: 1387,
    word: "entire",
    meaning: "全ての",
    sentence: "The (   ) audience stood up to cheer.",
    jp: "すべての観客が立って歓声を上げた。",
    jpBlank: "(   )観客が立って歓声を上げた。",
    jpAnswer: "すべての"
  },
  {
    wordNo: 1388,
    word: "tremendous",
    meaning: "すさまじい",
    sentence: "a (   ) reaction from the crowd",
    jp: "群衆からのすさまじい反応",
    jpBlank: "群衆からの(   )反応",
    jpAnswer: "すさまじい"
  },
  {
    wordNo: 1389,
    word: "sheer",
    meaning: "（数量を強調して）とてつもない〜の",
    sentence: "the (   ) number of visitors",
    jp: "非常に多くの（とてつもない数の）訪問者",
    jpBlank: "非常に多くの（(   )数の）訪問者",
    jpAnswer: "とてつもない"
  },
  {
    wordNo: 1389,
    word: "sheer",
    meaning: "まったくの",
    sentence: "(   ) hard work",
    jp: "まったくの重労働",
    jpBlank: "(   )重労働",
    jpAnswer: "まったくの"
  },
  {
    wordNo: 1390,
    word: "partial",
    meaning: "部分的な",
    sentence: "a (   ) success",
    jp: "部分的な成功",
    jpBlank: "(   )成功",
    jpAnswer: "部分的な"
  },
  {
    wordNo: 1390,
    word: "partial",
    meaning: "不公平な",
    sentence: "be (   ) in his judgement",
    jp: "彼の判断が偏っている",
    jpBlank: "彼の判断が(   )いる",
    jpAnswer: "偏って"
  },
  {
    wordNo: 1390,
    word: "partial",
    meaning: "（to ～）（～が）大好きで",
    sentence: "be (   ) to chocolate",
    jp: "チョコレートが大好きです",
    jpBlank: "チョコレートが(   )です",
    jpAnswer: "大好き"
  },
  {
    wordNo: 1391,
    word: "barely",
    meaning: "かろうじて〜（〜ない）",
    sentence: "(   ) enough food to go around",
    jp: "かろうじて行き渡るだけの食物",
    jpBlank: "(   )行き渡るだけの食物",
    jpAnswer: "かろうじて"
  },
  {
    wordNo: 1391,
    word: "barely",
    meaning: "かろうじて〜（〜ない）",
    sentence: "Nancy was quite old and (   ) able to walk.",
    jp: "ナンシーはとても高齢で，ほとんど歩けなかった。",
    jpBlank: "ナンシーはとても高齢で，(   )歩けなかった。",
    jpAnswer: "ほとんど"
  },
  {
    wordNo: 1392,
    word: "approximately",
    meaning: "およそ",
    sentence: "(   ) one million yen",
    jp: "およそ100万円",
    jpBlank: "(   )100万円",
    jpAnswer: "およそ"
  },
  {
    wordNo: 1393,
    word: "frequently",
    meaning: "頻繁に",
    sentence: "Buses run (   ) to the airport.",
    jp: "空港へのバスの便は頻繁にあります。",
    jpBlank: "空港へのバスの便は(   )にあります。",
    jpAnswer: "頻繁"
  },
  {
    wordNo: 1394,
    word: "apparently",
    meaning: "一見",
    sentence: "two (   ) unrelated incidents",
    jp: "一見無関係に見える2つの出来事",
    jpBlank: "(   )無関係に見える2つの出来事",
    jpAnswer: "一見"
  },
  {
    wordNo: 1394,
    word: "Apparently",
    meaning: "どうやら〜らしい",
    sentence: "(   ), Jim is a good cook.",
    jp: "ジムはどうやら料理が上手いようだ。",
    jpBlank: "ジムは(   )料理が上手いようだ。",
    jpAnswer: "どうやら"
  },
  {
    wordNo: 1395,
    word: "merely",
    meaning: "すぎない",
    sentence: "Jill is (   ) a child.",
    jp: "ジルはまだ子どもにすぎない。",
    jpBlank: "ジルはまだ子どもに(   )。",
    jpAnswer: "すぎない"
  },
  {
    wordNo: 1395,
    word: "merely",
    meaning: "単に",
    sentence: "Edgar (   ) smiled.",
    jp: "エドガーは単にほほえんだだけだった。",
    jpBlank: "エドガーは(   )ほほえんだだけだった。",
    jpAnswer: "単に"
  },
  {
    wordNo: 1396,
    word: "nevertheless",
    meaning: "それにもかかわらず",
    sentence: "It was snowing; (   ) we continued to work in the fields.",
    jp: "雪が降っていた。それにもかかわらず，私たちは畑仕事をし続けた。",
    jpBlank: "雪が降っていた。(   )，私たちは畑仕事をし続けた。",
    jpAnswer: "それにもかかわらず"
  },
  {
    wordNo: 1397,
    word: "somehow",
    meaning: "何らかの方法で",
    sentence: "escape from the box (   )",
    jp: "何らかの方法でその箱から脱出する",
    jpBlank: "何らかの(   )でその箱から脱出する",
    jpAnswer: "方法"
  },
  {
    wordNo: 1397,
    word: "somehow",
    meaning: "どういうわけか",
    sentence: "She looked different (   ).",
    jp: "どういうわけか彼女は違って見えた。",
    jpBlank: "(   )彼女は違って見えた。",
    jpAnswer: "どういうわけか"
  },
  {
    wordNo: 1398,
    word: "thus",
    meaning: "それゆえに",
    sentence: "This problem is very simple and (   ) easy to solve.",
    jp: "この問題はとても単純で、それゆえに解くのは簡単だ。",
    jpBlank: "この問題はとても単純で、(   )解くのは簡単だ。",
    jpAnswer: "それゆえに"
  },
  {
    wordNo: 1398,
    word: "thus",
    meaning: "このように",
    sentence: "She began (   ).",
    jp: "彼女はこのように切り出した。",
    jpBlank: "彼女は(   )切り出した。",
    jpAnswer: "このように"
  },
  {
    wordNo: 1399,
    word: "Afterwards",
    meaning: "（文頭で）そのあと（で）",
    sentence: "(   ), he apologized.",
    jp: "その後，彼は謝罪した。",
    jpBlank: "(   )，彼は謝罪した。",
    jpAnswer: "その後"
  },
  {
    wordNo: 1399,
    word: "afterward",
    meaning: "後で",
    sentence: "three days (   )",
    jp: "3日後",
    jpBlank: "3日(   )",
    jpAnswer: "後"
  },
  {
    wordNo: 1400,
    word: "on behalf of",
    meaning: "代表して",
    sentence: "speak (   ) the company",
    jp: "会社を代表して話す",
    jpBlank: "会社を(   )話す",
    jpAnswer: "代表して"
  },
  {
    wordNo: 1400,
    word: "on behalf of",
    meaning: "ために",
    sentence: "raise money (   ) the poor",
    jp: "貧しい人のために募金活動をする",
    jpBlank: "貧しい人の(   )募金活動をする",
    jpAnswer: "ために"
  }
],
1401: [
  {
    wordNo: 1401,
    word: "assert",
    meaning: "〜と断定する，〜を主張する",
    sentence: "(   ) that French cuisine is the world's best",
    jp: "フランス料理は世界で一番だと主張する",
    jpBlank: "フランス料理は世界で一番だと(   )",
    jpAnswer: "主張する"
  },
  {
    wordNo: 1402,
    word: "defy",
    meaning: "〜に逆らう",
    sentence: "(   ) the teacher",
    jp: "教師に反抗する",
    jpBlank: "教師に(   )",
    jpAnswer: "反抗する"
  },
  {
    wordNo: 1402,
    word: "defied",
    meaning: "〜を拒む",
    sentence: "His behavior (   ) understanding.",
    jp: "彼の行動は理解を拒んだ。",
    jpBlank: "彼の行動は理解を(   )。",
    jpAnswer: "拒んだ"
  },
  {
    wordNo: 1403,
    word: "condemn",
    meaning: "〜を非難する",
    sentence: "(   ) racial discrimination",
    jp: "人種差別を非難する",
    jpBlank: "人種差別を(   )",
    jpAnswer: "非難する"
  },
  {
    wordNo: 1403,
    word: "condemned",
    meaning: "〜に（刑の）宣告をする",
    sentence: "be (   ) to death",
    jp: "死刑判決が下される",
    jpBlank: "死刑(   )",
    jpAnswer: "判決が下される"
  },
  {
    wordNo: 1403,
    word: "condemned",
    meaning: "〜を強いる",
    sentence: "be (   ) to a life of poverty",
    jp: "貧乏生活を強いられる",
    jpBlank: "貧乏生活を(   )",
    jpAnswer: "強いられる"
  },
  {
    wordNo: 1404,
    word: "cite",
    meaning: "〜を引き合いに出す，引⽤する",
    sentence: "(   ) the example of Sweden",
    jp: "スウェーデンの例を引き合いに出す",
    jpBlank: "スウェーデンの例を(   )",
    jpAnswer: "引き合いに出す"
  },
  {
    wordNo: 1405,
    word: "illustrate",
    meaning: "（例で）〜を説明する，例証する",
    sentence: "use several examples to (   ) my point",
    jp: "私の主張を説明するためにいくつかの例を用いる",
    jpBlank: "私の主張を(   )ためにいくつかの例を用いる",
    jpAnswer: "説明する"
  },
  {
    wordNo: 1405,
    word: "illustrated",
    meaning: "〜に挿絵を入れる，〜を図解する",
    sentence: "an (   ) calendar",
    jp: "挿絵入りのカレンダー",
    jpBlank: "(   )カレンダー",
    jpAnswer: "挿絵入りの"
  },
  {
    wordNo: 1406,
    word: "refute",
    meaning: "〜を論駁する，〜に反論する",
    sentence: "(   ) his theory",
    jp: "彼の理論を論駁する",
    jpBlank: "彼の理論を(   )",
    jpAnswer: "論駁する"
  },
  {
    wordNo: 1407,
    word: "sue",
    meaning: "〜を訴える",
    sentence: "(   ) the magazine for libel",
    jp: "名誉毀損でその雑誌を訴える",
    jpBlank: "名誉毀損でその雑誌を(   )",
    jpAnswer: "訴える"
  },
  {
    wordNo: 1408,
    word: "articulate",
    meaning: "（考えなど）をはっきり述べる",
    sentence: "(   ) my ideas to the boss",
    jp: "上司に自分の考えをはっきり述べる",
    jpBlank: "上司に自分の考えを(   )",
    jpAnswer: "はっきり述べる"
  },
  {
    wordNo: 1408,
    word: "articulate",
    meaning: "考えを明確に表現できる",
    sentence: "a bright, (   ) 12-year-old girl",
    jp: "聡明ではっきりものを言う12歳の少女",
    jpBlank: "聡明で(   )12歳の少女",
    jpAnswer: "はっきりものを言う"
  },
  {
    wordNo: 1409,
    word: "version",
    meaning: "（個人的な）解釈，意見",
    sentence: "his own (   ) of the episode",
    jp: "その出来事についての彼自身の解釈",
    jpBlank: "その出来事についての彼自身の(   )",
    jpAnswer: "解釈"
  },
  {
    wordNo: 1409,
    word: "version",
    meaning: "（製品などの）〜版",
    sentence: "the latest (   ) of the software",
    jp: "そのソフトウェアの最新版",
    jpBlank: "そのソフトウェアの最新(   )",
    jpAnswer: "版"
  },
  {
    wordNo: 1410,
    word: "advocate",
    meaning: "提唱者，支持者",
    sentence: "an (   ) of disarmament",
    jp: "軍縮提唱者",
    jpBlank: "軍縮(   )",
    jpAnswer: "提唱者"
  },
  {
    wordNo: 1410,
    word: "advocate",
    meaning: "〜を主張する，支持する",
    sentence: "(   ) tax reform",
    jp: "税制改革を主張する",
    jpBlank: "税制改革を(   )",
    jpAnswer: "主張する"
  },
  {
    wordNo: 1411,
    word: "breakthrough",
    meaning: "飛躍的進歩，大発見",
    sentence: "a (   ) in the treatment of cancer",
    jp: "がん治療の飛躍的進歩",
    jpBlank: "がん治療の(   )",
    jpAnswer: "飛躍的進歩"
  },
  {
    wordNo: 1412,
    word: "evolution",
    meaning: "進化",
    sentence: "Darwin's theory of (   )",
    jp: "ダーウィンの進化論",
    jpBlank: "ダーウィンの(   )論",
    jpAnswer: "進化"
  },
  {
    wordNo: 1413,
    word: "innovation",
    meaning: "革新",
    sentence: "the speed of technological (   )",
    jp: "技術革新のスピード",
    jpBlank: "技術(   )のスピード",
    jpAnswer: "革新"
  },
  {
    wordNo: 1414,
    word: "probe",
    meaning: "探査機",
    sentence: "a space (   ) on its way to Mars",
    jp: "火星に向かう宇宙探査機",
    jpBlank: "火星に向かう宇宙(   )",
    jpAnswer: "探査機"
  },
  {
    wordNo: 1414,
    word: "probe",
    meaning: "〜を調査する",
    sentence: "(   ) the surface of the moon",
    jp: "月面を探査する",
    jpBlank: "月面を(   )",
    jpAnswer: "探査する"
  },
  {
    wordNo: 1415,
    word: "fluids",
    meaning: "流体",
    sentence: "drink plenty of (   )",
    jp: "十分な水分を補給する",
    jpBlank: "十分な(   )を補給する",
    jpAnswer: "水分"
  },
  {
    wordNo: 1415,
    word: "fluid",
    meaning: "流動的な，なめらかな",
    sentence: "a (   ) situation",
    jp: "流動的な状況",
    jpBlank: "(   )状況",
    jpAnswer: "流動的な"
  },
  {
    wordNo: 1416,
    word: "particle",
    meaning: "粒子",
    sentence: "an elementary (   )",
    jp: "素粒子",
    jpBlank: "素(   )",
    jpAnswer: "粒子"
  },
  {
    wordNo: 1416,
    word: "particle",
    meaning: "（not a 〜 of A）（Aの）かけら（もない）",
    sentence: "not a single (   ) of truth",
    jp: "真実のかけらもない",
    jpBlank: "真実の(   )もない",
    jpAnswer: "かけら"
  },
  {
    wordNo: 1417,
    word: "gravity",
    meaning: "重力",
    sentence: "in zero (   )",
    jp: "無重力で",
    jpBlank: "無(   )で",
    jpAnswer: "重力"
  },
  {
    wordNo: 1417,
    word: "gravity",
    meaning: "重大さ",
    sentence: "recognize the (   ) of the situation",
    jp: "事態の深刻さを認識する",
    jpBlank: "事態の(   )を認識する",
    jpAnswer: "深刻さ"
  },
  {
    wordNo: 1418,
    word: "hypothesis",
    meaning: "仮説",
    sentence: "test a (   )",
    jp: "仮説を検証する",
    jpBlank: "(   )を検証する",
    jpAnswer: "仮説"
  },
  {
    wordNo: 1419,
    word: "specimens",
    meaning: "標本",
    sentence: "butterfly (   )",
    jp: "チョウの標本",
    jpBlank: "チョウの(   )",
    jpAnswer: "標本"
  },
  {
    wordNo: 1419,
    word: "specimen",
    meaning: "サンプル",
    sentence: "a blood (   )",
    jp: "血液のサンプル",
    jpBlank: "血液の(   )",
    jpAnswer: "サンプル"
  },
  {
    wordNo: 1420,
    word: "microbes",
    meaning: "微生物",
    sentence: "Countless (   ) live in our intestines.",
    jp: "腸内には無数の微生物が生きている。",
    jpBlank: "腸内には無数の(   )が生きている。",
    jpAnswer: "微生物"
  },
  {
    wordNo: 1421,
    word: "poison",
    meaning: "毒",
    sentence: "The skull and crossbones is a warning symbol for (   ).",
    jp: "ドクロと交差した骨は毒であることを警告する象徴だ。",
    jpBlank: "ドクロと交差した骨は(   )であることを警告する象徴だ。",
    jpAnswer: "毒"
  },
  {
    wordNo: 1422,
    word: "acid",
    meaning: "酸性の",
    sentence: "(   ) rain",
    jp: "酸性雨",
    jpBlank: "(   )雨",
    jpAnswer: "酸性"
  },
  {
    wordNo: 1422,
    word: "acid",
    meaning: "辛辣な",
    sentence: "an (   ) remark",
    jp: "辛辣な発言",
    jpBlank: "(   )発言",
    jpAnswer: "辛辣な"
  },
  {
    wordNo: 1423,
    word: "toxic",
    meaning: "有害な，有毒な",
    sentence: "(   ) substances",
    jp: "有害物質",
    jpBlank: "(   )物質",
    jpAnswer: "有害"
  },
  {
    wordNo: 1424,
    word: "endeavors",
    meaning: "努力，試み",
    sentence: "despite my best (   )",
    jp: "最大の努力にもかかわらず",
    jpBlank: "最大の(   )にもかかわらず",
    jpAnswer: "努力"
  },
  {
    wordNo: 1424,
    word: "endeavor",
    meaning: "（懸命に）努力する，試みる",
    sentence: "(   ) to please our customers",
    jp: "客を満足させようと努力する",
    jpBlank: "客を満足させようと(   )",
    jpAnswer: "努力する"
  },
  {
    wordNo: 1425,
    word: "doomed",
    meaning: "（be -ed to 〜）〜の運命にある",
    sentence: "Dodoes were (   ) to extinction.",
    jp: "ドードー鳥は絶滅の運命にあった。",
    jpBlank: "ドードー鳥は絶滅の(   )。",
    jpAnswer: "運命にあった"
  },
  {
    wordNo: 1426,
    word: "manufacture",
    meaning: "〜を製造する",
    sentence: "(   ) computer parts",
    jp: "コンピュータ部品を製造する",
    jpBlank: "コンピュータ部品を(   )",
    jpAnswer: "製造する"
  },
  {
    wordNo: 1426,
    word: "manufacture",
    meaning: "製造，製品",
    sentence: "arms (   ) in Israel",
    jp: "イスラエルにおける武器の製造",
    jpBlank: "イスラエルにおける武器の(   )",
    jpAnswer: "製造"
  },
  {
    wordNo: 1427,
    word: "yield",
    meaning: "〜を産出する",
    sentence: "(   ) a large profit",
    jp: "大きな利益を生む",
    jpBlank: "大きな利益を(   )",
    jpAnswer: "生む"
  },
  {
    wordNo: 1427,
    word: "yield",
    meaning: "（to 〜）（〜に）屈する",
    sentence: "(   ) to her demand",
    jp: "彼女の要求に屈する",
    jpBlank: "彼女の要求に(   )",
    jpAnswer: "屈する"
  },
  {
    wordNo: 1427,
    word: "yield",
    meaning: "産出量",
    sentence: "a large (   ) of rice",
    jp: "米の豊作（大きな産出量）",
    jpBlank: "米の豊作（大きな(   )）",
    jpAnswer: "産出量"
  },
  {
    wordNo: 1428,
    word: "duplicate",
    meaning: "〜を複製する",
    sentence: "(   ) a document",
    jp: "書類を複製する",
    jpBlank: "書類を(   )",
    jpAnswer: "複製する"
  },
  {
    wordNo: 1428,
    word: "duplicate",
    meaning: "複製品",
    sentence: "a (   ) of the document",
    jp: "書類の複製",
    jpBlank: "書類の(   )",
    jpAnswer: "複製"
  },
  {
    wordNo: 1428,
    word: "duplicate",
    meaning: "複製の",
    sentence: "a (   ) key",
    jp: "合い（複製の）かぎ",
    jpBlank: "合い（(   )）かぎ",
    jpAnswer: "複製の"
  },
  {
    wordNo: 1429,
    word: "assemble",
    meaning: "〜を組み立てる",
    sentence: "(   ) thousands of cars",
    jp: "何千台もの車を組み立てる",
    jpBlank: "何千台もの車を(   )",
    jpAnswer: "組み立てる"
  },
  {
    wordNo: 1429,
    word: "assembled",
    meaning: "集まる",
    sentence: "All the students (   ) in the gym.",
    jp: "全校生徒が体育館に集まった。",
    jpBlank: "全校生徒が体育館に(   )。",
    jpAnswer: "集まった"
  },
  {
    wordNo: 1430,
    word: "mold",
    meaning: "〜を（型に入れて）作る",
    sentence: "(   ) a chocolate bar",
    jp: "板チョコを作る",
    jpBlank: "板チョコを(   )",
    jpAnswer: "作る"
  },
  {
    wordNo: 1430,
    word: "mold",
    meaning: "（人格，意見など）を形成する",
    sentence: "(   ) public opinion",
    jp: "世論を形成する",
    jpBlank: "世論を(   )",
    jpAnswer: "形成する"
  },
  {
    wordNo: 1430,
    word: "mold",
    meaning: "型，鋳型",
    sentence: "break the (   )",
    jp: "従来の型を破る",
    jpBlank: "従来の(   )を破る",
    jpAnswer: "型"
  },
  {
    wordNo: 1431,
    word: "coined",
    meaning: "〜を作り出す",
    sentence: "The term \"black hole\" was (   ) in 1969.",
    jp: "「ブラックホール」という言葉は1969年に作られた。",
    jpBlank: "「ブラックホール」という言葉は1969年に(   )。",
    jpAnswer: "作られた"
  },
  {
    wordNo: 1431,
    word: "coin",
    meaning: "硬貨",
    sentence: "a 100-yen (   )",
    jp: "100円硬貨",
    jpBlank: "100円(   )",
    jpAnswer: "硬貨"
  },
  {
    wordNo: 1432,
    word: "therapy",
    meaning: "治療（法）",
    sentence: "gene (   )",
    jp: "遺伝子治療",
    jpBlank: "遺伝子(   )",
    jpAnswer: "治療"
  },
  {
    wordNo: 1433,
    word: "injection",
    meaning: "注射",
    sentence: "get an (   )",
    jp: "注射をしてもらう",
    jpBlank: "(   )をしてもらう",
    jpAnswer: "注射"
  },
  {
    wordNo: 1434,
    word: "dose",
    meaning: "（1回分の）服用量",
    sentence: "Take a (   ) of three pills after every meal.",
    jp: "毎食後3錠の服用量ずつ服用して下さい。",
    jpBlank: "毎食後3錠の(   )ずつ服用して下さい。",
    jpAnswer: "服用量"
  },
  {
    wordNo: 1435,
    word: "sanitation",
    meaning: "衛生",
    sentence: "improve public (   )",
    jp: "公衆衛生を改善する",
    jpBlank: "公衆(   )を改善する",
    jpAnswer: "衛生"
  },
  {
    wordNo: 1436,
    word: "germs",
    meaning: "細菌，ばい菌",
    sentence: "(   ) and dust",
    jp: "細菌とほこり",
    jpBlank: "(   )とほこり",
    jpAnswer: "細菌"
  },
  {
    wordNo: 1437,
    word: "tumor",
    meaning: "腫瘍",
    sentence: "remove a brain (   )",
    jp: "脳腫瘍を除去する",
    jpBlank: "脳(   )を除去する",
    jpAnswer: "腫瘍"
  },
  {
    wordNo: 1438,
    word: "stroke",
    meaning: "（脳）卒中，（強い）発作",
    sentence: "a heat (   )",
    jp: "熱中症",
    jpBlank: "(   )",
    jpAnswer: "熱中症"
  },
  {
    wordNo: 1439,
    word: "agony",
    meaning: "苦痛",
    sentence: "Having my tooth drilled was (   ).",
    jp: "歯を削られるのは苦痛だった。",
    jpBlank: "歯を削られるのは(   )だった。",
    jpAnswer: "苦痛"
  },
  {
    wordNo: 1440,
    word: "plague",
    meaning: "（大規模な）疫病，伝染病，災害",
    sentence: "die from the (   )",
    jp: "疫病で死ぬ",
    jpBlank: "(   )で死ぬ",
    jpAnswer: "疫病"
  },
  {
    wordNo: 1440,
    word: "plagued",
    meaning: "〜を苦しめる",
    sentence: "The government was (   ) by scandals.",
    jp: "政府はスキャンダルに苦しめられていた。",
    jpBlank: "政府はスキャンダルに(   )。",
    jpAnswer: "苦しめられていた"
  },
  {
    wordNo: 1441,
    word: "fatigue",
    meaning: "（ひどい）疲労",
    sentence: "His face was gray with (   ).",
    jp: "疲労のため、彼の顔は蒼白だった。",
    jpBlank: "(   )のため、彼の顔は蒼白だった。",
    jpAnswer: "疲労"
  },
  {
    wordNo: 1442,
    word: "diagnosis",
    meaning: "診断",
    sentence: "receive a medical (   )",
    jp: "医師の診断を受ける",
    jpBlank: "医師の(   )を受ける",
    jpAnswer: "診断"
  },
  {
    wordNo: 1443,
    word: "mortality",
    meaning: "（〜 rate）死亡率",
    sentence: "the infant (   ) rate",
    jp: "幼児死亡率",
    jpBlank: "幼児(   )率",
    jpAnswer: "死亡"
  },
  {
    wordNo: 1443,
    word: "mortality",
    meaning: "死すべき運命",
    sentence: "We all have to face our (   ).",
    jp: "私たちは皆死すべき運命に直面しなければならない。",
    jpBlank: "私たちは皆(   )に直面しなければならない。",
    jpAnswer: "死すべき運命"
  },
  {
    wordNo: 1444,
    word: "nursing",
    meaning: "看護",
    sentence: "round-the-clock (   ) care",
    jp: "24時間体制の看護",
    jpBlank: "24時間体制の(   )",
    jpAnswer: "看護"
  },
  {
    wordNo: 1445,
    word: "chronic",
    meaning: "慢性の",
    sentence: "(   ) back pain",
    jp: "慢性の腰痛",
    jpBlank: "(   )腰痛",
    jpAnswer: "慢性の"
  },
  {
    wordNo: 1446,
    word: "immune",
    meaning: "免疫の（ある）",
    sentence: "Most adults are (   ) to measles.",
    jp: "たいていの大人ははしかに免疫がある。",
    jpBlank: "たいていの大人ははしかに(   )。",
    jpAnswer: "免疫がある"
  },
  {
    wordNo: 1447,
    word: "terminal",
    meaning: "（病気が）末期の",
    sentence: "(   ) cancer",
    jp: "末期がん",
    jpBlank: "(   )がん",
    jpAnswer: "末期"
  },
  {
    wordNo: 1447,
    word: "terminal",
    meaning: "終着［始発］駅（の建物），ターミナルビル",
    sentence: "a bus (   )",
    jp: "バスターミナル",
    jpBlank: "バス(   )",
    jpAnswer: "ターミナル"
  },
  {
    wordNo: 1448,
    word: "sound",
    meaning: "（身体・精神が）健全な",
    sentence: "a (   ) mind in a sound body",
    jp: "健全な肉体に健全な精神",
    jpBlank: "健全な肉体に(   )精神",
    jpAnswer: "健全な"
  },
  {
    wordNo: 1448,
    word: "sound",
    meaning: "（身体・精神が）健全な",
    sentence: "a sound mind in a (   ) body",
    jp: "健全な肉体に健全な精神",
    jpBlank: "(   )肉体に健全な精神",
    jpAnswer: "健全な"
  },
  {
    wordNo: 1448,
    word: "sound",
    meaning: "（土台・理解などが）堅実な",
    sentence: "(   ) investment advice",
    jp: "堅実な投資のアドバイス",
    jpBlank: "(   )投資のアドバイス",
    jpAnswer: "堅実な"
  },
  {
    wordNo: 1449,
    word: "respiratory",
    meaning: "呼吸の",
    sentence: "people with (   ) diseases",
    jp: "呼吸器系疾患のある人々",
    jpBlank: "(   )疾患のある人々",
    jpAnswer: "呼吸器系"
  },
  {
    wordNo: 1450,
    word: "choke",
    meaning: "（on 〜）（〜で）息が詰まる，窒息する",
    sentence: "(   ) on a rice cake",
    jp: "もちをのどに詰まらせる",
    jpBlank: "もちを(   )",
    jpAnswer: "のどに詰まらせる"
  },
  {
    wordNo: 1450,
    word: "choke",
    meaning: "〜を窒息させる",
    sentence: "(   ) him in judo practice",
    jp: "柔道の練習で、彼の首を締める",
    jpBlank: "柔道の練習で、彼の(   )",
    jpAnswer: "首を締める"
  },
  {
    wordNo: 1451,
    word: "paralyzed",
    meaning: "〜を麻痺させる",
    sentence: "Snow (   ) public transportation.",
    jp: "雪は交通機関を麻痺させた。",
    jpBlank: "雪は交通機関を(   )。",
    jpAnswer: "麻痺させた"
  },
  {
    wordNo: 1452,
    word: "prescribe",
    meaning: "（薬など）を処方する",
    sentence: "(   ) some sleeping pills",
    jp: "睡眠薬を処方する",
    jpBlank: "睡眠薬を(   )",
    jpAnswer: "処方する"
  },
  {
    wordNo: 1452,
    word: "prescribed",
    meaning: "（行為など）を指示する",
    sentence: "do things in the (   ) manner",
    jp: "指示されたように物事を行う",
    jpBlank: "(   )ように物事を行う",
    jpAnswer: "指示された"
  },
  {
    wordNo: 1453,
    word: "digest",
    meaning: "〜を消化する",
    sentence: "something easy to (   )",
    jp: "消化によい食べ物",
    jpBlank: "(   )によい食べ物",
    jpAnswer: "消化"
  },
  {
    wordNo: 1453,
    word: "digest",
    meaning: "〜を理解する",
    sentence: "(   ) a lot of information",
    jp: "多くの情報を理解する",
    jpBlank: "多くの情報を(   )",
    jpAnswer: "理解する"
  },
  {
    wordNo: 1453,
    word: "digest",
    meaning: "要約",
    sentence: "read the (   ) of the report",
    jp: "そのレポートの要約を読む",
    jpBlank: "そのレポートの(   )を読む",
    jpAnswer: "要約"
  },
  {
    wordNo: 1454,
    word: "weary",
    meaning: "（極度に）疲れている",
    sentence: "(   ) hostages",
    jp: "疲労した人質たち",
    jpBlank: "(   )人質たち",
    jpAnswer: "疲労した"
  },
  {
    wordNo: 1454,
    word: "weary",
    meaning: "うんざり［飽き飽き］している",
    sentence: "be (   ) of his lies",
    jp: "彼のうそにうんざりしている",
    jpBlank: "彼のうそに(   )",
    jpAnswer: "うんざりしている"
  },
  {
    wordNo: 1455,
    word: "nourish",
    meaning: "〜に栄養を与える",
    sentence: "(   ) the skin",
    jp: "皮膚に栄養を与える",
    jpBlank: "皮膚に(   )",
    jpAnswer: "栄養を与える"
  },
  {
    wordNo: 1455,
    word: "nourish",
    meaning: "（考えなど）を抱く",
    sentence: "(   ) my hopes",
    jp: "希望を抱く",
    jpBlank: "希望を(   )",
    jpAnswer: "抱く"
  },
  {
    wordNo: 1456,
    word: "appalling",
    meaning: "ぞっとするような",
    sentence: "(   ) living conditions in the refugee camp",
    jp: "難民キャンプのぞっとするような生活状態",
    jpBlank: "難民キャンプの(   )生活状態",
    jpAnswer: "ぞっとするような"
  },
  {
    wordNo: 1457,
    word: "flesh",
    meaning: "（人，動物の皮，骨に対する）肉",
    sentence: "the (   ) of animals",
    jp: "動物の肉",
    jpBlank: "動物の(   )",
    jpAnswer: "肉"
  },
  {
    wordNo: 1458,
    word: "limbs",
    meaning: "手足（の1本）",
    sentence: "have long (   )",
    jp: "手足が長い",
    jpBlank: "(   )が長い",
    jpAnswer: "手足"
  },
  {
    wordNo: 1459,
    word: "erect",
    meaning: "直立した",
    sentence: "walk (   )",
    jp: "直立歩行する",
    jpBlank: "(   )歩行する",
    jpAnswer: "直立"
  },
  {
    wordNo: 1459,
    word: "erected",
    meaning: "〜を建てる",
    sentence: "The Statue of Liberty was (   ) in 1886.",
    jp: "自由の女神像は1886年に建てられた。",
    jpBlank: "自由の女神像は1886年に(   )。",
    jpAnswer: "建てられた"
  },
  {
    wordNo: 1460,
    word: "spinal",
    meaning: "脊椎の",
    sentence: "suffer a (   ) injury",
    jp: "脊椎を損傷する",
    jpBlank: "(   )を損傷する",
    jpAnswer: "脊椎"
  },
  {
    wordNo: 1461,
    word: "suck",
    meaning: "〜を吸う",
    sentence: "Leeches (   ) blood.",
    jp: "ヒルは血を吸う。",
    jpBlank: "ヒルは血を(   )。",
    jpAnswer: "吸う"
  },
  {
    wordNo: 1462,
    word: "shrug",
    meaning: "（肩）をすくめる",
    sentence: "(   ) my shoulders",
    jp: "肩をすくめる",
    jpBlank: "(   )",
    jpAnswer: "肩をすくめる"
  },
  {
    wordNo: 1462,
    word: "shrug",
    meaning: "肩をすくめる",
    sentence: "(   ) and walk away",
    jp: "肩をすくめて歩き去る",
    jpBlank: "(   )歩き去る",
    jpAnswer: "肩をすくめて"
  },
  {
    wordNo: 1463,
    word: "compensated",
    meaning: "（A for B）（A）に（Bを）補償する",
    sentence: "The airline (   ) us for our lost baggage.",
    jp: "航空会社は紛失した私たちの手荷物に対して私たちに補償をした。",
    jpBlank: "航空会社は紛失した私たちの手荷物に対して私たちに(   )。",
    jpAnswer: "補償をした"
  },
  {
    wordNo: 1464,
    word: "abuse",
    meaning: "虐待",
    sentence: "child (   )",
    jp: "児童の虐待",
    jpBlank: "児童の(   )",
    jpAnswer: "虐待"
  },
  {
    wordNo: 1464,
    word: "abuse",
    meaning: "乱用",
    sentence: "drug (   )",
    jp: "薬物の乱用",
    jpBlank: "薬物の(   )",
    jpAnswer: "乱用"
  },
  {
    wordNo: 1464,
    word: "abuse",
    meaning: "〜を悪用する",
    sentence: "(   ) his position",
    jp: "彼の地位を悪用する",
    jpBlank: "彼の地位を(   )",
    jpAnswer: "悪用する"
  },
  {
    wordNo: 1465,
    word: "bias",
    meaning: "偏見",
    sentence: "a (   ) against single mothers",
    jp: "シングルマザーに対する偏見",
    jpBlank: "シングルマザーに対する(   )",
    jpAnswer: "偏見"
  },
  {
    wordNo: 1466,
    word: "prestige",
    meaning: "名声，威信",
    sentence: "gain wealth and (   )",
    jp: "富と名声を得る",
    jpBlank: "富と(   )を得る",
    jpAnswer: "名声"
  },
  {
    wordNo: 1467,
    word: "privilege",
    meaning: "特権",
    sentence: "a (   ) of the rich",
    jp: "金持ちの特権",
    jpBlank: "金持ちの(   )",
    jpAnswer: "特権"
  },
  {
    wordNo: 1468,
    word: "feat",
    meaning: "偉業",
    sentence: "accomplish the (   ) of climbing Mt. Everest twice",
    jp: "エベレスト山に2回登るという偉業を達成する",
    jpBlank: "エベレスト山に2回登るという(   )を達成する",
    jpAnswer: "偉業"
  },
  {
    wordNo: 1469,
    word: "dignity",
    meaning: "威厳",
    sentence: "choose a death with (   )",
    jp: "尊厳死を選ぶ",
    jpBlank: "(   )死を選ぶ",
    jpAnswer: "尊厳"
  },
  {
    wordNo: 1470,
    word: "virtue",
    meaning: "美徳",
    sentence: "lead a life of (   )",
    jp: "徳のある生活を送る",
    jpBlank: "(   )のある生活を送る",
    jpAnswer: "徳"
  },
  {
    wordNo: 1470,
    word: "virtues",
    meaning: "（人，物の個々の）長所",
    sentence: "the (   ) of organic farming",
    jp: "有機農法の長所",
    jpBlank: "有機農法の(   )",
    jpAnswer: "長所"
  },
  {
    wordNo: 1470,
    word: "virtue",
    meaning: "（by 〜 of 〜）〜のために",
    sentence: "She became an Australian resident by (   ) of her marriage.",
    jp: "彼女は結婚のためにオーストラリアの住人になった。",
    jpBlank: "彼女は結婚の(   )オーストラリアの住人になった。",
    jpAnswer: "ために"
  },
  {
    wordNo: 1471,
    word: "aristocracy",
    meaning: "（通例 the 〜）貴族（階級，社会）",
    sentence: "a pastime of the Polish (   )",
    jp: "ポーランド貴族の娯楽",
    jpBlank: "ポーランド(   )の娯楽",
    jpAnswer: "貴族"
  },
  {
    wordNo: 1472,
    word: "rebel",
    meaning: "反逆者",
    sentence: "a (   ) army",
    jp: "反乱軍",
    jpBlank: "(   )軍",
    jpAnswer: "反乱"
  },
  {
    wordNo: 1472,
    word: "rebel",
    meaning: "（against 〜）（〜に）反逆する，反抗する",
    sentence: "(   ) against my parents",
    jp: "親に反抗する",
    jpBlank: "親に(   )",
    jpAnswer: "反抗する"
  },
  {
    wordNo: 1473,
    word: "scheme",
    meaning: "（英）計画",
    sentence: "a clever marketing (   )",
    jp: "巧妙なマーケティング計画",
    jpBlank: "巧妙なマーケティング(   )",
    jpAnswer: "計画"
  },
  {
    wordNo: 1473,
    word: "scheme",
    meaning: "陰謀",
    sentence: "a devilish (   ) to cheat people",
    jp: "人々をだます悪魔のような陰謀",
    jpBlank: "人々をだます悪魔のような(   )",
    jpAnswer: "陰謀"
  },
  {
    wordNo: 1474,
    word: "convention",
    meaning: "会議，大会",
    sentence: "a (   ) for anime fans",
    jp: "アニメファンの大会",
    jpBlank: "アニメファンの(   )",
    jpAnswer: "大会"
  },
  {
    wordNo: 1474,
    word: "conventions",
    meaning: "慣習",
    sentence: "social (   )",
    jp: "社会の慣習",
    jpBlank: "社会の(   )",
    jpAnswer: "慣習"
  },
  {
    wordNo: 1474,
    word: "Convention",
    meaning: "条約",
    sentence: "the Geneva (   )",
    jp: "ジュネーブ条約",
    jpBlank: "ジュネーブ(   )",
    jpAnswer: "条約"
  },
  {
    wordNo: 1475,
    word: "conference",
    meaning: "（on 〜）（〜に関する）会議",
    sentence: "a five-day (   ) on global warming",
    jp: "地球温暖化に関する5日間の会議",
    jpBlank: "地球温暖化に関する5日間の(   )",
    jpAnswer: "会議"
  },
  {
    wordNo: 1476,
    word: "consent",
    meaning: "合意",
    sentence: "get married without our parents' (   )",
    jp: "親の同意なしで結婚する",
    jpBlank: "親の(   )なしで結婚する",
    jpAnswer: "同意"
  },
  {
    wordNo: 1476,
    word: "consent",
    meaning: "（to 〜）（〜に）合意する",
    sentence: "(   ) to the proposal",
    jp: "その提案に同意する",
    jpBlank: "その提案に(   )",
    jpAnswer: "同意する"
  },
  {
    wordNo: 1477,
    word: "initiative",
    meaning: "新構想，新計画",
    sentence: "a diplomatic (   ) for the Middle East",
    jp: "中東外交に対する新構想",
    jpBlank: "中東外交に対する(   )",
    jpAnswer: "新構想"
  },
  {
    wordNo: 1477,
    word: "initiative",
    meaning: "主導権",
    sentence: "take the (   ) in the game",
    jp: "その試合での主導権を握る",
    jpBlank: "その試合での(   )を握る",
    jpAnswer: "主導権"
  },
  {
    wordNo: 1478,
    word: "Province",
    meaning: "（カナダなどの）州，（中国の）省",
    sentence: "the (   ) of Quebec",
    jp: "カナダのケベック州",
    jpBlank: "カナダのケベック(   )",
    jpAnswer: "州"
  },
  {
    wordNo: 1478,
    word: "provinces",
    meaning: "（the -s）地方",
    sentence: "She is touring the (   ).",
    jp: "彼女は地方でコンサートツアーをしている。",
    jpBlank: "彼女は(   )でコンサートツアーをしている。",
    jpAnswer: "地方"
  },
  {
    wordNo: 1479,
    word: "colony",
    meaning: "植民地",
    sentence: "a former British (   )",
    jp: "旧英国植民地の一つ",
    jpBlank: "旧英国(   )の一つ",
    jpAnswer: "植民地"
  },
  {
    wordNo: 1479,
    word: "colony",
    meaning: "（アリなどの）群落",
    sentence: "a (   ) of ants",
    jp: "アリの群れ",
    jpBlank: "アリの(   )",
    jpAnswer: "群れ"
  },
  {
    wordNo: 1480,
    word: "frontier",
    meaning: "辺境，（主に英）国境",
    sentence: "a tribe living on the (   )",
    jp: "辺境に暮らす部族",
    jpBlank: "(   )に暮らす部族",
    jpAnswer: "辺境"
  },
  {
    wordNo: 1480,
    word: "frontiers",
    meaning: "（the -s）最前線",
    sentence: "the (   ) of biology",
    jp: "生物学の最先端",
    jpBlank: "生物学の(   )",
    jpAnswer: "最先端"
  },
  {
    wordNo: 1481,
    word: "treaty",
    meaning: "条約",
    sentence: "conclude a security (   )",
    jp: "安全保障条約を締結する",
    jpBlank: "安全保障(   )を締結する",
    jpAnswer: "条約"
  },
  {
    wordNo: 1482,
    word: "tribe",
    meaning: "部族，種族",
    sentence: "a (   ) native to Hokkaido",
    jp: "北海道の先住民である部族",
    jpBlank: "北海道の先住民である(   )",
    jpAnswer: "部族"
  },
  {
    wordNo: 1483,
    word: "pension",
    meaning: "年金",
    sentence: "live on a (   )",
    jp: "年金で生活する",
    jpBlank: "(   )で生活する",
    jpAnswer: "年金"
  },
  {
    wordNo: 1484,
    word: "stake",
    meaning: "（have a 〜 in 〜）（〜に）利害関係（を持つ）",
    sentence: "have a big (   ) in the success of the project",
    jp: "その計画の成功に大きな利害関係を持っている",
    jpBlank: "その計画の成功に大きな(   )を持っている",
    jpAnswer: "利害関係"
  },
  {
    wordNo: 1484,
    word: "stake",
    meaning: "（at 〜）危険",
    sentence: "Five lives are at (   ).",
    jp: "5人の命が危険にさらされている。",
    jpBlank: "5人の命が(   )にさらされている。",
    jpAnswer: "危険"
  },
  {
    wordNo: 1484,
    word: "stakes",
    meaning: "（-s）賭け金，配当金",
    sentence: "play cards for high (   )",
    jp: "高い賭け金でトランプをする",
    jpBlank: "高い(   )でトランプをする",
    jpAnswer: "賭け金"
  },
  {
    wordNo: 1485,
    word: "coverage",
    meaning: "報道",
    sentence: "media (   ) on the case",
    jp: "その事件に関するマスコミ報道",
    jpBlank: "その事件に関するマスコミ(   )",
    jpAnswer: "報道"
  },
  {
    wordNo: 1485,
    word: "coverage",
    meaning: "（保険の）補償（範囲）",
    sentence: "the accident (   )",
    jp: "保険の事故補償",
    jpBlank: "保険の事故(   )",
    jpAnswer: "補償"
  },
  {
    wordNo: 1486,
    word: "obligations",
    meaning: "（社会に対する）責務",
    sentence: "fulfill social (   )",
    jp: "社会的責務を果たす",
    jpBlank: "社会的(   )を果たす",
    jpAnswer: "責務"
  },
  {
    wordNo: 1486,
    word: "obligation",
    meaning: "（個人に対する）恩義",
    sentence: "I have no (   ) to attend his party.",
    jp: "彼のパーティーに行く義務はない。",
    jpBlank: "彼のパーティーに行く(   )はない。",
    jpAnswer: "義務"
  },
  {
    wordNo: 1487,
    word: "hygiene",
    meaning: "衛生（状態），衛生学",
    sentence: "the importance of dental (   )",
    jp: "歯科衛生の重要性",
    jpBlank: "歯科(   )の重要性",
    jpAnswer: "衛生"
  },
  {
    wordNo: 1488,
    word: "supervisor",
    meaning: "（人・活動などの）監督者",
    sentence: "As a (   ), I am in charge of training new employees.",
    jp: "監督者として、私は新入社員の研修を担当しています。",
    jpBlank: "(   )として、私は新入社員の研修を担当しています。",
    jpAnswer: "監督者"
  },
  {
    wordNo: 1489,
    word: "norm",
    meaning: "（the 〜）普通のこと",
    sentence: "Arranged marriages were the (   ) in the past.",
    jp: "お見合い結婚は昔は普通のことだった。",
    jpBlank: "お見合い結婚は昔は(   )だった。",
    jpAnswer: "普通のこと"
  },
  {
    wordNo: 1489,
    word: "norms",
    meaning: "（-s）規範",
    sentence: "the (   ) of civilized society",
    jp: "文明社会の規範",
    jpBlank: "文明社会の(   )",
    jpAnswer: "規範"
  },
  {
    wordNo: 1490,
    word: "patent",
    meaning: "特許（権）",
    sentence: "file a (   )",
    jp: "特許を申請する",
    jpBlank: "(   )を申請する",
    jpAnswer: "特許"
  },
  {
    wordNo: 1490,
    word: "patent",
    meaning: "〜の特許をとる",
    sentence: "(   ) more than 20 inventions",
    jp: "20を超える発明品の特許をとる",
    jpBlank: "20を超える発明品の(   )",
    jpAnswer: "特許をとる"
  },
  {
    wordNo: 1490,
    word: "patent",
    meaning: "明白な，見えすいた",
    sentence: "a (   ) lie",
    jp: "見えすいたうそ",
    jpBlank: "(   )うそ",
    jpAnswer: "見えすいた"
  },
  {
    wordNo: 1491,
    word: "primitive",
    meaning: "原始的な，未開の",
    sentence: "a (   ) society",
    jp: "原始的な社会",
    jpBlank: "(   )社会",
    jpAnswer: "原始的な"
  },
  {
    wordNo: 1492,
    word: "ethnic",
    meaning: "民族の，民族的な",
    sentence: "(   ) minorities",
    jp: "民族的な少数派",
    jpBlank: "(   )少数派",
    jpAnswer: "民族的な"
  },
  {
    wordNo: 1493,
    word: "anonymous",
    meaning: "匿名の",
    sentence: "receive an (   ) tip",
    jp: "匿名の情報を受け取る",
    jpBlank: "(   )情報を受け取る",
    jpAnswer: "匿名の"
  },
  {
    wordNo: 1494,
    word: "metropolitan",
    meaning: "大都市の",
    sentence: "live in the Tokyo (   ) area",
    jp: "東京都という大都市の地域に住む",
    jpBlank: "東京都という(   )地域に住む",
    jpAnswer: "大都市の"
  },
  {
    wordNo: 1495,
    word: "entitled",
    meaning: "（to 〜）（〜の）権利がある",
    sentence: "She is (   ) to receive a pension.",
    jp: "彼女は年金をもらう権利がある。",
    jpBlank: "彼女は年金をもらう(   )。",
    jpAnswer: "権利がある"
  },
  {
    wordNo: 1495,
    word: "entitled",
    meaning: "〜と題された",
    sentence: "an essay (   ) \"My Future\"",
    jp: "「私の将来」という題の作文",
    jpBlank: "「私の将来」(   )作文",
    jpAnswer: "という題の"
  },
  {
    wordNo: 1496,
    word: "demographic",
    meaning: "人口統計上の",
    sentence: "major (   ) changes",
    jp: "人口統計上の大きな変化",
    jpBlank: "(   )大きな変化",
    jpAnswer: "人口統計上の"
  },
  {
    wordNo: 1496,
    word: "demographic",
    meaning: "（一群の人々から成る）年齢層",
    sentence: "the 18-30 (   )",
    jp: "18歳から30歳の年齢層",
    jpBlank: "18歳から30歳の(   )",
    jpAnswer: "年齢層"
  },
  {
    wordNo: 1497,
    word: "donate",
    meaning: "〜を寄付する",
    sentence: "(   ) ten million yen to my old school",
    jp: "母校に1000万円を寄付する",
    jpBlank: "母校に1000万円を(   )",
    jpAnswer: "寄付する"
  },
  {
    wordNo: 1497,
    word: "donate",
    meaning: "（臓器など）を提供する",
    sentence: "(   ) blood every three months",
    jp: "3か月に一度献血する",
    jpBlank: "3か月に一度(   )",
    jpAnswer: "献血する"
  },
  {
    wordNo: 1498,
    word: "flourished",
    meaning: "栄える",
    sentence: "Lisbon (   ) as a trading center.",
    jp: "リスボンは貿易の中心地として栄えた。",
    jpBlank: "リスボンは貿易の中心地として(   )。",
    jpAnswer: "栄えた"
  },
  {
    wordNo: 1499,
    word: "conform",
    meaning: "（to 〜）（〜に）合わせる",
    sentence: "pressure to (   ) to the group",
    jp: "集団に合わせる重圧",
    jpBlank: "集団に(   )重圧",
    jpAnswer: "合わせる"
  },
  {
    wordNo: 1500,
    word: "comply",
    meaning: "（with 〜）（〜に）従う，遵守する",
    sentence: "(   ) with the regulations",
    jp: "その規則を守る",
    jpBlank: "その規則を(   )",
    jpAnswer: "守る"
  }
],
1501: [
  {
    wordNo: 1501,
    word: "legislation",
    meaning: "（集合的に）法律",
    sentence: "new (   ) on the sale of guns",
    jp: "銃販売の新たな法律",
    jpBlank: "銃販売の新たな(   )",
    jpAnswer: "法律"
  },
  {
    wordNo: 1502,
    word: "testimony",
    meaning: "（法廷などでの）証言",
    sentence: "the witness's (   )",
    jp: "目撃者の証言",
    jpBlank: "目撃者の(   )",
    jpAnswer: "証言"
  },
  {
    wordNo: 1503,
    word: "jury",
    meaning: "陪審（員団）",
    sentence: "a trial by (   )",
    jp: "陪審裁判",
    jpBlank: "(   )裁判",
    jpAnswer: "陪審"
  },
  {
    wordNo: 1504,
    word: "legitimate",
    meaning: "正当な",
    sentence: "a (   ) reason for being late",
    jp: "遅刻に対する正当な理由",
    jpBlank: "遅刻に対する(   )理由",
    jpAnswer: "正当な"
  },
  {
    wordNo: 1504,
    word: "legitimate",
    meaning: "合法の",
    sentence: "(   ) importers",
    jp: "合法の輸入業者",
    jpBlank: "(   )輸入業者",
    jpAnswer: "合法の"
  },
  {
    wordNo: 1505,
    word: "enforce",
    meaning: "〜を施行する",
    sentence: "(   ) the law",
    jp: "その法律を施行する",
    jpBlank: "その法律を(   )",
    jpAnswer: "施行する"
  },
  {
    wordNo: 1505,
    word: "enforce",
    meaning: "〜を強制する",
    sentence: "(   ) his views on us",
    jp: "私たちに彼の見解を強要する",
    jpBlank: "私たちに彼の見解を(   )",
    jpAnswer: "強要する"
  },
  {
    wordNo: 1506,
    word: "regime",
    meaning: "政権，政治体制",
    sentence: "the Nazi (   ) in Germany",
    jp: "ドイツのナチス政権",
    jpBlank: "ドイツのナチス(   )",
    jpAnswer: "政権"
  },
  {
    wordNo: 1507,
    word: "bureaucracy",
    meaning: "官僚制度，官僚主義",
    sentence: "the government (   )",
    jp: "政府の官僚制度",
    jpBlank: "政府の(   )",
    jpAnswer: "官僚制度"
  },
  {
    wordNo: 1507,
    word: "bureaucracy",
    meaning: "（集合的に）官僚",
    sentence: "government run by the (   )",
    jp: "官僚主導の政治",
    jpBlank: "(   )主導の政治",
    jpAnswer: "官僚"
  },
  {
    wordNo: 1508,
    word: "corruption",
    meaning: "腐敗，汚職",
    sentence: "(   ) of politicians",
    jp: "政治家の腐敗",
    jpBlank: "政治家の(   )",
    jpAnswer: "腐敗"
  },
  {
    wordNo: 1509,
    word: "tyranny",
    meaning: "圧政，専制政治",
    sentence: "the (   ) of the government",
    jp: "政府の圧政",
    jpBlank: "政府の(   )",
    jpAnswer: "圧政"
  },
  {
    wordNo: 1509,
    word: "tyranny",
    meaning: "暴虐（な行為）",
    sentence: "the victim of his father's (   )",
    jp: "彼の父の横暴の犠牲者",
    jpBlank: "彼の父の(   )の犠牲者",
    jpAnswer: "横暴"
  },
  {
    wordNo: 1510,
    word: "sanctions",
    meaning: "（-s）制裁",
    sentence: "impose (   ) on that country",
    jp: "その国に制裁を加える",
    jpBlank: "その国に(   )を加える",
    jpAnswer: "制裁"
  },
  {
    wordNo: 1510,
    word: "sanction",
    meaning: "（公的な）認可",
    sentence: "without White House (   )",
    jp: "ホワイトハウスの認可を得ないで",
    jpBlank: "ホワイトハウスの(   )を得ないで",
    jpAnswer: "認可"
  },
  {
    wordNo: 1511,
    word: "candidate",
    meaning: "（for 〜）（〜の）候補（者），（〜に）なりそうな人［物］",
    sentence: "a (   ) for the Nobel Prize",
    jp: "ノーベル賞の候補者",
    jpBlank: "ノーベル賞の(   )",
    jpAnswer: "候補者"
  },
  {
    wordNo: 1512,
    word: "Senator",
    meaning: "（米）上院議員",
    sentence: "(   ) Kennedy",
    jp: "ケネディ上院議員",
    jpBlank: "ケネディ(   )",
    jpAnswer: "上院議員"
  },
  {
    wordNo: 1513,
    word: "ambassador",
    meaning: "大使",
    sentence: "the Japanese (   ) to Ghana",
    jp: "駐ガーナ日本大使",
    jpBlank: "駐ガーナ日本(   )",
    jpAnswer: "大使"
  },
  {
    wordNo: 1514,
    word: "diplomat",
    meaning: "外交官",
    sentence: "a seasoned (   )",
    jp: "経験豊富な外交官",
    jpBlank: "経験豊富な(   )",
    jpAnswer: "外交官"
  },
  {
    wordNo: 1515,
    word: "refugee",
    meaning: "難民",
    sentence: "(   ) camps in Syria",
    jp: "シリアの難民キャンプ",
    jpBlank: "シリアの(   )キャンプ",
    jpAnswer: "難民"
  },
  {
    wordNo: 1516,
    word: "ally",
    meaning: "同盟国，協力者",
    sentence: "an important (   )",
    jp: "重要な同盟国",
    jpBlank: "重要な(   )",
    jpAnswer: "同盟国"
  },
  {
    wordNo: 1516,
    word: "ally",
    meaning: "（with 〜）（〜と）提携する",
    sentence: "(   ) with a Taiwanese company",
    jp: "台湾の企業と提携する",
    jpBlank: "台湾の企業と(   )",
    jpAnswer: "提携する"
  },
  {
    wordNo: 1517,
    word: "reign",
    meaning: "（君主などの）統治（期間）",
    sentence: "under the (   ) of Queen Elizabeth II",
    jp: "エリザベス2世女王の統治の下で",
    jpBlank: "エリザベス2世女王の(   )の下で",
    jpAnswer: "統治"
  },
  {
    wordNo: 1517,
    word: "reigned",
    meaning: "君臨する",
    sentence: "Elizabeth II (   ) over the U.K. from 1952 to 2022.",
    jp: "エリザベス2世は1952年から2022年までイギリスを統治した。",
    jpBlank: "エリザベス2世は1952年から2022年までイギリスを(   )。",
    jpAnswer: "統治した"
  },
  {
    wordNo: 1518,
    word: "Federal",
    meaning: "連邦の",
    sentence: "the (   ) Bureau of Investigation",
    jp: "米国連邦捜査局",
    jpBlank: "米国(   )捜査局",
    jpAnswer: "連邦"
  },
  {
    wordNo: 1519,
    word: "Communist",
    meaning: "共産主義（者）の",
    sentence: "the Chinese (   ) Party",
    jp: "中国共産党",
    jpBlank: "中国(   )党",
    jpAnswer: "共産"
  },
  {
    wordNo: 1519,
    word: "communist",
    meaning: "共産主義者",
    sentence: "Yang is a (   ).",
    jp: "ヤンは共産主義者だ。",
    jpBlank: "ヤンは(   )だ。",
    jpAnswer: "共産主義者"
  },
  {
    wordNo: 1520,
    word: "municipal",
    meaning: "市（営）の，地方自治の",
    sentence: "a (   ) parking lot",
    jp: "市営駐車場",
    jpBlank: "(   )駐車場",
    jpAnswer: "市営"
  },
  {
    wordNo: 1521,
    word: "estate",
    meaning: "（全）財産",
    sentence: "real (   )",
    jp: "不動産",
    jpBlank: "不動(   )",
    jpAnswer: "産"
  },
  {
    wordNo: 1521,
    word: "estate",
    meaning: "地所",
    sentence: "own a large (   )",
    jp: "広大な屋敷を所有している",
    jpBlank: "広大な(   )を所有している",
    jpAnswer: "屋敷"
  },
  {
    wordNo: 1522,
    word: "asset",
    meaning: "財産，資産",
    sentence: "She is a great (   ) to the company.",
    jp: "彼女は会社にとって大きな財産だ。",
    jpBlank: "彼女は会社にとって大きな(   )だ。",
    jpAnswer: "財産"
  },
  {
    wordNo: 1523,
    word: "revenues",
    meaning: "（国などの）歳入，（事業などの）収益",
    sentence: "an increase in tax (   )",
    jp: "税収の増加",
    jpBlank: "(   )の増加",
    jpAnswer: "税収"
  },
  {
    wordNo: 1524,
    word: "deficit",
    meaning: "（会社，国の）赤字",
    sentence: "the USA trade (   ) with Japan",
    jp: "アメリカの対日貿易赤字",
    jpBlank: "アメリカの対日貿易(   )",
    jpAnswer: "赤字"
  },
  {
    wordNo: 1525,
    word: "commerce",
    meaning: "商業",
    sentence: "(   ) and industry",
    jp: "商工業",
    jpBlank: "(   )工業",
    jpAnswer: "商"
  },
  {
    wordNo: 1526,
    word: "output",
    meaning: "生産高",
    sentence: "Australian steel (   )",
    jp: "オーストラリアの鋼鉄の生産高",
    jpBlank: "オーストラリアの鋼鉄の(   )",
    jpAnswer: "生産高"
  },
  {
    wordNo: 1526,
    word: "output",
    meaning: "（エンジン，発電機などの）出力",
    sentence: "an (   ) of 100 kilowatts",
    jp: "100キロワットの出力",
    jpBlank: "100キロワットの(   )",
    jpAnswer: "出力"
  },
  {
    wordNo: 1527,
    word: "subsidies",
    meaning: "補助金",
    sentence: "receive (   ) from the government",
    jp: "政府から補助金を受け取る",
    jpBlank: "政府から(   )を受け取る",
    jpAnswer: "補助金"
  },
  {
    wordNo: 1528,
    word: "transactions",
    meaning: "取り引き",
    sentence: "conduct online banking (   )",
    jp: "オンライン銀行取り引きを行う",
    jpBlank: "オンライン銀行(   )を行う",
    jpAnswer: "取り引き"
  },
  {
    wordNo: 1529,
    word: "bankrupt",
    meaning: "倒産した，破産した",
    sentence: "go (   ) owing one billion yen",
    jp: "10億円の負債を抱えて倒産する",
    jpBlank: "10億円の負債を抱えて(   )",
    jpAnswer: "倒産する"
  },
  {
    wordNo: 1530,
    word: "monetary",
    meaning: "貨幣の",
    sentence: "the (   ) system",
    jp: "貨幣制度",
    jpBlank: "(   )制度",
    jpAnswer: "貨幣"
  },
  {
    wordNo: 1530,
    word: "monetary",
    meaning: "金銭的な",
    sentence: "items of no (   ) value",
    jp: "金銭的な価値のない品物",
    jpBlank: "(   )価値のない品物",
    jpAnswer: "金銭的な"
  },
  {
    wordNo: 1531,
    word: "corporation",
    meaning: "企業，法人",
    sentence: "a (   ) with 2,000 employees",
    jp: "従業員2000人を抱える企業",
    jpBlank: "従業員2000人を抱える(   )",
    jpAnswer: "企業"
  },
  {
    wordNo: 1532,
    word: "enterprise",
    meaning: "企業",
    sentence: "a large (   )",
    jp: "大企業",
    jpBlank: "大(   )",
    jpAnswer: "企業"
  },
  {
    wordNo: 1532,
    word: "enterprise",
    meaning: "（冒険的な）事業",
    sentence: "a joint (   ) between Japanese and Thai companies",
    jp: "日本とタイの会社の共同事業",
    jpBlank: "日本とタイの会社の共同(   )",
    jpAnswer: "事業"
  },
  {
    wordNo: 1533,
    word: "venture",
    meaning: "（ベンチャー）事業",
    sentence: "embark on a joint (   )",
    jp: "合弁事業に乗り出す",
    jpBlank: "合弁(   )に乗り出す",
    jpAnswer: "事業"
  },
  {
    wordNo: 1533,
    word: "venture",
    meaning: "危険を冒して行く",
    sentence: "(   ) into the unknown",
    jp: "未知の世界へ踏みこむ",
    jpBlank: "未知の世界へ(   )",
    jpAnswer: "踏みこむ"
  },
  {
    wordNo: 1534,
    word: "Headquarters",
    meaning: "本社，本部",
    sentence: "the United Nations (   )",
    jp: "国連本部",
    jpBlank: "国連(   )",
    jpAnswer: "本部"
  },
  {
    wordNo: 1535,
    word: "personnel",
    meaning: "（官庁，会社などの）全職員",
    sentence: "medical (   )",
    jp: "医療関係職員",
    jpBlank: "医療関係(   )",
    jpAnswer: "職員"
  },
  {
    wordNo: 1535,
    word: "personnel",
    meaning: "人事",
    sentence: "the (   ) department",
    jp: "人事部",
    jpBlank: "(   )部",
    jpAnswer: "人事"
  },
  {
    wordNo: 1536,
    word: "entrepreneurs",
    meaning: "起業家",
    sentence: "young (   ) in the IT field",
    jp: "IT分野の若い起業家",
    jpBlank: "IT分野の若い(   )",
    jpAnswer: "起業家"
  },
  {
    wordNo: 1537,
    word: "predecessor",
    meaning: "前任者，以前あったもの",
    sentence: "my (   ) as manager",
    jp: "私の前の支配人としての前任者",
    jpBlank: "私の前の支配人としての(   )",
    jpAnswer: "前任者"
  },
  {
    wordNo: 1538,
    word: "toil",
    meaning: "（長時間）骨折って働く",
    sentence: "(   ) in the fields",
    jp: "畑で骨折って働く",
    jpBlank: "畑で(   )",
    jpAnswer: "骨折って働く"
  },
  {
    wordNo: 1538,
    word: "toil",
    meaning: "骨の折れる仕事",
    sentence: "a life of (   )",
    jp: "働きづくめの人生",
    jpBlank: "(   )人生",
    jpAnswer: "働きづくめの"
  },
  {
    wordNo: 1539,
    word: "undertake",
    meaning: "（仕事など）を引き受ける，始める",
    sentence: "(   ) a big project",
    jp: "大きな事業を引き受ける",
    jpBlank: "大きな事業を(   )",
    jpAnswer: "引き受ける"
  },
  {
    wordNo: 1540,
    word: "merged",
    meaning: "合併する",
    sentence: "The two departments have (   ).",
    jp: "その2つの部署が合併した。",
    jpBlank: "その2つの部署が(   )。",
    jpAnswer: "合併した"
  },
  {
    wordNo: 1540,
    word: "merge",
    meaning: "〜を合併させる",
    sentence: "(   ) one company with another",
    jp: "ある会社をほかの会社と合併させる",
    jpBlank: "ある会社をほかの会社と(   )",
    jpAnswer: "合併させる"
  },
  {
    wordNo: 1541,
    word: "comprises",
    meaning: "〜から成る",
    sentence: "The USA (   ) 50 states.",
    jp: "アメリカは50の州から成っている。",
    jpBlank: "アメリカは50の州(   )。",
    jpAnswer: "から成っている"
  },
  {
    wordNo: 1541,
    word: "comprise",
    meaning: "（割合）を占める",
    sentence: "Men still (   ) the majority of smokers.",
    jp: "男性はいまだに喫煙者の大半を占めている。",
    jpBlank: "男性はいまだに喫煙者の大半を(   )。",
    jpAnswer: "占めている"
  },
  {
    wordNo: 1542,
    word: "components",
    meaning: "構成要素，成分，（車などの）部品",
    sentence: "aircraft engine (   )",
    jp: "飛行機のエンジン部品",
    jpBlank: "飛行機のエンジン(   )",
    jpAnswer: "部品"
  },
  {
    wordNo: 1543,
    word: "framework",
    meaning: "枠組",
    sentence: "the basic (   ) of his theory",
    jp: "彼の理論の基本的枠組",
    jpBlank: "彼の理論の基本的(   )",
    jpAnswer: "枠組"
  },
  {
    wordNo: 1543,
    word: "framework",
    meaning: "骨組み",
    sentence: "the (   ) of a building",
    jp: "建物の骨組み",
    jpBlank: "建物の(   )",
    jpAnswer: "骨組み"
  },
  {
    wordNo: 1544,
    word: "prototype",
    meaning: "（of［for］〜）（〜の）原型",
    sentence: "a (   ) of the device",
    jp: "その装置の原型",
    jpBlank: "その装置の(   )",
    jpAnswer: "原型"
  },
  {
    wordNo: 1544,
    word: "prototype",
    meaning: "試作品",
    sentence: "build a (   ) of the product",
    jp: "その製品の試作品を作る",
    jpBlank: "その製品の(   )を作る",
    jpAnswer: "試作品"
  },
  {
    wordNo: 1544,
    word: "prototype",
    meaning: "典型",
    sentence: "He is the very (   ) of a politician.",
    jp: "彼はまさに典型的な政治家だ。",
    jpBlank: "彼はまさに(   )政治家だ。",
    jpAnswer: "典型的な"
  },
  {
    wordNo: 1545,
    word: "dimensions",
    meaning: "（問題などの）側面，要因，次元",
    sentence: "the political (   ) of the meeting",
    jp: "その会議の政治的な側面",
    jpBlank: "その会議の政治的な(   )",
    jpAnswer: "側面"
  },
  {
    wordNo: 1545,
    word: "dimensions",
    meaning: "（-s）寸法，大きさ",
    sentence: "the (   ) of the table",
    jp: "テーブルの寸法",
    jpBlank: "テーブルの(   )",
    jpAnswer: "寸法"
  },
  {
    wordNo: 1546,
    word: "margins",
    meaning: "余白，欄外",
    sentence: "write in the (   )",
    jp: "余白に書き込む",
    jpBlank: "(   )に書き込む",
    jpAnswer: "余白"
  },
  {
    wordNo: 1546,
    word: "margin",
    meaning: "（票などの）差",
    sentence: "win by a narrow (   )",
    jp: "僅差という小さな差で勝つ",
    jpBlank: "僅差という小さな(   )で勝つ",
    jpAnswer: "差"
  },
  {
    wordNo: 1546,
    word: "margin",
    meaning: "端",
    sentence: "live on the (   ) of society",
    jp: "社会の片隅の端で生きる",
    jpBlank: "社会の片隅の(   )で生きる",
    jpAnswer: "端"
  },
  {
    wordNo: 1547,
    word: "excels",
    meaning: "（in［at］〜）（〜において）優れている",
    sentence: "Jim (   ) at tennis.",
    jp: "ジムはテニスが優れている。",
    jpBlank: "ジムはテニスが(   )。",
    jpAnswer: "優れている"
  },
  {
    wordNo: 1548,
    word: "contradict",
    meaning: "〜と矛盾する",
    sentence: "The two statements (   ) each other.",
    jp: "その2つの供述は互いに矛盾している。",
    jpBlank: "その2つの供述は互いに(   )。",
    jpAnswer: "矛盾している"
  },
  {
    wordNo: 1548,
    word: "contradicted",
    meaning: "〜に反論する",
    sentence: "Ted hates to be (   ).",
    jp: "テッドは反論されるのが嫌いだ。",
    jpBlank: "テッドは(   )のが嫌いだ。",
    jpAnswer: "反論される"
  },
  {
    wordNo: 1549,
    word: "consensus",
    meaning: "（意見や証言などの）合意，総意",
    sentence: "reach a (   )",
    jp: "合意に達する",
    jpBlank: "(   )に達する",
    jpAnswer: "合意"
  },
  {
    wordNo: 1550,
    word: "converse",
    meaning: "正反対",
    sentence: "The (   ) is also true.",
    jp: "逆もまた真なり。",
    jpBlank: "(   )もまた真なり。",
    jpAnswer: "逆"
  },
  {
    wordNo: 1550,
    word: "converse",
    meaning: "正反対の",
    sentence: "the (   ) point of view",
    jp: "逆の見方",
    jpBlank: "(   )見方",
    jpAnswer: "逆の"
  },
  {
    wordNo: 1550,
    word: "converse",
    meaning: "（with 〜）（〜と）会話する",
    sentence: "(   ) with a Spanish person",
    jp: "スペイン人と会話する",
    jpBlank: "スペイン人と(   )",
    jpAnswer: "会話する"
  },
  {
    wordNo: 1551,
    word: "inequalities",
    meaning: "不平等",
    sentence: "redress gender (   )",
    jp: "ジェンダーの不平等を是正する",
    jpBlank: "ジェンダーの(   )を是正する",
    jpAnswer: "不平等"
  },
  {
    wordNo: 1552,
    word: "equivalent",
    meaning: "等しい",
    sentence: "a bonus (   ) to 3 months' salary",
    jp: "月給3か月分に等しいボーナス",
    jpBlank: "月給3か月分に(   )ボーナス",
    jpAnswer: "等しい"
  },
  {
    wordNo: 1552,
    word: "equivalent",
    meaning: "同等のもの",
    sentence: "What is the English (   ) of \"wakame\"?",
    jp: "英語では「ワカメ」に相当するものは何ですか。",
    jpBlank: "英語では「ワカメ」に(   )は何ですか。",
    jpAnswer: "相当するもの"
  },
  {
    wordNo: 1553,
    word: "compatible",
    meaning: "（with 〜）（〜と）適合する，互換性がある",
    sentence: "His blood type is not (   ) with hers.",
    jp: "彼の血液型は彼女の血液型と適合しない。",
    jpBlank: "彼の血液型は彼女の血液型と(   )。",
    jpAnswer: "適合しない"
  },
  {
    wordNo: 1554,
    word: "identical",
    meaning: "同一の，うり二つの",
    sentence: "(   ) twins",
    jp: "うり二つの双子",
    jpBlank: "(   )双子",
    jpAnswer: "うり二つの"
  },
  {
    wordNo: 1555,
    word: "correspond",
    meaning: "（to［with］〜）（〜と）一致する",
    sentence: "The letters of the alphabet do not (   ) exactly to their sounds.",
    jp: "アルファベットの文字は厳密には音に一致していない。",
    jpBlank: "アルファベットの文字は厳密には音に(   )。",
    jpAnswer: "一致していない"
  },
  {
    wordNo: 1555,
    word: "correspond",
    meaning: "（with 〜）（〜と）（メールや手紙で）やりとりをする",
    sentence: "(   ) with her by email",
    jp: "彼女とEメールでやりとりする",
    jpBlank: "彼女とEメールで(   )",
    jpAnswer: "やりとりする"
  },
  {
    wordNo: 1556,
    word: "random",
    meaning: "無作為の，でたらめの",
    sentence: "a (   ) choice",
    jp: "無作為な選択",
    jpBlank: "(   )選択",
    jpAnswer: "無作為な"
  },
  {
    wordNo: 1557,
    word: "warrior",
    meaning: "戦士",
    sentence: "A (   ) fights for glory, while a soldier fights for justice.",
    jp: "戦士は栄光のために戦い、一方、兵士は正義のために戦う。",
    jpBlank: "(   )は栄光のために戦い、一方、兵士は正義のために戦う。",
    jpAnswer: "戦士"
  },
  {
    wordNo: 1558,
    word: "assaults",
    meaning: "襲撃，暴行",
    sentence: "make (   ) on station staff",
    jp: "駅員たちに対して暴行する",
    jpBlank: "駅員たちに対して(   )",
    jpAnswer: "暴行する"
  },
  {
    wordNo: 1559,
    word: "troops",
    meaning: "（-s）軍隊",
    sentence: "send (   ) to the disaster-affected area",
    jp: "被災地に軍を派遣する",
    jpBlank: "被災地に(   )を派遣する",
    jpAnswer: "軍"
  },
  {
    wordNo: 1560,
    word: "shield",
    meaning: "（against 〜）（〜に対する）盾，防御物",
    sentence: "The ozone layer forms a (   ) against harmful solar rays.",
    jp: "オゾン層は有害な太陽光線を遮蔽する盾を形成する。",
    jpBlank: "オゾン層は有害な太陽光線を遮蔽する(   )を形成する。",
    jpAnswer: "盾"
  },
  {
    wordNo: 1561,
    word: "torture",
    meaning: "拷問",
    sentence: "remain silent even under (   )",
    jp: "拷問を受けても口を割らない",
    jpBlank: "(   )を受けても口を割らない",
    jpAnswer: "拷問"
  },
  {
    wordNo: 1561,
    word: "torture",
    meaning: "辛いこと",
    sentence: "This job is mental (   ).",
    jp: "この仕事は精神的に辛い。",
    jpBlank: "この仕事は精神的に(   )。",
    jpAnswer: "辛い"
  },
  {
    wordNo: 1561,
    word: "torture",
    meaning: "〜を拷問にかける",
    sentence: "(   ) an enemy with water",
    jp: "敵を水責めにして拷問する",
    jpBlank: "敵を水責めにして(   )",
    jpAnswer: "拷問する"
  },
  {
    wordNo: 1562,
    word: "dispute",
    meaning: "論争，紛争",
    sentence: "settle the border (   )",
    jp: "国境問題の紛争を解決する",
    jpBlank: "国境問題の(   )を解決する",
    jpAnswer: "紛争"
  },
  {
    wordNo: 1562,
    word: "dispute",
    meaning: "〜に異議を唱える",
    sentence: "(   ) the election results",
    jp: "選挙結果に異議を唱える",
    jpBlank: "選挙結果に(   )",
    jpAnswer: "異議を唱える"
  },
  {
    wordNo: 1563,
    word: "combat",
    meaning: "戦闘",
    sentence: "go into (   )",
    jp: "戦闘状態に入る",
    jpBlank: "(   )状態に入る",
    jpAnswer: "戦闘"
  },
  {
    wordNo: 1563,
    word: "combat",
    meaning: "〜と戦う",
    sentence: "(   ) crime",
    jp: "犯罪と戦う",
    jpBlank: "犯罪と(   )",
    jpAnswer: "戦う"
  },
  {
    wordNo: 1564,
    word: "tactics",
    meaning: "戦術",
    sentence: "delaying (   )",
    jp: "引き延ばし戦術",
    jpBlank: "引き延ばし(   )",
    jpAnswer: "戦術"
  },
  {
    wordNo: 1565,
    word: "quarrel",
    meaning: "（with 〜）（〜と）口論する",
    sentence: "(   ) with a neighbor",
    jp: "近所の人と口論する",
    jpBlank: "近所の人と(   )",
    jpAnswer: "口論する"
  },
  {
    wordNo: 1565,
    word: "quarrel",
    meaning: "口論",
    sentence: "have a terrible (   ) with him",
    jp: "彼とひどい口論をする",
    jpBlank: "彼とひどい(   )をする",
    jpAnswer: "口論"
  },
  {
    wordNo: 1566,
    word: "contend",
    meaning: "（with 〜）（〜と）戦う",
    sentence: "have to (   ) with difficulties",
    jp: "困難と戦わなくてはならない",
    jpBlank: "困難と(   )なくてはならない",
    jpAnswer: "戦わ"
  },
  {
    wordNo: 1566,
    word: "contend",
    meaning: "（that SV）（〜と）（強く）主張する",
    sentence: "(   ) that she is innocent",
    jp: "彼女は無実だと主張する",
    jpBlank: "彼女は無実だと(   )",
    jpAnswer: "主張する"
  },
  {
    wordNo: 1567,
    word: "slaughtered",
    meaning: "〜を虐殺する，（食用肉に）殺す",
    sentence: "Thousands of seals are (   ) there every year.",
    jp: "そこでは毎年何千頭ものアザラシが殺されている。",
    jpBlank: "そこでは毎年何千頭ものアザラシが(   )。",
    jpAnswer: "殺されている"
  },
  {
    wordNo: 1568,
    word: "suppress",
    meaning: "（反乱，暴動）を鎮圧する",
    sentence: "(   ) a rebellion",
    jp: "反乱を鎮圧する",
    jpBlank: "反乱を(   )",
    jpAnswer: "鎮圧する"
  },
  {
    wordNo: 1568,
    word: "suppress",
    meaning: "（笑い，怒り）を抑える",
    sentence: "(   ) my anger",
    jp: "怒りを抑える",
    jpBlank: "怒りを(   )",
    jpAnswer: "抑える"
  },
  {
    wordNo: 1569,
    word: "surrender",
    meaning: "（to 〜）（〜に）降伏する",
    sentence: "(   ) to the enemy",
    jp: "敵に降伏する",
    jpBlank: "敵に(   )",
    jpAnswer: "降伏する"
  },
  {
    wordNo: 1569,
    word: "surrender",
    meaning: "〜を引き渡す",
    sentence: "(   ) our castle to the enemy",
    jp: "敵に城を明け渡す",
    jpBlank: "敵に城を(   )",
    jpAnswer: "明け渡す"
  },
  {
    wordNo: 1570,
    word: "hostile",
    meaning: "敵意のある",
    sentence: "She is (   ) to me.",
    jp: "彼女は私に対して敵対的だ。",
    jpBlank: "彼女は私に対して(   )。",
    jpAnswer: "敵対的だ"
  },
  {
    wordNo: 1570,
    word: "hostile",
    meaning: "敵の",
    sentence: "a (   ) spy",
    jp: "敵のスパイ",
    jpBlank: "(   )スパイ",
    jpAnswer: "敵の"
  },
  {
    wordNo: 1570,
    word: "hostile",
    meaning: "（環境などが）厳しい",
    sentence: "the (   ) environment of space",
    jp: "宇宙の厳しい環境",
    jpBlank: "宇宙の(   )環境",
    jpAnswer: "厳しい"
  },
  {
    wordNo: 1571,
    word: "wreck",
    meaning: "（乗り物，家の）残骸",
    sentence: "the (   ) of the Titanic",
    jp: "タイタニック号の残骸",
    jpBlank: "タイタニック号の(   )",
    jpAnswer: "残骸"
  },
  {
    wordNo: 1571,
    word: "wreck",
    meaning: "（健康を損ね）ボロボロの人",
    sentence: "a nervous (   )",
    jp: "神経の参った人",
    jpBlank: "神経の(   )",
    jpAnswer: "参った人"
  },
  {
    wordNo: 1572,
    word: "toll",
    meaning: "犠牲［死傷］者（数），被害",
    sentence: "the death (   ) from the earthquake",
    jp: "その地震の死亡者数",
    jpBlank: "その地震の(   )",
    jpAnswer: "死亡者数"
  },
  {
    wordNo: 1572,
    word: "toll",
    meaning: "（高速道路などの）通行料",
    sentence: "pay a (   ) to use the expressway",
    jp: "高速道路を使うために通行料を払う",
    jpBlank: "高速道路を使うために(   )を払う",
    jpAnswer: "通行料"
  },
  {
    wordNo: 1572,
    word: "toll",
    meaning: "通話料",
    sentence: "a (   )-free number",
    jp: "通話料無料のダイヤル",
    jpBlank: "(   )無料のダイヤル",
    jpAnswer: "通話料"
  },
  {
    wordNo: 1573,
    word: "disrupt",
    meaning: "（活動の進行など）をかき乱す",
    sentence: "(   ) the train schedule",
    jp: "鉄道のダイヤを乱す",
    jpBlank: "鉄道のダイヤを(   )",
    jpAnswer: "乱す"
  },
  {
    wordNo: 1574,
    word: "interfered",
    meaning: "（with 〜）（〜を）邪魔する，干渉する",
    sentence: "The music (   ) with my studies.",
    jp: "その音楽は私の勉強の邪魔になった。",
    jpBlank: "その音楽は私の勉強の(   )。",
    jpAnswer: "邪魔になった"
  },
  {
    wordNo: 1575,
    word: "confronted",
    meaning: "（困難などが人）に立ちはだかる",
    sentence: "We were (   ) with hardships.",
    jp: "私たちは試練に直面した。",
    jpBlank: "私たちは試練に(   )。",
    jpAnswer: "直面した"
  },
  {
    wordNo: 1575,
    word: "confronted",
    meaning: "（人が困難など）に直面する，立ち向かう",
    sentence: "We (   ) the problems.",
    jp: "私たちはその問題に直面した。",
    jpBlank: "私たちはその問題に(   )。",
    jpAnswer: "直面した"
  },
  {
    wordNo: 1576,
    word: "exploded",
    meaning: "爆発する",
    sentence: "A bomb (   ) in the warehouse.",
    jp: "倉庫で爆弾が爆発した。",
    jpBlank: "倉庫で爆弾が(   )。",
    jpAnswer: "爆発した"
  },
  {
    wordNo: 1576,
    word: "exploded",
    meaning: "爆発的に増加する",
    sentence: "This town's population (   ).",
    jp: "この都市の人口は爆発的に増えた。",
    jpBlank: "この都市の人口は(   )。",
    jpAnswer: "爆発的に増えた"
  },
  {
    wordNo: 1577,
    word: "collided",
    meaning: "（with 〜）（〜と）衝突する",
    sentence: "A bus (   ) head-on with a truck.",
    jp: "バスがトラックと正面衝突した。",
    jpBlank: "バスがトラックと正面(   )。",
    jpAnswer: "衝突した"
  },
  {
    wordNo: 1578,
    word: "nephew",
    meaning: "甥",
    sentence: "I gave my (   ) 5,000 yen as a New Year's present.",
    jp: "甥にお年玉として5000円をあげた。",
    jpBlank: "(   )にお年玉として5000円をあげた。",
    jpAnswer: "甥"
  },
  {
    wordNo: 1579,
    word: "infant",
    meaning: "（主に歩く前の）幼児",
    sentence: "a breast-fed (   )",
    jp: "母乳で育てられた幼児",
    jpBlank: "母乳で育てられた(   )",
    jpAnswer: "幼児"
  },
  {
    wordNo: 1579,
    word: "infant",
    meaning: "（主に歩く前の）幼児",
    sentence: "a bottle-fed (   )",
    jp: "ミルクで育てられた幼児",
    jpBlank: "ミルクで育てられた(   )",
    jpAnswer: "幼児"
  },
  {
    wordNo: 1580,
    word: "spouses",
    meaning: "配偶者",
    sentence: "the employees and their (   )",
    jp: "従業員とその配偶者",
    jpBlank: "従業員とその(   )",
    jpAnswer: "配偶者"
  },
  {
    wordNo: 1581,
    word: "heir",
    meaning: "相続人，後継者",
    sentence: "the (   ) to the throne",
    jp: "王位の継承者",
    jpBlank: "王位の(   )",
    jpAnswer: "継承者"
  },
  {
    wordNo: 1582,
    word: "Folks",
    meaning: "人々",
    sentence: "\"Old (   ) at Home\"",
    jp: "故郷の人々",
    jpBlank: "故郷の(   )",
    jpAnswer: "人々"
  },
  {
    wordNo: 1582,
    word: "folk",
    meaning: "民間（起源）の",
    sentence: "(   ) medicine",
    jp: "民間療法",
    jpBlank: "(   )療法",
    jpAnswer: "民間"
  },
  {
    wordNo: 1583,
    word: "peers",
    meaning: "（-s）同等の人，同輩",
    sentence: "It is easy to relax among your (   ).",
    jp: "同等の者同士で集まると気が楽だ。",
    jpBlank: "(   )同士で集まると気が楽だ。",
    jpAnswer: "同等の者"
  },
  {
    wordNo: 1583,
    word: "peer",
    meaning: "（よく見えなくて）じっと見る",
    sentence: "(   ) into the darkness",
    jp: "暗闇に目を凝らす",
    jpBlank: "暗闇に(   )",
    jpAnswer: "目を凝らす"
  },
  {
    wordNo: 1584,
    word: "recipient",
    meaning: "受け取る人，被移植者",
    sentence: "a welfare (   )",
    jp: "生活保護受給者",
    jpBlank: "生活保護(   )",
    jpAnswer: "受給者"
  },
  {
    wordNo: 1585,
    word: "navigate",
    meaning: "（旅などで）進路を決める",
    sentence: "(   ) by the stars",
    jp: "星によって進路を決める",
    jpBlank: "星によって(   )",
    jpAnswer: "進路を決める"
  },
  {
    wordNo: 1585,
    word: "navigate",
    meaning: "〜を克服して進む，〜を航行する",
    sentence: "(   ) the Pacific Ocean",
    jp: "太平洋を航行する",
    jpBlank: "太平洋を(   )",
    jpAnswer: "航行する"
  },
  {
    wordNo: 1586,
    word: "flee",
    meaning: "逃亡する",
    sentence: "(   ) to neighboring countries",
    jp: "近隣諸国へ逃亡する",
    jpBlank: "近隣諸国へ(   )",
    jpAnswer: "逃亡する"
  },
  {
    wordNo: 1587,
    word: "retreated",
    meaning: "退く",
    sentence: "When he saw me, he (   ) into the room.",
    jp: "彼は私を見ると部屋の中に退いた。",
    jpBlank: "彼は私を見ると部屋の中に(   )。",
    jpAnswer: "退いた"
  },
  {
    wordNo: 1587,
    word: "retreat",
    meaning: "撤退，退却",
    sentence: "Napoleon's (   ) from Moscow",
    jp: "ナポレオンのモスクワからの撤退",
    jpBlank: "ナポレオンのモスクワからの(   )",
    jpAnswer: "撤退"
  },
  {
    wordNo: 1588,
    word: "crawl",
    meaning: "這って進む，（渋滞などで）這うように進む",
    sentence: "(   ) into bed at four in the morning",
    jp: "朝4時にベッドに這うように入る",
    jpBlank: "朝4時にベッドに(   )",
    jpAnswer: "這うように入る"
  },
  {
    wordNo: 1589,
    word: "hover",
    meaning: "（鳥などが）空中にとどまる",
    sentence: "Helicopters can (   ).",
    jp: "ヘリコプターは空中にとどまることができる。",
    jpBlank: "ヘリコプターは(   )ことができる。",
    jpAnswer: "空中にとどまる"
  },
  {
    wordNo: 1589,
    word: "hover",
    meaning: "うろつく，さまよう",
    sentence: "(   ) between life and death",
    jp: "生死の境をさまよう",
    jpBlank: "生死の境を(   )",
    jpAnswer: "さまよう"
  },
  {
    wordNo: 1590,
    word: "drifting",
    meaning: "漂う",
    sentence: "a boat (   ) on the waves",
    jp: "波に漂う船",
    jpBlank: "波に(   )船",
    jpAnswer: "漂う"
  },
  {
    wordNo: 1591,
    word: "alter",
    meaning: "〜を変える",
    sentence: "This does not (   ) the fact.",
    jp: "これによって事実が変わるわけではない。",
    jpBlank: "これによって事実が(   )わけではない。",
    jpAnswer: "変わる"
  },
  {
    wordNo: 1592,
    word: "convert",
    meaning: "（A into B）（A）を（Bに）転換する",
    sentence: "(   ) the basement into an office",
    jp: "地下室を事務所に転換する",
    jpBlank: "地下室を事務所に(   )",
    jpAnswer: "転換する"
  },
  {
    wordNo: 1592,
    word: "converted",
    meaning: "〜を改宗させる",
    sentence: "be (   ) to Christianity",
    jp: "キリスト教へ改宗させられる",
    jpBlank: "キリスト教へ(   )",
    jpAnswer: "改宗させられる"
  },
  {
    wordNo: 1593,
    word: "overtake",
    meaning: "〜を追い越す",
    sentence: "(   ) the truck ahead of us",
    jp: "前のトラックを追い越す",
    jpBlank: "前のトラックを(   )",
    jpAnswer: "追い越す"
  },
  {
    wordNo: 1594,
    word: "dispatch",
    meaning: "（使者・軍隊など）を派遣する，（物資など）を送る",
    sentence: "(   ) troops to the border",
    jp: "国境に軍隊を派遣する",
    jpBlank: "国境に軍隊を(   )",
    jpAnswer: "派遣する"
  },
  {
    wordNo: 1595,
    word: "shrunk",
    meaning: "縮む",
    sentence: "This shirt has (   ).",
    jp: "このシャツは縮んだ。",
    jpBlank: "このシャツは(   )。",
    jpAnswer: "縮んだ"
  },
  {
    wordNo: 1595,
    word: "shrinking",
    meaning: "（数量が）減る",
    sentence: "the (   ) birthrate",
    jp: "低下している出生率",
    jpBlank: "(   )出生率",
    jpAnswer: "低下している"
  },
  {
    wordNo: 1595,
    word: "shrink",
    meaning: "〜を縮ませる，減らす",
    sentence: "(   ) the deficit",
    jp: "赤字を減少させる",
    jpBlank: "赤字を(   )",
    jpAnswer: "減少させる"
  },
  {
    wordNo: 1596,
    word: "withered",
    meaning: "しおれる，しぼむ",
    sentence: "The flower (   ) in the heat.",
    jp: "暑さで花がしおれた。",
    jpBlank: "暑さで花が(   )。",
    jpAnswer: "しおれた"
  },
  {
    wordNo: 1597,
    word: "descend",
    meaning: "降下する",
    sentence: "Our plane started to (   ).",
    jp: "飛行機が下降を開始した。",
    jpBlank: "飛行機が(   )を開始した。",
    jpAnswer: "下降"
  },
  {
    wordNo: 1598,
    word: "accelerate",
    meaning: "〜を加速する",
    sentence: "(   ) the aging process",
    jp: "老化を早める",
    jpBlank: "老化を(   )",
    jpAnswer: "早める"
  },
  {
    wordNo: 1599,
    word: "fluctuating",
    meaning: "（数値，物価が）変動する",
    sentence: "Stock prices are (   ) wildly.",
    jp: "株価は乱高下している（激しく変動している）。",
    jpBlank: "株価は乱高下している（激しく(   )）。",
    jpAnswer: "変動している"
  },
  {
    wordNo: 1600,
    word: "distort",
    meaning: "〜を歪める",
    sentence: "(   ) a historical fact",
    jp: "史実を歪める",
    jpBlank: "史実を(   )",
    jpAnswer: "歪める"
  }
],
1601: [
  {
    wordNo: 1601,
    word: "cracked",
    meaning: "割れる，砕ける",
    sentence: "The wall (   ) in several places.",
    jp: "壁はいくつかの場所でひび割れていた。",
    jpBlank: "壁はいくつかの場所で(   )。",
    jpAnswer: "ひび割れていた"
  },
  {
    wordNo: 1601,
    word: "cracked",
    meaning: "（パシッと）音を出す",
    sentence: "A shot (   ) across the ridge.",
    jp: "1発の銃声が尾根に鳴り響いた。",
    jpBlank: "1発の銃声が尾根に(   )。",
    jpAnswer: "鳴り響いた"
  },
  {
    wordNo: 1601,
    word: "crack",
    meaning: "〜を割る，砕く",
    sentence: "(   ) two eggs into the frying pan",
    jp: "2つの卵を割ってフライパンに入れる",
    jpBlank: "2つの卵を(   )フライパンに入れる",
    jpAnswer: "割って"
  },
  {
    wordNo: 1601,
    word: "cracks",
    meaning: "割れ目",
    sentence: "(   ) in a cup",
    jp: "カップのひび",
    jpBlank: "カップの(   )",
    jpAnswer: "ひび"
  },
  {
    wordNo: 1602,
    word: "transitions",
    meaning: "移り変わり，推移",
    sentence: "seasonal (   )",
    jp: "季節の移り変わり",
    jpBlank: "季節の(   )",
    jpAnswer: "移り変わり"
  },
  {
    wordNo: 1603,
    word: "game-changer",
    meaning: "革命的なこと［人・物］",
    sentence: "This new marketing approach will be a (   ).",
    jp: "この新しいマーケティング手法は革命的なものになるだろう。",
    jpBlank: "この新しいマーケティング手法は(   )になるだろう。",
    jpAnswer: "革命的なもの"
  },
  {
    wordNo: 1604,
    word: "reinforce",
    meaning: "〜を補強する",
    sentence: "(   ) the elbows of a jacket with patches",
    jp: "当て布で上着のひじを補強する",
    jpBlank: "当て布で上着のひじを(   )",
    jpAnswer: "補強する"
  },
  {
    wordNo: 1605,
    word: "foster",
    meaning: "（才能など）を育成する",
    sentence: "(   ) good community relationships",
    jp: "地域のよい関係を育てる",
    jpBlank: "地域のよい関係を(   )",
    jpAnswer: "育てる"
  },
  {
    wordNo: 1605,
    word: "foster",
    meaning: "〜の里親になる",
    sentence: "(   ) an orphan",
    jp: "孤児の里親になる",
    jpBlank: "孤児の(   )",
    jpAnswer: "里親になる"
  },
  {
    wordNo: 1605,
    word: "foster",
    meaning: "里親の",
    sentence: "a (   ) parent",
    jp: "里親",
    jpBlank: "(   )",
    jpAnswer: "里親"
  },
  {
    wordNo: 1606,
    word: "breakdown",
    meaning: "崩壊",
    sentence: "experience a family (   )",
    jp: "家庭の崩壊を経験する",
    jpBlank: "家庭の(   )を経験する",
    jpAnswer: "崩壊"
  },
  {
    wordNo: 1606,
    word: "breakdown",
    meaning: "故障",
    sentence: "a system (   )",
    jp: "システム故障",
    jpBlank: "システム(   )",
    jpAnswer: "故障"
  },
  {
    wordNo: 1606,
    word: "breakdown",
    meaning: "衰弱",
    sentence: "suffer a nervous (   )",
    jp: "神経衰弱を患う",
    jpBlank: "神経(   )を患う",
    jpAnswer: "衰弱"
  },
  {
    wordNo: 1607,
    word: "collapse",
    meaning: "崩壊する，倒れる",
    sentence: "(   ) under the weight of the snow",
    jp: "雪の重みで倒壊する",
    jpBlank: "雪の重みで(   )",
    jpAnswer: "倒壊する"
  },
  {
    wordNo: 1607,
    word: "collapse",
    meaning: "崩壊，倒れること",
    sentence: "the (   ) of the Berlin Wall",
    jp: "ベルリンの壁の崩壊",
    jpBlank: "ベルリンの壁の(   )",
    jpAnswer: "崩壊"
  },
  {
    wordNo: 1608,
    word: "rendered",
    meaning: "（SVOC）（O）を（C）にする",
    sentence: "His remark (   ) her speechless.",
    jp: "彼の発言は彼女を言葉の出ない状態にした。",
    jpBlank: "彼の発言は彼女を言葉の出ない(   )。",
    jpAnswer: "状態にした"
  },
  {
    wordNo: 1608,
    word: "render",
    meaning: "（援助など）を与える",
    sentence: "(   ) assistance",
    jp: "援助を与える",
    jpBlank: "援助を(   )",
    jpAnswer: "与える"
  },
  {
    wordNo: 1609,
    word: "impairs",
    meaning: "（人間の機能など）を低下させる，損なう",
    sentence: "Alcohol (   ) your ability to think.",
    jp: "アルコールは思考力を低下させる。",
    jpBlank: "アルコールは思考力を(   )。",
    jpAnswer: "低下させる"
  },
  {
    wordNo: 1610,
    word: "undermine",
    meaning: "〜を弱める，揺るがす",
    sentence: "(   ) Japan's social welfare system",
    jp: "日本の社会福祉制度を揺るがす",
    jpBlank: "日本の社会福祉制度を(   )",
    jpAnswer: "揺るがす"
  },
  {
    wordNo: 1611,
    word: "coping",
    meaning: "（with 〜）（〜に）対処する",
    sentence: "I am having trouble (   ) with the huge amount of work I have to do.",
    jp: "やらなければならない膨大な量の仕事に対処するのに苦労している。",
    jpBlank: "やらなければならない膨大な量の仕事に(   )のに苦労している。",
    jpAnswer: "対処する"
  },
  {
    wordNo: 1612,
    word: "tackle",
    meaning: "〜に取り組む",
    sentence: "(   ) the unemployment problem",
    jp: "失業問題に取り組む",
    jpBlank: "失業問題に(   )",
    jpAnswer: "取り組む"
  },
  {
    wordNo: 1613,
    word: "demolish",
    meaning: "（建物など）を取り壊す",
    sentence: "(   ) the old apartment building",
    jp: "その古いアパートを取り壊す",
    jpBlank: "その古いアパートを(   )",
    jpAnswer: "取り壊す"
  },
  {
    wordNo: 1614,
    word: "confined",
    meaning: "〜を閉じ込める",
    sentence: "We were (   ) to a small room.",
    jp: "私たちは小さな部屋に閉じ込められた。",
    jpBlank: "私たちは小さな部屋に(   )。",
    jpAnswer: "閉じ込められた"
  },
  {
    wordNo: 1614,
    word: "confined",
    meaning: "（活動など）を制限する",
    sentence: "be (   ) to a wheelchair after the accident",
    jp: "事故の後、車いすの生活を余儀なくされる",
    jpBlank: "事故の後、車いすの生活を(   )",
    jpAnswer: "余儀なくされる"
  },
  {
    wordNo: 1615,
    word: "designated",
    meaning: "（通例，受け身で）〜を指定する",
    sentence: "a (   ) smoking area",
    jp: "指定された喫煙場所",
    jpBlank: "(   )喫煙場所",
    jpAnswer: "指定された"
  },
  {
    wordNo: 1616,
    word: "regulate",
    meaning: "（主に規則によって）〜を規制する",
    sentence: "(   ) air pollution",
    jp: "大気汚染を規制する",
    jpBlank: "大気汚染を(   )",
    jpAnswer: "規制する"
  },
  {
    wordNo: 1616,
    word: "regulates",
    meaning: "（機器など）を調整する",
    sentence: "a hormone that (   ) metabolism",
    jp: "新陳代謝を調整するホルモン",
    jpBlank: "新陳代謝を(   )ホルモン",
    jpAnswer: "調整する"
  },
  {
    wordNo: 1617,
    word: "refrain",
    meaning: "（from 〜）（〜を）控える",
    sentence: "Please (   ) from smoking.",
    jp: "たばこは控えてください。",
    jpBlank: "たばこは(   )ください。",
    jpAnswer: "控えて"
  },
  {
    wordNo: 1618,
    word: "prohibited",
    meaning: "〜を禁じる",
    sentence: "We are (   ) from holding second jobs.",
    jp: "私たちは副業を禁止されている。",
    jpBlank: "私たちは副業を(   )。",
    jpAnswer: "禁止されている"
  },
  {
    wordNo: 1619,
    word: "halt",
    meaning: "〜を止める",
    sentence: "(   ) the hunting of whales",
    jp: "捕鯨を止める",
    jpBlank: "捕鯨を(   )",
    jpAnswer: "止める"
  },
  {
    wordNo: 1619,
    word: "Halt",
    meaning: "止まる",
    sentence: "\"(   )!\" said the soldier.",
    jp: "「止まれ！」と兵士は言った。",
    jpBlank: "「(   )！」と兵士は言った。",
    jpAnswer: "止まれ"
  },
  {
    wordNo: 1619,
    word: "halt",
    meaning: "停止",
    sentence: "The train came to a (   ).",
    jp: "列車が突然停止した。",
    jpBlank: "列車が突然(   )。",
    jpAnswer: "停止した"
  },
  {
    wordNo: 1620,
    word: "constraints",
    meaning: "制約",
    sentence: "the (   ) of prison life",
    jp: "刑務所暮らしの制約",
    jpBlank: "刑務所暮らしの(   )",
    jpAnswer: "制約"
  },
  {
    wordNo: 1621,
    word: "stimulates",
    meaning: "〜を刺激する",
    sentence: "Light (   ) plant growth.",
    jp: "光は植物の成長を刺激する。",
    jpBlank: "光は植物の成長を(   )。",
    jpAnswer: "刺激する"
  },
  {
    wordNo: 1622,
    word: "animate",
    meaning: "〜を活気づける",
    sentence: "(   ) the discussion",
    jp: "議論を活気づける",
    jpBlank: "議論を(   )",
    jpAnswer: "活気づける"
  },
  {
    wordNo: 1622,
    word: "animated",
    meaning: "〜をアニメ化する",
    sentence: "an (   ) Disney film",
    jp: "ディズニーのアニメ化された映画",
    jpBlank: "ディズニーの(   )映画",
    jpAnswer: "アニメ化された"
  },
  {
    wordNo: 1623,
    word: "spur",
    meaning: "〜を駆り立てる，促す",
    sentence: "(   ) economic growth",
    jp: "経済成長を促す",
    jpBlank: "経済成長を(   )",
    jpAnswer: "促す"
  },
  {
    wordNo: 1623,
    word: "spur",
    meaning: "拍車，刺激，動機",
    sentence: "on the (   ) of the moment",
    jp: "その場の勢いで",
    jpBlank: "その場の(   )で",
    jpAnswer: "勢い"
  },
  {
    wordNo: 1624,
    word: "urge",
    meaning: "〜をせき立てる，〜に強く勧める",
    sentence: "(   ) him to rest",
    jp: "彼に休むよう強く勧める",
    jpBlank: "彼に休むよう(   )",
    jpAnswer: "強く勧める"
  },
  {
    wordNo: 1624,
    word: "urge",
    meaning: "（何かがしたい）衝動",
    sentence: "have an (   ) to eat some fish",
    jp: "魚が食べたくて仕方がない衝動を持つ",
    jpBlank: "魚が食べたくて仕方がない(   )を持つ",
    jpAnswer: "衝動"
  },
  {
    wordNo: 1625,
    word: "compelled",
    meaning: "（A to do）（A）に（〜することを）強制する",
    sentence: "feel (   ) to resign because of the scandal",
    jp: "スキャンダルのため辞職せざるを得ないと感じる（辞職を強いられていると感じる）",
    jpBlank: "スキャンダルのため辞職せざるを得ないと感じる（辞職を(   )と感じる）",
    jpAnswer: "強いられている"
  },
  {
    wordNo: 1626,
    word: "blurred",
    meaning: "〜をぼやかす",
    sentence: "Tears (   ) my vision.",
    jp: "涙で視界がぼやけた。",
    jpBlank: "涙で視界が(   )。",
    jpAnswer: "ぼやけた"
  },
  {
    wordNo: 1626,
    word: "blurred",
    meaning: "ぼやける",
    sentence: "My vision has (   ).",
    jp: "視界がぼやけた。",
    jpBlank: "視界が(   )。",
    jpAnswer: "ぼやけた"
  },
  {
    wordNo: 1627,
    word: "divert",
    meaning: "（川など）の方向を変える",
    sentence: "(   ) the course of a stream",
    jp: "川の流れの方向を変える",
    jpBlank: "川の流れの(   )",
    jpAnswer: "方向を変える"
  },
  {
    wordNo: 1627,
    word: "divert",
    meaning: "（注意など）をそらす",
    sentence: "(   ) his attention",
    jp: "彼の注意をそらす",
    jpBlank: "彼の注意を(   )",
    jpAnswer: "そらす"
  },
  {
    wordNo: 1628,
    word: "reverse",
    meaning: "〜を逆転する，覆す",
    sentence: "(   ) the decision",
    jp: "その決定を覆す",
    jpBlank: "その決定を(   )",
    jpAnswer: "覆す"
  },
  {
    wordNo: 1628,
    word: "reverse",
    meaning: "逆",
    sentence: "The (   ) is the case.",
    jp: "その逆が正しい。",
    jpBlank: "その(   )が正しい。",
    jpAnswer: "逆"
  },
  {
    wordNo: 1628,
    word: "reverse",
    meaning: "逆の",
    sentence: "in (   ) order",
    jp: "逆の順番で",
    jpBlank: "(   )順番で",
    jpAnswer: "逆の"
  },
  {
    wordNo: 1629,
    word: "overshadowed",
    meaning: "〜の影を薄くさせる",
    sentence: "His performance was (   ) by his sister's.",
    jp: "彼の成績は姉の影に隠れてしまった。",
    jpBlank: "彼の成績は姉の(   )。",
    jpAnswer: "影に隠れてしまった"
  },
  {
    wordNo: 1630,
    word: "worsen",
    meaning: "〜を悪化させる",
    sentence: "(   ) the problem",
    jp: "その問題を悪化させる",
    jpBlank: "その問題を(   )",
    jpAnswer: "悪化させる"
  },
  {
    wordNo: 1631,
    word: "jeopardize",
    meaning: "（生命，経歴，制度など）を危険にさらす",
    sentence: "(   ) the country's economic future",
    jp: "その国の経済の将来を危険にさらす",
    jpBlank: "その国の経済の将来を(   )",
    jpAnswer: "危険にさらす"
  },
  {
    wordNo: 1632,
    word: "supplement",
    meaning: "（栄養，収入など）を補う",
    sentence: "(   ) my salary by working part-time",
    jp: "アルバイトをして給料を補う",
    jpBlank: "アルバイトをして給料を(   )",
    jpAnswer: "補う"
  },
  {
    wordNo: 1632,
    word: "supplement",
    meaning: "補充，栄養補助食品",
    sentence: "take a vitamin (   )",
    jp: "ビタミンの栄養補助食品をとる",
    jpBlank: "ビタミンの(   )をとる",
    jpAnswer: "栄養補助食品"
  },
  {
    wordNo: 1632,
    word: "supplement",
    meaning: "付録",
    sentence: "a magazine (   )",
    jp: "雑誌の付録",
    jpBlank: "雑誌の(   )",
    jpAnswer: "付録"
  },
  {
    wordNo: 1633,
    word: "poses",
    meaning: "〜をもたらす",
    sentence: "Pollution (   ) a threat to fish.",
    jp: "汚染が魚に脅威をもたらす。",
    jpBlank: "汚染が魚に脅威を(   )。",
    jpAnswer: "もたらす"
  },
  {
    wordNo: 1634,
    word: "induce",
    meaning: "〜を引き起こす",
    sentence: "(   ) childbirth",
    jp: "分娩を誘発する",
    jpBlank: "分娩を(   )",
    jpAnswer: "誘発する"
  },
  {
    wordNo: 1634,
    word: "induce",
    meaning: "（人 to do）（人）に〜するよう説得する",
    sentence: "(   ) him to give up smoking",
    jp: "彼を説得して喫煙を止めさせる",
    jpBlank: "彼を(   )喫煙を止めさせる",
    jpAnswer: "説得して"
  },
  {
    wordNo: 1635,
    word: "betray",
    meaning: "〜を裏切る",
    sentence: "(   ) her close friend",
    jp: "彼女の親友を裏切る",
    jpBlank: "彼女の親友を(   )",
    jpAnswer: "裏切る"
  },
  {
    wordNo: 1635,
    word: "betrayed",
    meaning: "〜を漏らす，（うっかり）さらけ出す",
    sentence: "Her voice (   ) her nervousness.",
    jp: "彼女の声は緊張していることをさらけ出した。",
    jpBlank: "彼女の声は緊張していることを(   )。",
    jpAnswer: "さらけ出した"
  },
  {
    wordNo: 1636,
    word: "bully",
    meaning: "〜をいじめる",
    sentence: "Don't (   ) small children.",
    jp: "幼い子どもたちをいじめるな。",
    jpBlank: "幼い子どもたちを(   )な。",
    jpAnswer: "いじめる"
  },
  {
    wordNo: 1636,
    word: "bully",
    meaning: "いじめっ子",
    sentence: "He was a (   ) in high school.",
    jp: "彼は高校時代、いじめっ子だった。",
    jpBlank: "彼は高校時代、(   )だった。",
    jpAnswer: "いじめっ子"
  },
  {
    wordNo: 1637,
    word: "disregard",
    meaning: "〜を無視する",
    sentence: "(   ) his advice",
    jp: "彼の忠告を無視する",
    jpBlank: "彼の忠告を(   )",
    jpAnswer: "無視する"
  },
  {
    wordNo: 1638,
    word: "squeeze",
    meaning: "（果汁など）を搾る",
    sentence: "(   ) juice from an orange",
    jp: "オレンジからジュースを搾る",
    jpBlank: "オレンジからジュースを(   )",
    jpAnswer: "搾る"
  },
  {
    wordNo: 1638,
    word: "squeeze",
    meaning: "（手，指で）〜を強く押す",
    sentence: "(   ) people into a train",
    jp: "列車内に人々を押し込む",
    jpBlank: "列車内に人々を(   )",
    jpAnswer: "押し込む"
  },
  {
    wordNo: 1639,
    word: "rubbed",
    meaning: "〜をこする",
    sentence: "The dog (   ) his head against my leg.",
    jp: "イヌが私の脚に頭をこすりつけた。",
    jpBlank: "イヌが私の脚に頭を(   )。",
    jpAnswer: "こすりつけた"
  },
  {
    wordNo: 1639,
    word: "rubbed",
    meaning: "（against 〜）（〜に）こすりつける",
    sentence: "The cat (   ) against my leg.",
    jp: "ネコが私の脚に体をこすりつけてきた。",
    jpBlank: "ネコが私の脚に体を(   )。",
    jpAnswer: "こすりつけてきた"
  },
  {
    wordNo: 1640,
    word: "smash",
    meaning: "〜を粉砕する",
    sentence: "(   ) the showcases",
    jp: "ショーケースを粉砕する",
    jpBlank: "ショーケースを(   )",
    jpAnswer: "粉砕する"
  },
  {
    wordNo: 1641,
    word: "insert",
    meaning: "〜を差し込む",
    sentence: "(   ) a ticket into an automatic ticket gate",
    jp: "自動改札機に切符を入れる",
    jpBlank: "自動改札機に切符を(   )",
    jpAnswer: "入れる"
  },
  {
    wordNo: 1641,
    word: "insert",
    meaning: "（語句など）を書き込む",
    sentence: "(   ) my comments in the space",
    jp: "空欄にコメントを書き込む",
    jpBlank: "空欄にコメントを(   )",
    jpAnswer: "書き込む"
  },
  {
    wordNo: 1642,
    word: "detach",
    meaning: "（A from B）（A）を（Bから）切り離す",
    sentence: "(   ) the hood from a jacket",
    jp: "上着からフードを取り外す",
    jpBlank: "上着からフードを(   )",
    jpAnswer: "取り外す"
  },
  {
    wordNo: 1643,
    word: "withdraw",
    meaning: "〜を引っ込める",
    sentence: "(   ) a product from the market",
    jp: "市場から製品を回収する",
    jpBlank: "市場から製品を(   )",
    jpAnswer: "回収する"
  },
  {
    wordNo: 1643,
    word: "withdraw",
    meaning: "（預金など）を引き出す",
    sentence: "(   ) $300 from an ATM",
    jp: "ATMから300ドルを引き出す",
    jpBlank: "ATMから300ドルを(   )",
    jpAnswer: "引き出す"
  },
  {
    wordNo: 1643,
    word: "withdraw",
    meaning: "退く",
    sentence: "(   ) from the war zone",
    jp: "戦闘地帯から撤退する",
    jpBlank: "戦闘地帯から(   )",
    jpAnswer: "撤退する"
  },
  {
    wordNo: 1644,
    word: "compile",
    meaning: "〜をまとめる，（辞書など）を編集する",
    sentence: "(   ) data for a report",
    jp: "報告書のためにデータをまとめる",
    jpBlank: "報告書のためにデータを(   )",
    jpAnswer: "まとめる"
  },
  {
    wordNo: 1645,
    word: "browse",
    meaning: "拾い読みする",
    sentence: "(   ) through the photographs",
    jp: "写真にざっと目を通す",
    jpBlank: "写真に(   )",
    jpAnswer: "ざっと目を通す"
  },
  {
    wordNo: 1645,
    word: "browse",
    meaning: "〜を拾い読みする",
    sentence: "(   ) the internet",
    jp: "インターネットを閲覧する",
    jpBlank: "インターネットを(   )",
    jpAnswer: "閲覧する"
  },
  {
    wordNo: 1646,
    word: "manipulate",
    meaning: "〜を操作する",
    sentence: "(   ) public opinion",
    jp: "世論を操作する",
    jpBlank: "世論を(   )",
    jpAnswer: "操作する"
  },
  {
    wordNo: 1647,
    word: "implement",
    meaning: "（契約，計画など）を実行する",
    sentence: "(   ) political reform",
    jp: "政治改革を実行する",
    jpBlank: "政治改革を(   )",
    jpAnswer: "実行する"
  },
  {
    wordNo: 1647,
    word: "implements",
    meaning: "（単純な）道具",
    sentence: "farming (   )",
    jp: "農機具",
    jpBlank: "農(   )",
    jpAnswer: "機具"
  },
  {
    wordNo: 1648,
    word: "execute",
    meaning: "〜を遂行する，実行する",
    sentence: "(   ) the plan from Monday",
    jp: "月曜日からその計画を実行する",
    jpBlank: "月曜日からその計画を(   )",
    jpAnswer: "実行する"
  },
  {
    wordNo: 1648,
    word: "execute",
    meaning: "〜を処刑する",
    sentence: "(   ) the murderer",
    jp: "その殺人犯を処刑する",
    jpBlank: "その殺人犯を(   )",
    jpAnswer: "処刑する"
  },
  {
    wordNo: 1649,
    word: "host",
    meaning: "（大会など）を主催する",
    sentence: "(   ) the Olympic Games",
    jp: "オリンピックを主催する",
    jpBlank: "オリンピックを(   )",
    jpAnswer: "主催する"
  },
  {
    wordNo: 1649,
    word: "host",
    meaning: "（a 〜 of）多くの",
    sentence: "a (   ) of difficulties",
    jp: "多くの困難",
    jpBlank: "(   )困難",
    jpAnswer: "多くの"
  },
  {
    wordNo: 1649,
    word: "host",
    meaning: "（客を接待する）主人，主催者，開催地，（生物）宿主",
    sentence: "Our (   ) greeted us at the door.",
    jp: "主人が玄関で私たちに挨拶した。",
    jpBlank: "(   )が玄関で私たちに挨拶した。",
    jpAnswer: "主人"
  },
  {
    wordNo: 1650,
    word: "mount",
    meaning: "〜を据え付ける",
    sentence: "(   ) a new television on the wall",
    jp: "新しいテレビを壁に取り付ける",
    jpBlank: "新しいテレビを壁に(   )",
    jpAnswer: "取り付ける"
  },
  {
    wordNo: 1650,
    word: "mount",
    meaning: "（馬，自転車）に乗る",
    sentence: "(   ) a horse",
    jp: "馬に乗る",
    jpBlank: "馬に(   )",
    jpAnswer: "乗る"
  },
  {
    wordNo: 1650,
    word: "mounting",
    meaning: "増加する",
    sentence: "Tension is (   ) in the Middle East.",
    jp: "中東で緊張が高まっている。",
    jpBlank: "中東で緊張が(   )。",
    jpAnswer: "高まっている"
  },
  {
    wordNo: 1651,
    word: "discharge",
    meaning: "〜を排出する",
    sentence: "(   ) black smoke",
    jp: "黒い煙を吐き出す",
    jpBlank: "黒い煙を(   )",
    jpAnswer: "吐き出す"
  },
  {
    wordNo: 1651,
    word: "discharged",
    meaning: "（職務，任地などから）〜を解放する",
    sentence: "be (   ) from the navy",
    jp: "海軍から解放される",
    jpBlank: "海軍から(   )",
    jpAnswer: "解放される"
  },
  {
    wordNo: 1652,
    word: "drain",
    meaning: "〜の水を抜く",
    sentence: "(   ) the bathtub",
    jp: "風呂の水を抜く",
    jpBlank: "風呂の(   )",
    jpAnswer: "水を抜く"
  },
  {
    wordNo: 1652,
    word: "drain",
    meaning: "〜の水分を切る",
    sentence: "(   ) the cooked spaghetti",
    jp: "ゆでたスパゲッティの水分を切る",
    jpBlank: "ゆでたスパゲッティの(   )",
    jpAnswer: "水分を切る"
  },
  {
    wordNo: 1652,
    word: "drain",
    meaning: "（液体が）流出する，乾く",
    sentence: "This playground does not (   ) well.",
    jp: "この運動場は水はけがよくない。",
    jpBlank: "この運動場は(   )がよくない。",
    jpAnswer: "水はけ"
  },
  {
    wordNo: 1653,
    word: "soaked",
    meaning: "〜を浸す",
    sentence: "get (   ) in the rain",
    jp: "雨でびしょ濡れになる",
    jpBlank: "雨で(   )",
    jpAnswer: "びしょ濡れになる"
  },
  {
    wordNo: 1653,
    word: "soak",
    meaning: "（up）（日光，考えなど）を吸収する",
    sentence: "(   ) up new ideas",
    jp: "新しい考えを吸収する",
    jpBlank: "新しい考えを(   )",
    jpAnswer: "吸収する"
  },
  {
    wordNo: 1654,
    word: "dip",
    meaning: "〜を（ちょっと）つける，浸す",
    sentence: "(   ) sashimi in soy sauce",
    jp: "刺身をしょう油につける",
    jpBlank: "刺身をしょう油に(   )",
    jpAnswer: "つける"
  },
  {
    wordNo: 1654,
    word: "dip",
    meaning: "〜を少し下げる",
    sentence: "(   ) my head and speak into the microphone",
    jp: "頭を少し下げてマイクに向かって話す",
    jpBlank: "頭を(   )マイクに向かって話す",
    jpAnswer: "少し下げて"
  },
  {
    wordNo: 1655,
    word: "suspended",
    meaning: "〜を吊るす",
    sentence: "a lamp (   ) from the ceiling",
    jp: "天井から吊るされているランプ",
    jpBlank: "天井から(   )ランプ",
    jpAnswer: "吊るされている"
  },
  {
    wordNo: 1655,
    word: "suspend",
    meaning: "〜を中断する",
    sentence: "(   ) the ferry service",
    jp: "フェリーの運航を中断する",
    jpBlank: "フェリーの運航を(   )",
    jpAnswer: "中断する"
  },
  {
    wordNo: 1655,
    word: "suspended",
    meaning: "〜を停職［停学］にする",
    sentence: "be (   ) from school",
    jp: "停学になる",
    jpBlank: "(   )",
    jpAnswer: "停学になる"
  },
  {
    wordNo: 1656,
    word: "extract",
    meaning: "〜を取り出す，抽出する",
    sentence: "(   ) oil from olives",
    jp: "オリーブの実から油を抽出する",
    jpBlank: "オリーブの実から油を(   )",
    jpAnswer: "抽出する"
  },
  {
    wordNo: 1656,
    word: "extracts",
    meaning: "抽出したもの，抜粋",
    sentence: "(   ) from the novel",
    jp: "その小説の抜粋",
    jpBlank: "その小説の(   )",
    jpAnswer: "抜粋"
  },
  {
    wordNo: 1657,
    word: "slap",
    meaning: "〜を平手打ちする",
    sentence: "(   ) him in the face",
    jp: "彼の顔を平手打ちする",
    jpBlank: "彼の顔を(   )",
    jpAnswer: "平手打ちする"
  },
  {
    wordNo: 1658,
    word: "embrace",
    meaning: "〜を抱擁する",
    sentence: "(   ) his daughter",
    jp: "彼の娘を抱擁する",
    jpBlank: "彼の娘を(   )",
    jpAnswer: "抱擁する"
  },
  {
    wordNo: 1658,
    word: "embrace",
    meaning: "（思想など）を受け入れる",
    sentence: "(   ) many different values",
    jp: "多くのさまざまな価値観を受け入れる",
    jpBlank: "多くのさまざまな価値観を(   )",
    jpAnswer: "受け入れる"
  },
  {
    wordNo: 1659,
    word: "embark",
    meaning: "（on 〜）（〜に）着手する，乗り込む",
    sentence: "(   ) on a huge project",
    jp: "巨大なプロジェクトに着手する",
    jpBlank: "巨大なプロジェクトに(   )",
    jpAnswer: "着手する"
  },
  {
    wordNo: 1660,
    word: "intervene",
    meaning: "（in 〜）（〜に）介入する",
    sentence: "(   ) in disputes between husbands and wives",
    jp: "夫婦間の争いに介入する",
    jpBlank: "夫婦間の争いに(   )",
    jpAnswer: "介入する"
  },
  {
    wordNo: 1661,
    word: "penetrate",
    meaning: "〜に入り込む",
    sentence: "(   ) new markets",
    jp: "新たな市場に入り込む",
    jpBlank: "新たな市場に(   )",
    jpAnswer: "入り込む"
  },
  {
    wordNo: 1661,
    word: "penetrated",
    meaning: "〜を貫通する",
    sentence: "The bullet (   ) his leg.",
    jp: "弾丸が彼の足を貫通した。",
    jpBlank: "弾丸が彼の足を(   )。",
    jpAnswer: "貫通した"
  },
  {
    wordNo: 1661,
    word: "penetrate",
    meaning: "貫通する，入る",
    sentence: "(   ) deep into the ground",
    jp: "地中深くに入り込む",
    jpBlank: "地中深くに(   )",
    jpAnswer: "入り込む"
  },
  {
    wordNo: 1662,
    word: "intrude",
    meaning: "（on 〜）（〜に）立ち入る",
    sentence: "Don't (   ) on her privacy.",
    jp: "彼女のプライバシーに立ち入るな。",
    jpBlank: "彼女のプライバシーに(   )な。",
    jpAnswer: "立ち入る"
  },
  {
    wordNo: 1663,
    word: "utilized",
    meaning: "〜を利用する",
    sentence: "Solar energy can be (   ) for various purposes.",
    jp: "太陽エネルギーはさまざまな目的で利用できる。",
    jpBlank: "太陽エネルギーはさまざまな目的で(   )。",
    jpAnswer: "利用できる"
  },
  {
    wordNo: 1664,
    word: "embedded",
    meaning: "（in ...）（…に）〜を埋め込む",
    sentence: "become deeply (   ) in the organization",
    jp: "その組織の中に深く埋め込まれる",
    jpBlank: "その組織の中に深く(   )",
    jpAnswer: "埋め込まれる"
  },
  {
    wordNo: 1665,
    word: "allocate",
    meaning: "〜を割り当てる",
    sentence: "(   ) him a suite",
    jp: "彼にスイートルームを割り当てる",
    jpBlank: "彼にスイートルームを(   )",
    jpAnswer: "割り当てる"
  },
  {
    wordNo: 1666,
    word: "coordinate",
    meaning: "（活動など）をうまく調整する",
    sentence: "(   ) volunteers",
    jp: "ボランティアをうまく調整する",
    jpBlank: "ボランティアを(   )",
    jpAnswer: "うまく調整する"
  },
  {
    wordNo: 1667,
    word: "blinking",
    meaning: "まばたきする",
    sentence: "gaze at a screen without (   )",
    jp: "まばたき一つせず画面に見入る",
    jpBlank: "(   )一つせず画面に見入る",
    jpAnswer: "まばたき"
  },
  {
    wordNo: 1668,
    word: "spinning",
    meaning: "ぐるぐる回る",
    sentence: "My head is (   ) with a fever.",
    jp: "熱で頭がくらくらする。",
    jpBlank: "熱で頭が(   )。",
    jpAnswer: "くらくらする"
  },
  {
    wordNo: 1668,
    word: "spin",
    meaning: "〜を回す",
    sentence: "(   ) a top",
    jp: "こまを回す",
    jpBlank: "こまを(   )",
    jpAnswer: "回す"
  },
  {
    wordNo: 1668,
    word: "spin",
    meaning: "〜を紡ぐ",
    sentence: "(   ) cotton into threads",
    jp: "綿を紡いで糸にする",
    jpBlank: "綿を(   )糸にする",
    jpAnswer: "紡いで"
  },
  {
    wordNo: 1669,
    word: "rotates",
    meaning: "回転する",
    sentence: "The earth (   ) on its axis.",
    jp: "地球は地軸を中心に自転する。",
    jpBlank: "地球は地軸を中心に(   )。",
    jpAnswer: "自転する"
  },
  {
    wordNo: 1669,
    word: "rotate",
    meaning: "〜を回転させる",
    sentence: "(   ) crops",
    jp: "作物を輪作する",
    jpBlank: "作物を(   )",
    jpAnswer: "輪作する"
  },
  {
    wordNo: 1670,
    word: "scramble",
    meaning: "急いで動く",
    sentence: "(   ) into a car",
    jp: "急いで車に乗り込む",
    jpBlank: "(   )車に乗り込む",
    jpAnswer: "急いで"
  },
  {
    wordNo: 1671,
    word: "vanished",
    meaning: "消える",
    sentence: "The magician (   ) without trace.",
    jp: "そのマジシャンは跡形もなく消えた。",
    jpBlank: "そのマジシャンは跡形もなく(   )。",
    jpAnswer: "消えた"
  },
  {
    wordNo: 1672,
    word: "snapped",
    meaning: "ポキンと折れる",
    sentence: "The branch (   ) in two.",
    jp: "その枝が2つに折れた。",
    jpBlank: "その枝が2つに(   )。",
    jpAnswer: "折れた"
  },
  {
    wordNo: 1672,
    word: "snap",
    meaning: "〜をポキンと折る，パチンと鳴らす",
    sentence: "(   ) my fingers",
    jp: "指をパチンと鳴らす",
    jpBlank: "指を(   )",
    jpAnswer: "パチンと鳴らす"
  },
  {
    wordNo: 1673,
    word: "rattling",
    meaning: "ガタガタ鳴る",
    sentence: "a (   ) old bus",
    jp: "ガタガタ音がする古いバス",
    jpBlank: "(   )古いバス",
    jpAnswer: "ガタガタ音がする"
  },
  {
    wordNo: 1673,
    word: "rattle",
    meaning: "〜を鳴らす",
    sentence: "(   ) some change",
    jp: "小銭を鳴らす",
    jpBlank: "小銭を(   )",
    jpAnswer: "鳴らす"
  },
  {
    wordNo: 1673,
    word: "rattle",
    meaning: "ガラガラ",
    sentence: "a baby's (   )",
    jp: "赤ん坊のガラガラ",
    jpBlank: "赤ん坊の(   )",
    jpAnswer: "ガラガラ"
  },
  {
    wordNo: 1674,
    word: "ceased",
    meaning: "（to do［doing］）〜しなくなる",
    sentence: "East Germany (   ) to exist in 1990.",
    jp: "東ドイツは1990年に存在しなくなった。",
    jpBlank: "東ドイツは1990年に存在(   )。",
    jpAnswer: "しなくなった"
  },
  {
    wordNo: 1675,
    word: "Haste",
    meaning: "急ぐこと",
    sentence: "(   ) makes waste.",
    jp: "急ぐと損をする。",
    jpBlank: "(   )。",
    jpAnswer: "急ぐと損をする"
  },
  {
    wordNo: 1676,
    word: "concealed",
    meaning: "〜を隠す",
    sentence: "The students (   ) the facts from the teacher.",
    jp: "生徒たちは先生にその事実を隠した。",
    jpBlank: "生徒たちは先生にその事実を(   )。",
    jpAnswer: "隠した"
  },
  {
    wordNo: 1677,
    word: "disguise",
    meaning: "〜を（偽装して）隠す",
    sentence: "(   ) my sorrow with a smile",
    jp: "笑顔で悲しみを隠す",
    jpBlank: "笑顔で悲しみを(   )",
    jpAnswer: "隠す"
  },
  {
    wordNo: 1677,
    word: "disguise",
    meaning: "（oneself as 〜）〜に変装する",
    sentence: "(   ) myself as a pirate",
    jp: "海賊に変装する",
    jpBlank: "海賊に(   )",
    jpAnswer: "変装する"
  },
  {
    wordNo: 1677,
    word: "disguise",
    meaning: "変装",
    sentence: "a princess in (   )",
    jp: "変装している王女",
    jpBlank: "(   )王女",
    jpAnswer: "変装している"
  },
  {
    wordNo: 1678,
    word: "deceived",
    meaning: "〜をだます",
    sentence: "I was (   ) into believing that Kathy was a woman.",
    jp: "私はだまされてキャシーは女性だと信じていた。",
    jpBlank: "私は(   )キャシーは女性だと信じていた。",
    jpAnswer: "だまされて"
  },
  {
    wordNo: 1679,
    word: "neglect",
    meaning: "〜を怠る，放置する",
    sentence: "(   ) my duty",
    jp: "業務を怠る",
    jpBlank: "業務を(   )",
    jpAnswer: "怠る"
  },
  {
    wordNo: 1679,
    word: "neglect",
    meaning: "（子ども）の世話をしない",
    sentence: "(   ) a child",
    jp: "子どもの世話をしない",
    jpBlank: "子どもの(   )",
    jpAnswer: "世話をしない"
  },
  {
    wordNo: 1679,
    word: "neglect",
    meaning: "放置",
    sentence: "child abuse and (   )",
    jp: "児童の虐待と放置",
    jpBlank: "児童の虐待と(   )",
    jpAnswer: "放置"
  },
  {
    wordNo: 1680,
    word: "evacuated",
    meaning: "（しばしば受動態で）〜を避難させる",
    sentence: "We were (   ) to the roof.",
    jp: "私たちは屋上に避難した。",
    jpBlank: "私たちは屋上に(   )。",
    jpAnswer: "避難した"
  },
  {
    wordNo: 1681,
    word: "coincided",
    meaning: "（with 〜）（〜と）同時に起きる",
    sentence: "That day (   ) with my birthday.",
    jp: "その日は私の誕生日と重なった。",
    jpBlank: "その日は私の誕生日と(   )。",
    jpAnswer: "重なった"
  },
  {
    wordNo: 1681,
    word: "coincided",
    meaning: "（with 〜）（〜と）一致する",
    sentence: "Her views (   ) with ours.",
    jp: "彼女と我々の見解は一致していた。",
    jpBlank: "彼女と我々の見解は(   )。",
    jpAnswer: "一致していた"
  },
  {
    wordNo: 1682,
    word: "prevails",
    meaning: "（考え，習慣などが）普及している",
    sentence: "Buddhism (   ) throughout the country.",
    jp: "その国では仏教が隅々にまで普及している。",
    jpBlank: "その国では仏教が隅々にまで(   )。",
    jpAnswer: "普及している"
  },
  {
    wordNo: 1682,
    word: "prevailed",
    meaning: "（最後に人，考えが）優勢となる",
    sentence: "I considered lying, but common sense (   ).",
    jp: "うそをつこうと思ったが、良識が勝った。",
    jpBlank: "うそをつこうと思ったが、良識が(   )。",
    jpAnswer: "勝った"
  },
  {
    wordNo: 1683,
    word: "sustain",
    meaning: "（生命など）を維持する，支える",
    sentence: "(   ) life on Earth",
    jp: "地球上の生命を支える",
    jpBlank: "地球上の生命を(   )",
    jpAnswer: "支える"
  },
  {
    wordNo: 1684,
    word: "lingered",
    meaning: "（いつまでも）残る",
    sentence: "A strong smell (   ) in the elevator.",
    jp: "エレベーターの中に強烈な臭いが残っていた。",
    jpBlank: "エレベーターの中に強烈な臭いが(   )。",
    jpAnswer: "残っていた"
  },
  {
    wordNo: 1684,
    word: "lingered",
    meaning: "（on）長居する",
    sentence: "A lot of fans (   ) in the hall.",
    jp: "多くのファンがホールに残っていた。",
    jpBlank: "多くのファンがホールに(   )。",
    jpAnswer: "残っていた"
  },
  {
    wordNo: 1685,
    word: "revive",
    meaning: "生き返る，よみがえる",
    sentence: "The economy is beginning to (   ) after the slump.",
    jp: "経済は不況以降持ち直し始めている。",
    jpBlank: "経済は不況以降(   )始めている。",
    jpAnswer: "持ち直し"
  },
  {
    wordNo: 1685,
    word: "revive",
    meaning: "〜を生き返らせる",
    sentence: "(   ) the film industry",
    jp: "映画産業をよみがえらせる",
    jpBlank: "映画産業を(   )",
    jpAnswer: "よみがえらせる"
  },
  {
    wordNo: 1686,
    word: "resume",
    meaning: "〜を再開する",
    sentence: "(   ) work",
    jp: "仕事を再開する",
    jpBlank: "仕事を(   )",
    jpAnswer: "再開する"
  },
  {
    wordNo: 1686,
    word: "resumed",
    meaning: "再開する",
    sentence: "The meeting has (   ).",
    jp: "会議が再開した。",
    jpBlank: "会議が(   )。",
    jpAnswer: "再開した"
  },
  {
    wordNo: 1686,
    word: "resume",
    meaning: "（米）履歴書",
    sentence: "Could you show me how to write a (   )?",
    jp: "履歴書の書き方を教えていただけませんか。",
    jpBlank: "(   )の書き方を教えていただけませんか。",
    jpAnswer: "履歴書"
  },
  {
    wordNo: 1686,
    word: "resume",
    meaning: "概要，レジュメ",
    sentence: "a (   ) of the day's events",
    jp: "その日の出来事の概要",
    jpBlank: "その日の出来事の(   )",
    jpAnswer: "概要"
  },
  {
    wordNo: 1687,
    word: "outbreak",
    meaning: "発生，勃発",
    sentence: "an (   ) of smallpox",
    jp: "天然痘の発生",
    jpBlank: "天然痘の(   )",
    jpAnswer: "発生"
  },
  {
    wordNo: 1688,
    word: "inspect",
    meaning: "〜を検査する",
    sentence: "(   ) the elevators regularly",
    jp: "定期的にエレベーターを検査する",
    jpBlank: "定期的にエレベーターを(   )",
    jpAnswer: "検査する"
  },
  {
    wordNo: 1689,
    word: "expedition",
    meaning: "（研究・探求・戦争目的の）探検，遠征",
    sentence: "an (   ) to the North Pole",
    jp: "北極点への遠征",
    jpBlank: "北極点への(   )",
    jpAnswer: "遠征"
  },
  {
    wordNo: 1689,
    word: "expedition",
    meaning: "探検隊",
    sentence: "the Antarctic (   )",
    jp: "南極観測隊",
    jpBlank: "南極観測(   )",
    jpAnswer: "隊"
  },
  {
    wordNo: 1690,
    word: "enroll",
    meaning: "（in 〜）（〜に）入学する",
    sentence: "(   ) in yoga classes",
    jp: "ヨガのクラスに入る",
    jpBlank: "ヨガのクラスに(   )",
    jpAnswer: "入る"
  },
  {
    wordNo: 1690,
    word: "enrolled",
    meaning: "（be -ed）在籍している",
    sentence: "2,000 students are (   ) at this college.",
    jp: "この大学には2000人の学生が在籍している。",
    jpBlank: "この大学には2000人の学生が(   )。",
    jpAnswer: "在籍している"
  },
  {
    wordNo: 1691,
    word: "discipline",
    meaning: "（体罰などで）〜をしつける",
    sentence: "(   ) children",
    jp: "子どもをしつける",
    jpBlank: "子どもを(   )",
    jpAnswer: "しつける"
  },
  {
    wordNo: 1691,
    word: "discipline",
    meaning: "躾，規律",
    sentence: "keep (   )",
    jp: "規律を守る",
    jpBlank: "(   )を守る",
    jpAnswer: "規律"
  },
  {
    wordNo: 1691,
    word: "discipline",
    meaning: "躾，規律",
    sentence: "break (   )",
    jp: "規律を破る",
    jpBlank: "(   )を破る",
    jpAnswer: "規律"
  },
  {
    wordNo: 1691,
    word: "discipline",
    meaning: "（学問）分野",
    sentence: "an academic (   )",
    jp: "学問分野",
    jpBlank: "学問(   )",
    jpAnswer: "分野"
  },
  {
    wordNo: 1692,
    word: "tuition",
    meaning: "（米）授業料",
    sentence: "pay my (   ) by bank transfer",
    jp: "授業料を銀行振込で払う",
    jpBlank: "(   )を銀行振込で払う",
    jpAnswer: "授業料"
  },
  {
    wordNo: 1692,
    word: "tuition",
    meaning: "（少人数での）授業",
    sentence: "give (   ) in Russian",
    jp: "ロシア語の授業をする",
    jpBlank: "ロシア語の(   )をする",
    jpAnswer: "授業"
  },
  {
    wordNo: 1693,
    word: "ethics",
    meaning: "（-s）（社会や職業上の）倫理（観）",
    sentence: "medical (   )",
    jp: "医療倫理",
    jpBlank: "医療(   )",
    jpAnswer: "倫理"
  },
  {
    wordNo: 1693,
    word: "ethic",
    meaning: "（伝統的に守られた）倫理",
    sentence: "the old (   ) of hard work",
    jp: "勤勉という古い倫理観",
    jpBlank: "勤勉という古い(   )",
    jpAnswer: "倫理観"
  },
  {
    wordNo: 1694,
    word: "psychology",
    meaning: "心理学",
    sentence: "a book on (   )",
    jp: "心理学の本",
    jpBlank: "(   )の本",
    jpAnswer: "心理学"
  },
  {
    wordNo: 1694,
    word: "psychology",
    meaning: "心理",
    sentence: "the (   ) of five-year-olds",
    jp: "5歳児の心理",
    jpBlank: "5歳児の(   )",
    jpAnswer: "心理"
  },
  {
    wordNo: 1695,
    word: "astronomy",
    meaning: "天文学",
    sentence: "mysteries in (   )",
    jp: "天文学における謎",
    jpBlank: "(   )における謎",
    jpAnswer: "天文学"
  },
  {
    wordNo: 1696,
    word: "archaeologist",
    meaning: "考古学者",
    sentence: "The (   ) dug up an ancient pot.",
    jp: "その考古学者は古代のつぼを掘り出した。",
    jpBlank: "その(   )は古代のつぼを掘り出した。",
    jpAnswer: "考古学者"
  },
  {
    wordNo: 1697,
    word: "thesis",
    meaning: "論文（複数形 theses）",
    sentence: "work on my graduation (   )",
    jp: "卒業論文に取り組む",
    jpBlank: "卒業(   )に取り組む",
    jpAnswer: "論文"
  },
  {
    wordNo: 1697,
    word: "thesis",
    meaning: "（正式な議論などの）テーマ",
    sentence: "today's main (   )",
    jp: "今日の主なテーマ",
    jpBlank: "今日の主な(   )",
    jpAnswer: "テーマ"
  },
  {
    wordNo: 1698,
    word: "dormitory",
    meaning: "寮",
    sentence: "live in a (   )",
    jp: "寮生活をする",
    jpBlank: "(   )生活をする",
    jpAnswer: "寮"
  },
  {
    wordNo: 1699,
    word: "grasp",
    meaning: "〜を理解する",
    sentence: "(   ) the meaning of life",
    jp: "人生の意味を理解する",
    jpBlank: "人生の意味を(   )",
    jpAnswer: "理解する"
  },
  {
    wordNo: 1699,
    word: "grasp",
    meaning: "〜をつかむ",
    sentence: "(   ) his arm firmly",
    jp: "しっかりと彼の腕をつかむ",
    jpBlank: "しっかりと彼の腕を(   )",
    jpAnswer: "つかむ"
  },
  {
    wordNo: 1699,
    word: "grasp",
    meaning: "理解，つかむこと",
    sentence: "beyond my (   )",
    jp: "私の理解を超える",
    jpBlank: "私の(   )を超える",
    jpAnswer: "理解"
  },
  {
    wordNo: 1700,
    word: "anticipate",
    meaning: "〜を予想する",
    sentence: "(   ) customers' needs",
    jp: "顧客の要求を予想する",
    jpBlank: "顧客の要求を(   )",
    jpAnswer: "予想する"
  },
  {
    wordNo: 1700,
    word: "anticipate",
    meaning: "〜を期待する",
    sentence: "eagerly (   ) his arrival",
    jp: "彼の到着を楽しみにして待つ",
    jpBlank: "彼の到着を(   )",
    jpAnswer: "楽しみにして待つ"
  }
],
1701: [
  {
    wordNo: 1701,
    word: "foresee",
    meaning: "〜を予知する",
    sentence: "No one can (   ) the future.",
    jp: "誰にも未来を予知することはできない。",
    jpBlank: "誰にも未来を(   )ことはできない。",
    jpAnswer: "予知する"
  },
  {
    wordNo: 1702,
    word: "infer",
    meaning: "（A from B）（BからA）を推測する",
    sentence: "(   ) the meaning from the context",
    jp: "文脈から意味を推測する",
    jpBlank: "文脈から意味を(   )",
    jpAnswer: "推測する"
  },
  {
    wordNo: 1703,
    word: "deduce",
    meaning: "（A from B）（BからA）を推定する",
    sentence: "What do you (   ) from these figures?",
    jp: "これらの数字から何を推測しますか。",
    jpBlank: "これらの数字から何を(   )か。",
    jpAnswer: "推測します"
  },
  {
    wordNo: 1704,
    word: "deemed",
    meaning: "（O（to be）C）OをCだと思う",
    sentence: "This area is (   ) unsafe.",
    jp: "この地域は治安が悪いと思われている。",
    jpBlank: "この地域は治安が悪いと(   )。",
    jpAnswer: "思われている"
  },
  {
    wordNo: 1705,
    word: "ponder",
    meaning: "〜を熟考する",
    sentence: "(   ) ways to bring more tourists to the town",
    jp: "より多くの観光客を町に招致する方法を熟考する",
    jpBlank: "より多くの観光客を町に招致する方法を(   )",
    jpAnswer: "熟考する"
  },
  {
    wordNo: 1706,
    word: "assured",
    meaning: "〜に保証する，確信させる",
    sentence: "The doctor (   ) me that her life was not in danger.",
    jp: "医者は彼女の命に危険はないと私に保証してくれた。",
    jpBlank: "医者は彼女の命に危険はないと私に(   )。",
    jpAnswer: "保証してくれた"
  },
  {
    wordNo: 1707,
    word: "assess",
    meaning: "〜を評価する，査定する",
    sentence: "(   ) the method's efficiency",
    jp: "その方法の効率を査定する",
    jpBlank: "その方法の効率を(   )",
    jpAnswer: "査定する"
  },
  {
    wordNo: 1708,
    word: "conceded",
    meaning: "（譲歩して）〜を認める",
    sentence: "Jim finally (   ) that my proposal might be better.",
    jp: "私の提案のほうがよいかもしれないとジムはとうとう認めた。",
    jpBlank: "私の提案のほうがよいかもしれないとジムはとうとう(   )。",
    jpAnswer: "認めた"
  },
  {
    wordNo: 1709,
    word: "compromise",
    meaning: "妥協する",
    sentence: "(   ) with him on this",
    jp: "この点で彼と妥協する",
    jpBlank: "この点で彼と(   )",
    jpAnswer: "妥協する"
  },
  {
    wordNo: 1709,
    word: "compromise",
    meaning: "（主義など）を曲げる",
    sentence: "(   ) my beliefs",
    jp: "私の信念を曲げる",
    jpBlank: "私の信念を(   )",
    jpAnswer: "曲げる"
  },
  {
    wordNo: 1709,
    word: "compromise",
    meaning: "妥協",
    sentence: "make a (   ) about the plan",
    jp: "その計画について妥協する",
    jpBlank: "その計画について(   )",
    jpAnswer: "妥協する"
  },
  {
    wordNo: 1710,
    word: "comprehend",
    meaning: "〜を（十分に）理解している",
    sentence: "I could not (   ) what had happened.",
    jp: "私は何が起きたのか理解できなかった。",
    jpBlank: "私は何が起きたのか(   )。",
    jpAnswer: "理解できなかった"
  },
  {
    wordNo: 1711,
    word: "reconcile",
    meaning: "（A with B）（A）を（Bと）調和させる，和解させる",
    sentence: "(   ) an ideal with reality",
    jp: "理想と現実との折り合いをつける",
    jpBlank: "理想と現実との(   )",
    jpAnswer: "折り合いをつける"
  },
  {
    wordNo: 1711,
    word: "reconcile",
    meaning: "（oneself to 〜）（〜を）仕方なく受け入れる",
    sentence: "(   ) myself to reality",
    jp: "現実を仕方なく受け入れる",
    jpBlank: "現実を仕方なく(   )",
    jpAnswer: "受け入れる"
  },
  {
    wordNo: 1712,
    word: "instill",
    meaning: "（思想など）を（徐々に）教える，〜を植え付ける",
    sentence: "(   ) good manners in children",
    jp: "子どもたちにマナーを教える",
    jpBlank: "子どもたちにマナーを(   )",
    jpAnswer: "教える"
  },
  {
    wordNo: 1713,
    word: "alert",
    meaning: "油断のない，用心深い",
    sentence: "We are (   ) to any possible danger.",
    jp: "私たちはどんな危険にも対処できるように用心している。",
    jpBlank: "私たちはどんな危険にも対処できるように(   )。",
    jpAnswer: "用心している"
  },
  {
    wordNo: 1713,
    word: "alert",
    meaning: "（公的な）警告",
    sentence: "A tsunami (   ) was issued.",
    jp: "津波警報が出された。",
    jpBlank: "津波(   )が出された。",
    jpAnswer: "警報"
  },
  {
    wordNo: 1714,
    word: "cognitive",
    meaning: "認知の",
    sentence: "(   ) science",
    jp: "認知科学",
    jpBlank: "(   )科学",
    jpAnswer: "認知"
  },
  {
    wordNo: 1715,
    word: "intuition",
    meaning: "直観",
    sentence: "rely on my (   )",
    jp: "自分の直観に頼る",
    jpBlank: "自分の(   )に頼る",
    jpAnswer: "直観"
  },
  {
    wordNo: 1716,
    word: "vow",
    meaning: "誓い",
    sentence: "make a (   ) never to smoke again",
    jp: "二度とたばこを吸わないと誓いをする",
    jpBlank: "二度とたばこを吸わないと(   )をする",
    jpAnswer: "誓い"
  },
  {
    wordNo: 1716,
    word: "vow",
    meaning: "〜を誓う",
    sentence: "(   ) eternal love",
    jp: "永遠の愛を誓う",
    jpBlank: "永遠の愛を(   )",
    jpAnswer: "誓う"
  },
  {
    wordNo: 1717,
    word: "nightmare",
    meaning: "悪夢",
    sentence: "have a terrible (   )",
    jp: "ひどい悪夢を見る",
    jpBlank: "ひどい(   )を見る",
    jpAnswer: "悪夢"
  },
  {
    wordNo: 1717,
    word: "nightmare",
    meaning: "悪夢のようなこと",
    sentence: "Working in the rain was a (   ).",
    jp: "雨の中での作業は悪夢だった。",
    jpBlank: "雨の中での作業は(   )だった。",
    jpAnswer: "悪夢"
  },
  {
    wordNo: 1718,
    word: "stereotypes",
    meaning: "固定観念",
    sentence: "racial (   )",
    jp: "人種的固定観念",
    jpBlank: "人種的(   )",
    jpAnswer: "固定観念"
  },
  {
    wordNo: 1719,
    word: "illusion",
    meaning: "幻想",
    sentence: "Jessi is under the (   ) that he loves her.",
    jp: "ジェシーは彼が自分のことを愛しているという幻想を抱いている。",
    jpBlank: "ジェシーは彼が自分のことを愛しているという(   )を抱いている。",
    jpAnswer: "幻想"
  },
  {
    wordNo: 1720,
    word: "criteria",
    meaning: "基準",
    sentence: "the (   ) for judging wine",
    jp: "ワインを判断する基準",
    jpBlank: "ワインを判断する(   )",
    jpAnswer: "基準"
  },
  {
    wordNo: 1721,
    word: "ideology",
    meaning: "イデオロギー，（政治・経済的）思想",
    sentence: "capitalist (   )",
    jp: "資本主義のイデオロギー",
    jpBlank: "資本主義の(   )",
    jpAnswer: "イデオロギー"
  },
  {
    wordNo: 1722,
    word: "tolerate",
    meaning: "〜を大目に見る，我慢する",
    sentence: "(   ) unfair treatment",
    jp: "不当な扱いに耐える",
    jpBlank: "不当な扱いに(   )",
    jpAnswer: "耐える"
  },
  {
    wordNo: 1723,
    word: "overlook",
    meaning: "〜を（うっかり）見落とす",
    sentence: "(   ) some important evidence",
    jp: "ある大切な証拠を見落とす",
    jpBlank: "ある大切な証拠を(   )",
    jpAnswer: "見落とす"
  },
  {
    wordNo: 1723,
    word: "overlook",
    meaning: "（人の欠点やミスなど）を見逃す，大目に見る",
    sentence: "I'll (   ) your mistake this time.",
    jp: "今回は君のミスを見逃そう。",
    jpBlank: "今回は君のミスを(   )。",
    jpAnswer: "見逃そう"
  },
  {
    wordNo: 1723,
    word: "overlooks",
    meaning: "（場所が）〜を見渡す",
    sentence: "My room (   ) the Seine.",
    jp: "私の部屋からセーヌ川が見渡せる。",
    jpBlank: "私の部屋からセーヌ川が(   )。",
    jpAnswer: "見渡せる"
  },
  {
    wordNo: 1724,
    word: "conceive",
    meaning: "〜を思い浮かべる",
    sentence: "(   ) a good idea",
    jp: "よいアイデアを思いつく",
    jpBlank: "よいアイデアを(   )",
    jpAnswer: "思いつく"
  },
  {
    wordNo: 1724,
    word: "conceived",
    meaning: "〜を妊娠する",
    sentence: "Betty (   ) a child.",
    jp: "ベティは子どもを妊娠した。",
    jpBlank: "ベティは子どもを(   )。",
    jpAnswer: "妊娠した"
  },
  {
    wordNo: 1724,
    word: "conceive",
    meaning: "（of 〜）（〜を）想像する",
    sentence: "(   ) of a world without war",
    jp: "戦争のない世界を想像する",
    jpBlank: "戦争のない世界を(   )",
    jpAnswer: "想像する"
  },
  {
    wordNo: 1725,
    word: "misunderstand",
    meaning: "（人，人の言うこと）を誤解している",
    sentence: "I am afraid you (   ) me.",
    jp: "君は私のことを誤解しているようだね。",
    jpBlank: "君は私のことを(   )ようだね。",
    jpAnswer: "誤解している"
  },
  {
    wordNo: 1726,
    word: "keen",
    meaning: "（頭脳，感性などが）鋭い",
    sentence: "have a (   ) eye for talent",
    jp: "才能を見る鋭い目がある",
    jpBlank: "才能を見る(   )目がある",
    jpAnswer: "鋭い"
  },
  {
    wordNo: 1726,
    word: "keen",
    meaning: "（be 〜 on 〜）（〜に）熱中して，好きで",
    sentence: "I am not (   ) on cabbage.",
    jp: "私はキャベツが好きじゃない。",
    jpBlank: "私はキャベツが(   )じゃない。",
    jpAnswer: "好き"
  },
  {
    wordNo: 1727,
    word: "subjective",
    meaning: "主観的な",
    sentence: "highly (   ) views",
    jp: "非常に主観的な見解",
    jpBlank: "非常に(   )見解",
    jpAnswer: "主観的な"
  },
  {
    wordNo: 1728,
    word: "compulsory",
    meaning: "義務的な",
    sentence: "We have nine years of (   ) education in Japan.",
    jp: "日本では義務教育は9年間だ。",
    jpBlank: "日本では(   )教育は9年間だ。",
    jpAnswer: "義務"
  },
  {
    wordNo: 1728,
    word: "compulsory",
    meaning: "規定の",
    sentence: "a (   ) subject",
    jp: "必修科目",
    jpBlank: "(   )科目",
    jpAnswer: "必修"
  },
  {
    wordNo: 1729,
    word: "relieve",
    meaning: "〜を取り除く",
    sentence: "(   ) my stress",
    jp: "ストレスを発散させる",
    jpBlank: "ストレスを(   )",
    jpAnswer: "発散させる"
  },
  {
    wordNo: 1729,
    word: "relieved",
    meaning: "〜を安心させる",
    sentence: "He looked (   ) when he heard the news.",
    jp: "彼はその知らせを聞いてほっとしているようだった。",
    jpBlank: "彼はその知らせを聞いて(   )ようだった。",
    jpAnswer: "ほっとしている"
  },
  {
    wordNo: 1730,
    word: "trim",
    meaning: "〜を刈り込む，切り取る",
    sentence: "(   ) the fat off the meat",
    jp: "肉から脂身を切り落とす",
    jpBlank: "肉から脂身を(   )",
    jpAnswer: "切り落とす"
  },
  {
    wordNo: 1730,
    word: "trim",
    meaning: "こぎれいな",
    sentence: "a (   ) garden",
    jp: "こぎれいな庭",
    jpBlank: "(   )庭",
    jpAnswer: "こぎれいな"
  },
  {
    wordNo: 1731,
    word: "disposal",
    meaning: "処分，廃棄",
    sentence: "waste (   )",
    jp: "廃棄物処理",
    jpBlank: "廃棄物(   )",
    jpAnswer: "処理"
  },
  {
    wordNo: 1731,
    word: "disposal",
    meaning: "（at one's 〜）〜を自由にする",
    sentence: "have a lot of money at my (   )",
    jp: "大金が自由に使える",
    jpBlank: "大金が(   )",
    jpAnswer: "自由に使える"
  },
  {
    wordNo: 1732,
    word: "scent",
    meaning: "（花，果物の良い）香り",
    sentence: "the sweet (   ) of perfume",
    jp: "香水の甘い香り",
    jpBlank: "香水の甘い(   )",
    jpAnswer: "香り"
  },
  {
    wordNo: 1732,
    word: "scent",
    meaning: "（動物が残したそれ自身の）臭い",
    sentence: "The dogs followed the deer's (   ).",
    jp: "イヌたちはシカの臭いを追った。",
    jpBlank: "イヌたちはシカの(   )を追った。",
    jpAnswer: "臭い"
  },
  {
    wordNo: 1733,
    word: "grain",
    meaning: "穀物",
    sentence: "Japan's consumption of (   )",
    jp: "日本の穀物消費量",
    jpBlank: "日本の(   )消費量",
    jpAnswer: "穀物"
  },
  {
    wordNo: 1733,
    word: "grain",
    meaning: "粒，少量",
    sentence: "a (   ) of sand",
    jp: "一粒の砂",
    jpBlank: "一(   )の砂",
    jpAnswer: "粒"
  },
  {
    wordNo: 1734,
    word: "Wheat",
    meaning: "小麦",
    sentence: "(   ) is the chief crop in this area.",
    jp: "小麦はこの地域の主な作物です。",
    jpBlank: "(   )はこの地域の主な作物です。",
    jpAnswer: "小麦"
  },
  {
    wordNo: 1735,
    word: "deforestation",
    meaning: "森林伐採",
    sentence: "campaign against (   ) in the Amazon",
    jp: "アマゾンの森林伐採に反対する運動を行う",
    jpBlank: "アマゾンの(   )に反対する運動を行う",
    jpAnswer: "森林伐採"
  },
  {
    wordNo: 1736,
    word: "drought",
    meaning: "干ばつ",
    sentence: "The village was hit by a severe (   ).",
    jp: "その村は厳しい干ばつに見舞われた。",
    jpBlank: "その村は厳しい(   )に見舞われた。",
    jpAnswer: "干ばつ"
  },
  {
    wordNo: 1737,
    word: "irrigation",
    meaning: "灌漑",
    sentence: "water for (   )",
    jp: "灌漑用水",
    jpBlank: "(   )用水",
    jpAnswer: "灌漑"
  },
  {
    wordNo: 1738,
    word: "spectacle",
    meaning: "（きわめて印象的な）光景",
    sentence: "The sunset was quite a (   ).",
    jp: "夕日は実にすばらしい眺めだった。",
    jpBlank: "夕日は実に(   )だった。",
    jpAnswer: "すばらしい眺め"
  },
  {
    wordNo: 1738,
    word: "spectacle",
    meaning: "（大がかりな）見せ物",
    sentence: "The opening ceremony was a magnificent (   ).",
    jp: "その開会式は壮大な見せ物だった。",
    jpBlank: "その開会式は壮大な(   )だった。",
    jpAnswer: "見せ物"
  },
  {
    wordNo: 1739,
    word: "altitude",
    meaning: "標高，高度",
    sentence: "at an (   ) of 10,000 meters",
    jp: "高度10000メートルで",
    jpBlank: "(   )10000メートルで",
    jpAnswer: "高度"
  },
  {
    wordNo: 1740,
    word: "catastrophes",
    meaning: "大災害，災難",
    sentence: "natural (   ) such as earthquakes, floods, and droughts",
    jp: "地震、洪水、干ばつのような自然の大災害",
    jpBlank: "地震、洪水、干ばつのような自然の(   )",
    jpAnswer: "大災害"
  },
  {
    wordNo: 1741,
    word: "wilderness",
    meaning: "荒野，原野",
    sentence: "Hokkaido's (   )",
    jp: "北海道の原野",
    jpBlank: "北海道の(   )",
    jpAnswer: "原野"
  },
  {
    wordNo: 1742,
    word: "decay",
    meaning: "腐敗",
    sentence: "develop tooth (   )",
    jp: "虫歯という歯の腐敗になる",
    jpBlank: "虫歯という歯の(   )になる",
    jpAnswer: "腐敗"
  },
  {
    wordNo: 1742,
    word: "decaying",
    meaning: "腐敗する，衰える",
    sentence: "The queen's authority is (   ).",
    jp: "女王の権威は衰えてきている。",
    jpBlank: "女王の権威は(   )。",
    jpAnswer: "衰えてきている"
  },
  {
    wordNo: 1743,
    word: "erosion",
    meaning: "侵食",
    sentence: "the (   ) of the coastline",
    jp: "その海岸線の侵食",
    jpBlank: "その海岸線の(   )",
    jpAnswer: "侵食"
  },
  {
    wordNo: 1744,
    word: "flame",
    meaning: "炎",
    sentence: "a candle (   )",
    jp: "ろうそくの火",
    jpBlank: "ろうそくの(   )",
    jpAnswer: "火"
  },
  {
    wordNo: 1745,
    word: "Galaxy",
    meaning: "銀河",
    sentence: "the Andromeda (   )",
    jp: "アンドロメダ銀河",
    jpBlank: "アンドロメダ(   )",
    jpAnswer: "銀河"
  },
  {
    wordNo: 1746,
    word: "chill",
    meaning: "寒気",
    sentence: "I got a (   ) from standing outside.",
    jp: "外に立っていたので冷えた。",
    jpBlank: "外に立っていたので(   )。",
    jpAnswer: "冷えた"
  },
  {
    wordNo: 1746,
    word: "chill",
    meaning: "〜を冷やす",
    sentence: "(   ) a can of orange juice",
    jp: "オレンジジュースの缶を冷やす",
    jpBlank: "オレンジジュースの缶を(   )",
    jpAnswer: "冷やす"
  },
  {
    wordNo: 1747,
    word: "thermal",
    meaning: "熱の",
    sentence: "(   ) energy",
    jp: "熱エネルギー",
    jpBlank: "(   )エネルギー",
    jpAnswer: "熱"
  },
  {
    wordNo: 1748,
    word: "fertile",
    meaning: "肥沃な，肥えた",
    sentence: "(   ) soil",
    jp: "肥沃な土壌",
    jpBlank: "(   )土壌",
    jpAnswer: "肥沃な"
  },
  {
    wordNo: 1749,
    word: "fossil",
    meaning: "化石化した",
    sentence: "(   ) fuel",
    jp: "化石燃料",
    jpBlank: "(   )燃料",
    jpAnswer: "化石"
  },
  {
    wordNo: 1749,
    word: "fossil",
    meaning: "化石",
    sentence: "a dinosaur (   )",
    jp: "恐竜の化石",
    jpBlank: "恐竜の(   )",
    jpAnswer: "化石"
  },
  {
    wordNo: 1750,
    word: "exploit",
    meaning: "（自然の力など）を利用する",
    sentence: "(   ) natural resources",
    jp: "天然資源を利用する",
    jpBlank: "天然資源を(   )",
    jpAnswer: "利用する"
  },
  {
    wordNo: 1750,
    word: "exploit",
    meaning: "〜を搾取する",
    sentence: "(   ) foreign workers",
    jp: "外国人労働者を搾取する",
    jpBlank: "外国人労働者を(   )",
    jpAnswer: "搾取する"
  },
  {
    wordNo: 1751,
    word: "contaminated",
    meaning: "〜を汚染する",
    sentence: "fish (   ) with chemicals",
    jp: "化学物質で汚染された魚",
    jpBlank: "化学物質で(   )魚",
    jpAnswer: "汚染された"
  },
  {
    wordNo: 1752,
    word: "erupt",
    meaning: "（火山などが）噴火する",
    sentence: "(   ) at regular intervals",
    jp: "周期的に噴火する",
    jpBlank: "周期的に(   )",
    jpAnswer: "噴火する"
  },
  {
    wordNo: 1753,
    word: "roared",
    meaning: "ほえる",
    sentence: "The lion (   ).",
    jp: "ライオンがほえた。",
    jpBlank: "ライオンが(   )。",
    jpAnswer: "ほえた"
  },
  {
    wordNo: 1753,
    word: "roar",
    meaning: "うなり声，怒号，轟音",
    sentence: "the (   ) of the traffic",
    jp: "走る車の轟音",
    jpBlank: "走る車の(   )",
    jpAnswer: "轟音"
  },
  {
    wordNo: 1754,
    word: "inhabit",
    meaning: "〜に生息している，ある",
    sentence: "birds that (   ) New Zealand",
    jp: "ニュージーランドに生息する鳥",
    jpBlank: "ニュージーランドに(   )鳥",
    jpAnswer: "生息する"
  },
  {
    wordNo: 1755,
    word: "nurture",
    meaning: "〜を育てる",
    sentence: "(   ) new industries",
    jp: "新たな産業を育む",
    jpBlank: "新たな産業を(   )",
    jpAnswer: "育む"
  },
  {
    wordNo: 1755,
    word: "Nurture",
    meaning: "養育，教育",
    sentence: "(   ) is above nature.",
    jp: "氏より育ち。",
    jpBlank: "氏より(   )。",
    jpAnswer: "育ち"
  },
  {
    wordNo: 1756,
    word: "Owls",
    meaning: "フクロウ",
    sentence: "(   ) sleep by day and hunt by night.",
    jp: "フクロウは昼に眠って夜に狩りをする。",
    jpBlank: "(   )は昼に眠って夜に狩りをする。",
    jpAnswer: "フクロウ"
  },
  {
    wordNo: 1757,
    word: "instinct",
    meaning: "本能",
    sentence: "Birds learn to fly by (   ).",
    jp: "鳥は本能的に飛び方を習得する。",
    jpBlank: "鳥は(   )飛び方を習得する。",
    jpAnswer: "本能的に"
  },
  {
    wordNo: 1758,
    word: "prey",
    meaning: "餌食",
    sentence: "Zebras sometimes fall (   ) to lions.",
    jp: "シマウマはライオンの餌食になることがある。",
    jpBlank: "シマウマはライオンの(   )になることがある。",
    jpAnswer: "餌食"
  },
  {
    wordNo: 1758,
    word: "prey",
    meaning: "（on 〜）餌食にする",
    sentence: "Cats (   ) on mice.",
    jp: "ネコはネズミを餌食にする。",
    jpBlank: "ネコはネズミを(   )。",
    jpAnswer: "餌食にする"
  },
  {
    wordNo: 1759,
    word: "anatomy",
    meaning: "解剖（学）",
    sentence: "study (   )",
    jp: "解剖学を勉強する",
    jpBlank: "(   )を勉強する",
    jpAnswer: "解剖学"
  },
  {
    wordNo: 1759,
    word: "anatomy",
    meaning: "（解剖学的に見た動植物の）構造",
    sentence: "study human (   )",
    jp: "人体の構造を研究する",
    jpBlank: "人体の(   )を研究する",
    jpAnswer: "構造"
  },
  {
    wordNo: 1760,
    word: "mammals",
    meaning: "哺乳動物，哺乳類",
    sentence: "Whales are classified as (   ).",
    jp: "クジラは哺乳類に分類されている。",
    jpBlank: "クジラは(   )に分類されている。",
    jpAnswer: "哺乳類"
  },
  {
    wordNo: 1761,
    word: "predators",
    meaning: "捕食動物，捕食者",
    sentence: "marine (   )",
    jp: "海の捕食動物",
    jpBlank: "海の(   )",
    jpAnswer: "捕食動物"
  },
  {
    wordNo: 1762,
    word: "hybrid",
    meaning: "交配種，雑種，ハイブリッド",
    sentence: "A mule is a (   ) of a horse and a donkey.",
    jp: "ラバは馬とロバの交配種である。",
    jpBlank: "ラバは馬とロバの(   )である。",
    jpAnswer: "交配種"
  },
  {
    wordNo: 1763,
    word: "skull",
    meaning: "頭蓋骨",
    sentence: "suffer a fractured (   )",
    jp: "頭蓋骨を骨折する",
    jpBlank: "(   )を骨折する",
    jpAnswer: "頭蓋骨"
  },
  {
    wordNo: 1764,
    word: "timber",
    meaning: "（主に英）材木",
    sentence: "a (   ) dealer",
    jp: "材木商",
    jpBlank: "(   )商",
    jpAnswer: "材木"
  },
  {
    wordNo: 1765,
    word: "textiles",
    meaning: "織物",
    sentence: "weave (   )",
    jp: "織物を織る",
    jpBlank: "(   )を織る",
    jpAnswer: "織物"
  },
  {
    wordNo: 1765,
    word: "textile",
    meaning: "織物の",
    sentence: "the (   ) industry",
    jp: "織物業界",
    jpBlank: "(   )業界",
    jpAnswer: "織物"
  },
  {
    wordNo: 1766,
    word: "fabric",
    meaning: "布地，織物",
    sentence: "sweat-absorbing (   )",
    jp: "汗を吸収しやすい布地",
    jpBlank: "汗を吸収しやすい(   )",
    jpAnswer: "布地"
  },
  {
    wordNo: 1766,
    word: "fabric",
    meaning: "組織，構造",
    sentence: "the (   ) of our society",
    jp: "私たちの社会の構造",
    jpBlank: "私たちの社会の(   )",
    jpAnswer: "構造"
  },
  {
    wordNo: 1767,
    word: "mill",
    meaning: "製造工場",
    sentence: "a cotton (   )",
    jp: "紡績工場",
    jpBlank: "紡績(   )",
    jpAnswer: "工場"
  },
  {
    wordNo: 1768,
    word: "weave",
    meaning: "〜を織る",
    sentence: "(   ) fabric from wool",
    jp: "羊毛から布地を織る",
    jpBlank: "羊毛から布地を(   )",
    jpAnswer: "織る"
  },
  {
    wordNo: 1768,
    word: "weave",
    meaning: "〜を編む",
    sentence: "(   ) bamboo into a basket",
    jp: "竹を編んでかごを作る",
    jpBlank: "竹を(   )かごを作る",
    jpAnswer: "編んで"
  },
  {
    wordNo: 1769,
    word: "competent",
    meaning: "有能な",
    sentence: "a (   ) translator",
    jp: "有能な翻訳者",
    jpBlank: "(   )翻訳者",
    jpAnswer: "有能な"
  },
  {
    wordNo: 1770,
    word: "optimistic",
    meaning: "楽観的な",
    sentence: "have an (   ) view of his future",
    jp: "彼の将来を楽観する考えを持つ",
    jpBlank: "彼の将来を(   )考えを持つ",
    jpAnswer: "楽観する"
  },
  {
    wordNo: 1771,
    word: "patriotic",
    meaning: "（人，言動などが）愛国的な",
    sentence: "People feel more (   ) when they are abroad.",
    jp: "人は海外に出ると愛国的になるものだ。",
    jpBlank: "人は海外に出ると(   )ものだ。",
    jpAnswer: "愛国的になる"
  },
  {
    wordNo: 1772,
    word: "noble",
    meaning: "高潔な",
    sentence: "his (   ) character",
    jp: "彼の高潔な人格",
    jpBlank: "彼の(   )人格",
    jpAnswer: "高潔な"
  },
  {
    wordNo: 1772,
    word: "noble",
    meaning: "貴族の",
    sentence: "one of Scotland's (   ) families",
    jp: "スコットランドの貴族の家柄の一つ",
    jpBlank: "スコットランドの(   )家柄の一つ",
    jpAnswer: "貴族の"
  },
  {
    wordNo: 1772,
    word: "noble",
    meaning: "貴族",
    sentence: "a daughter of a (   )",
    jp: "貴族の娘",
    jpBlank: "(   )の娘",
    jpAnswer: "貴族"
  },
  {
    wordNo: 1773,
    word: "naughty",
    meaning: "いたずらな",
    sentence: "Sam is really (   ), but at the same time he is so cute.",
    jp: "サムは本当にいたずらっ子だけど、同時にかわいいんだ。",
    jpBlank: "サムは本当に(   )だけど、同時にかわいいんだ。",
    jpAnswer: "いたずらっ子"
  },
  {
    wordNo: 1774,
    word: "arrogant",
    meaning: "傲慢な",
    sentence: "Society's elite tend to be (   ).",
    jp: "社会のエリートは傲慢になりがちだ。",
    jpBlank: "社会のエリートは(   )なりがちだ。",
    jpAnswer: "傲慢に"
  },
  {
    wordNo: 1775,
    word: "vigorous",
    meaning: "（人，活動が）精力的な",
    sentence: "a (   ) supporter",
    jp: "精力的な支持者",
    jpBlank: "(   )支持者",
    jpAnswer: "精力的な"
  },
  {
    wordNo: 1775,
    word: "vigorous",
    meaning: "活発な",
    sentence: "get (   ) exercise",
    jp: "激しい活発な運動をする",
    jpBlank: "激しい(   )運動をする",
    jpAnswer: "活発な"
  },
  {
    wordNo: 1776,
    word: "humble",
    meaning: "控えめな",
    sentence: "a (   ) character",
    jp: "控えめな性格の人",
    jpBlank: "(   )性格の人",
    jpAnswer: "控えめな"
  },
  {
    wordNo: 1776,
    word: "humble",
    meaning: "卑しい，貧しい",
    sentence: "children of (   ) backgrounds",
    jp: "貧しい家の子どもたち",
    jpBlank: "(   )家の子どもたち",
    jpAnswer: "貧しい"
  },
  {
    wordNo: 1777,
    word: "eligible",
    meaning: "資格のある",
    sentence: "become (   ) to vote",
    jp: "選挙で投票する資格を持つ",
    jpBlank: "選挙で投票する(   )",
    jpAnswer: "資格を持つ"
  },
  {
    wordNo: 1778,
    word: "courtesy",
    meaning: "礼儀正しさ",
    sentence: "common (   )",
    jp: "当たり前の礼儀",
    jpBlank: "当たり前の(   )",
    jpAnswer: "礼儀"
  },
  {
    wordNo: 1779,
    word: "resilient",
    meaning: "回復の早い，回復力のある",
    sentence: "a remarkably (   ) man",
    jp: "驚くほど立ち直りが早い男",
    jpBlank: "驚くほど(   )男",
    jpAnswer: "立ち直りが早い"
  },
  {
    wordNo: 1780,
    word: "inclined",
    meaning: "（be 〜 to do）〜する傾向がある",
    sentence: "People are (   ) to judge someone by their appearance.",
    jp: "人は人を外見で判断する傾向にある。",
    jpBlank: "人は人を外見で判断する(   )。",
    jpAnswer: "傾向にある"
  },
  {
    wordNo: 1780,
    word: "inclined",
    meaning: "〜したい気持ちだ",
    sentence: "feel (   ) to believe him",
    jp: "彼を信じてみようと思う",
    jpBlank: "彼を信じて(   )",
    jpAnswer: "みようと思う"
  },
  {
    wordNo: 1781,
    word: "haunted",
    meaning: "（亡霊，考えなどが）〜につきまとう，出没する",
    sentence: "I am still (   ) by regret.",
    jp: "まだ後悔につきまとわれている。",
    jpBlank: "まだ後悔に(   )。",
    jpAnswer: "つきまとわれている"
  },
  {
    wordNo: 1781,
    word: "haunt",
    meaning: "好んで行く場所，たまり場",
    sentence: "The cafe is my favorite (   ).",
    jp: "そのカフェは私が好んで行く場所だ。",
    jpBlank: "そのカフェは私が(   )だ。",
    jpAnswer: "好んで行く場所"
  },
  {
    wordNo: 1782,
    word: "intent",
    meaning: "（on 〜）（〜に）没頭した，決心した",
    sentence: "I was (   ) on my work.",
    jp: "仕事に没頭していた。",
    jpBlank: "仕事に(   )。",
    jpAnswer: "没頭していた"
  },
  {
    wordNo: 1782,
    word: "intent",
    meaning: "意図",
    sentence: "It was not my (   ) to hurt you.",
    jp: "あなたを傷つけるつもりはなかった。",
    jpBlank: "あなたを傷つける(   )はなかった。",
    jpAnswer: "つもり"
  },
  {
    wordNo: 1783,
    word: "indulge",
    meaning: "（in 〜）（〜に）ふける",
    sentence: "(   ) in drinking",
    jp: "飲酒にふける",
    jpBlank: "飲酒に(   )",
    jpAnswer: "ふける"
  },
  {
    wordNo: 1783,
    word: "indulges",
    meaning: "〜を思いのままにさせる",
    sentence: "someone who (   ) me",
    jp: "私を思いのままにさせる人",
    jpBlank: "私を(   )人",
    jpAnswer: "思いのままにさせる"
  },
  {
    wordNo: 1784,
    word: "flaw",
    meaning: "傷，欠点",
    sentence: "a (   ) in the jewel",
    jp: "その宝石の傷",
    jpBlank: "その宝石の(   )",
    jpAnswer: "傷"
  },
  {
    wordNo: 1785,
    word: "defect",
    meaning: "欠陥",
    sentence: "a (   ) in that product",
    jp: "その製品の欠陥",
    jpBlank: "その製品の(   )",
    jpAnswer: "欠陥"
  },
  {
    wordNo: 1786,
    word: "trait",
    meaning: "特性",
    sentence: "Skin color is a genetic (   ).",
    jp: "皮膚の色は遺伝特性だ。",
    jpBlank: "皮膚の色は遺伝(   )だ。",
    jpAnswer: "特性"
  },
  {
    wordNo: 1787,
    word: "analogy",
    meaning: "類似点，類推，例え",
    sentence: "draw an (   ) between the brain and a computer",
    jp: "脳をコンピュータに例え、両者の類似点を示す",
    jpBlank: "脳をコンピュータに例え、両者の(   )を示す",
    jpAnswer: "類似点"
  },
  {
    wordNo: 1788,
    word: "parallel",
    meaning: "類似（物）",
    sentence: "have no (   ) in the 20th century",
    jp: "20世紀には類似するものがない",
    jpBlank: "20世紀には(   )がない",
    jpAnswer: "類似するもの"
  },
  {
    wordNo: 1788,
    word: "parallel",
    meaning: "（to 〜）（〜と）平行の，類似した",
    sentence: "Two (   ) lines never meet.",
    jp: "平行する2直線は交わらない。",
    jpBlank: "(   )2直線は交わらない。",
    jpAnswer: "平行する"
  },
  {
    wordNo: 1789,
    word: "indispensable",
    meaning: "不可欠な",
    sentence: "Cars are (   ) to a rural lifestyle.",
    jp: "車は田舎の生活に不可欠だ。",
    jpBlank: "車は田舎の生活に(   )。",
    jpAnswer: "不可欠だ"
  },
  {
    wordNo: 1790,
    word: "crucial",
    meaning: "（極めて）重大な",
    sentence: "play a (   ) role in the negotiations",
    jp: "その交渉で極めて重要な役割を果たす",
    jpBlank: "その交渉で(   )役割を果たす",
    jpAnswer: "極めて重要な"
  },
  {
    wordNo: 1791,
    word: "grave",
    meaning: "重大な",
    sentence: "The ship was in (   ) danger.",
    jp: "その船は重大な危機に瀕していた。",
    jpBlank: "その船は(   )危機に瀕していた。",
    jpAnswer: "重大な"
  },
  {
    wordNo: 1791,
    word: "graves",
    meaning: "墓（穴）",
    sentence: "visit our ancestors' (   )",
    jp: "先祖のお墓参りに行く",
    jpBlank: "先祖の(   )参りに行く",
    jpAnswer: "お墓"
  },
  {
    wordNo: 1792,
    word: "primary",
    meaning: "主な，第1の",
    sentence: "My (   ) concern is your well-being.",
    jp: "私の一番の関心は君の幸福だ。",
    jpBlank: "私の(   )関心は君の幸福だ。",
    jpAnswer: "一番の"
  },
  {
    wordNo: 1792,
    word: "primary",
    meaning: "初期の，原始の",
    sentence: "(   ) care",
    jp: "初期医療",
    jpBlank: "(   )医療",
    jpAnswer: "初期"
  },
  {
    wordNo: 1793,
    word: "vital",
    meaning: "不可欠な，きわめて重要な",
    sentence: "Calcium is (   ) for healthy bones.",
    jp: "カルシウムは健康な骨に不可欠だ。",
    jpBlank: "カルシウムは健康な骨に(   )。",
    jpAnswer: "不可欠だ"
  },
  {
    wordNo: 1794,
    word: "integral",
    meaning: "不可欠な",
    sentence: "an (   ) part of our lives",
    jp: "私たちの生活の不可欠な一部",
    jpBlank: "私たちの生活の(   )一部",
    jpAnswer: "不可欠な"
  },
  {
    wordNo: 1794,
    word: "integral",
    meaning: "完全な",
    sentence: "the (   ) recording of his three interviews",
    jp: "彼の3つのインタビューの完全な録音",
    jpBlank: "彼の3つのインタビューの(   )録音",
    jpAnswer: "完全な"
  },
  {
    wordNo: 1795,
    word: "profound",
    meaning: "深い",
    sentence: "have a (   ) impact on humans",
    jp: "人間に深い影響を与える",
    jpBlank: "人間に(   )影響を与える",
    jpAnswer: "深い"
  },
  {
    wordNo: 1796,
    word: "grim",
    meaning: "（状況などが）厳しい",
    sentence: "face a (   ) reality",
    jp: "厳しい現実に直面する",
    jpBlank: "(   )現実に直面する",
    jpAnswer: "厳しい"
  },
  {
    wordNo: 1797,
    word: "fierce",
    meaning: "（競争，嵐などが）激しい",
    sentence: "(   ) competition",
    jp: "激しい競争",
    jpBlank: "(   )競争",
    jpAnswer: "激しい"
  },
  {
    wordNo: 1797,
    word: "fierce",
    meaning: "どう猛な",
    sentence: "a (   ) guard dog",
    jp: "どう猛な番犬",
    jpBlank: "(   )番犬",
    jpAnswer: "どう猛な"
  },
  {
    wordNo: 1798,
    word: "harsh",
    meaning: "厳しい",
    sentence: "Alaska's (   ) climate",
    jp: "アラスカの厳しい気候",
    jpBlank: "アラスカの(   )気候",
    jpAnswer: "厳しい"
  },
  {
    wordNo: 1799,
    word: "acute",
    meaning: "深刻な",
    sentence: "an (   ) problem",
    jp: "深刻な問題",
    jpBlank: "(   )問題",
    jpAnswer: "深刻な"
  },
  {
    wordNo: 1799,
    word: "acute",
    meaning: "（知能，知覚などが）鋭い",
    sentence: "an (   ) sense of smell",
    jp: "鋭い嗅覚",
    jpBlank: "(   )嗅覚",
    jpAnswer: "鋭い"
  },
  {
    wordNo: 1799,
    word: "acute",
    meaning: "急性の",
    sentence: "(   ) alcohol poisoning",
    jp: "急性アルコール中毒",
    jpBlank: "(   )アルコール中毒",
    jpAnswer: "急性"
  },
  {
    wordNo: 1800,
    word: "ambiguous",
    meaning: "曖昧な",
    sentence: "an (   ) reply",
    jp: "どっちともとれる曖昧な返事",
    jpBlank: "どっちともとれる(   )返事",
    jpAnswer: "曖昧な"
  }
],
1801: [
  {
    wordNo: 1801,
    word: "misleading",
    meaning: "誤解を招く，紛らわしい",
    sentence: "a (   ) article",
    jp: "誤解を招く記事",
    jpBlank: "(   )記事",
    jpAnswer: "誤解を招く"
  },
  {
    wordNo: 1802,
    word: "obscure",
    meaning: "ぼやけた，わかりにくい",
    sentence: "an (   ) explanation",
    jp: "わかりにくい説明",
    jpBlank: "(   )説明",
    jpAnswer: "わかりにくい"
  },
  {
    wordNo: 1802,
    word: "obscure",
    meaning: "無名の",
    sentence: "an (   ) band",
    jp: "無名のバンド",
    jpBlank: "(   )バンド",
    jpAnswer: "無名の"
  },
  {
    wordNo: 1803,
    word: "mature",
    meaning: "成熟した，熟成した",
    sentence: "Ann is (   ) for her age.",
    jp: "アンは年の割には成熟している。",
    jpBlank: "アンは年の割には(   )。",
    jpAnswer: "成熟している"
  },
  {
    wordNo: 1803,
    word: "mature",
    meaning: "成熟する，熟成する",
    sentence: "(   ) into an adult",
    jp: "成長して大人になる",
    jpBlank: "(   )大人になる",
    jpAnswer: "成長して"
  },
  {
    wordNo: 1804,
    word: "neat",
    meaning: "きちんとした",
    sentence: "(   ) piles of towels",
    jp: "きちんと積まれたタオル",
    jpBlank: "(   )積まれたタオル",
    jpAnswer: "きちんと"
  },
  {
    wordNo: 1805,
    word: "decent",
    meaning: "まともな，きちんとした",
    sentence: "I am paid a (   ) salary.",
    jp: "私はまずまずの給料をもらっている。",
    jpBlank: "私は(   )給料をもらっている。",
    jpAnswer: "まずまずの"
  },
  {
    wordNo: 1806,
    word: "straightforward",
    meaning: "（方法などが）わかりやすい",
    sentence: "Installing this program is quite (   ).",
    jp: "このプログラムのインストールはかなりわかりやすい。",
    jpBlank: "このプログラムのインストールはかなり(   )。",
    jpAnswer: "わかりやすい"
  },
  {
    wordNo: 1806,
    word: "straightforward",
    meaning: "（人や行動が）率直な",
    sentence: "He is always (   ).",
    jp: "彼はいつも率直だ。",
    jpBlank: "彼はいつも(   )。",
    jpAnswer: "率直だ"
  },
  {
    wordNo: 1807,
    word: "sophisticated",
    meaning: "（機械，システムが）高度な",
    sentence: "a (   ) alarm system",
    jp: "高度な警報システム",
    jpBlank: "(   )警報システム",
    jpAnswer: "高度な"
  },
  {
    wordNo: 1807,
    word: "sophisticated",
    meaning: "洗練された，教養のある",
    sentence: "a (   ) restaurant",
    jp: "洗練されたレストラン",
    jpBlank: "(   )レストラン",
    jpAnswer: "洗練された"
  },
  {
    wordNo: 1808,
    word: "elaborate",
    meaning: "手の込んだ，凝った",
    sentence: "an (   ) meal",
    jp: "手の込んだ食事",
    jpBlank: "(   )食事",
    jpAnswer: "手の込んだ"
  },
  {
    wordNo: 1808,
    word: "elaborate",
    meaning: "〜を苦労して作り上げる",
    sentence: "(   ) the plan",
    jp: "計画を練り上げる",
    jpBlank: "計画を(   )",
    jpAnswer: "練り上げる"
  },
  {
    wordNo: 1808,
    word: "elaborate",
    meaning: "（on 〜）（〜を）詳しく話す",
    sentence: "(   ) on the circumstances",
    jp: "状況を詳しく述べる",
    jpBlank: "状況を(   )",
    jpAnswer: "詳しく述べる"
  },
  {
    wordNo: 1809,
    word: "prompt",
    meaning: "迅速な",
    sentence: "a (   ) reply",
    jp: "即答という迅速な返答",
    jpBlank: "即答という(   )返答",
    jpAnswer: "迅速な"
  },
  {
    wordNo: 1809,
    word: "prompted",
    meaning: "〜に促す",
    sentence: "What (   ) you to buy that?",
    jp: "どうしてそんなものを買う気になったのか。",
    jpBlank: "どうしてそんなものを(   )のか。",
    jpAnswer: "買う気になった"
  },
  {
    wordNo: 1810,
    word: "swift",
    meaning: "素早い",
    sentence: "a (   ) recovery",
    jp: "素早い回復",
    jpBlank: "(   )回復",
    jpAnswer: "素早い"
  },
  {
    wordNo: 1811,
    word: "mightier",
    meaning: "強力な",
    sentence: "The pen is (   ) than the sword.",
    jp: "ペンは剣より強し。",
    jpBlank: "ペンは剣より(   )。",
    jpAnswer: "強し"
  },
  {
    wordNo: 1812,
    word: "explicit",
    meaning: "（発言や文章などが）明確な",
    sentence: "(   ) instructions",
    jp: "明確な指示",
    jpBlank: "(   )指示",
    jpAnswer: "明確な"
  },
  {
    wordNo: 1813,
    word: "authentic",
    meaning: "本物の",
    sentence: "an (   ) painting by Van Gogh",
    jp: "ゴッホの本物の絵画",
    jpBlank: "ゴッホの(   )絵画",
    jpAnswer: "本物の"
  },
  {
    wordNo: 1814,
    word: "wit",
    meaning: "機知，機知に富んだ人",
    sentence: "a man of great (   )",
    jp: "機知に富んだ男性",
    jpBlank: "(   )に富んだ男性",
    jpAnswer: "機知"
  },
  {
    wordNo: 1815,
    word: "thriving",
    meaning: "（会社などが）好調である，繁栄する",
    sentence: "The IT industry is (   ).",
    jp: "IT業界は好調だ。",
    jpBlank: "IT業界は(   )。",
    jpAnswer: "好調だ"
  },
  {
    wordNo: 1815,
    word: "thriving",
    meaning: "（動［植］物などが）健康に育つ",
    sentence: "Our children are (   ).",
    jp: "うちの子どもたちはすくすく育っている。",
    jpBlank: "うちの子どもたちは(   )。",
    jpAnswer: "すくすく育っている"
  },
  {
    wordNo: 1816,
    word: "dim",
    meaning: "薄暗い",
    sentence: "a (   ) light",
    jp: "薄暗い明かり",
    jpBlank: "(   )明かり",
    jpAnswer: "薄暗い"
  },
  {
    wordNo: 1816,
    word: "dim",
    meaning: "（記憶などが）ぼんやりした",
    sentence: "a (   ) memory",
    jp: "ぼんやりした記憶",
    jpBlank: "(   )記憶",
    jpAnswer: "ぼんやりした"
  },
  {
    wordNo: 1816,
    word: "dim",
    meaning: "〜を暗くする",
    sentence: "(   ) the light",
    jp: "照明を暗くする",
    jpBlank: "照明を(   )",
    jpAnswer: "暗くする"
  },
  {
    wordNo: 1817,
    word: "gloomy",
    meaning: "薄暗い",
    sentence: "a (   ) old room",
    jp: "薄暗く古びた部屋",
    jpBlank: "(   )古びた部屋",
    jpAnswer: "薄暗く"
  },
  {
    wordNo: 1817,
    word: "gloomy",
    meaning: "陰気な，悲観的な",
    sentence: "a (   ) forecast",
    jp: "悲観的な予想",
    jpBlank: "(   )予想",
    jpAnswer: "悲観的な"
  },
  {
    wordNo: 1818,
    word: "barren",
    meaning: "不毛な",
    sentence: "a (   ), rocky mountain",
    jp: "草木も生えない不毛な岩山",
    jpBlank: "草木も生えない(   )岩山",
    jpAnswer: "不毛な"
  },
  {
    wordNo: 1819,
    word: "idle",
    meaning: "（仕事がなく）何もしていない",
    sentence: "sit (   ) in the morning",
    jp: "午前中何もせずに座っている",
    jpBlank: "午前中(   )座っている",
    jpAnswer: "何もせずに"
  },
  {
    wordNo: 1819,
    word: "idle",
    meaning: "怠惰な",
    sentence: "(   ) workers",
    jp: "怠惰な労働者たち",
    jpBlank: "(   )労働者たち",
    jpAnswer: "怠惰な"
  },
  {
    wordNo: 1819,
    word: "idle",
    meaning: "（away）（〜を）何もしないで過ごす",
    sentence: "(   ) away the afternoon",
    jp: "午後を何もしないで過ごす",
    jpBlank: "午後を(   )",
    jpAnswer: "何もしないで過ごす"
  },
  {
    wordNo: 1820,
    word: "adverse",
    meaning: "（何かを行うのに）不都合な，悪い",
    sentence: "(   ) weather conditions",
    jp: "悪い、不都合な天候",
    jpBlank: "悪い、(   )天候",
    jpAnswer: "不都合な"
  },
  {
    wordNo: 1821,
    word: "tiresome",
    meaning: "退屈な，うんざりする",
    sentence: "a (   ) lecture",
    jp: "退屈な講義",
    jpBlank: "(   )講義",
    jpAnswer: "退屈な"
  },
  {
    wordNo: 1822,
    word: "clumsy",
    meaning: "無器用な",
    sentence: "I am (   ) with my hands.",
    jp: "手先が無器用だ。",
    jpBlank: "手先が(   )。",
    jpAnswer: "無器用だ"
  },
  {
    wordNo: 1823,
    word: "foul",
    meaning: "（味，臭いなどが）不快な",
    sentence: "a (   ) smell",
    jp: "不快な臭い",
    jpBlank: "(   )臭い",
    jpAnswer: "不快な"
  },
  {
    wordNo: 1823,
    word: "foul",
    meaning: "（スポーツなどでの）違反，ファウル",
    sentence: "A red card was given for the (   ).",
    jp: "その反則に対してレッドカードが出された。",
    jpBlank: "その(   )に対してレッドカードが出された。",
    jpAnswer: "反則"
  },
  {
    wordNo: 1824,
    word: "shabby",
    meaning: "みすぼらしい，おんぼろの",
    sentence: "a (   ) jacket",
    jp: "みすぼらしい上着",
    jpBlank: "(   )上着",
    jpAnswer: "みすぼらしい"
  },
  {
    wordNo: 1825,
    word: "outrageous",
    meaning: "常軌を逸した，奇想天外な",
    sentence: "his (   ) hairstyle",
    jp: "彼の常軌を逸した髪型",
    jpBlank: "彼の(   )髪型",
    jpAnswer: "常軌を逸した"
  },
  {
    wordNo: 1826,
    word: "absurd",
    meaning: "ばかげた",
    sentence: "an (   ) idea",
    jp: "ばかげた考え",
    jpBlank: "(   )考え",
    jpAnswer: "ばかげた"
  },
  {
    wordNo: 1827,
    word: "fragile",
    meaning: "壊れやすい，もろい",
    sentence: "(   ) china",
    jp: "壊れやすい陶磁器",
    jpBlank: "(   )陶磁器",
    jpAnswer: "壊れやすい"
  },
  {
    wordNo: 1828,
    word: "vulnerable",
    meaning: "傷つきやすい，弱い",
    sentence: "Paper is (   ) to moisture.",
    jp: "紙は湿気に弱い。",
    jpBlank: "紙は湿気に(   )。",
    jpAnswer: "弱い"
  },
  {
    wordNo: 1828,
    word: "vulnerable",
    meaning: "（非難，攻撃を）受けやすい，（病気に）かかりやすい",
    sentence: "People with high blood pressure are (   ) to heart disease.",
    jp: "高血圧の人は心臓病にかかりやすい。",
    jpBlank: "高血圧の人は心臓病に(   )。",
    jpAnswer: "かかりやすい"
  },
  {
    wordNo: 1829,
    word: "static",
    meaning: "静的な，（経済などで）変化のない，活気のない",
    sentence: "I got a shock from (   ) electricity.",
    jp: "静電気がぴりっときた。",
    jpBlank: "(   )電気がぴりっときた。",
    jpAnswer: "静"
  },
  {
    wordNo: 1830,
    word: "innate",
    meaning: "（才能などが）先天的な，生まれつきの",
    sentence: "an (   ) ability to make people laugh",
    jp: "人を笑わせる先天的な才能",
    jpBlank: "人を笑わせる(   )才能",
    jpAnswer: "先天的な"
  },
  {
    wordNo: 1831,
    word: "exotic",
    meaning: "（動［植］物が）外来の",
    sentence: "(   ) plants",
    jp: "外来植物",
    jpBlank: "(   )植物",
    jpAnswer: "外来"
  },
  {
    wordNo: 1831,
    word: "exotic",
    meaning: "異国情緒のある",
    sentence: "a hotel with an (   ) atmosphere",
    jp: "異国情緒の漂うホテル",
    jpBlank: "(   )ホテル",
    jpAnswer: "異国情緒の漂う"
  },
  {
    wordNo: 1832,
    word: "tame",
    meaning: "飼い慣らされた，従順な",
    sentence: "a (   ) dog",
    jp: "おとなしい飼い慣らされたイヌ",
    jpBlank: "おとなしい(   )イヌ",
    jpAnswer: "飼い慣らされた"
  },
  {
    wordNo: 1832,
    word: "tame",
    meaning: "〜を飼い慣らす",
    sentence: "It takes a long time to (   ) a lion.",
    jp: "ライオンを飼い慣らすには時間がかかる。",
    jpBlank: "ライオンを(   )には時間がかかる。",
    jpAnswer: "飼い慣らす"
  },
  {
    wordNo: 1833,
    word: "manifest",
    meaning: "明らかな",
    sentence: "a (   ) error",
    jp: "明白な間違い",
    jpBlank: "(   )間違い",
    jpAnswer: "明白な"
  },
  {
    wordNo: 1833,
    word: "manifest",
    meaning: "（姿勢，感情など）を明らかにする",
    sentence: "(   ) dissatisfaction",
    jp: "不満を表す",
    jpBlank: "不満を(   )",
    jpAnswer: "表す"
  },
  {
    wordNo: 1834,
    word: "dense",
    meaning: "密集した，（霧などが）濃い",
    sentence: "a (   ) fog",
    jp: "濃い霧",
    jpBlank: "(   )霧",
    jpAnswer: "濃い"
  },
  {
    wordNo: 1835,
    word: "transparent",
    meaning: "透明な",
    sentence: "(   ) glass",
    jp: "透明なガラス",
    jpBlank: "(   )ガラス",
    jpAnswer: "透明な"
  },
  {
    wordNo: 1836,
    word: "consistent",
    meaning: "（with 〜）矛盾のない，一致している",
    sentence: "His words are not (   ) with his behavior.",
    jp: "彼の発言は行動と一致していない。",
    jpBlank: "彼の発言は行動と(   )。",
    jpAnswer: "一致していない"
  },
  {
    wordNo: 1836,
    word: "consistent",
    meaning: "安定した，不変の",
    sentence: "run at a (   ) pace",
    jp: "安定したペースで走る",
    jpBlank: "(   )ペースで走る",
    jpAnswer: "安定した"
  },
  {
    wordNo: 1837,
    word: "coherent",
    meaning: "一貫している",
    sentence: "give a (   ) account of the event",
    jp: "その出来事の一貫した説明をする",
    jpBlank: "その出来事の(   )説明をする",
    jpAnswer: "一貫した"
  },
  {
    wordNo: 1838,
    word: "universal",
    meaning: "普遍的な",
    sentence: "\"Time is money\" is a (   ) truth.",
    jp: "「時は金なり」は普遍的な真理だ。",
    jpBlank: "「時は金なり」は(   )真理だ。",
    jpAnswer: "普遍的な"
  },
  {
    wordNo: 1839,
    word: "underlying",
    meaning: "根底にある",
    sentence: "the (   ) cause of the problem",
    jp: "その問題の根底にある原因",
    jpBlank: "その問題の(   )原因",
    jpAnswer: "根底にある"
  },
  {
    wordNo: 1840,
    word: "spontaneous",
    meaning: "自然発生的な",
    sentence: "a (   ) cheer from the crowd",
    jp: "群衆から自然に起こる声援",
    jpBlank: "群衆から(   )声援",
    jpAnswer: "自然に起こる"
  },
  {
    wordNo: 1841,
    word: "mock",
    meaning: "模擬の，見せかけの",
    sentence: "a (   ) exam",
    jp: "模擬試験",
    jpBlank: "(   )試験",
    jpAnswer: "模擬"
  },
  {
    wordNo: 1841,
    word: "mock",
    meaning: "（からかって）〜をまねる",
    sentence: "(   ) the way the teacher talks",
    jp: "その先生の話し方をまねる",
    jpBlank: "その先生の話し方を(   )",
    jpAnswer: "まねる"
  },
  {
    wordNo: 1841,
    word: "mock",
    meaning: "〜をあざける",
    sentence: "Don't (   ) me any more.",
    jp: "これ以上私をばかにするな。",
    jpBlank: "これ以上私を(   )な。",
    jpAnswer: "ばかにする"
  },
  {
    wordNo: 1842,
    word: "collective",
    meaning: "集団の，共同の",
    sentence: "(   ) leadership",
    jp: "集団指導体制",
    jpBlank: "(   )指導体制",
    jpAnswer: "集団"
  },
  {
    wordNo: 1843,
    word: "vertical",
    meaning: "垂直の，縦の",
    sentence: "draw a (   ) line",
    jp: "垂直の線を引く",
    jpBlank: "(   )線を引く",
    jpAnswer: "垂直の"
  },
  {
    wordNo: 1844,
    word: "ongoing",
    meaning: "進行中の，継続中の",
    sentence: "an (   ) project",
    jp: "進行中の計画",
    jpBlank: "(   )計画",
    jpAnswer: "進行中の"
  },
  {
    wordNo: 1845,
    word: "tender",
    meaning: "（肉などが）柔らかい",
    sentence: "a (   ) sirloin steak",
    jp: "柔らかいサーロインステーキ",
    jpBlank: "(   )サーロインステーキ",
    jpAnswer: "柔らかい"
  },
  {
    wordNo: 1845,
    word: "tender",
    meaning: "（愛情があり）優しい",
    sentence: "his (   ) smile",
    jp: "彼の優しい微笑み",
    jpBlank: "彼の(   )微笑み",
    jpAnswer: "優しい"
  },
  {
    wordNo: 1845,
    word: "tender",
    meaning: "（皮膚などが）弱い",
    sentence: "(   ) skin",
    jp: "弱い皮膚",
    jpBlank: "(   )皮膚",
    jpAnswer: "弱い"
  },
  {
    wordNo: 1846,
    word: "upright",
    meaning: "直立して",
    sentence: "walk (   )",
    jp: "直立歩行する",
    jpBlank: "(   )歩行する",
    jpAnswer: "直立"
  },
  {
    wordNo: 1846,
    word: "upright",
    meaning: "直立した",
    sentence: "in an (   ) position",
    jp: "直立した姿勢で",
    jpBlank: "(   )姿勢で",
    jpAnswer: "直立した"
  },
  {
    wordNo: 1847,
    word: "ease",
    meaning: "簡単さ",
    sentence: "pass the exam with (   )",
    jp: "その試験に容易に受かる",
    jpBlank: "その試験に(   )受かる",
    jpAnswer: "容易に"
  },
  {
    wordNo: 1847,
    word: "ease",
    meaning: "（痛み，心配など）を和らげる，楽にする",
    sentence: "(   ) the symptoms of a cold",
    jp: "かぜの症状を和らげる",
    jpBlank: "かぜの症状を(   )",
    jpAnswer: "和らげる"
  },
  {
    wordNo: 1848,
    word: "rust",
    meaning: "さび",
    sentence: "The bicycle was covered in (   ).",
    jp: "その自転車はさびついていた。",
    jpBlank: "その自転車は(   )ついていた。",
    jpAnswer: "さび"
  },
  {
    wordNo: 1848,
    word: "rusted",
    meaning: "さびる",
    sentence: "The pipe (   ).",
    jp: "そのパイプはさびていた。",
    jpBlank: "そのパイプは(   )。",
    jpAnswer: "さびていた"
  },
  {
    wordNo: 1849,
    word: "stains",
    meaning: "シミ，汚れ",
    sentence: "remove stubborn oil (   )",
    jp: "頑固な油汚れをとる",
    jpBlank: "頑固な油(   )をとる",
    jpAnswer: "汚れ"
  },
  {
    wordNo: 1849,
    word: "stain",
    meaning: "〜にシミをつける，〜を汚す",
    sentence: "(   ) my shirt",
    jp: "私のシャツを汚す",
    jpBlank: "私のシャツを(   )",
    jpAnswer: "汚す"
  },
  {
    wordNo: 1850,
    word: "rag",
    meaning: "ぼろ切れ",
    sentence: "wipe the floor with a (   )",
    jp: "ぼろ切れで床を拭く",
    jpBlank: "(   )で床を拭く",
    jpAnswer: "ぼろ切れ"
  },
  {
    wordNo: 1851,
    word: "texture",
    meaning: "感触，手触り",
    sentence: "This beef has a chewy (   ).",
    jp: "この肉は歯ごたえのある食感だ。",
    jpBlank: "この肉は歯ごたえのある(   )だ。",
    jpAnswer: "食感"
  },
  {
    wordNo: 1852,
    word: "preliminary",
    meaning: "予備的な，事前の",
    sentence: "(   ) market research",
    jp: "事前の市場調査",
    jpBlank: "(   )市場調査",
    jpAnswer: "事前の"
  },
  {
    wordNo: 1852,
    word: "preliminary",
    meaning: "予選の",
    sentence: "a (   ) round",
    jp: "予選",
    jpBlank: "(   )",
    jpAnswer: "予選"
  },
  {
    wordNo: 1852,
    word: "preliminaries",
    meaning: "予選",
    sentence: "be eliminated in the (   )",
    jp: "予選で敗退する",
    jpBlank: "(   )で敗退する",
    jpAnswer: "予選"
  },
  {
    wordNo: 1853,
    word: "mandatory",
    meaning: "義務的な",
    sentence: "Wearing helmets is (   ) for all cyclists.",
    jp: "ヘルメット着用が自転車に乗る人すべてに義務づけられている。",
    jpBlank: "ヘルメット着用が自転車に乗る人すべてに(   )。",
    jpAnswer: "義務づけられている"
  },
  {
    wordNo: 1854,
    word: "indigenous",
    meaning: "（動［植］物，民族が）固有の",
    sentence: "a people (   ) to Australia",
    jp: "オーストラリア固有の民族",
    jpBlank: "オーストラリア(   )民族",
    jpAnswer: "固有の"
  },
  {
    wordNo: 1855,
    word: "respective",
    meaning: "それぞれの",
    sentence: "Go back to your (   ) rooms.",
    jp: "それぞれの部屋に戻りなさい。",
    jpBlank: "(   )部屋に戻りなさい。",
    jpAnswer: "それぞれの"
  },
  {
    wordNo: 1856,
    word: "multiply",
    meaning: "〜を増やす",
    sentence: "(   ) our profits",
    jp: "私たちの利益を増やす",
    jpBlank: "私たちの利益を(   )",
    jpAnswer: "増やす"
  },
  {
    wordNo: 1856,
    word: "multiplied",
    meaning: "（A by B）（A）に（Bを）掛ける",
    sentence: "8 (   ) by 6 is 48.",
    jp: "8かける6は48。",
    jpBlank: "8(   )6は48。",
    jpAnswer: "かける"
  },
  {
    wordNo: 1856,
    word: "multiply",
    meaning: "増える",
    sentence: "Insects (   ) in summer.",
    jp: "昆虫は夏に増殖する。",
    jpBlank: "昆虫は夏に(   )。",
    jpAnswer: "増殖する"
  },
  {
    wordNo: 1857,
    word: "soared",
    meaning: "（価格，温度が）急上昇する",
    sentence: "Land prices have (   ) in the last few years.",
    jp: "ここ数年で地価が急騰した。",
    jpBlank: "ここ数年で地価が(   )。",
    jpAnswer: "急騰した"
  },
  {
    wordNo: 1857,
    word: "soared",
    meaning: "（鳥が）舞い上がる",
    sentence: "An eagle (   ) in the sky.",
    jp: "ワシが空高く舞い上がった。",
    jpBlank: "ワシが空高く(   )。",
    jpAnswer: "舞い上がった"
  },
  {
    wordNo: 1858,
    word: "diminished",
    meaning: "減少する",
    sentence: "His influence (   ) with time.",
    jp: "彼の影響力は時間と共に減少した。",
    jpBlank: "彼の影響力は時間と共に(   )。",
    jpAnswer: "減少した"
  },
  {
    wordNo: 1859,
    word: "accumulate",
    meaning: "〜を蓄積する",
    sentence: "(   ) knowledge",
    jp: "知識を蓄積する",
    jpBlank: "知識を(   )",
    jpAnswer: "蓄積する"
  },
  {
    wordNo: 1859,
    word: "accumulate",
    meaning: "蓄積する",
    sentence: "Fat tends to (   ) around the hips.",
    jp: "脂肪は腰回りに蓄積しがちだ。",
    jpBlank: "脂肪は腰回りに(   )がちだ。",
    jpAnswer: "蓄積し"
  },
  {
    wordNo: 1860,
    word: "exceed",
    meaning: "〜を越える",
    sentence: "(   ) the speed limit",
    jp: "制限速度を上回る",
    jpBlank: "制限速度を(   )",
    jpAnswer: "上回る"
  },
  {
    wordNo: 1861,
    word: "abundant",
    meaning: "豊富な",
    sentence: "Canada is (   ) in natural resources.",
    jp: "カナダは天然資源が豊富だ。",
    jpBlank: "カナダは天然資源が(   )。",
    jpAnswer: "豊富だ"
  },
  {
    wordNo: 1862,
    word: "ample",
    meaning: "豊富な",
    sentence: "give him (   ) opportunity to succeed",
    jp: "成功する十分な機会を彼に与える",
    jpBlank: "成功する(   )機会を彼に与える",
    jpAnswer: "十分な"
  },
  {
    wordNo: 1863,
    word: "gross",
    meaning: "総計の",
    sentence: "the (   ) national product",
    jp: "国民総生産",
    jpBlank: "国民(   )生産",
    jpAnswer: "総"
  },
  {
    wordNo: 1863,
    word: "gross",
    meaning: "（食べ物，行動などが）ひどい",
    sentence: "His behavior was really (   ).",
    jp: "彼の行動は本当にひどかった。",
    jpBlank: "彼の行動は本当に(   )。",
    jpAnswer: "ひどかった"
  },
  {
    wordNo: 1864,
    word: "infinite",
    meaning: "無限の",
    sentence: "an (   ) number of stars",
    jp: "無数の星",
    jpBlank: "(   )星",
    jpAnswer: "無数の"
  },
  {
    wordNo: 1865,
    word: "sole",
    meaning: "唯一の",
    sentence: "the (   ) survivor of the accident",
    jp: "その事故の唯一の生存者",
    jpBlank: "その事故の(   )生存者",
    jpAnswer: "唯一の"
  },
  {
    wordNo: 1865,
    word: "sole",
    meaning: "足の裏，靴底",
    sentence: "a shoe with a rubber (   )",
    jp: "ゴム底の靴",
    jpBlank: "ゴム(   )の靴",
    jpAnswer: "底"
  },
  {
    wordNo: 1866,
    word: "heap",
    meaning: "（積み重ねられたものの）山",
    sentence: "gather fallen leaves into a (   )",
    jp: "落ち葉を集めて山にする",
    jpBlank: "落ち葉を集めて(   )にする",
    jpAnswer: "山"
  },
  {
    wordNo: 1866,
    word: "heap",
    meaning: "（a 〜 of 〜）たくさんの〜",
    sentence: "a (   ) of French fries",
    jp: "大盛りのフライドポテト",
    jpBlank: "(   )フライドポテト",
    jpAnswer: "大盛りの"
  },
  {
    wordNo: 1867,
    word: "fraction",
    meaning: "少量",
    sentence: "only a (   ) of the cost",
    jp: "その費用のほんの一部",
    jpBlank: "その費用の(   )",
    jpAnswer: "ほんの一部"
  },
  {
    wordNo: 1867,
    word: "fraction",
    meaning: "分数，端数",
    sentence: "round off a (   )",
    jp: "端数を切り捨てる",
    jpBlank: "(   )を切り捨てる",
    jpAnswer: "端数"
  },
  {
    wordNo: 1868,
    word: "simultaneous",
    meaning: "同時の",
    sentence: "work as a (   ) interpreter",
    jp: "同時通訳を務める",
    jpBlank: "(   )通訳を務める",
    jpAnswer: "同時"
  },
  {
    wordNo: 1869,
    word: "medieval",
    meaning: "中世の",
    sentence: "in (   ) times",
    jp: "中世の時代に",
    jpBlank: "(   )時代に",
    jpAnswer: "中世の"
  },
  {
    wordNo: 1870,
    word: "dawn",
    meaning: "夜明け",
    sentence: "We left home at (   ).",
    jp: "私たちは夜明けに家を出た。",
    jpBlank: "私たちは(   )に家を出た。",
    jpAnswer: "夜明け"
  },
  {
    wordNo: 1870,
    word: "dawn",
    meaning: "夜が明ける",
    sentence: "The day began to (   ).",
    jp: "夜が明け始めた。",
    jpBlank: "(   )始めた。",
    jpAnswer: "夜が明け"
  },
  {
    wordNo: 1870,
    word: "dawned",
    meaning: "（on 〜）（〜に）わかり始める",
    sentence: "The truth (   ) on me.",
    jp: "真相が私にわかり始めてきた。",
    jpBlank: "真相が私に(   )。",
    jpAnswer: "わかり始めてきた"
  },
  {
    wordNo: 1871,
    word: "span",
    meaning: "（継続した）期間",
    sentence: "over a (   ) of five years",
    jp: "5年という期間に",
    jpBlank: "5年という(   )に",
    jpAnswer: "期間"
  },
  {
    wordNo: 1871,
    word: "span",
    meaning: "（継続した）期間",
    sentence: "the average life (   ) of elephants",
    jp: "ゾウの生きている期間である平均寿命",
    jpBlank: "ゾウの生きている(   )である平均寿命",
    jpAnswer: "期間"
  },
  {
    wordNo: 1872,
    word: "adolescent",
    meaning: "思春期の若者",
    sentence: "a shy (   )",
    jp: "内気な思春期の若者",
    jpBlank: "内気な(   )",
    jpAnswer: "思春期の若者"
  },
  {
    wordNo: 1872,
    word: "adolescent",
    meaning: "思春期の",
    sentence: "(   ) boys",
    jp: "思春期の少年",
    jpBlank: "(   )少年",
    jpAnswer: "思春期の"
  },
  {
    wordNo: 1873,
    word: "millennia",
    meaning: "1000年間",
    sentence: "for (   )",
    jp: "何千年もの間",
    jpBlank: "(   )もの間",
    jpAnswer: "何千年"
  },
  {
    wordNo: 1874,
    word: "expire",
    meaning: "期限が切れる",
    sentence: "When does this license (   )?",
    jp: "この免許はいつ期限が切れますか。",
    jpBlank: "この免許はいつ(   )か。",
    jpAnswer: "期限が切れます"
  },
  {
    wordNo: 1875,
    word: "postpone",
    meaning: "〜を延期する",
    sentence: "(   ) the meeting until tomorrow",
    jp: "明日まで会議を延期する",
    jpBlank: "明日まで会議を(   )",
    jpAnswer: "延期する"
  },
  {
    wordNo: 1876,
    word: "periodically",
    meaning: "定期的に，周期的に，時折",
    sentence: "This old elevator breaks down (   ).",
    jp: "この古いエレベーターは時折故障する。",
    jpBlank: "この古いエレベーターは(   )故障する。",
    jpAnswer: "時折"
  },
  {
    wordNo: 1877,
    word: "array",
    meaning: "（an 〜 of 〜）さまざまな，多彩な",
    sentence: "a wide (   ) of seafood delicacies",
    jp: "すらりと並んださまざまな魚介の珍味",
    jpBlank: "すらりと並んだ(   )魚介の珍味",
    jpAnswer: "さまざまな"
  },
  {
    wordNo: 1878,
    word: "realm",
    meaning: "領域，領土",
    sentence: "new discoveries in the (   ) of biochemistry",
    jp: "生化学の領域における新たな発見",
    jpBlank: "生化学の(   )における新たな発見",
    jpAnswer: "領域"
  },
  {
    wordNo: 1879,
    word: "domain",
    meaning: "領域",
    sentence: "Cloning technology is a violation of God's (   ).",
    jp: "クローン技術は神の領域を侵すものだ。",
    jpBlank: "クローン技術は神の(   )を侵すものだ。",
    jpAnswer: "領域"
  },
  {
    wordNo: 1880,
    word: "boundary",
    meaning: "境界（線）",
    sentence: "The Pyrenees mountains form a natural (   ) between France and Spain.",
    jp: "ピレネー山脈はフランスとスペインの自然な境界を形成している。",
    jpBlank: "ピレネー山脈はフランスとスペインの自然な(   )を形成している。",
    jpAnswer: "境界"
  },
  {
    wordNo: 1881,
    word: "spectrum",
    meaning: "（思想・活動などの）範囲",
    sentence: "appeal to a wide (   ) of voters",
    jp: "幅広い範囲の有権者に訴える",
    jpBlank: "幅広い(   )有権者に訴える",
    jpAnswer: "範囲の"
  },
  {
    wordNo: 1881,
    word: "spectrum",
    meaning: "（光の）スペクトル",
    sentence: "the invisible (   ) of light",
    jp: "光の不可視スペクトル",
    jpBlank: "光の不可視(   )",
    jpAnswer: "スペクトル"
  },
  {
    wordNo: 1882,
    word: "equipped",
    meaning: "〜を装備させる，備え付ける",
    sentence: "These LED lights are (   ) with artificial intelligence.",
    jp: "これらのLED照明には人工知能が搭載されている。",
    jpBlank: "これらのLED照明には人工知能が(   )。",
    jpAnswer: "搭載されている"
  },
  {
    wordNo: 1882,
    word: "equip",
    meaning: "（人）に（知識や能力などを）身につけさせる",
    sentence: "(   ) my son with good education",
    jp: "息子に十分な教育を与える",
    jpBlank: "息子に十分な教育を(   )",
    jpAnswer: "与える"
  },
  {
    wordNo: 1883,
    word: "transmit",
    meaning: "〜を送る，伝える",
    sentence: "(   ) news all around the world",
    jp: "世界中にニュースを伝える",
    jpBlank: "世界中にニュースを(   )",
    jpAnswer: "伝える"
  },
  {
    wordNo: 1883,
    word: "transmit",
    meaning: "（病気など）をうつす",
    sentence: "(   ) a disease",
    jp: "病気をうつす",
    jpBlank: "病気を(   )",
    jpAnswer: "うつす"
  },
  {
    wordNo: 1884,
    word: "endowed",
    meaning: "〜を授ける",
    sentence: "He is (   ) with a sense of humor.",
    jp: "彼にはユーモアのセンスが授けられている。",
    jpBlank: "彼にはユーモアのセンスが(   )。",
    jpAnswer: "授けられている"
  },
  {
    wordNo: 1885,
    word: "inherit",
    meaning: "〜を受け継ぐ",
    sentence: "(   ) the land from my grandfather",
    jp: "祖父からその土地を受け継ぐ",
    jpBlank: "祖父からその土地を(   )",
    jpAnswer: "受け継ぐ"
  },
  {
    wordNo: 1886,
    word: "retrieve",
    meaning: "〜を回収する，取り戻す",
    sentence: "(   ) the flight recorder",
    jp: "フライトレコーダーを回収する",
    jpBlank: "フライトレコーダーを(   )",
    jpAnswer: "回収する"
  },
  {
    wordNo: 1886,
    word: "retrieve",
    meaning: "（ファイルなど）を検索する",
    sentence: "(   ) a file",
    jp: "ファイルを検索する",
    jpBlank: "ファイルを(   )",
    jpAnswer: "検索する"
  },
  {
    wordNo: 1887,
    word: "displaced",
    meaning: "〜に取って代わる",
    sentence: "Natural gas has (   ) coal.",
    jp: "天然ガスが石炭に取って代わった。",
    jpBlank: "天然ガスが石炭に(   )。",
    jpAnswer: "取って代わった"
  },
  {
    wordNo: 1887,
    word: "displaced",
    meaning: "（戦争，災害などで）〜を（故郷などから）追い出す",
    sentence: "be (   ) by the civil war",
    jp: "内戦に追い出される",
    jpBlank: "内戦に(   )",
    jpAnswer: "追い出される"
  },
  {
    wordNo: 1888,
    word: "bond",
    meaning: "きずな",
    sentence: "the (   ) between mother and child",
    jp: "母と子のきずな",
    jpBlank: "母と子の(   )",
    jpAnswer: "きずな"
  },
  {
    wordNo: 1888,
    word: "bonds",
    meaning: "公債，社債",
    sentence: "buy government (   )",
    jp: "国債を買う",
    jpBlank: "国(   )を買う",
    jpAnswer: "債"
  },
  {
    wordNo: 1889,
    word: "hospitality",
    meaning: "もてなし，歓待",
    sentence: "Thank you for your kind (   ).",
    jp: "親切なおもてなしに感謝します。",
    jpBlank: "親切な(   )に感謝します。",
    jpAnswer: "おもてなし"
  },
  {
    wordNo: 1890,
    word: "certificate",
    meaning: "証明書，免許状，鑑定書",
    sentence: "a birth certificate, a marriage (   )",
    jp: "出生証明書、結婚証明書",
    jpBlank: "出生証明書、結婚(   )",
    jpAnswer: "証明書"
  },
  {
    wordNo: 1891,
    word: "brochure",
    meaning: "パンフレット",
    sentence: "look over a travel (   )",
    jp: "旅行のパンフレットに目を通す",
    jpBlank: "旅行の(   )に目を通す",
    jpAnswer: "パンフレット"
  },
  {
    wordNo: 1892,
    word: "outlet",
    meaning: "（電気の）コンセント",
    sentence: "plug a vacuum cleaner into the (   )",
    jp: "掃除機をコンセントに差し込む",
    jpBlank: "掃除機を(   )に差し込む",
    jpAnswer: "コンセント"
  },
  {
    wordNo: 1892,
    word: "outlet",
    meaning: "（販売）店",
    sentence: "an (   ) for a famous brand",
    jp: "有名ブランドの直営店",
    jpBlank: "有名ブランドの直営(   )",
    jpAnswer: "店"
  },
  {
    wordNo: 1892,
    word: "outlet",
    meaning: "（感情などの）はけ口",
    sentence: "an (   ) for her frustration",
    jp: "彼女の欲求不満のはけ口",
    jpBlank: "彼女の欲求不満の(   )",
    jpAnswer: "はけ口"
  },
  {
    wordNo: 1893,
    word: "accommodations",
    meaning: "（（米）-s）宿泊施設",
    sentence: "student (   )",
    jp: "学生用の宿泊施設",
    jpBlank: "学生用の(   )",
    jpAnswer: "宿泊施設"
  },
  {
    wordNo: 1894,
    word: "haven",
    meaning: "避難所，保護区",
    sentence: "The island is a popular tax (   ).",
    jp: "その島は人気のある税金回避地だ。",
    jpBlank: "その島は人気のある税金(   )だ。",
    jpAnswer: "回避地"
  },
  {
    wordNo: 1895,
    word: "venue",
    meaning: "開催地，会場",
    sentence: "a (   ) for the World Cup",
    jp: "ワールドカップの開催地",
    jpBlank: "ワールドカップの(   )",
    jpAnswer: "開催地"
  },
  {
    wordNo: 1896,
    word: "intersection",
    meaning: "交差点",
    sentence: "Turn left at the (   ).",
    jp: "交差点を左に曲がってください。",
    jpBlank: "(   )を左に曲がってください。",
    jpAnswer: "交差点"
  },
  {
    wordNo: 1897,
    word: "pavement",
    meaning: "（主に英）歩道",
    sentence: "bicycles left on the (   )",
    jp: "歩道上に放置された自転車",
    jpBlank: "(   )上に放置された自転車",
    jpAnswer: "歩道"
  },
  {
    wordNo: 1898,
    word: "pedestrian",
    meaning: "歩行者",
    sentence: "a (   ) bridge",
    jp: "歩行者用の橋",
    jpBlank: "(   )橋",
    jpAnswer: "歩行者用の"
  },
  {
    wordNo: 1899,
    word: "excursion",
    meaning: "小旅行，遠足",
    sentence: "a school (   ) to a zoo",
    jp: "動物園への遠足",
    jpBlank: "動物園への(   )",
    jpAnswer: "遠足"
  },
  {
    wordNo: 1900,
    word: "shipping",
    meaning: "（商品の）発送",
    sentence: "Free (   ) anywhere within Japan.",
    jp: "日本国内ならどこでも送料無料。",
    jpBlank: "日本国内ならどこでも(   )無料。",
    jpAnswer: "送料"
  }
],
1901: [
  {
    wordNo: 1901,
    word: "thread",
    meaning: "糸",
    sentence: "sew with silk (   )",
    jp: "絹糸で縫う",
    jpBlank: "絹(   )で縫う",
    jpAnswer: "糸"
  },
  {
    wordNo: 1901,
    word: "thread",
    meaning: "〜に糸を通す",
    sentence: "(   ) a needle",
    jp: "針に糸を通す",
    jpBlank: "針に(   )",
    jpAnswer: "糸を通す"
  },
  {
    wordNo: 1902,
    word: "ornaments",
    meaning: "（小さな）飾り，置物",
    sentence: "Christmas tree (   )",
    jp: "クリスマスツリーの飾り",
    jpBlank: "クリスマスツリーの(   )",
    jpAnswer: "飾り"
  },
  {
    wordNo: 1903,
    word: "cosmetics",
    meaning: "（-s）化粧品",
    sentence: "buy (   ) at a duty-free shop",
    jp: "免税店で化粧品を買う",
    jpBlank: "免税店で(   )を買う",
    jpAnswer: "化粧品"
  },
  {
    wordNo: 1903,
    word: "cosmetic",
    meaning: "美容の，化粧（用）の",
    sentence: "undergo (   ) surgery on my eyelids",
    jp: "まぶたの美容整形手術を受ける",
    jpBlank: "まぶたの(   )整形手術を受ける",
    jpAnswer: "美容"
  },
  {
    wordNo: 1904,
    word: "chamber",
    meaning: "部屋",
    sentence: "a gas (   )",
    jp: "ガス室",
    jpBlank: "ガス(   )",
    jpAnswer: "室"
  },
  {
    wordNo: 1904,
    word: "chamber",
    meaning: "（協会などの）会議所，議院",
    sentence: "a (   ) of commerce and industry",
    jp: "商工会議所",
    jpBlank: "商工(   )",
    jpAnswer: "会議所"
  },
  {
    wordNo: 1905,
    word: "commodity",
    meaning: "商品",
    sentence: "(   ) prices",
    jp: "さまざまな商品の値段である物価",
    jpBlank: "さまざまな(   )の値段である物価",
    jpAnswer: "商品"
  },
  {
    wordNo: 1905,
    word: "commodities",
    meaning: "有用なもの",
    sentence: "basic (   )",
    jp: "基本的な生活必需品",
    jpBlank: "基本的な生活(   )",
    jpAnswer: "必需品"
  },
  {
    wordNo: 1906,
    word: "dwell",
    meaning: "住む",
    sentence: "(   ) in a cave",
    jp: "洞窟に住む",
    jpBlank: "洞窟に(   )",
    jpAnswer: "住む"
  },
  {
    wordNo: 1906,
    word: "dwell",
    meaning: "（on 〜）（〜をくどくど）考える",
    sentence: "(   ) on the past",
    jp: "過去についてくどくど考える",
    jpBlank: "過去について(   )",
    jpAnswer: "くどくど考える"
  },
  {
    wordNo: 1907,
    word: "acoustic",
    meaning: "音響の",
    sentence: "great (   ) effects",
    jp: "すばらしい音響効果",
    jpBlank: "すばらしい(   )効果",
    jpAnswer: "音響"
  },
  {
    wordNo: 1907,
    word: "acoustic",
    meaning: "（アンプを用いない）アコースティックの",
    sentence: "an (   ) guitar",
    jp: "アコースティックギター",
    jpBlank: "(   )ギター",
    jpAnswer: "アコースティック"
  },
  {
    wordNo: 1908,
    word: "recipe",
    meaning: "レシピ，調理法",
    sentence: "learn the (   ) for this stew",
    jp: "このシチューの調理法を学ぶ",
    jpBlank: "このシチューの(   )を学ぶ",
    jpAnswer: "調理法"
  },
  {
    wordNo: 1908,
    word: "recipe",
    meaning: "秘訣，原因",
    sentence: "a (   ) for disaster",
    jp: "大惨事を引き起こすもの",
    jpBlank: "大惨事を(   )",
    jpAnswer: "引き起こすもの"
  },
  {
    wordNo: 1909,
    word: "intake",
    meaning: "摂取（量）",
    sentence: "a high fat (   )",
    jp: "高脂肪摂取",
    jpBlank: "高脂肪(   )",
    jpAnswer: "摂取"
  },
  {
    wordNo: 1910,
    word: "precedes",
    meaning: "〜に先行する",
    sentence: "In English, the subject (   ) the verb.",
    jp: "英語では主語は動詞の前に来る。",
    jpBlank: "英語では主語は動詞の(   )。",
    jpAnswer: "前に来る"
  },
  {
    wordNo: 1911,
    word: "phases",
    meaning: "段階，位相",
    sentence: "four (   ) in the lifecycle of a butterfly",
    jp: "チョウの一生の4つの段階",
    jpBlank: "チョウの一生の4つの(   )",
    jpAnswer: "段階"
  },
  {
    wordNo: 1912,
    word: "priority",
    meaning: "優先（事項）",
    sentence: "Safety is our highest (   ).",
    jp: "安全が最優先だ。",
    jpBlank: "安全が(   )だ。",
    jpAnswer: "最優先"
  },
  {
    wordNo: 1913,
    word: "premise",
    meaning: "前提",
    sentence: "the (   ) that everyone is equal",
    jp: "皆平等であるという前提",
    jpBlank: "皆平等であるという(   )",
    jpAnswer: "前提"
  },
  {
    wordNo: 1913,
    word: "premises",
    meaning: "（-s）（建物を含めた）敷地",
    sentence: "Smoking is not allowed on the (   ).",
    jp: "敷地内は禁煙です。",
    jpBlank: "(   )内は禁煙です。",
    jpAnswer: "敷地"
  },
  {
    wordNo: 1914,
    word: "tomb",
    meaning: "墓，古墳",
    sentence: "offer flowers before my grandfather's (   )",
    jp: "祖父の墓の前に花を供える",
    jpBlank: "祖父の(   )の前に花を供える",
    jpAnswer: "墓"
  },
  {
    wordNo: 1915,
    word: "legend",
    meaning: "伝説，言い伝え",
    sentence: "according to (   )",
    jp: "伝説によると",
    jpBlank: "(   )によると",
    jpAnswer: "伝説"
  },
  {
    wordNo: 1915,
    word: "legend",
    meaning: "伝説的人物",
    sentence: "a living (   ) of boxing",
    jp: "ボクシングの生きた伝説的人物",
    jpBlank: "ボクシングの生きた(   )",
    jpAnswer: "伝説的人物"
  },
  {
    wordNo: 1916,
    word: "masterpiece",
    meaning: "傑作",
    sentence: "a (   ) by Leonardo da Vinci",
    jp: "レオナルド・ダ・ヴィンチの傑作",
    jpBlank: "レオナルド・ダ・ヴィンチの(   )",
    jpAnswer: "傑作"
  },
  {
    wordNo: 1917,
    word: "ritual",
    meaning: "（宗教的）儀式",
    sentence: "perform a (   )",
    jp: "儀式を行う",
    jpBlank: "(   )を行う",
    jpAnswer: "儀式"
  },
  {
    wordNo: 1917,
    word: "ritual",
    meaning: "儀式の",
    sentence: "(   ) dances",
    jp: "儀式の舞踊",
    jpBlank: "(   )舞踊",
    jpAnswer: "儀式の"
  },
  {
    wordNo: 1918,
    word: "worship",
    meaning: "崇拝，礼拝",
    sentence: "an object of (   )",
    jp: "崇拝の対象",
    jpBlank: "(   )の対象",
    jpAnswer: "崇拝"
  },
  {
    wordNo: 1918,
    word: "worship",
    meaning: "〜を崇拝する",
    sentence: "(   ) an idol",
    jp: "偶像を崇拝する",
    jpBlank: "偶像を(   )",
    jpAnswer: "崇拝する"
  },
  {
    wordNo: 1918,
    word: "worship",
    meaning: "（神社などに）お参りする",
    sentence: "(   ) at a shrine",
    jp: "神社でお参りする",
    jpBlank: "神社で(   )",
    jpAnswer: "お参りする"
  },
  {
    wordNo: 1919,
    word: "doctrine",
    meaning: "（宗教上などの）教義",
    sentence: "follow Jewish (   )",
    jp: "ユダヤ教の教義に従う",
    jpBlank: "ユダヤ教の(   )に従う",
    jpAnswer: "教義"
  },
  {
    wordNo: 1920,
    word: "legacy",
    meaning: "遺産",
    sentence: "leave a (   ) of plastic waste on our planet",
    jp: "地球にプラスチック廃棄物という遺産を残す",
    jpBlank: "地球にプラスチック廃棄物という(   )を残す",
    jpAnswer: "遺産"
  },
  {
    wordNo: 1921,
    word: "sins",
    meaning: "（宗教上，道徳上の）罪",
    sentence: "confess my (   )",
    jp: "罪を認める",
    jpBlank: "(   )を認める",
    jpAnswer: "罪"
  },
  {
    wordNo: 1922,
    word: "swear",
    meaning: "誓う",
    sentence: "(   ) on the Bible",
    jp: "聖書に手をのせて誓う",
    jpBlank: "聖書に手をのせて(   )",
    jpAnswer: "誓う"
  },
  {
    wordNo: 1922,
    word: "swear",
    meaning: "罵る",
    sentence: "(   ) at her husband",
    jp: "彼女の夫を罵る",
    jpBlank: "彼女の夫を(   )",
    jpAnswer: "罵る"
  },
  {
    wordNo: 1923,
    word: "confess",
    meaning: "（to 〜）（〜を）自白する",
    sentence: "(   ) to the crime",
    jp: "犯罪を自白する",
    jpBlank: "犯罪を(   )",
    jpAnswer: "自白する"
  },
  {
    wordNo: 1923,
    word: "confess",
    meaning: "〜を認める",
    sentence: "(   ) my ignorance",
    jp: "無知を認める",
    jpBlank: "無知を(   )",
    jpAnswer: "認める"
  },
  {
    wordNo: 1924,
    word: "carve",
    meaning: "〜を彫る，刻む",
    sentence: "(   ) her initials into a tree",
    jp: "木に彼女のイニシャルを刻む",
    jpBlank: "木に彼女のイニシャルを(   )",
    jpAnswer: "刻む"
  },
  {
    wordNo: 1925,
    word: "murmur",
    meaning: "つぶやく",
    sentence: "(   ) in her ear",
    jp: "彼女の耳元でささやく",
    jpBlank: "彼女の耳元で(   )",
    jpAnswer: "ささやく"
  },
  {
    wordNo: 1926,
    word: "verbal",
    meaning: "言葉による",
    sentence: "(   ) communication",
    jp: "言葉による意思の疎通",
    jpBlank: "(   )意思の疎通",
    jpAnswer: "言葉による"
  },
  {
    wordNo: 1927,
    word: "oral",
    meaning: "口述の",
    sentence: "a 15-minute (   ) exam",
    jp: "15分間の口述試験",
    jpBlank: "15分間の(   )試験",
    jpAnswer: "口述"
  },
  {
    wordNo: 1927,
    word: "oral",
    meaning: "口の",
    sentence: "(   ) surgery",
    jp: "口腔外科",
    jpBlank: "(   )外科",
    jpAnswer: "口腔"
  },
  {
    wordNo: 1928,
    word: "eloquent",
    meaning: "雄弁な",
    sentence: "make an (   ) speech",
    jp: "雄弁な演説をする",
    jpBlank: "(   )演説をする",
    jpAnswer: "雄弁な"
  },
  {
    wordNo: 1929,
    word: "linguistic",
    meaning: "言語の，言語学の",
    sentence: "a child's (   ) ability",
    jp: "子どもの言語能力",
    jpBlank: "子どもの(   )能力",
    jpAnswer: "言語"
  },
  {
    wordNo: 1930,
    word: "metaphor",
    meaning: "隠喩，比喩",
    sentence: "The rose is a (   ) for love in the West.",
    jp: "西洋ではバラは愛の比喩表現だ。",
    jpBlank: "西洋ではバラは愛の(   )だ。",
    jpAnswer: "比喩表現"
  },
  {
    wordNo: 1931,
    word: "prose",
    meaning: "散文",
    sentence: "a book written in (   )",
    jp: "散文で書かれた本",
    jpBlank: "(   )で書かれた本",
    jpAnswer: "散文"
  },
  {
    wordNo: 1932,
    word: "narrative",
    meaning: "語り，物語",
    sentence: "a first-person (   )",
    jp: "一人称の語り",
    jpBlank: "一人称の(   )",
    jpAnswer: "語り"
  },
  {
    wordNo: 1933,
    word: "plot",
    meaning: "（小説，演劇などの）筋",
    sentence: "the (   ) of the movie",
    jp: "その映画の筋",
    jpBlank: "その映画の(   )",
    jpAnswer: "筋"
  },
  {
    wordNo: 1933,
    word: "plot",
    meaning: "悪だくみ，陰謀",
    sentence: "He was involved in the (   ).",
    jp: "彼はその陰謀に荷担していた。",
    jpBlank: "彼はその(   )に荷担していた。",
    jpAnswer: "陰謀"
  },
  {
    wordNo: 1934,
    word: "draft",
    meaning: "下書き，草稿",
    sentence: "write a (   ) of my speech",
    jp: "スピーチの原稿を書く",
    jpBlank: "スピーチの(   )を書く",
    jpAnswer: "原稿"
  },
  {
    wordNo: 1934,
    word: "drafted",
    meaning: "〜を徴兵する",
    sentence: "be (   ) into the army",
    jp: "陸軍に徴兵される",
    jpBlank: "陸軍に(   )",
    jpAnswer: "徴兵される"
  },
  {
    wordNo: 1934,
    word: "draft",
    meaning: "（〜 beer）生の（ビール）",
    sentence: "drink (   ) beer",
    jp: "生ビールを飲む",
    jpBlank: "(   )を飲む",
    jpAnswer: "生ビール"
  },
  {
    wordNo: 1935,
    word: "manuscript",
    meaning: "（手書きの）原稿，写本",
    sentence: "a finished (   )",
    jp: "完成原稿",
    jpBlank: "完成(   )",
    jpAnswer: "原稿"
  },
  {
    wordNo: 1936,
    word: "paradox",
    meaning: "逆説",
    sentence: "\"Make haste slowly\" is a kind of (   ).",
    jp: "「急がば回れ」は一種の逆説だ。",
    jpBlank: "「急がば回れ」は一種の(   )だ。",
    jpAnswer: "逆説"
  },
  {
    wordNo: 1937,
    word: "slang",
    meaning: "（集合的に）俗語",
    sentence: "\"Cool\" is (   ) for \"nice.\"",
    jp: "「cool」は「nice」の俗語だ。",
    jpBlank: "「cool」は「nice」の(   )だ。",
    jpAnswer: "俗語"
  },
  {
    wordNo: 1938,
    word: "riddle",
    meaning: "なぞなぞ，謎",
    sentence: "Can you solve this (   )?",
    jp: "このなぞなぞがわかるかな。",
    jpBlank: "この(   )がわかるかな。",
    jpAnswer: "なぞなぞ"
  },
  {
    wordNo: 1939,
    word: "exhibited",
    meaning: "〜を展示する",
    sentence: "posters (   ) in the hall",
    jp: "ホールに展示されているポスター",
    jpBlank: "ホールに(   )ポスター",
    jpAnswer: "展示されている"
  },
  {
    wordNo: 1939,
    word: "exhibit",
    meaning: "〜を示す",
    sentence: "(   ) a great talent for music",
    jp: "音楽の素晴らしい才能を見せる",
    jpBlank: "音楽の素晴らしい才能を(   )",
    jpAnswer: "見せる"
  },
  {
    wordNo: 1939,
    word: "exhibits",
    meaning: "展示物，展覧会",
    sentence: "dinosaur (   )",
    jp: "恐竜の展示品",
    jpBlank: "恐竜の(   )",
    jpAnswer: "展示品"
  },
  {
    wordNo: 1940,
    word: "portray",
    meaning: "〜を描く",
    sentence: "(   ) the character as a selfish person",
    jp: "利己的な人間としてその人物を描く",
    jpBlank: "利己的な人間としてその人物を(   )",
    jpAnswer: "描く"
  },
  {
    wordNo: 1941,
    word: "depicting",
    meaning: "（主に文字や絵や彫刻などで）〜を描く",
    sentence: "a painting (   ) a hunting scene",
    jp: "狩猟の場面を描いた絵画",
    jpBlank: "狩猟の場面を(   )絵画",
    jpAnswer: "描いた"
  },
  {
    wordNo: 1942,
    word: "landmark",
    meaning: "目印，名所",
    sentence: "The Sagrada Familia is a (   ) in Barcelona.",
    jp: "サグラダ・ファミリアはバルセロナの名所だ。",
    jpBlank: "サグラダ・ファミリアはバルセロナの(   )だ。",
    jpAnswer: "名所"
  },
  {
    wordNo: 1942,
    word: "landmark",
    meaning: "画期的な出来事",
    sentence: "a (   ) in the history of medicine",
    jp: "医学の歴史における画期的な出来事",
    jpBlank: "医学の歴史における(   )",
    jpAnswer: "画期的な出来事"
  },
  {
    wordNo: 1943,
    word: "teasing",
    meaning: "〜をからかう，冷やかす",
    sentence: "Stop (   ) him!",
    jp: "彼をからかうのをやめて。",
    jpBlank: "彼を(   )のをやめて。",
    jpAnswer: "からかう"
  },
  {
    wordNo: 1944,
    word: "delighted",
    meaning: "〜を喜ばせる",
    sentence: "I was (   ) to hear the news.",
    jp: "私はその知らせを聞いて喜んだ。",
    jpBlank: "私はその知らせを聞いて(   )。",
    jpAnswer: "喜んだ"
  },
  {
    wordNo: 1944,
    word: "delight",
    meaning: "（大）喜び",
    sentence: "to his (   )",
    jp: "彼が喜んだことに",
    jpBlank: "彼が(   )ことに",
    jpAnswer: "喜んだ"
  },
  {
    wordNo: 1945,
    word: "astonished",
    meaning: "〜を（とても）驚かせる",
    sentence: "We were (   ) at the unexpected news.",
    jp: "私たちはその予期せぬ知らせに仰天した。",
    jpBlank: "私たちはその予期せぬ知らせに(   )。",
    jpAnswer: "仰天した"
  },
  {
    wordNo: 1946,
    word: "dread",
    meaning: "〜を恐れる",
    sentence: "(   ) going to the dentist",
    jp: "歯医者に行くことを恐れる",
    jpBlank: "歯医者に行くことを(   )",
    jpAnswer: "恐れる"
  },
  {
    wordNo: 1946,
    word: "dread",
    meaning: "恐怖",
    sentence: "a deep sense of (   )",
    jp: "深い恐怖心",
    jpBlank: "深い(   )心",
    jpAnswer: "恐怖"
  },
  {
    wordNo: 1947,
    word: "attribute",
    meaning: "（A to B）（A）を（B）のせいだとする",
    sentence: "(   ) his longevity to a glass of wine every day",
    jp: "彼の長生きは毎日1杯のワインのおかげだと考える",
    jpBlank: "彼の長生きは毎日1杯のワインの(   )",
    jpAnswer: "おかげだと考える"
  },
  {
    wordNo: 1947,
    word: "attributes",
    meaning: "特性，属性",
    sentence: "have the (   ) of a great leader",
    jp: "偉大な指導者の特性を備えている",
    jpBlank: "偉大な指導者の(   )を備えている",
    jpAnswer: "特性"
  },
  {
    wordNo: 1948,
    word: "console",
    meaning: "〜を慰める",
    sentence: "(   ) a grieving friend",
    jp: "嘆き悲しんでいる友だちを慰める",
    jpBlank: "嘆き悲しんでいる友だちを(   )",
    jpAnswer: "慰める"
  },
  {
    wordNo: 1949,
    word: "aroused",
    meaning: "〜を呼び起こす",
    sentence: "The title (   ) our interest.",
    jp: "そのタイトルが私たちの興味をかき立てた。",
    jpBlank: "そのタイトルが私たちの興味を(   )。",
    jpAnswer: "かき立てた"
  },
  {
    wordNo: 1950,
    word: "distracted",
    meaning: "（注意，意識など）をそらす",
    sentence: "I was (   ) by someone calling my name.",
    jp: "誰かが私の名前を呼ぶ声に気をそらされた。",
    jpBlank: "誰かが私の名前を呼ぶ声に(   )。",
    jpAnswer: "気をそらされた"
  },
  {
    wordNo: 1950,
    word: "distract",
    meaning: "〜の気を紛らす",
    sentence: "(   ) me from my worries",
    jp: "私の悩みを紛らす",
    jpBlank: "私の悩みを(   )",
    jpAnswer: "紛らす"
  },
  {
    wordNo: 1951,
    word: "startled",
    meaning: "〜を驚かせる",
    sentence: "I was (   ) by his voice.",
    jp: "私は彼の声で驚いた。",
    jpBlank: "私は彼の声で(   )。",
    jpAnswer: "驚いた"
  },
  {
    wordNo: 1952,
    word: "thrilled",
    meaning: "〜をぞくぞく［わくわく］させる",
    sentence: "Her performance (   ) me.",
    jp: "彼女の演奏は私をぞくぞくさせた。",
    jpBlank: "彼女の演奏は私を(   )。",
    jpAnswer: "ぞくぞくさせた"
  },
  {
    wordNo: 1952,
    word: "thrill",
    meaning: "スリル",
    sentence: "His birthday surprise gave him a (   ).",
    jp: "誕生日のサプライズに彼はわくわくした。",
    jpBlank: "誕生日のサプライズに彼は(   )。",
    jpAnswer: "わくわくした"
  },
  {
    wordNo: 1953,
    word: "humiliated",
    meaning: "〜に恥をかかせる",
    sentence: "He (   ) me in front of my friends.",
    jp: "彼は友人の前で私に恥をかかせた。",
    jpBlank: "彼は友人の前で私に(   )。",
    jpAnswer: "恥をかかせた"
  },
  {
    wordNo: 1954,
    word: "adores",
    meaning: "〜を熱愛している",
    sentence: "Matt (   ) his grandchildren.",
    jp: "マットは孫を溺愛している。",
    jpBlank: "マットは孫を(   )。",
    jpAnswer: "溺愛している"
  },
  {
    wordNo: 1955,
    word: "utter",
    meaning: "（叫び声など）を発する",
    sentence: "(   ) a cry of shock",
    jp: "びっくりして叫び声を発する",
    jpBlank: "びっくりして叫び声を(   )",
    jpAnswer: "発する"
  },
  {
    wordNo: 1955,
    word: "utter",
    meaning: "まったくの",
    sentence: "in an (   ) panic",
    jp: "まったくのパニック状態で",
    jpBlank: "(   )パニック状態で",
    jpAnswer: "まったくの"
  },
  {
    wordNo: 1956,
    word: "exclaimed",
    meaning: "（驚き，怒りなどで）叫ぶ",
    sentence: "\"Oh my God!\" she (   ).",
    jp: "「なんてことなの！」と彼女は叫んだ。",
    jpBlank: "「なんてことなの！」と彼女は(   )。",
    jpAnswer: "叫んだ"
  },
  {
    wordNo: 1957,
    word: "shed",
    meaning: "（涙など）を流す",
    sentence: "(   ) tears",
    jp: "涙を流す",
    jpBlank: "涙を(   )",
    jpAnswer: "流す"
  },
  {
    wordNo: 1957,
    word: "shed",
    meaning: "（光）を当てる",
    sentence: "(   ) light on the problem",
    jp: "問題を解明する",
    jpBlank: "問題を(   )",
    jpAnswer: "解明する"
  },
  {
    wordNo: 1957,
    word: "shed",
    meaning: "（不要なもの）を取り除く",
    sentence: "(   ) a bad image",
    jp: "悪い印象を払拭する",
    jpBlank: "悪い印象を(   )",
    jpAnswer: "払拭する"
  },
  {
    wordNo: 1957,
    word: "sheds",
    meaning: "（ヘビなどが）（皮）を脱ぐ，（木が葉っぱ）を落とす",
    sentence: "A snake regularly (   ) its skin.",
    jp: "ヘビは定期的に脱皮する。",
    jpBlank: "ヘビは定期的に(   )。",
    jpAnswer: "脱皮する"
  },
  {
    wordNo: 1958,
    word: "resent",
    meaning: "〜に憤慨する",
    sentence: "(   ) my boss's rude behavior",
    jp: "上司の無礼なふるまいに憤慨する",
    jpBlank: "上司の無礼なふるまいに(   )",
    jpAnswer: "憤慨する"
  },
  {
    wordNo: 1959,
    word: "plead",
    meaning: "（with 〜）（〜に）懇願する",
    sentence: "(   ) with him to stay",
    jp: "彼に留まるように懇願する",
    jpBlank: "彼に留まるように(   )",
    jpAnswer: "懇願する"
  },
  {
    wordNo: 1959,
    word: "plead",
    meaning: "〜を申し立てる",
    sentence: "I (   ) not guilty.",
    jp: "無罪を主張します。",
    jpBlank: "無罪を(   )。",
    jpAnswer: "主張します"
  },
  {
    wordNo: 1960,
    word: "yearn",
    meaning: "切望する",
    sentence: "(   ) for freedom",
    jp: "自由を切望する",
    jpBlank: "自由を(   )",
    jpAnswer: "切望する"
  },
  {
    wordNo: 1960,
    word: "yearn",
    meaning: "〜を切望する",
    sentence: "(   ) to be a pilot",
    jp: "パイロットになることを切望する",
    jpBlank: "パイロットになることを(   )",
    jpAnswer: "切望する"
  },
  {
    wordNo: 1961,
    word: "long",
    meaning: "（for 〜）（〜を）切望する",
    sentence: "(   ) for peace",
    jp: "平和を切望する",
    jpBlank: "平和を(   )",
    jpAnswer: "切望する"
  },
  {
    wordNo: 1962,
    word: "immersed",
    meaning: "（A in B）（BにA）を没頭させる",
    sentence: "be (   ) in English",
    jp: "英語に没頭させられる",
    jpBlank: "英語に(   )",
    jpAnswer: "没頭させられる"
  },
  {
    wordNo: 1963,
    word: "bewildered",
    meaning: "（通例，受け身）〜を当惑させる",
    sentence: "I was (   ) by endless paperwork.",
    jp: "終わりのない事務処理に当惑した。",
    jpBlank: "終わりのない事務処理に(   )。",
    jpAnswer: "当惑した"
  },
  {
    wordNo: 1964,
    word: "despise",
    meaning: "〜を軽蔑する",
    sentence: "(   ) the neighbors because they are always gossiping",
    jp: "うわさ話ばかりしているため、近所の人たちを軽蔑する",
    jpBlank: "うわさ話ばかりしているため、近所の人たちを(   )",
    jpAnswer: "軽蔑する"
  },
  {
    wordNo: 1965,
    word: "willing",
    meaning: "（be 〜 to do）嫌がらずに〜する",
    sentence: "He was (   ) to help me.",
    jp: "彼は嫌がらずに私を助けてくれた。",
    jpBlank: "彼は(   )私を助けてくれた。",
    jpAnswer: "嫌がらずに"
  },
  {
    wordNo: 1966,
    word: "furious",
    meaning: "激怒した",
    sentence: "I was (   ) with him for leaving the baby alone in the car.",
    jp: "彼が赤ちゃんを車の中に放置したことに対して激怒した。",
    jpBlank: "彼が赤ちゃんを車の中に放置したことに対して(   )。",
    jpAnswer: "激怒した"
  },
  {
    wordNo: 1967,
    word: "intimate",
    meaning: "親密な",
    sentence: "an (   ) conversation",
    jp: "親密な会話",
    jpBlank: "(   )会話",
    jpAnswer: "親密な"
  },
  {
    wordNo: 1967,
    word: "intimate",
    meaning: "（知識などが）深い",
    sentence: "his (   ) knowledge of Japan",
    jp: "彼の日本に関する深い知識",
    jpBlank: "彼の日本に関する(   )知識",
    jpAnswer: "深い"
  },
  {
    wordNo: 1968,
    word: "aesthetic",
    meaning: "美的な",
    sentence: "from an (   ) point of view",
    jp: "美的な観点から",
    jpBlank: "(   )観点から",
    jpAnswer: "美的な"
  },
  {
    wordNo: 1968,
    word: "aesthetic",
    meaning: "審美眼がある",
    sentence: "develop an (   ) sense",
    jp: "美的な感覚を磨く",
    jpBlank: "(   )感覚を磨く",
    jpAnswer: "美的な"
  },
  {
    wordNo: 1969,
    word: "conscience",
    meaning: "良心",
    sentence: "follow my (   )",
    jp: "良心に従う",
    jpBlank: "(   )に従う",
    jpAnswer: "良心"
  },
  {
    wordNo: 1970,
    word: "mercy",
    meaning: "慈悲，情け",
    sentence: "beg for (   )",
    jp: "慈悲を乞う",
    jpBlank: "(   )を乞う",
    jpAnswer: "慈悲"
  },
  {
    wordNo: 1970,
    word: "mercy",
    meaning: "幸運",
    sentence: "It was a (   ) that we had seat belts.",
    jp: "シートベルトをしていたのは幸いだった。",
    jpBlank: "シートベルトをしていたのは(   )だった。",
    jpAnswer: "幸い"
  },
  {
    wordNo: 1971,
    word: "compassion",
    meaning: "同情，思いやり",
    sentence: "have (   ) for the victims of the crime",
    jp: "その犯罪の犠牲者たちに同情する",
    jpBlank: "その犯罪の犠牲者たちに(   )",
    jpAnswer: "同情する"
  },
  {
    wordNo: 1972,
    word: "impulse",
    meaning: "衝動",
    sentence: "buy a ring on (   )",
    jp: "指輪を衝動的に買う",
    jpBlank: "指輪を(   )買う",
    jpAnswer: "衝動的に"
  },
  {
    wordNo: 1973,
    word: "aspirations",
    meaning: "熱望",
    sentence: "(   ) for peace",
    jp: "平和への望み",
    jpBlank: "平和への(   )",
    jpAnswer: "望み"
  },
  {
    wordNo: 1974,
    word: "grief",
    meaning: "（人の死などに対する）深い悲しみ",
    sentence: "Greg is in deep (   ) over her death.",
    jp: "グレッグは彼女の死に対して深い悲しみに暮れている。",
    jpBlank: "グレッグは彼女の死に対して深い(   )に暮れている。",
    jpAnswer: "悲しみ"
  },
  {
    wordNo: 1975,
    word: "contempt",
    meaning: "軽蔑",
    sentence: "feel (   ) for people obsessed with designer clothes",
    jp: "ブランドの服に夢中になっている人々を軽蔑している",
    jpBlank: "ブランドの服に夢中になっている人々を(   )",
    jpAnswer: "軽蔑している"
  },
  {
    wordNo: 1976,
    word: "insult",
    meaning: "侮辱",
    sentence: "take her attitude as an (   )",
    jp: "彼女の態度を侮辱と受け取る",
    jpBlank: "彼女の態度を(   )と受け取る",
    jpAnswer: "侮辱"
  },
  {
    wordNo: 1976,
    word: "insulted",
    meaning: "〜を侮辱する",
    sentence: "I felt (   ) when nobody agreed with me.",
    jp: "誰も賛同してくれなかったので侮辱されたと感じた。",
    jpBlank: "誰も賛同してくれなかったので(   )と感じた。",
    jpAnswer: "侮辱された"
  },
  {
    wordNo: 1977,
    word: "nuisance",
    meaning: "迷惑（になるもの）",
    sentence: "a real (   )",
    jp: "本当に迷惑なもの",
    jpBlank: "本当に(   )",
    jpAnswer: "迷惑なもの"
  },
  {
    wordNo: 1978,
    word: "surge",
    meaning: "（感情などの）高まり",
    sentence: "feel a (   ) of anger",
    jp: "怒りの高まりを感じる",
    jpBlank: "怒りの(   )を感じる",
    jpAnswer: "高まり"
  },
  {
    wordNo: 1978,
    word: "surge",
    meaning: "（数字など）急増",
    sentence: "a (   ) in blood sugar",
    jp: "血糖値の急増",
    jpBlank: "血糖値の(   )",
    jpAnswer: "急増"
  },
  {
    wordNo: 1979,
    word: "incentive",
    meaning: "励み",
    sentence: "an (   ) to work hard",
    jp: "一生懸命働く励み",
    jpBlank: "一生懸命働く(   )",
    jpAnswer: "励み"
  },
  {
    wordNo: 1980,
    word: "outcome",
    meaning: "結果",
    sentence: "predict the (   ) of this election",
    jp: "この選挙の結果を予想する",
    jpBlank: "この選挙の(   )を予想する",
    jpAnswer: "結果"
  },
  {
    wordNo: 1981,
    word: "factor",
    meaning: "要因",
    sentence: "a key (   ) in his success",
    jp: "彼の成功のかぎとなる要因",
    jpBlank: "彼の成功のかぎとなる(   )",
    jpAnswer: "要因"
  },
  {
    wordNo: 1982,
    word: "liable",
    meaning: "（to do）〜しがちだ",
    sentence: "Meg is (   ) to make mistakes.",
    jp: "メグはミスをしやすい。",
    jpBlank: "メグはミスを(   )。",
    jpAnswer: "しやすい"
  },
  {
    wordNo: 1982,
    word: "liable",
    meaning: "（to 〜）（病気などに）かかりやすい",
    sentence: "be (   ) to injury",
    jp: "けがをしやすい",
    jpBlank: "けがを(   )",
    jpAnswer: "しやすい"
  },
  {
    wordNo: 1982,
    word: "liable",
    meaning: "（for 〜）（〜に対して）（法的に）責任がある",
    sentence: "be (   ) for the accident",
    jp: "その事故の責任を負う",
    jpBlank: "その事故の(   )",
    jpAnswer: "責任を負う"
  },
  {
    wordNo: 1983,
    word: "thorough",
    meaning: "完全な，徹底的な",
    sentence: "do a (   ) cleaning of our house",
    jp: "我が家の徹底的な掃除をする",
    jpBlank: "我が家の(   )掃除をする",
    jpAnswer: "徹底的な"
  },
  {
    wordNo: 1984,
    word: "adequate",
    meaning: "十分な，適切な",
    sentence: "His salary is (   ) to support his family.",
    jp: "彼の給料は家族を養うには十分だ。",
    jpBlank: "彼の給料は家族を養うには(   )。",
    jpAnswer: "十分だ"
  },
  {
    wordNo: 1985,
    word: "overall",
    meaning: "全体的な，全面的な",
    sentence: "an (   ) estimate",
    jp: "全体的な見積もり",
    jpBlank: "(   )見積もり",
    jpAnswer: "全体的な"
  },
  {
    wordNo: 1985,
    word: "Overall",
    meaning: "全体的に，全面的に",
    sentence: "(   ), prices are still high.",
    jp: "全体的に見て、物価はまだ高い。",
    jpBlank: "(   )、物価はまだ高い。",
    jpAnswer: "全体的に見て"
  },
  {
    wordNo: 1986,
    word: "ultimate",
    meaning: "究極の，最終の",
    sentence: "our (   ) goal",
    jp: "私たちの最終的な目標",
    jpBlank: "私たちの(   )目標",
    jpAnswer: "最終的な"
  },
  {
    wordNo: 1987,
    word: "genuine",
    meaning: "（感情が）心からの",
    sentence: "a (   ) respect for Edison",
    jp: "エジソンに対する心からの敬意",
    jpBlank: "エジソンに対する(   )敬意",
    jpAnswer: "心からの"
  },
  {
    wordNo: 1987,
    word: "genuine",
    meaning: "（絵画などが）本物の",
    sentence: "a (   ) Picasso",
    jp: "本物のピカソの作品",
    jpBlank: "(   )ピカソの作品",
    jpAnswer: "本物の"
  },
  {
    wordNo: 1988,
    word: "slight",
    meaning: "わずかな",
    sentence: "have a (   ) fever",
    jp: "微熱というわずかな熱がある",
    jpBlank: "微熱という(   )熱がある",
    jpAnswer: "わずかな"
  },
  {
    wordNo: 1989,
    word: "radical",
    meaning: "根本的な，抜本的な",
    sentence: "the need for (   ) reform",
    jp: "抜本的な改革の必要性",
    jpBlank: "(   )改革の必要性",
    jpAnswer: "抜本的な"
  },
  {
    wordNo: 1989,
    word: "radical",
    meaning: "過激な",
    sentence: "a (   ) magazine",
    jp: "過激な雑誌",
    jpBlank: "(   )雑誌",
    jpAnswer: "過激な"
  },
  {
    wordNo: 1990,
    word: "trivial",
    meaning: "ささいな",
    sentence: "Don't worry about such a (   ) matter.",
    jp: "そんなささいなことで悩むな。",
    jpBlank: "そんな(   )ことで悩むな。",
    jpAnswer: "ささいな"
  },
  {
    wordNo: 1991,
    word: "potent",
    meaning: "強力な",
    sentence: "a (   ) weapon for attracting customers",
    jp: "客を引き寄せる強力な武器",
    jpBlank: "客を引き寄せる(   )武器",
    jpAnswer: "強力な"
  },
  {
    wordNo: 1992,
    word: "likewise",
    meaning: "同様に，同じように",
    sentence: "I loved her, and she loved me (   ).",
    jp: "私は彼女を愛していたし、同様に彼女も私を愛していた。",
    jpBlank: "私は彼女を愛していたし、(   )彼女も私を愛していた。",
    jpAnswer: "同様に"
  },
  {
    wordNo: 1993,
    word: "virtually",
    meaning: "事実上，ほとんど",
    sentence: "That is (   ) impossible.",
    jp: "それは事実上不可能だ。",
    jpBlank: "それは(   )不可能だ。",
    jpAnswer: "事実上"
  },
  {
    wordNo: 1994,
    word: "abruptly",
    meaning: "不意に，突然",
    sentence: "The car in front stopped (   ).",
    jp: "前の車が不意に止まった。",
    jpBlank: "前の車が(   )止まった。",
    jpAnswer: "不意に"
  },
  {
    wordNo: 1995,
    word: "deliberately",
    meaning: "故意に",
    sentence: "leave the letter on the desk (   )",
    jp: "手紙を故意に机の上に置く",
    jpBlank: "手紙を(   )机の上に置く",
    jpAnswer: "故意に"
  },
  {
    wordNo: 1995,
    word: "deliberately",
    meaning: "慎重に",
    sentence: "speak slowly and (   )",
    jp: "ゆっくりと慎重に話す",
    jpBlank: "ゆっくりと(   )話す",
    jpAnswer: "慎重に"
  },
  {
    wordNo: 1996,
    word: "exclusively",
    meaning: "もっぱら，〜専用で",
    sentence: "This room is (   ) for our staff.",
    jp: "この部屋は従業員専用です。",
    jpBlank: "この部屋は従業員(   )です。",
    jpAnswer: "専用"
  },
  {
    wordNo: 1997,
    word: "hence",
    meaning: "だから，それゆえに",
    sentence: "The roads were icy; (   ) driving was not safe.",
    jp: "道路が凍っていた。それゆえ、車の運転は危険だった。",
    jpBlank: "道路が凍っていた。(   )、車の運転は危険だった。",
    jpAnswer: "それゆえ"
  },
  {
    wordNo: 1998,
    word: "namely",
    meaning: "すなわち",
    sentence: "two basic problems, (   ), time and money",
    jp: "2つの基本的な問題、すなわち時間とお金",
    jpBlank: "2つの基本的な問題、(   )時間とお金",
    jpAnswer: "すなわち"
  },
  {
    wordNo: 1999,
    word: "allegedly",
    meaning: "（本当かどうかはわからないが）伝えられるところによると",
    sentence: "They were (   ) involved in the murder.",
    jp: "彼らはその殺人事件に関与したと伝えられている。",
    jpBlank: "彼らはその殺人事件に関与したと(   )。",
    jpAnswer: "伝えられている"
  },
  {
    wordNo: 2000,
    word: "whereas",
    meaning: "〜だが一方",
    sentence: "Tom is quiet, (   ) his brother is rather talkative.",
    jp: "トムは無口だが、一方、彼の弟はかなりおしゃべりだ。",
    jpBlank: "トムは無口だが、(   )、彼の弟はかなりおしゃべりだ。",
    jpAnswer: "一方"
  }
],
2001: [
  {
    wordNo: 2001,
    word: "roam",
    meaning: "歩き回る",
    sentence: "Wild animals (   ) freely here.",
    jp: "野生動物がここでは自由に歩き回る。",
    jpBlank: "野生動物がここでは自由に(   )。",
    jpAnswer: "歩き回る"
  },
  {
    wordNo: 2002,
    word: "stroll",
    meaning: "散策する",
    sentence: "We (   ) along the river.",
    jp: "私たちは川沿いを散策する。",
    jpBlank: "私たちは川沿いを(   )。",
    jpAnswer: "散策する"
  },
  {
    wordNo: 2003,
    word: "circulates",
    meaning: "循環する",
    sentence: "Blood (   ) through the body.",
    jp: "血液は体内を循環する。",
    jpBlank: "血液は体内を(   )。",
    jpAnswer: "循環する"
  },
  {
    wordNo: 2003,
    word: "circulates",
    meaning: "〜を循環させる",
    sentence: "The pump (   ) hot water.",
    jp: "そのポンプは温水を循環させる。",
    jpBlank: "そのポンプは温水を(   )。",
    jpAnswer: "循環させる"
  },
  {
    wordNo: 2004,
    word: "wane",
    meaning: "（力・程度・色などが）衰える，（月が）欠ける",
    sentence: "His popularity began to (   ).",
    jp: "彼の人気は衰え始めた。",
    jpBlank: "彼の人気は(   )始めた。",
    jpAnswer: "衰え"
  },
  {
    wordNo: 2005,
    word: "deteriorate",
    meaning: "悪化する",
    sentence: "Water quality continues to (   ).",
    jp: "水質は悪化し続けている。",
    jpBlank: "水質は(   )続けている。",
    jpAnswer: "悪化し"
  },
  {
    wordNo: 2006,
    word: "plunged",
    meaning: "（into 〜）（〜に）突っ込む",
    sentence: "The car (   ) into the river.",
    jp: "車が川に突っ込んだ。",
    jpBlank: "車が川に(   )。",
    jpAnswer: "突っ込んだ"
  },
  {
    wordNo: 2006,
    word: "plunged",
    meaning: "（A into B）（A）を（Bに）突っ込む",
    sentence: "She (   ) her hand into the water.",
    jp: "彼女は水に手を突っ込んだ。",
    jpBlank: "彼女は水に手を(   )。",
    jpAnswer: "突っ込んだ"
  },
  {
    wordNo: 2007,
    word: "backfired",
    meaning: "裏目に出る",
    sentence: "Our new policy (   ).",
    jp: "私たちの新しい方針は裏目に出た。",
    jpBlank: "私たちの新しい方針は(   )。",
    jpAnswer: "裏目に出た"
  },
  {
    wordNo: 2008,
    word: "cram",
    meaning: "詰め込み勉強をする",
    sentence: "I (   ) for exams.",
    jp: "私は試験のために詰め込み勉強をする。",
    jpBlank: "私は試験のために(   )。",
    jpAnswer: "詰め込み勉強をする"
  },
  {
    wordNo: 2008,
    word: "crammed",
    meaning: "〜を詰め込む",
    sentence: "She (   ) books into her bag.",
    jp: "彼女はかばんに本を詰め込んだ。",
    jpBlank: "彼女はかばんに本を(   )。",
    jpAnswer: "詰め込んだ"
  },
  {
    wordNo: 2009,
    word: "speculate",
    meaning: "推測する",
    sentence: "We can only (   ) about the future.",
    jp: "私たちは未来について推測することしかできない。",
    jpBlank: "私たちは未来について(   )ことしかできない。",
    jpAnswer: "推測する"
  },
  {
    wordNo: 2009,
    word: "speculates",
    meaning: "（株，土地などに）投機をする",
    sentence: "He (   ) in stocks.",
    jp: "彼は株に投機する。",
    jpBlank: "彼は株に(   )。",
    jpAnswer: "投機する"
  },
  {
    wordNo: 2010,
    word: "evaporates",
    meaning: "蒸発する",
    sentence: "Water (   ) when heated.",
    jp: "水は熱せられると蒸発する。",
    jpBlank: "水は熱せられると(   )。",
    jpAnswer: "蒸発する"
  },
  {
    wordNo: 2011,
    word: "vomited",
    meaning: "吐く",
    sentence: "I felt sick and (   ).",
    jp: "私は気分が悪くなって吐いた。",
    jpBlank: "私は気分が悪くなって(   )。",
    jpAnswer: "吐いた"
  },
  {
    wordNo: 2011,
    word: "vomited",
    meaning: "〜を吐く",
    sentence: "He (   ) everything he had eaten.",
    jp: "彼は食べたものをすべて吐いた。",
    jpBlank: "彼は食べたものをすべて(   )。",
    jpAnswer: "吐いた"
  },
  {
    wordNo: 2012,
    word: "frowned",
    meaning: "（at 〜）（〜に）眉をひそめる，（on 〜）（〜に）難色を示す",
    sentence: "She (   ) at his behavior.",
    jp: "彼女は彼の振る舞いに眉をひそめた。",
    jpBlank: "彼女は彼の振る舞いに(   )。",
    jpAnswer: "眉をひそめた"
  },
  {
    wordNo: 2013,
    word: "hatched",
    meaning: "（卵から）かえる，孵化する",
    sentence: "The chicks (   ) this morning.",
    jp: "ひなは今朝かえった。",
    jpBlank: "ひなは今朝(   )。",
    jpAnswer: "かえった"
  },
  {
    wordNo: 2013,
    word: "hatched",
    meaning: "（卵から）〜をかえす",
    sentence: "The hen (   ) the eggs.",
    jp: "雌鶏が卵をかえした。",
    jpBlank: "雌鶏が卵を(   )。",
    jpAnswer: "かえした"
  },
  {
    wordNo: 2013,
    word: "hatched",
    meaning: "（計画など）を企てる",
    sentence: "They (   ) a secret plan.",
    jp: "彼らは秘密の計画を立てた。",
    jpBlank: "彼らは秘密の計画を(   )。",
    jpAnswer: "立てた"
  },
  {
    wordNo: 2014,
    word: "clung",
    meaning: "（to 〜）（〜に）固執する，しがみつく",
    sentence: "The child (   ) to his mother.",
    jp: "子どもは母親にしがみついた。",
    jpBlank: "子どもは母親に(   )。",
    jpAnswer: "しがみついた"
  },
  {
    wordNo: 2015,
    word: "adhere",
    meaning: "（to 〜）（規則，主義，法律などに）忠実に従う",
    sentence: "We (   ) to our principles.",
    jp: "私たちは自分たちの原則に忠実に従う。",
    jpBlank: "私たちは自分たちの原則に(   )。",
    jpAnswer: "忠実に従う"
  },
  {
    wordNo: 2016,
    word: "collaborate",
    meaning: "（to do）共同して働く",
    sentence: "Scientists (   ) to develop a vaccine.",
    jp: "科学者たちはワクチン開発のために共同して働く。",
    jpBlank: "科学者たちはワクチン開発のために(   )。",
    jpAnswer: "共同して働く"
  },
  {
    wordNo: 2017,
    word: "lag",
    meaning: "（behind 〜）（〜に）遅れる",
    sentence: "We (   ) behind other countries.",
    jp: "私たちはほかの国に遅れている。",
    jpBlank: "私たちはほかの国に(   )。",
    jpAnswer: "遅れている"
  },
  {
    wordNo: 2018,
    word: "caters",
    meaning: "（to 〜）（〜の要望などに）応える",
    sentence: "This hotel (   ) for tourists.",
    jp: "このホテルは旅行者の要望に応える。",
    jpBlank: "このホテルは旅行者の(   )。",
    jpAnswer: "要望に応える"
  },
  {
    wordNo: 2018,
    word: "cater",
    meaning: "料理を提供する",
    sentence: "They (   ) a banquet.",
    jp: "彼らは宴会の料理を提供する。",
    jpBlank: "彼らは宴会の(   )。",
    jpAnswer: "料理を提供する"
  },
  {
    wordNo: 2019,
    word: "flushed",
    meaning: "（ほおなどが）紅潮する",
    sentence: "She (   ) with anger.",
    jp: "彼女は怒りで紅潮した。",
    jpBlank: "彼女は怒りで(   )。",
    jpAnswer: "紅潮した"
  },
  {
    wordNo: 2019,
    word: "flush",
    meaning: "〜を水で流す",
    sentence: "Please (   ) the toilet.",
    jp: "トイレの水を流してください。",
    jpBlank: "トイレの(   )ください。",
    jpAnswer: "水を流して"
  },
  {
    wordNo: 2020,
    word: "ascribed",
    meaning: "（A to B）（A）の原因は（Bにある）と主張する",
    sentence: "He (   ) his failure to bad luck.",
    jp: "彼は失敗の原因は不運にあると主張した。",
    jpBlank: "彼は失敗の(   )。",
    jpAnswer: "原因は不運にあると主張した"
  },
  {
    wordNo: 2021,
    word: "endorse",
    meaning: "（計画，候補者など）を支持する",
    sentence: "We (   ) the proposal.",
    jp: "私たちはその提案を支持する。",
    jpBlank: "私たちはその提案を(   )。",
    jpAnswer: "支持する"
  },
  {
    wordNo: 2022,
    word: "disclose",
    meaning: "〜を公表する，暴く",
    sentence: "He refused to (   ) his identity.",
    jp: "彼は正体を明かすことを拒んだ。",
    jpBlank: "彼は正体を(   )ことを拒んだ。",
    jpAnswer: "明かす"
  },
  {
    wordNo: 2023,
    word: "improvised",
    meaning: "〜を即興で作る［歌う，演奏する］",
    sentence: "She (   ) a speech.",
    jp: "彼女はスピーチを即興で作った。",
    jpBlank: "彼女はスピーチを(   )。",
    jpAnswer: "即興で作った"
  },
  {
    wordNo: 2024,
    word: "transplanted",
    meaning: "（花や木，器官など）を移植する",
    sentence: "Doctors (   ) a heart into the boy.",
    jp: "医師たちは少年に心臓を移植した。",
    jpBlank: "医師たちは少年に心臓を(   )。",
    jpAnswer: "移植した"
  },
  {
    wordNo: 2024,
    word: "transplant",
    meaning: "移植",
    sentence: "He received a heart (   ).",
    jp: "彼は心臓移植を受けた。",
    jpBlank: "彼は心臓(   )を受けた。",
    jpAnswer: "移植"
  },
  {
    wordNo: 2025,
    word: "encompasses",
    meaning: "〜を含む",
    sentence: "The course (   ) many disciplines.",
    jp: "その授業は多くの学問分野を含む。",
    jpBlank: "その授業は多くの学問分野を(   )。",
    jpAnswer: "含む"
  },
  {
    wordNo: 2026,
    word: "forged",
    meaning: "（関係など）を築く",
    sentence: "They (   ) a close bond.",
    jp: "彼らは緊密な絆を築いた。",
    jpBlank: "彼らは緊密な絆を(   )。",
    jpAnswer: "築いた"
  },
  {
    wordNo: 2026,
    word: "forged",
    meaning: "〜を偽造する",
    sentence: "He used a (   ) passport.",
    jp: "彼は偽造されたパスポートを使った。",
    jpBlank: "彼は(   )パスポートを使った。",
    jpAnswer: "偽造された"
  },
  {
    wordNo: 2027,
    word: "entangled",
    meaning: "（be/get -ed in [with] 〜）〜に絡まる",
    sentence: "My foot got (   ) in a net.",
    jp: "私の足が網に絡まった。",
    jpBlank: "私の足が網に(   )。",
    jpAnswer: "絡まった"
  },
  {
    wordNo: 2028,
    word: "entails",
    meaning: "（必然的に）〜を伴う",
    sentence: "This job (   ) a lot of traveling.",
    jp: "この仕事は多くの出張を伴う。",
    jpBlank: "この仕事は多くの出張を(   )。",
    jpAnswer: "伴う"
  },
  {
    wordNo: 2029,
    word: "heralded",
    meaning: "〜の先触れをする",
    sentence: "The discovery (   ) a new era.",
    jp: "その発見は新しい時代の先触れとなった。",
    jpBlank: "その発見は新しい時代の(   )。",
    jpAnswer: "先触れとなった"
  },
  {
    wordNo: 2030,
    word: "surpassed",
    meaning: "〜を上回る",
    sentence: "The results (   ) our expectations.",
    jp: "結果は私たちの予想を上回った。",
    jpBlank: "結果は私たちの予想を(   )。",
    jpAnswer: "上回った"
  },
  {
    wordNo: 2031,
    word: "transcends",
    meaning: "（経験・理解などの限界）を超える",
    sentence: "The experience (   ) human understanding.",
    jp: "その経験は人間の理解を超える。",
    jpBlank: "その経験は人間の理解を(   )。",
    jpAnswer: "超える"
  },
  {
    wordNo: 2032,
    word: "flattered",
    meaning: "〜にお世辞を言う",
    sentence: "He (   ) her about her cooking.",
    jp: "彼は彼女の料理についてお世辞を言った。",
    jpBlank: "彼は彼女の料理について(   )。",
    jpAnswer: "お世辞を言った"
  },
  {
    wordNo: 2033,
    word: "enacted",
    meaning: "（法律など）を制定する",
    sentence: "The government (   ) a new law.",
    jp: "政府は新しい法律を制定した。",
    jpBlank: "政府は新しい法律を(   )。",
    jpAnswer: "制定した"
  },
  {
    wordNo: 2034,
    word: "amended",
    meaning: "（憲法・法律など）を修正する",
    sentence: "They (   ) the Constitution.",
    jp: "彼らは憲法を修正した。",
    jpBlank: "彼らは憲法を(   )。",
    jpAnswer: "修正した"
  },
  {
    wordNo: 2035,
    word: "kidnapped",
    meaning: "〜を誘拐する",
    sentence: "The child was (   ).",
    jp: "その子は誘拐された。",
    jpBlank: "その子は(   )。",
    jpAnswer: "誘拐された"
  },
  {
    wordNo: 2036,
    word: "smuggled",
    meaning: "〜を密輸する",
    sentence: "They (   ) goods into the country.",
    jp: "彼らはその国へ品物を密輸した。",
    jpBlank: "彼らはその国へ品物を(   )。",
    jpAnswer: "密輸した"
  },
  {
    wordNo: 2037,
    word: "convicted",
    meaning: "〜に有罪判決を下す",
    sentence: "He was (   ) of theft.",
    jp: "彼は窃盗の有罪判決を受けた。",
    jpBlank: "彼は窃盗の(   )。",
    jpAnswer: "有罪判決を受けた"
  },
  {
    wordNo: 2037,
    word: "convict",
    meaning: "有罪判決を受けた者",
    sentence: "He is a former (   ).",
    jp: "彼は以前有罪判決を受けた人だ。",
    jpBlank: "彼は以前(   )だ。",
    jpAnswer: "有罪判決を受けた人"
  },
  {
    wordNo: 2038,
    word: "hindered",
    meaning: "〜を妨げる",
    sentence: "The crisis (   ) economic growth.",
    jp: "危機は経済成長を妨げた。",
    jpBlank: "危機は経済成長を(   )。",
    jpAnswer: "妨げた"
  },
  {
    wordNo: 2039,
    word: "inflicted",
    meaning: "（A on B）（Bに A（痛み，打撃など））を与える",
    sentence: "The attack (   ) pain on innocent people.",
    jp: "攻撃は無実の人々に苦痛を与えた。",
    jpBlank: "攻撃は無実の人々に苦痛を(   )。",
    jpAnswer: "与えた"
  },
  {
    wordNo: 2040,
    word: "alleviated",
    meaning: "（苦痛・困難など）を軽減する",
    sentence: "The medicine (   ) the pain.",
    jp: "薬は痛みを軽減した。",
    jpBlank: "薬は痛みを(   )。",
    jpAnswer: "軽減した"
  },
  {
    wordNo: 2041,
    word: "eradicate",
    meaning: "〜を根絶する",
    sentence: "We must (   ) the disease.",
    jp: "私たちはその病気を根絶しなければならない。",
    jpBlank: "私たちはその病気を(   )なければならない。",
    jpAnswer: "根絶し"
  },
  {
    wordNo: 2042,
    word: "expelled",
    meaning: "〜を追放する，〜を退学処分にする",
    sentence: "He was (   ) from school.",
    jp: "彼は学校から退学処分にされた。",
    jpBlank: "彼は学校から(   )。",
    jpAnswer: "退学処分にされた"
  },
  {
    wordNo: 2043,
    word: "omit",
    meaning: "〜を省く",
    sentence: "Do not (   ) this paragraph.",
    jp: "この段落を省かないでください。",
    jpBlank: "この段落を(   )ください。",
    jpAnswer: "省かないで"
  },
  {
    wordNo: 2044,
    word: "discarded",
    meaning: "（不要品）を捨てる",
    sentence: "He (   ) an old coat.",
    jp: "彼は古いコートを捨てた。",
    jpBlank: "彼は古いコートを(   )。",
    jpAnswer: "捨てた"
  },
  {
    wordNo: 2045,
    word: "curb",
    meaning: "〜を抑制する",
    sentence: "We must (   ) the spread of the disease.",
    jp: "私たちは病気の広がりを抑制しなければならない。",
    jpBlank: "私たちは病気の広がりを(   )なければならない。",
    jpAnswer: "抑制し"
  },
  {
    wordNo: 2045,
    word: "curb",
    meaning: "縁石",
    sentence: "She stood on the (   ).",
    jp: "彼女は縁石の上に立った。",
    jpBlank: "彼女は(   )の上に立った。",
    jpAnswer: "縁石"
  },
  {
    wordNo: 2046,
    word: "restrained",
    meaning: "〜を抑制する",
    sentence: "He (   ) his anger.",
    jp: "彼は怒りを抑制した。",
    jpBlank: "彼は怒りを(   )。",
    jpAnswer: "抑制した"
  },
  {
    wordNo: 2047,
    word: "inhibits",
    meaning: "〜を抑制する",
    sentence: "This drug (   ) tumor growth.",
    jp: "この薬は腫瘍の成長を抑制する。",
    jpBlank: "この薬は腫瘍の成長を(   )。",
    jpAnswer: "抑制する"
  },
  {
    wordNo: 2048,
    word: "hampered",
    meaning: "（しばしば受身形で）〜を妨げる，邪魔をする",
    sentence: "Fog (   ) our search.",
    jp: "霧が私たちの捜索を妨げた。",
    jpBlank: "霧が私たちの捜索を(   )。",
    jpAnswer: "妨げた"
  },
  {
    wordNo: 2049,
    word: "lured",
    meaning: "〜を誘い込む",
    sentence: "The advertisement (   ) him into a trap.",
    jp: "広告は彼を罠に誘い込んだ。",
    jpBlank: "広告は彼を罠に(   )。",
    jpAnswer: "誘い込んだ"
  },
  {
    wordNo: 2049,
    word: "lure",
    meaning: "魅力，誘惑",
    sentence: "The (   ) of easy money was strong.",
    jp: "楽に得られる金の魅力は強かった。",
    jpBlank: "楽に得られる金の(   )は強かった。",
    jpAnswer: "魅力"
  },
  {
    wordNo: 2050,
    word: "reassured",
    meaning: "〜を安心させる",
    sentence: "She (   ) the anxious child.",
    jp: "彼女は不安な子どもを安心させた。",
    jpBlank: "彼女は不安な子どもを(   )。",
    jpAnswer: "安心させた"
  },
  {
    wordNo: 2051,
    word: "dictated",
    meaning: "〜を書き取らせる",
    sentence: "He (   ) a letter to his secretary.",
    jp: "彼は秘書に手紙を書き取らせた。",
    jpBlank: "彼は秘書に手紙を(   )。",
    jpAnswer: "書き取らせた"
  },
  {
    wordNo: 2051,
    word: "dictate",
    meaning: "〜を命令する，規定する",
    sentence: "The rules (   ) what we can do.",
    jp: "規則が私たちにできることを規定する。",
    jpBlank: "規則が私たちにできることを(   )。",
    jpAnswer: "規定する"
  },
  {
    wordNo: 2052,
    word: "provoked",
    meaning: "（非難など）を引き起こす",
    sentence: "His remarks (   ) protests.",
    jp: "彼の発言は抗議を引き起こした。",
    jpBlank: "彼の発言は抗議を(   )。",
    jpAnswer: "引き起こした"
  },
  {
    wordNo: 2052,
    word: "provoke",
    meaning: "（意図的に）〜を怒らせる",
    sentence: "Do not (   ) him.",
    jp: "彼を怒らせないで。",
    jpBlank: "彼を(   )。",
    jpAnswer: "怒らせないで"
  },
  {
    wordNo: 2053,
    word: "refined",
    meaning: "〜を洗練させる",
    sentence: "She (   ) her writing skills.",
    jp: "彼女は文章を書く技術を洗練させた。",
    jpBlank: "彼女は文章を書く技術を(   )。",
    jpAnswer: "洗練させた"
  },
  {
    wordNo: 2054,
    word: "enlightened",
    meaning: "〜を啓蒙する",
    sentence: "The book (   ) us.",
    jp: "その本は私たちを啓蒙した。",
    jpBlank: "その本は私たちを(   )。",
    jpAnswer: "啓蒙した"
  },
  {
    wordNo: 2055,
    word: "unleashed",
    meaning: "（怒りなど）を爆発させる，〜の束縛を解く",
    sentence: "His words (   ) their anger.",
    jp: "彼の言葉が彼らの怒りを爆発させた。",
    jpBlank: "彼の言葉が彼らの怒りを(   )。",
    jpAnswer: "爆発させた"
  },
  {
    wordNo: 2056,
    word: "prolonged",
    meaning: "（時間・期間・感情など）を長引かせる",
    sentence: "They (   ) their stay.",
    jp: "彼らは滞在を長引かせた。",
    jpBlank: "彼らは滞在を(   )。",
    jpAnswer: "長引かせた"
  },
  {
    wordNo: 2057,
    word: "mitigate",
    meaning: "（苦痛・影響・傷など）〜を緩和する",
    sentence: "We must (   ) the effects of climate change.",
    jp: "私たちは気候変動の影響を緩和しなければならない。",
    jpBlank: "私たちは気候変動の影響を(   )なければならない。",
    jpAnswer: "緩和し"
  },
  {
    wordNo: 2058,
    word: "grind",
    meaning: "（穀物，肉など）を挽く",
    sentence: "They (   ) corn into flour.",
    jp: "彼らはトウモロコシをひいて粉にする。",
    jpBlank: "彼らはトウモロコシを(   )粉にする。",
    jpAnswer: "ひいて"
  },
  {
    wordNo: 2059,
    word: "withstand",
    meaning: "〜に耐える",
    sentence: "The building can (   ) earthquakes.",
    jp: "その建物は地震に耐えられる。",
    jpBlank: "その建物は地震に(   )。",
    jpAnswer: "耐えられる"
  },
  {
    wordNo: 2060,
    word: "exerts",
    meaning: "（力，影響力など）を働かせる",
    sentence: "She (   ) a strong influence on us.",
    jp: "彼女は私たちに強い影響力を働かせる。",
    jpBlank: "彼女は私たちに強い影響力を(   )。",
    jpAnswer: "働かせる"
  },
  {
    wordNo: 2061,
    word: "summoned",
    meaning: "〜を呼ぶ，召喚する，喚問する",
    sentence: "The ambassador was (   ) home.",
    jp: "大使は本国に召喚された。",
    jpBlank: "大使は本国に(   )。",
    jpAnswer: "召喚された"
  },
  {
    wordNo: 2061,
    word: "summoned",
    meaning: "（勇気など）を奮い立たせる",
    sentence: "He (   ) all his courage.",
    jp: "彼は勇気をすべて奮い立たせた。",
    jpBlank: "彼は勇気をすべて(   )。",
    jpAnswer: "奮い立たせた"
  },
  {
    wordNo: 2062,
    word: "thrust",
    meaning: "（刃物で）〜を突き刺す",
    sentence: "He (   ) a fork into the cheese.",
    jp: "彼はチーズにフォークを突き刺した。",
    jpBlank: "彼はチーズにフォークを(   )。",
    jpAnswer: "突き刺した"
  },
  {
    wordNo: 2062,
    word: "thrust",
    meaning: "〜を強く押しつける",
    sentence: "She (   ) the door shut.",
    jp: "彼女はドアを強く押して閉めた。",
    jpBlank: "彼女はドアを(   )閉めた。",
    jpAnswer: "強く押して"
  },
  {
    wordNo: 2063,
    word: "pierced",
    meaning: "〜を突き刺す，〜を突き通す",
    sentence: "She had her ears (   ).",
    jp: "彼女は耳に穴を開けてもらった。",
    jpBlank: "彼女は耳に(   )。",
    jpAnswer: "穴を開けてもらった"
  },
  {
    wordNo: 2064,
    word: "harness",
    meaning: "（自然の力など）を利用する",
    sentence: "We (   ) the power of nature.",
    jp: "私たちは自然の力を利用する。",
    jpBlank: "私たちは自然の力を(   )。",
    jpAnswer: "利用する"
  },
  {
    wordNo: 2065,
    word: "excavated",
    meaning: "〜を発掘する",
    sentence: "They (   ) an ancient town.",
    jp: "彼らは古代の町を発掘した。",
    jpBlank: "彼らは古代の町を(   )。",
    jpAnswer: "発掘した"
  },
  {
    wordNo: 2066,
    word: "evaded",
    meaning: "〜を逃れる",
    sentence: "He (   ) taxes.",
    jp: "彼は税金の支払いを逃れた。",
    jpBlank: "彼は税金の支払いを(   )。",
    jpAnswer: "逃れた"
  },
  {
    wordNo: 2067,
    word: "embodies",
    meaning: "〜を具体化する",
    sentence: "The statue (   ) our ideals.",
    jp: "その像は私たちの理想を具現化する。",
    jpBlank: "その像は私たちの理想を(   )。",
    jpAnswer: "具現化する"
  },
  {
    wordNo: 2068,
    word: "assimilated",
    meaning: "（食物，考えなど）を吸収する",
    sentence: "She (   ) new ideas.",
    jp: "彼女は新しい考えを吸収した。",
    jpBlank: "彼女は新しい考えを(   )。",
    jpAnswer: "吸収した"
  },
  {
    wordNo: 2068,
    word: "assimilated",
    meaning: "（言語，民族など）を同化する",
    sentence: "They were (   ) into society.",
    jp: "彼らは社会に同化した。",
    jpBlank: "彼らは社会に(   )。",
    jpAnswer: "同化した"
  },
  {
    wordNo: 2069,
    word: "discern",
    meaning: "〜を見分ける",
    sentence: "He could (   ) a slight difference.",
    jp: "彼はわずかな違いを見分けることができた。",
    jpBlank: "彼はわずかな違いを(   )ことができた。",
    jpAnswer: "見分ける"
  },
  {
    wordNo: 2070,
    word: "scrutinized",
    meaning: "〜を詳細に調べる，精査する",
    sentence: "We (   ) the document.",
    jp: "私たちは文書を詳細に調べた。",
    jpBlank: "私たちは文書を(   )。",
    jpAnswer: "詳細に調べた"
  },
  {
    wordNo: 2071,
    word: "streamlined",
    meaning: "（作業・組織など）〜を合理化する",
    sentence: "They (   ) the production process.",
    jp: "彼らは製造過程を合理化した。",
    jpBlank: "彼らは製造過程を(   )。",
    jpAnswer: "合理化した"
  },
  {
    wordNo: 2072,
    word: "mentor",
    meaning: "（会社，大学などでの）指導者",
    sentence: "My (   ) gave me advice.",
    jp: "私の指導者が助言をくれた。",
    jpBlank: "私の(   )が助言をくれた。",
    jpAnswer: "指導者"
  },
  {
    wordNo: 2072,
    word: "mentors",
    meaning: "〜を指導する",
    sentence: "She (   ) young researchers.",
    jp: "彼女は若い研究者を指導する。",
    jpBlank: "彼女は若い研究者を(   )。",
    jpAnswer: "指導する"
  },
  {
    wordNo: 2073,
    word: "contemplates",
    meaning: "〜を熟考する",
    sentence: "She (   ) marrying him.",
    jp: "彼女は彼との結婚を熟考している。",
    jpBlank: "彼女は彼との結婚を(   )。",
    jpAnswer: "熟考している"
  },
  {
    wordNo: 2074,
    word: "conjecture",
    meaning: "〜を推測する",
    sentence: "We (   ) that he will win.",
    jp: "私たちは彼が勝つと推測する。",
    jpBlank: "私たちは彼が勝つと(   )。",
    jpAnswer: "推測する"
  },
  {
    wordNo: 2075,
    word: "presume",
    meaning: "（人が主語）〜と推定する",
    sentence: "I (   ) that he is honest.",
    jp: "私は彼が正直だと推定する。",
    jpBlank: "私は彼が正直だと(   )。",
    jpAnswer: "推定する"
  },
  {
    wordNo: 2075,
    word: "presumes",
    meaning: "（計画などが主語）〜を前提とする",
    sentence: "This course (   ) some knowledge of Latin.",
    jp: "この授業はラテン語の知識をある程度前提とする。",
    jpBlank: "この授業はラテン語の知識をある程度(   )。",
    jpAnswer: "前提とする"
  },
  {
    wordNo: 2076,
    word: "gauge",
    meaning: "〜を（慎重に）判断する，評価する",
    sentence: "Do not (   ) others by your own standards.",
    jp: "自分の基準で他人を評価しないで。",
    jpBlank: "自分の基準で他人を(   )。",
    jpAnswer: "評価しないで"
  },
  {
    wordNo: 2077,
    word: "verify",
    meaning: "（事実かどうか）を確かめる，検証する",
    sentence: "We must (   ) the results.",
    jp: "私たちは結果を確かめなければならない。",
    jpBlank: "私たちは結果を(   )なければならない。",
    jpAnswer: "確かめ"
  },
  {
    wordNo: 2078,
    word: "pledged",
    meaning: "〜を誓う",
    sentence: "He (   ) to curb inflation.",
    jp: "彼はインフレを抑えると誓った。",
    jpBlank: "彼はインフレを抑えると(   )。",
    jpAnswer: "誓った"
  },
  {
    wordNo: 2079,
    word: "dismayed",
    meaning: "〜を狼狽させる",
    sentence: "The news (   ) her.",
    jp: "その知らせは彼女を狼狽させた。",
    jpBlank: "その知らせは彼女を(   )。",
    jpAnswer: "狼狽させた"
  },
  {
    wordNo: 2080,
    word: "lamented",
    meaning: "〜を深く悲しむ，嘆く",
    sentence: "They (   ) the leader's death.",
    jp: "彼らは指導者の死を深く悲しんだ。",
    jpBlank: "彼らは指導者の死を(   )。",
    jpAnswer: "深く悲しんだ"
  },
  {
    wordNo: 2081,
    word: "perplexed",
    meaning: "〜を困惑させる",
    sentence: "The question (   ) me.",
    jp: "その質問は私を困惑させた。",
    jpBlank: "その質問は私を(   )。",
    jpAnswer: "困惑させた"
  },
  {
    wordNo: 2082,
    word: "disgusted",
    meaning: "〜に嫌悪を抱かせる",
    sentence: "The smell (   ) me.",
    jp: "その臭いは私に嫌悪を抱かせた。",
    jpBlank: "その臭いは私に(   )。",
    jpAnswer: "嫌悪を抱かせた"
  },
  {
    wordNo: 2082,
    word: "disgust",
    meaning: "嫌悪",
    sentence: "She felt (   ).",
    jp: "彼女は嫌悪を感じた。",
    jpBlank: "彼女は(   )を感じた。",
    jpAnswer: "嫌悪"
  },
  {
    wordNo: 2083,
    word: "evoked",
    meaning: "〜を呼び起こす",
    sentence: "The song (   ) childhood memories.",
    jp: "その歌は子どものころの記憶を呼び起こした。",
    jpBlank: "その歌は子どものころの記憶を(   )。",
    jpAnswer: "呼び起こした"
  },
  {
    wordNo: 2084,
    word: "harbored",
    meaning: "（悪意・疑いなど）を心に抱く",
    sentence: "He (   ) resentment against them.",
    jp: "彼は彼らへの恨みを心に抱いていた。",
    jpBlank: "彼は彼らへの恨みを(   )。",
    jpAnswer: "心に抱いていた"
  },
  {
    wordNo: 2084,
    word: "harbor",
    meaning: "（菌など）を住まわせる",
    sentence: "This towel may (   ) germs.",
    jp: "このタオルには細菌が住みついているかもしれない。",
    jpBlank: "このタオルには細菌が(   )かもしれない。",
    jpAnswer: "住みついている"
  },
  {
    wordNo: 2085,
    word: "friction",
    meaning: "摩擦",
    sentence: "There is trade (   ) between the two countries.",
    jp: "両国間には貿易摩擦がある。",
    jpBlank: "両国間には貿易(   )がある。",
    jpAnswer: "摩擦"
  },
  {
    wordNo: 2086,
    word: "mutation",
    meaning: "突然変異",
    sentence: "The disease is caused by a genetic (   ).",
    jp: "その病気は遺伝子の突然変異によって起こる。",
    jpBlank: "その病気は遺伝子の(   )によって起こる。",
    jpAnswer: "突然変異"
  },
  {
    wordNo: 2087,
    word: "heredity",
    meaning: "遺伝",
    sentence: "We studied Mendel's laws of (   ).",
    jp: "私たちはメンデルの遺伝の法則を学んだ。",
    jpBlank: "私たちはメンデルの(   )の法則を学んだ。",
    jpAnswer: "遺伝"
  },
  {
    wordNo: 2088,
    word: "synthesis",
    meaning: "合成，統合",
    sentence: "The process involves the (   ) of proteins.",
    jp: "その過程にはタンパク質の合成が関わる。",
    jpBlank: "その過程にはタンパク質の(   )が関わる。",
    jpAnswer: "合成"
  },
  {
    wordNo: 2089,
    word: "veterinarian",
    meaning: "獣医",
    sentence: "A (   ) examined the dog.",
    jp: "獣医が犬を診察した。",
    jpBlank: "(   )が犬を診察した。",
    jpAnswer: "獣医"
  },
  {
    wordNo: 2090,
    word: "epidemic",
    meaning: "（大）流行",
    sentence: "An (   ) spread through the town.",
    jp: "流行病が町中に広がった。",
    jpBlank: "(   )が町中に広がった。",
    jpAnswer: "流行病"
  },
  {
    wordNo: 2091,
    word: "obesity",
    meaning: "（病的な）肥満",
    sentence: "Exercise helps prevent (   ).",
    jp: "運動は肥満の予防に役立つ。",
    jpBlank: "運動は(   )の予防に役立つ。",
    jpAnswer: "肥満"
  },
  {
    wordNo: 2092,
    word: "neuron",
    meaning: "ニューロン，神経単位",
    sentence: "A (   ) transmits signals.",
    jp: "神経単位が信号を伝える。",
    jpBlank: "(   )が信号を伝える。",
    jpAnswer: "神経単位"
  },
  {
    wordNo: 2093,
    word: "dementia",
    meaning: "認知症",
    sentence: "She cares for patients with (   ).",
    jp: "彼女は認知症の患者を世話している。",
    jpBlank: "彼女は(   )の患者を世話している。",
    jpAnswer: "認知症"
  },
  {
    wordNo: 2094,
    word: "diabetes",
    meaning: "糖尿病",
    sentence: "He suffers from (   ).",
    jp: "彼は糖尿病を患っている。",
    jpBlank: "彼は(   )を患っている。",
    jpAnswer: "糖尿病"
  },
  {
    wordNo: 2095,
    word: "placebo",
    meaning: "偽薬，プラシーボ",
    sentence: "Some patients received a (   ).",
    jp: "一部の患者は偽薬を投与された。",
    jpBlank: "一部の患者は(   )を投与された。",
    jpAnswer: "偽薬"
  },
  {
    wordNo: 2096,
    word: "malnutrition",
    meaning: "栄養失調",
    sentence: "The children suffered from (   ).",
    jp: "子どもたちは栄養失調に苦しんだ。",
    jpBlank: "子どもたちは(   )に苦しんだ。",
    jpAnswer: "栄養失調"
  },
  {
    wordNo: 2097,
    word: "dehydration",
    meaning: "脱水（症状）",
    sentence: "Drink water to avoid (   ).",
    jp: "脱水を避けるために水を飲みなさい。",
    jpBlank: "(   )を避けるために水を飲みなさい。",
    jpAnswer: "脱水"
  },
  {
    wordNo: 2098,
    word: "abortion",
    meaning: "（妊娠）中絶（手術）",
    sentence: "They debated the issue of (   ).",
    jp: "彼らは人工妊娠中絶の問題について議論した。",
    jpBlank: "彼らは(   )の問題について議論した。",
    jpAnswer: "人工妊娠中絶"
  },
  {
    wordNo: 2099,
    word: "antibiotic",
    meaning: "（通例 -s）抗生物質",
    sentence: "The doctor prescribed an (   ).",
    jp: "医師は抗生物質を処方した。",
    jpBlank: "医師は(   )を処方した。",
    jpAnswer: "抗生物質"
  },
  {
    wordNo: 2100,
    word: "psychiatry",
    meaning: "精神科，精神医学",
    sentence: "She specializes in (   ).",
    jp: "彼女は精神医学を専門としている。",
    jpBlank: "彼女は(   )を専門としている。",
    jpAnswer: "精神医学"
  }
],
2101: [
  {
    wordNo: 2101,
    word: "cardiologist",
    meaning: "心臓専門医",
    sentence: "He consulted a (   ).",
    jp: "彼は心臓専門医に相談した。",
    jpBlank: "彼は(   )に相談した。",
    jpAnswer: "心臓専門医"
  },
  {
    wordNo: 2102,
    word: "kidneys",
    meaning: "腎臓",
    sentence: "The (   ) filter the blood.",
    jp: "腎臓は血液をろ過する。",
    jpBlank: "(   )は血液をろ過する。",
    jpAnswer: "腎臓"
  },
  {
    wordNo: 2103,
    word: "posture",
    meaning: "姿勢",
    sentence: "Try to maintain good (   ).",
    jp: "よい姿勢を保つようにしなさい。",
    jpBlank: "よい(   )を保つようにしなさい。",
    jpAnswer: "姿勢"
  },
  {
    wordNo: 2104,
    word: "metabolism",
    meaning: "（新陳）代謝，代謝作用",
    sentence: "Exercise can raise your (   ).",
    jp: "運動は新陳代謝を高めることがある。",
    jpBlank: "運動は(   )を高めることがある。",
    jpAnswer: "新陳代謝"
  },
  {
    wordNo: 2105,
    word: "famine",
    meaning: "飢饉",
    sentence: "The country suffered from (   ).",
    jp: "その国は飢饉に苦しんだ。",
    jpBlank: "その国は(   )に苦しんだ。",
    jpAnswer: "飢饉"
  },
  {
    wordNo: 2106,
    word: "riot",
    meaning: "暴動",
    sentence: "A (   ) broke out in the city.",
    jp: "都市で暴動が起きた。",
    jpBlank: "都市で(   )が起きた。",
    jpAnswer: "暴動"
  },
  {
    wordNo: 2107,
    word: "asylum",
    meaning: "亡命",
    sentence: "They sought (   ) in a neighboring country.",
    jp: "彼らは隣国に亡命を求めた。",
    jpBlank: "彼らは隣国に(   )を求めた。",
    jpAnswer: "亡命"
  },
  {
    wordNo: 2108,
    word: "workforce",
    meaning: "労働人口，総労働力",
    sentence: "The company reduced its (   ).",
    jp: "その会社は労働力を削減した。",
    jpBlank: "その会社は(   )を削減した。",
    jpAnswer: "労働力"
  },
  {
    wordNo: 2109,
    word: "prefecture",
    meaning: "県，府",
    sentence: "He lives in a northern (   ).",
    jp: "彼は北部の県に住んでいる。",
    jpBlank: "彼は北部の(   )に住んでいる。",
    jpAnswer: "県"
  },
  {
    wordNo: 2110,
    word: "hierarchy",
    meaning: "階層構造",
    sentence: "The organization has a strict (   ).",
    jp: "その組織には厳格な階層構造がある。",
    jpBlank: "その組織には厳格な(   )がある。",
    jpAnswer: "階層構造"
  },
  {
    wordNo: 2111,
    word: "autonomy",
    meaning: "自治（権），自主性",
    sentence: "The region demanded greater (   ).",
    jp: "その地域はさらに大きな自治権を求めた。",
    jpBlank: "その地域はさらに大きな(   )を求めた。",
    jpAnswer: "自治権"
  },
  {
    wordNo: 2112,
    word: "delegation",
    meaning: "代表団，使節団",
    sentence: "A (   ) visited the country.",
    jp: "代表団がその国を訪れた。",
    jpBlank: "(   )がその国を訪れた。",
    jpAnswer: "代表団"
  },
  {
    wordNo: 2113,
    word: "Congress",
    meaning: "（米国などの）議会，会議",
    sentence: "The bill passed through (   ).",
    jp: "法案は議会を通過した。",
    jpBlank: "法案は(   )を通過した。",
    jpAnswer: "議会"
  },
  {
    wordNo: 2114,
    word: "census",
    meaning: "国勢［公的］調査",
    sentence: "A (   ) is taken every ten years.",
    jp: "10年ごとに国勢調査が行われる。",
    jpBlank: "10年ごとに(   )が行われる。",
    jpAnswer: "国勢調査"
  },
  {
    wordNo: 2115,
    word: "monarch",
    meaning: "君主",
    sentence: "The country is ruled by a (   ).",
    jp: "その国は君主によって統治されている。",
    jpBlank: "その国は(   )によって統治されている。",
    jpAnswer: "君主"
  },
  {
    wordNo: 2116,
    word: "monopoly",
    meaning: "独占（権，品），独占企業",
    sentence: "The company has a (   ) on the market.",
    jp: "その会社は市場を独占している。",
    jpBlank: "その会社は市場を(   )している。",
    jpAnswer: "独占"
  },
  {
    wordNo: 2117,
    word: "surplus",
    meaning: "（会計・財政）剰余金，黒字",
    sentence: "The company reported a (   ).",
    jp: "その会社は黒字を報告した。",
    jpBlank: "その会社は(   )を報告した。",
    jpAnswer: "黒字"
  },
  {
    wordNo: 2117,
    word: "surplus",
    meaning: "余剰",
    sentence: "We sold the (   ) goods.",
    jp: "私たちは余剰の商品を売った。",
    jpBlank: "私たちは(   )の商品を売った。",
    jpAnswer: "余剰"
  },
  {
    wordNo: 2118,
    word: "expertise",
    meaning: "専門的知識，専門的技術",
    sentence: "She has (   ) in this field.",
    jp: "彼女はこの分野の専門的知識を持っている。",
    jpBlank: "彼女はこの分野の(   )を持っている。",
    jpAnswer: "専門的知識"
  },
  {
    wordNo: 2119,
    word: "quota",
    meaning: "ノルマ，割り当て",
    sentence: "We met our monthly (   ).",
    jp: "私たちは月間の割り当てを達成した。",
    jpBlank: "私たちは月間の(   )を達成した。",
    jpAnswer: "割り当て"
  },
  {
    wordNo: 2120,
    word: "subordinate",
    meaning: "部下",
    sentence: "He is my (   ).",
    jp: "彼は私の部下だ。",
    jpBlank: "彼は私の(   )だ。",
    jpAnswer: "部下"
  },
  {
    wordNo: 2120,
    word: "subordinate",
    meaning: "下位の",
    sentence: "Their needs are (   ) to ours.",
    jp: "彼らの要求は私たちの要求より下位のものだ。",
    jpBlank: "彼らの要求は私たちの要求より(   )ものだ。",
    jpAnswer: "下位の"
  },
  {
    wordNo: 2121,
    word: "warehouse",
    meaning: "倉庫，（英）問屋",
    sentence: "The goods are stored in a (   ).",
    jp: "商品は倉庫に保管されている。",
    jpBlank: "商品は(   )に保管されている。",
    jpAnswer: "倉庫"
  },
  {
    wordNo: 2122,
    word: "peasants",
    meaning: "（個々の）小作農",
    sentence: "The land was cultivated by (   ).",
    jp: "土地は小作農によって耕作されていた。",
    jpBlank: "土地は(   )によって耕作されていた。",
    jpAnswer: "小作農"
  },
  {
    wordNo: 2123,
    word: "correlation",
    meaning: "相関（関係）",
    sentence: "There is a (   ) between the two factors.",
    jp: "2つの要因の間には相関関係がある。",
    jpBlank: "2つの要因の間には(   )がある。",
    jpAnswer: "相関関係"
  },
  {
    wordNo: 2124,
    word: "asymmetry",
    meaning: "非対称，不釣り合い",
    sentence: "The design is characterized by (   ).",
    jp: "そのデザインは非対称を特徴としている。",
    jpBlank: "そのデザインは(   )を特徴としている。",
    jpAnswer: "非対称"
  },
  {
    wordNo: 2125,
    word: "disparity",
    meaning: "相違，不均衡",
    sentence: "We must reduce the (   ) between rich and poor.",
    jp: "私たちは貧富の格差を減らさなければならない。",
    jpBlank: "私たちは貧富の(   )を減らさなければならない。",
    jpAnswer: "格差"
  },
  {
    wordNo: 2126,
    word: "divergence",
    meaning: "乖離，相違，（数学）発散",
    sentence: "There is a (   ) between ideal and reality.",
    jp: "理想と現実の間には乖離がある。",
    jpBlank: "理想と現実の間には(   )がある。",
    jpAnswer: "乖離"
  },
  {
    wordNo: 2127,
    word: "clash",
    meaning: "衝突，対立",
    sentence: "There was a (   ) between the two groups.",
    jp: "2つの集団の間に衝突があった。",
    jpBlank: "2つの集団の間に(   )があった。",
    jpAnswer: "衝突"
  },
  {
    wordNo: 2127,
    word: "clash",
    meaning: "（with 〜）衝突する",
    sentence: "Their opinions (   ) with ours.",
    jp: "彼らの意見は私たちの意見と衝突する。",
    jpBlank: "彼らの意見は私たちの意見と(   )。",
    jpAnswer: "衝突する"
  },
  {
    wordNo: 2128,
    word: "persecution",
    meaning: "迫害",
    sentence: "They fled religious (   ).",
    jp: "彼らは宗教的な迫害から逃れた。",
    jpBlank: "彼らは宗教的な(   )から逃れた。",
    jpAnswer: "迫害"
  },
  {
    wordNo: 2129,
    word: "genocide",
    meaning: "大量虐殺",
    sentence: "The museum records the history of (   ).",
    jp: "その博物館は大量虐殺の歴史を記録している。",
    jpBlank: "その博物館は(   )の歴史を記録している。",
    jpAnswer: "大量虐殺"
  },
  {
    wordNo: 2130,
    word: "atrocities",
    meaning: "残虐行為",
    sentence: "They committed (   ) against civilians.",
    jp: "彼らは民間人に対して残虐行為を行った。",
    jpBlank: "彼らは民間人に対して(   )を行った。",
    jpAnswer: "残虐行為"
  },
  {
    wordNo: 2131,
    word: "bribe",
    meaning: "賄賂",
    sentence: "The official accepted a (   ).",
    jp: "役人は賄賂を受け取った。",
    jpBlank: "役人は(   )を受け取った。",
    jpAnswer: "賄賂"
  },
  {
    wordNo: 2132,
    word: "culprit",
    meaning: "（具体的な犯罪の）犯人",
    sentence: "The police found the real (   ).",
    jp: "警察は本当の犯人を見つけた。",
    jpBlank: "警察は本当の(   )を見つけた。",
    jpAnswer: "犯人"
  },
  {
    wordNo: 2132,
    word: "culprit",
    meaning: "（何かの問題の）元凶",
    sentence: "Stress may be the (   ).",
    jp: "ストレスが元凶かもしれない。",
    jpBlank: "ストレスが(   )かもしれない。",
    jpAnswer: "元凶"
  },
  {
    wordNo: 2133,
    word: "hostage",
    meaning: "人質",
    sentence: "They held him (   ).",
    jp: "彼らは彼を人質に取った。",
    jpBlank: "彼らは彼を(   )に取った。",
    jpAnswer: "人質"
  },
  {
    wordNo: 2134,
    word: "conspiracy",
    meaning: "陰謀",
    sentence: "They uncovered a (   ).",
    jp: "彼らは陰謀を暴いた。",
    jpBlank: "彼らは(   )を暴いた。",
    jpAnswer: "陰謀"
  },
  {
    wordNo: 2135,
    word: "peril",
    meaning: "（大きな）危機",
    sentence: "The travelers were in great (   ).",
    jp: "旅行者たちは大きな危機にあった。",
    jpBlank: "旅行者たちは大きな(   )にあった。",
    jpAnswer: "危機"
  },
  {
    wordNo: 2136,
    word: "pitfall",
    meaning: "（通例 -s）落とし穴，隠れた危険",
    sentence: "We must avoid this (   ).",
    jp: "私たちはこの落とし穴を避けなければならない。",
    jpBlank: "私たちはこの(   )を避けなければならない。",
    jpAnswer: "落とし穴"
  },
  {
    wordNo: 2137,
    word: "itinerary",
    meaning: "旅程（表）",
    sentence: "Please check the travel (   ).",
    jp: "旅行の旅程を確認してください。",
    jpBlank: "旅行の(   )を確認してください。",
    jpAnswer: "旅程"
  },
  {
    wordNo: 2138,
    word: "upheaval",
    meaning: "大変動",
    sentence: "The country experienced a political (   ).",
    jp: "その国は政治的な大変動を経験した。",
    jpBlank: "その国は政治的な(   )を経験した。",
    jpAnswer: "大変動"
  },
  {
    wordNo: 2139,
    word: "commencement",
    meaning: "開始",
    sentence: "The (   ) of the project was delayed.",
    jp: "計画の開始が遅れた。",
    jpBlank: "計画の(   )が遅れた。",
    jpAnswer: "開始"
  },
  {
    wordNo: 2139,
    word: "commencement",
    meaning: "〈米〉（高校・大学の）卒業式，学位授与式",
    sentence: "She attended her son's (   ).",
    jp: "彼女は息子の卒業式に出席した。",
    jpBlank: "彼女は息子の(   )に出席した。",
    jpAnswer: "卒業式"
  },
  {
    wordNo: 2140,
    word: "threshold",
    meaning: "（新しいものの）始まり",
    sentence: "We are at the (   ) of a new era.",
    jp: "私たちは新時代の始まりにいる。",
    jpBlank: "私たちは新時代の(   )にいる。",
    jpAnswer: "始まり"
  },
  {
    wordNo: 2141,
    word: "onset",
    meaning: "（通例良くないことの）始まり",
    sentence: "The (   ) of the disease was sudden.",
    jp: "病気の始まりは突然だった。",
    jpBlank: "病気の(   )は突然だった。",
    jpAnswer: "始まり"
  },
  {
    wordNo: 2142,
    word: "momentum",
    meaning: "勢い，はずみ",
    sentence: "The movement is gaining (   ).",
    jp: "その運動は勢いを増している。",
    jpBlank: "その運動は(   )を増している。",
    jpAnswer: "勢い"
  },
  {
    wordNo: 2143,
    word: "deterrent",
    meaning: "抑止するもの",
    sentence: "The law acts as a (   ) to crime.",
    jp: "その法律は犯罪の抑止力となるものとして働く。",
    jpBlank: "その法律は犯罪の(   )として働く。",
    jpAnswer: "抑止力となるもの"
  },
  {
    wordNo: 2144,
    word: "geometry",
    meaning: "幾何学",
    sentence: "She studies (   ).",
    jp: "彼女は幾何学を学んでいる。",
    jpBlank: "彼女は(   )を学んでいる。",
    jpAnswer: "幾何学"
  },
  {
    wordNo: 2145,
    word: "anthropologist",
    meaning: "（文化）人類学者",
    sentence: "An (   ) studied their culture.",
    jp: "人類学者が彼らの文化を研究した。",
    jpBlank: "(   )が彼らの文化を研究した。",
    jpAnswer: "人類学者"
  },
  {
    wordNo: 2146,
    word: "internship",
    meaning: "実務研修，医学研修",
    sentence: "He completed a six-month (   ).",
    jp: "彼は半年間の実務研修を終えた。",
    jpBlank: "彼は半年間の(   )を終えた。",
    jpAnswer: "実務研修"
  },
  {
    wordNo: 2147,
    word: "paradigm",
    meaning: "理論的枠組，パラダイム",
    sentence: "The discovery changed the scientific (   ).",
    jp: "その発見は科学の理論的枠組みを変えた。",
    jpBlank: "その発見は科学の(   )を変えた。",
    jpAnswer: "理論的枠組み"
  },
  {
    wordNo: 2148,
    word: "altruism",
    meaning: "利他主義",
    sentence: "Her actions show true (   ).",
    jp: "彼女の行動は真の利他主義を示している。",
    jpBlank: "彼女の行動は真の(   )を示している。",
    jpAnswer: "利他主義"
  },
  {
    wordNo: 2149,
    word: "claustrophobia",
    meaning: "閉所恐怖症",
    sentence: "He has (   ).",
    jp: "彼は閉所恐怖症だ。",
    jpBlank: "彼は(   )だ。",
    jpAnswer: "閉所恐怖症"
  },
  {
    wordNo: 2150,
    word: "Antarctic",
    meaning: "（the-）南極（地方）",
    sentence: "They explored the (   ).",
    jp: "彼らは南極地方を探検した。",
    jpBlank: "彼らは(   )を探検した。",
    jpAnswer: "南極地方"
  },
  {
    wordNo: 2151,
    word: "latitude",
    meaning: "緯度（省略形 lat.）",
    sentence: "The city lies at a high (   ).",
    jp: "その都市は高い緯度に位置する。",
    jpBlank: "その都市は高い(   )に位置する。",
    jpAnswer: "緯度"
  },
  {
    wordNo: 2152,
    word: "odor",
    meaning: "（不快な）臭い",
    sentence: "There was an unpleasant (   ).",
    jp: "不快な臭いがした。",
    jpBlank: "不快な(   )がした。",
    jpAnswer: "臭い"
  },
  {
    wordNo: 2153,
    word: "meadow",
    meaning: "草地，牧草地",
    sentence: "Cows grazed in the (   ).",
    jp: "牛が牧草地で草を食べていた。",
    jpBlank: "牛が(   )で草を食べていた。",
    jpAnswer: "牧草地"
  },
  {
    wordNo: 2154,
    word: "calamity",
    meaning: "（大きな）災害",
    sentence: "The war was a (   ).",
    jp: "戦争は大きな災害だった。",
    jpBlank: "戦争は(   )だった。",
    jpAnswer: "大きな災害"
  },
  {
    wordNo: 2155,
    word: "precipitation",
    meaning: "降水（量），（化学）沈殿",
    sentence: "Annual (   ) is increasing.",
    jp: "年間降水量が増えている。",
    jpBlank: "年間(   )が増えている。",
    jpAnswer: "降水量"
  },
  {
    wordNo: 2156,
    word: "meteor",
    meaning: "流星，隕石",
    sentence: "A (   ) crossed the night sky.",
    jp: "流星が夜空を横切った。",
    jpBlank: "(   )が夜空を横切った。",
    jpAnswer: "流星"
  },
  {
    wordNo: 2157,
    word: "asteroid",
    meaning: "小惑星",
    sentence: "An (   ) passed near Earth.",
    jp: "小惑星が地球の近くを通過した。",
    jpBlank: "(   )が地球の近くを通過した。",
    jpAnswer: "小惑星"
  },
  {
    wordNo: 2158,
    word: "eclipse",
    meaning: "（日食，月食などの）食",
    sentence: "We observed a solar (   ).",
    jp: "私たちは日食を観測した。",
    jpBlank: "私たちは日(   )を観測した。",
    jpAnswer: "食"
  },
  {
    wordNo: 2159,
    word: "glacier",
    meaning: "氷河",
    sentence: "The (   ) is melting.",
    jp: "氷河が解けている。",
    jpBlank: "(   )が解けている。",
    jpAnswer: "氷河"
  },
  {
    wordNo: 2160,
    word: "peninsula",
    meaning: "半島",
    sentence: "They live on a (   ).",
    jp: "彼らは半島に住んでいる。",
    jpBlank: "彼らは(   )に住んでいる。",
    jpAnswer: "半島"
  },
  {
    wordNo: 2161,
    word: "Hemisphere",
    meaning: "半球",
    sentence: "Japan is in the Northern (   ).",
    jp: "日本は北半球にある。",
    jpBlank: "日本は北(   )にある。",
    jpAnswer: "半球"
  },
  {
    wordNo: 2162,
    word: "lump",
    meaning: "塊，しこり",
    sentence: "He found a (   ) of coal.",
    jp: "彼は石炭の塊を見つけた。",
    jpBlank: "彼は石炭の(   )を見つけた。",
    jpAnswer: "塊"
  },
  {
    wordNo: 2162,
    word: "lump",
    meaning: "塊，しこり",
    sentence: "She discovered a (   ) in her neck.",
    jp: "彼女は首にしこりを見つけた。",
    jpBlank: "彼女は首に(   )を見つけた。",
    jpAnswer: "しこり"
  },
  {
    wordNo: 2162,
    word: "lumped",
    meaning: "（together）〜をひとかたまりにする",
    sentence: "They (   ) the costs together.",
    jp: "彼らは費用をひとまとめにした。",
    jpBlank: "彼らは費用を(   )。",
    jpAnswer: "ひとまとめにした"
  },
  {
    wordNo: 2163,
    word: "cluster",
    meaning: "（同種の）集団，（植物の）房",
    sentence: "A (   ) of stars was visible.",
    jp: "星の集団が見えた。",
    jpBlank: "星の(   )が見えた。",
    jpAnswer: "集団"
  },
  {
    wordNo: 2164,
    word: "offspring",
    meaning: "（集合的に）（人間・動物の）子，子孫",
    sentence: "The bird feeds its (   ).",
    jp: "その鳥は子に餌を与える。",
    jpBlank: "その鳥は(   )に餌を与える。",
    jpAnswer: "子"
  },
  {
    wordNo: 2165,
    word: "livestock",
    meaning: "家畜",
    sentence: "They raise (   ).",
    jp: "彼らは家畜を飼っている。",
    jpBlank: "彼らは(   )を飼っている。",
    jpAnswer: "家畜"
  },
  {
    wordNo: 2166,
    word: "carnivore",
    meaning: "肉食動物",
    sentence: "A lion is a (   ).",
    jp: "ライオンは肉食動物だ。",
    jpBlank: "ライオンは(   )だ。",
    jpAnswer: "肉食動物"
  },
  {
    wordNo: 2167,
    word: "vertebrates",
    meaning: "脊椎動物",
    sentence: "Fish are (   ).",
    jp: "魚は脊椎動物だ。",
    jpBlank: "魚は(   )だ。",
    jpAnswer: "脊椎動物"
  },
  {
    wordNo: 2167,
    word: "vertebrate",
    meaning: "脊椎動物の",
    sentence: "She studies (   ) anatomy.",
    jp: "彼女は脊椎動物の構造を研究している。",
    jpBlank: "彼女は(   )構造を研究している。",
    jpAnswer: "脊椎動物の"
  },
  {
    wordNo: 2168,
    word: "primates",
    meaning: "霊長類",
    sentence: "Many (   ) live in trees.",
    jp: "多くの霊長類は木の上で生活する。",
    jpBlank: "多くの(   )は木の上で生活する。",
    jpAnswer: "霊長類"
  },
  {
    wordNo: 2169,
    word: "parasite",
    meaning: "寄生虫［動物，植物］",
    sentence: "The fish was infected with a (   ).",
    jp: "その魚には寄生虫が寄生していた。",
    jpBlank: "その魚には(   )が寄生していた。",
    jpAnswer: "寄生虫"
  },
  {
    wordNo: 2170,
    word: "cortex",
    meaning: "皮質",
    sentence: "The cerebral (   ) processes information.",
    jp: "大脳皮質は情報を処理する。",
    jpBlank: "大脳(   )は情報を処理する。",
    jpAnswer: "皮質"
  },
  {
    wordNo: 2171,
    word: "siblings",
    meaning: "兄弟姉妹",
    sentence: "I have three (   ).",
    jp: "私には3人の兄弟姉妹がいる。",
    jpBlank: "私には3人の(   )がいる。",
    jpAnswer: "兄弟姉妹"
  },
  {
    wordNo: 2172,
    word: "extrovert",
    meaning: "外交的な人",
    sentence: "She is an (   ).",
    jp: "彼女は外向的な人だ。",
    jpBlank: "彼女は(   )だ。",
    jpAnswer: "外向的な人"
  },
  {
    wordNo: 2173,
    word: "stigma",
    meaning: "汚名",
    sentence: "There is still a (   ) attached to the illness.",
    jp: "その病気にはまだ汚名が伴っている。",
    jpBlank: "その病気にはまだ(   )が伴っている。",
    jpAnswer: "汚名"
  },
  {
    wordNo: 2174,
    word: "plight",
    meaning: "窮状，苦境",
    sentence: "We must help children in this (   ).",
    jp: "この窮状にある子どもたちを助けなければならない。",
    jpBlank: "この(   )にある子どもたちを助けなければならない。",
    jpAnswer: "窮状"
  },
  {
    wordNo: 2175,
    word: "turmoil",
    meaning: "混乱",
    sentence: "The country was thrown into (   ).",
    jp: "その国は混乱に陥った。",
    jpBlank: "その国は(   )に陥った。",
    jpAnswer: "混乱"
  },
  {
    wordNo: 2176,
    word: "fallacy",
    meaning: "誤謬",
    sentence: "That argument is based on a (   ).",
    jp: "その議論は誤謬に基づいている。",
    jpBlank: "その議論は(   )に基づいている。",
    jpAnswer: "誤謬"
  },
  {
    wordNo: 2177,
    word: "loophole",
    meaning: "抜け穴",
    sentence: "They found a (   ) in the law.",
    jp: "彼らは法律の抜け穴を見つけた。",
    jpBlank: "彼らは法律の(   )を見つけた。",
    jpAnswer: "抜け穴"
  },
  {
    wordNo: 2178,
    word: "congestion",
    meaning: "混雑，充血",
    sentence: "Traffic (   ) is a serious problem.",
    jp: "交通渋滞は深刻な問題だ。",
    jpBlank: "交通(   )は深刻な問題だ。",
    jpAnswer: "渋滞"
  },
  {
    wordNo: 2179,
    word: "vacuum",
    meaning: "真空（状態），（政治などの）空白",
    sentence: "There was a political (   ).",
    jp: "政治的な空白があった。",
    jpBlank: "政治的な(   )があった。",
    jpAnswer: "空白"
  },
  {
    wordNo: 2179,
    word: "vacuum",
    meaning: "〜に掃除機をかける",
    sentence: "Please (   ) the carpet.",
    jp: "カーペットに掃除機をかけてください。",
    jpBlank: "カーペットに(   )ください。",
    jpAnswer: "掃除機をかけて"
  },
  {
    wordNo: 2180,
    word: "digit",
    meaning: "桁",
    sentence: "Write a seven-(   ) number.",
    jp: "7桁の数字を書きなさい。",
    jpBlank: "7(   )の数字を書きなさい。",
    jpAnswer: "桁"
  },
  {
    wordNo: 2181,
    word: "bulk",
    meaning: "（the - of 〜）（〜の）大半",
    sentence: "The (   ) of the work is finished.",
    jp: "仕事の大半は終わっている。",
    jpBlank: "仕事の(   )は終わっている。",
    jpAnswer: "大半"
  },
  {
    wordNo: 2182,
    word: "longevity",
    meaning: "長寿，（在職期間などが）長いこと",
    sentence: "Her family is known for its (   ).",
    jp: "彼女の家族は長寿で知られている。",
    jpBlank: "彼女の家族は(   )で知られている。",
    jpAnswer: "長寿"
  },
  {
    wordNo: 2183,
    word: "detour",
    meaning: "回り道",
    sentence: "We made a (   ).",
    jp: "私たちは回り道をした。",
    jpBlank: "私たちは(   )をした。",
    jpAnswer: "回り道"
  },
  {
    wordNo: 2184,
    word: "sewage",
    meaning: "下水，（下水の）汚物，汚水",
    sentence: "The river was polluted by (   ).",
    jp: "川は下水によって汚染された。",
    jpBlank: "川は(   )によって汚染された。",
    jpAnswer: "下水"
  },
  {
    wordNo: 2185,
    word: "landfill",
    meaning: "埋め立て，埋め立て地",
    sentence: "The waste was sent to (   ).",
    jp: "廃棄物は埋め立て地に送られた。",
    jpBlank: "廃棄物は(   )に送られた。",
    jpAnswer: "埋め立て地"
  },
  {
    wordNo: 2186,
    word: "appliances",
    meaning: "（家庭用）器具",
    sentence: "The shop sells household (   ).",
    jp: "その店は家庭用器具を売っている。",
    jpBlank: "その店は家庭用(   )を売っている。",
    jpAnswer: "器具"
  },
  {
    wordNo: 2187,
    word: "cuisine",
    meaning: "（独特の）料理（法）",
    sentence: "I enjoy Spanish (   ).",
    jp: "私はスペイン料理を楽しむ。",
    jpBlank: "私はスペイン(   )を楽しむ。",
    jpAnswer: "料理"
  },
  {
    wordNo: 2188,
    word: "beverage",
    meaning: "（通例 -s）飲料",
    sentence: "Tea is a popular (   ).",
    jp: "茶は人気のある飲料だ。",
    jpBlank: "茶は人気のある(   )だ。",
    jpAnswer: "飲料"
  },
  {
    wordNo: 2189,
    word: "staple",
    meaning: "必需食料品，主要産物",
    sentence: "Rice is a (   ) in Japan.",
    jp: "米は日本の主要産物だ。",
    jpBlank: "米は日本の(   )だ。",
    jpAnswer: "主要産物"
  },
  {
    wordNo: 2189,
    word: "staple",
    meaning: "主要な",
    sentence: "Rice is a (   ) food in Japan.",
    jp: "米は日本の主要な食料だ。",
    jpBlank: "米は日本の(   )食料だ。",
    jpAnswer: "主要な"
  },
  {
    wordNo: 2190,
    word: "scenarios",
    meaning: "（予想される）筋書き，事態，科学的モデル",
    sentence: "We considered several possible (   ).",
    jp: "私たちはいくつかの考えられる筋書きを検討した。",
    jpBlank: "私たちはいくつかの考えられる(   )を検討した。",
    jpAnswer: "筋書き"
  },
  {
    wordNo: 2191,
    word: "autograph",
    meaning: "（有名人などの）サイン",
    sentence: "She asked for his (   ).",
    jp: "彼女は彼のサインを求めた。",
    jpBlank: "彼女は彼の(   )を求めた。",
    jpAnswer: "サイン"
  },
  {
    wordNo: 2192,
    word: "archives",
    meaning: "公文書保管庫",
    sentence: "We searched the national (   ).",
    jp: "私たちは国立の公文書保管所を調べた。",
    jpBlank: "私たちは国立の(   )を調べた。",
    jpAnswer: "公文書保管所"
  },
  {
    wordNo: 2192,
    word: "archive",
    meaning: "（-s）（集合的に）記録文書，公文書",
    sentence: "The (   ) contains old letters.",
    jp: "その記録文書には古い手紙が含まれている。",
    jpBlank: "その(   )には古い手紙が含まれている。",
    jpAnswer: "記録文書"
  },
  {
    wordNo: 2193,
    word: "rhetoric",
    meaning: "美辞麗句，修辞（法）",
    sentence: "He studied classical (   ).",
    jp: "彼は古典の修辞法を学んだ。",
    jpBlank: "彼は古典の(   )を学んだ。",
    jpAnswer: "修辞法"
  },
  {
    wordNo: 2193,
    word: "rhetorical",
    meaning: "修辞的な",
    sentence: "She asked a (   ) question.",
    jp: "彼女は修辞的な質問をした。",
    jpBlank: "彼女は(   )質問をした。",
    jpAnswer: "修辞的な"
  },
  {
    wordNo: 2194,
    word: "connotation",
    meaning: "言外の意味，含意",
    sentence: "The word has a negative (   ).",
    jp: "その単語には否定的な含意がある。",
    jpBlank: "その単語には否定的な(   )がある。",
    jpAnswer: "含意"
  },
  {
    wordNo: 2195,
    word: "anecdote",
    meaning: "逸話，秘話",
    sentence: "He told an amusing (   ).",
    jp: "彼は面白い逸話を語った。",
    jpBlank: "彼は面白い(   )を語った。",
    jpAnswer: "逸話"
  },
  {
    wordNo: 2196,
    word: "Lord",
    meaning: "（通例 the Lord）神",
    sentence: "They prayed to the (   ).",
    jp: "彼らは神に祈った。",
    jpBlank: "彼らは(   )に祈った。",
    jpAnswer: "神"
  },
  {
    wordNo: 2196,
    word: "lord",
    meaning: "高位の貴族，支配者",
    sentence: "The castle belonged to a (   ).",
    jp: "その城は領主のものだった。",
    jpBlank: "その城は(   )のものだった。",
    jpAnswer: "領主"
  },
  {
    wordNo: 2197,
    word: "saint",
    meaning: "聖人",
    sentence: "He was declared a (   ).",
    jp: "彼は聖人と認められた。",
    jpBlank: "彼は(   )と認められた。",
    jpAnswer: "聖人"
  },
  {
    wordNo: 2197,
    word: "saint",
    meaning: "聖人",
    sentence: "She is a (   ) to help so patiently.",
    jp: "あれほど辛抱強く助けてくれるとは、彼女は高徳の人だ。",
    jpBlank: "あれほど辛抱強く助けてくれるとは、彼女は(   )だ。",
    jpAnswer: "高徳の人"
  },
  {
    wordNo: 2198,
    word: "prophet",
    meaning: "預言者，予言者",
    sentence: "The (   ) spoke to the people.",
    jp: "預言者は人々に語りかけた。",
    jpBlank: "(   )は人々に語りかけた。",
    jpAnswer: "預言者"
  },
  {
    wordNo: 2199,
    word: "pilgrims",
    meaning: "巡礼者",
    sentence: "The (   ) traveled to a holy place.",
    jp: "巡礼者たちは聖地へ旅した。",
    jpBlank: "(   )たちは聖地へ旅した。",
    jpAnswer: "巡礼者"
  },
  {
    wordNo: 2200,
    word: "salvation",
    meaning: "救済",
    sentence: "They prayed for (   ).",
    jp: "彼らは救済を求めて祈った。",
    jpBlank: "彼らは(   )を求めて祈った。",
    jpAnswer: "救済"
  }
],
2201: [
  {
    wordNo: 2201,
    word: "artifacts",
    meaning: "（考古学的価値のある）人工遺物，出土品",
    sentence: "The museum displays ancient (   ).",
    jp: "その博物館は古代の人工遺物を展示している。",
    jpBlank: "その博物館は古代の(   )を展示している。",
    jpAnswer: "人工遺物"
  },
  {
    wordNo: 2202,
    word: "token",
    meaning: "（as a - of）（〜の）しるし（として）",
    sentence: "Please accept this as a (   ) of gratitude.",
    jp: "これを感謝のしるしとして受け取ってください。",
    jpBlank: "これを感謝の(   )として受け取ってください。",
    jpAnswer: "しるし"
  },
  {
    wordNo: 2202,
    word: "token",
    meaning: "（バスなどで使われる）代用硬貨，トークン",
    sentence: "You need a (   ) for the bus.",
    jp: "バスには代用硬貨が必要だ。",
    jpBlank: "バスには(   )が必要だ。",
    jpAnswer: "代用硬貨"
  },
  {
    wordNo: 2203,
    word: "cue",
    meaning: "合図，キュー",
    sentence: "We waited for a (   ) from the director.",
    jp: "私たちは監督からの合図を待った。",
    jpBlank: "私たちは監督からの(   )を待った。",
    jpAnswer: "合図"
  },
  {
    wordNo: 2204,
    word: "quest",
    meaning: "探求",
    sentence: "They continued their (   ) for truth.",
    jp: "彼らは真理の探求を続けた。",
    jpBlank: "彼らは真理の(   )を続けた。",
    jpAnswer: "探求"
  },
  {
    wordNo: 2205,
    word: "melancholy",
    meaning: "憂うつ，ふさぎ込み",
    sentence: "A feeling of (   ) came over her.",
    jp: "憂うつな気分が彼女を襲った。",
    jpBlank: "(   )な気分が彼女を襲った。",
    jpAnswer: "憂うつ"
  },
  {
    wordNo: 2206,
    word: "self-esteem",
    meaning: "自尊心",
    sentence: "Success helped build her (   ).",
    jp: "成功は彼女の自尊心を高める助けになった。",
    jpBlank: "成功は彼女の(   )を高める助けになった。",
    jpAnswer: "自尊心"
  },
  {
    wordNo: 2207,
    word: "empathy",
    meaning: "共感（能力），感情移入",
    sentence: "She showed (   ) for the victims.",
    jp: "彼女は犠牲者に共感を示した。",
    jpBlank: "彼女は犠牲者に(   )を示した。",
    jpAnswer: "共感"
  },
  {
    wordNo: 2208,
    word: "precaution",
    meaning: "用心，予防策",
    sentence: "We took every (   ).",
    jp: "私たちはあらゆる用心をした。",
    jpBlank: "私たちはあらゆる(   )をした。",
    jpAnswer: "用心"
  },
  {
    wordNo: 2209,
    word: "distress",
    meaning: "苦しみ，苦難",
    sentence: "She was in great (   ).",
    jp: "彼女は大きな苦しみの中にいた。",
    jpBlank: "彼女は大きな(   )の中にいた。",
    jpAnswer: "苦しみ"
  },
  {
    wordNo: 2209,
    word: "distressed",
    meaning: "〜を苦しめる",
    sentence: "The news (   ) him.",
    jp: "その知らせは彼を苦しめた。",
    jpBlank: "その知らせは彼を(   )。",
    jpAnswer: "苦しめた"
  },
  {
    wordNo: 2210,
    word: "apprehension",
    meaning: "不安",
    sentence: "He felt (   ) about the future.",
    jp: "彼は将来に不安を感じた。",
    jpBlank: "彼は将来に(   )を感じた。",
    jpAnswer: "不安"
  },
  {
    wordNo: 2210,
    word: "apprehension",
    meaning: "逮捕",
    sentence: "The (   ) of the suspect took hours.",
    jp: "容疑者の逮捕には数時間かかった。",
    jpBlank: "容疑者の(   )には数時間かかった。",
    jpAnswer: "逮捕"
  },
  {
    wordNo: 2211,
    word: "scorn",
    meaning: "軽蔑",
    sentence: "He looked at them with (   ).",
    jp: "彼は軽蔑の目で彼らを見た。",
    jpBlank: "彼は(   )の目で彼らを見た。",
    jpAnswer: "軽蔑"
  },
  {
    wordNo: 2212,
    word: "menace",
    meaning: "（to 〜）（〜にとっての）厄介なもの［人］，脅威",
    sentence: "The violent man was a (   ) to society.",
    jp: "その暴力的な男は社会への脅威だった。",
    jpBlank: "その暴力的な男は社会への(   )だった。",
    jpAnswer: "脅威"
  },
  {
    wordNo: 2213,
    word: "sentiment",
    meaning: "感情",
    sentence: "She expressed her (   ).",
    jp: "彼女は自分の感情を表した。",
    jpBlank: "彼女は自分の(   )を表した。",
    jpAnswer: "感情"
  },
  {
    wordNo: 2214,
    word: "verge",
    meaning: "瀬戸際，寸前",
    sentence: "They were on the (   ) of tears.",
    jp: "彼らは泣き出す寸前だった。",
    jpBlank: "彼らは泣き出す(   )だった。",
    jpAnswer: "寸前"
  },
  {
    wordNo: 2214,
    word: "verge",
    meaning: "道路べり，（場所の）縁",
    sentence: "She stood at the (   ) of the road.",
    jp: "彼女は道路の縁に立った。",
    jpBlank: "彼女は道路の(   )に立った。",
    jpAnswer: "縁"
  },
  {
    wordNo: 2215,
    word: "plausible",
    meaning: "（説明，言い訳などが）もっともらしい",
    sentence: "He gave a (   ) explanation.",
    jp: "彼はもっともらしい説明をした。",
    jpBlank: "彼は(   )説明をした。",
    jpAnswer: "もっともらしい"
  },
  {
    wordNo: 2216,
    word: "holistic",
    meaning: "全体（論）的な",
    sentence: "We need a (   ) approach.",
    jp: "私たちには全体論的な取り組みが必要だ。",
    jpBlank: "私たちには(   )取り組みが必要だ。",
    jpAnswer: "全体論的な"
  },
  {
    wordNo: 2217,
    word: "contagious",
    meaning: "感染（性）の",
    sentence: "The disease is highly (   ).",
    jp: "その病気は非常に感染性の強いものだ。",
    jpBlank: "その病気は非常に(   )強いものだ。",
    jpAnswer: "感染性の"
  },
  {
    wordNo: 2218,
    word: "vocal",
    meaning: "発声の",
    sentence: "The singer damaged her (   ) cords.",
    jp: "歌手は発声の器官である声帯を傷めた。",
    jpBlank: "歌手は(   )器官である声帯を傷めた。",
    jpAnswer: "発声の"
  },
  {
    wordNo: 2218,
    word: "vocal",
    meaning: "（about 〜）（〜について）遠慮なく意見を述べる",
    sentence: "He was (   ) about his rights.",
    jp: "彼は自分の権利について遠慮なく意見を述べた。",
    jpBlank: "彼は自分の権利について(   )。",
    jpAnswer: "遠慮なく意見を述べた"
  },
  {
    wordNo: 2219,
    word: "sensory",
    meaning: "感覚の",
    sentence: "The skin is a (   ) organ.",
    jp: "皮膚は感覚の器官だ。",
    jpBlank: "皮膚は(   )器官だ。",
    jpAnswer: "感覚の"
  },
  {
    wordNo: 2220,
    word: "numb",
    meaning: "（寒さや麻酔などで）麻痺している，感覚を失った",
    sentence: "My fingers are (   ) with cold.",
    jp: "私の指は寒さで麻痺している。",
    jpBlank: "私の指は寒さで(   )。",
    jpAnswer: "麻痺している"
  },
  {
    wordNo: 2221,
    word: "physiological",
    meaning: "生理的な",
    sentence: "Stress can cause (   ) changes.",
    jp: "ストレスは生理的な変化を引き起こすことがある。",
    jpBlank: "ストレスは(   )変化を引き起こすことがある。",
    jpAnswer: "生理的な"
  },
  {
    wordNo: 2222,
    word: "bilateral",
    meaning: "二国間の，双方の",
    sentence: "The countries held (   ) talks.",
    jp: "両国は二国間の協議を行った。",
    jpBlank: "両国は(   )協議を行った。",
    jpAnswer: "二国間の"
  },
  {
    wordNo: 2223,
    word: "feudal",
    meaning: "（主に欧州の）封建制の",
    sentence: "They studied the (   ) system.",
    jp: "彼らは封建制度の仕組みを学んだ。",
    jpBlank: "彼らは(   )仕組みを学んだ。",
    jpAnswer: "封建制度の"
  },
  {
    wordNo: 2224,
    word: "imperial",
    meaning: "帝国の",
    sentence: "The museum displays (   ) treasures.",
    jp: "博物館は帝国の宝物を展示している。",
    jpBlank: "博物館は(   )宝物を展示している。",
    jpAnswer: "帝国の"
  },
  {
    wordNo: 2225,
    word: "complementary",
    meaning: "相補的な",
    sentence: "The two colors are (   ).",
    jp: "その2色は相補的だ。",
    jpBlank: "その2色は(   )。",
    jpAnswer: "相補的だ"
  },
  {
    wordNo: 2226,
    word: "pertinent",
    meaning: "（直接）関連のある",
    sentence: "Please provide (   ) information.",
    jp: "関連のある情報を提供してください。",
    jpBlank: "(   )情報を提供してください。",
    jpAnswer: "関連のある"
  },
  {
    wordNo: 2226,
    word: "pertinent",
    meaning: "適切な",
    sentence: "He asked a (   ) question.",
    jp: "彼は適切な質問をした。",
    jpBlank: "彼は(   )質問をした。",
    jpAnswer: "適切な"
  },
  {
    wordNo: 2227,
    word: "intrinsic",
    meaning: "固有の，本来備わっている",
    sentence: "We discussed the (   ) value of art.",
    jp: "私たちは芸術の本来備わっている価値を議論した。",
    jpBlank: "私たちは芸術の(   )価値を議論した。",
    jpAnswer: "本来備わっている"
  },
  {
    wordNo: 2228,
    word: "unprecedented",
    meaning: "前例のない，空前の",
    sentence: "The country faces an (   ) crisis.",
    jp: "その国は前例のない危機に直面している。",
    jpBlank: "その国は(   )危機に直面している。",
    jpAnswer: "前例のない"
  },
  {
    wordNo: 2229,
    word: "tentative",
    meaning: "仮の，試験的な",
    sentence: "They reached a (   ) agreement.",
    jp: "彼らは仮の合意に達した。",
    jpBlank: "彼らは(   )合意に達した。",
    jpAnswer: "仮の"
  },
  {
    wordNo: 2230,
    word: "drastic",
    meaning: "抜本的な，思い切った",
    sentence: "We must take (   ) measures.",
    jp: "私たちは抜本的な対策を取らなければならない。",
    jpBlank: "私たちは(   )対策を取らなければならない。",
    jpAnswer: "抜本的な"
  },
  {
    wordNo: 2231,
    word: "ubiquitous",
    meaning: "遍在している，至る所にある",
    sentence: "Smartphones are (   ).",
    jp: "スマートフォンは至る所にある。",
    jpBlank: "スマートフォンは(   )。",
    jpAnswer: "至る所にある"
  },
  {
    wordNo: 2232,
    word: "pervasive",
    meaning: "広く行き渡った",
    sentence: "There is a (   ) feeling of anxiety.",
    jp: "不安な気持ちが広く行き渡っている。",
    jpBlank: "不安な気持ちが(   )。",
    jpAnswer: "広く行き渡っている"
  },
  {
    wordNo: 2233,
    word: "exponential",
    meaning: "（増加が）指数関数的な，急激な",
    sentence: "The population showed (   ) growth.",
    jp: "人口は指数関数的な増加を示した。",
    jpBlank: "人口は(   )増加を示した。",
    jpAnswer: "指数関数的な"
  },
  {
    wordNo: 2234,
    word: "perpetual",
    meaning: "絶え間ない，永続する",
    sentence: "They lived in (   ) fear.",
    jp: "彼らは絶え間ない恐怖の中で暮らしていた。",
    jpBlank: "彼らは(   )恐怖の中で暮らしていた。",
    jpAnswer: "絶え間ない"
  },
  {
    wordNo: 2235,
    word: "future-oriented",
    meaning: "未来志向の",
    sentence: "We need a (   ) policy.",
    jp: "私たちには未来志向の政策が必要だ。",
    jpBlank: "私たちには(   )政策が必要だ。",
    jpAnswer: "未来志向の"
  },
  {
    wordNo: 2236,
    word: "intact",
    meaning: "無傷の",
    sentence: "The building remained (   ).",
    jp: "その建物は無傷のままだった。",
    jpBlank: "その建物は(   )だった。",
    jpAnswer: "無傷のまま"
  },
  {
    wordNo: 2237,
    word: "maternal",
    meaning: "母の，母親らしい",
    sentence: "The baby needs (   ) care.",
    jp: "赤ちゃんは母親らしい世話を必要としている。",
    jpBlank: "赤ちゃんは(   )世話を必要としている。",
    jpAnswer: "母親らしい"
  },
  {
    wordNo: 2238,
    word: "masculine",
    meaning: "男性的な",
    sentence: "He has a deep, (   ) voice.",
    jp: "彼は低い男性的な声をしている。",
    jpBlank: "彼は低い(   )声をしている。",
    jpAnswer: "男性的な"
  },
  {
    wordNo: 2239,
    word: "juvenile",
    meaning: "青少年の",
    sentence: "The study focused on (   ) delinquency.",
    jp: "その研究は青少年の非行に焦点を当てた。",
    jpBlank: "その研究は(   )非行に焦点を当てた。",
    jpAnswer: "青少年の"
  },
  {
    wordNo: 2240,
    word: "intelligible",
    meaning: "理解できる",
    sentence: "Her speech was clearly (   ).",
    jp: "彼女の話は明確で理解できるものだった。",
    jpBlank: "彼女の話は明確で(   )ものだった。",
    jpAnswer: "理解できる"
  },
  {
    wordNo: 2241,
    word: "dairy",
    meaning: "酪農（業）の",
    sentence: "The shop sells (   ) products.",
    jp: "その店は酪農の製品である乳製品を売っている。",
    jpBlank: "その店は(   )製品である乳製品を売っている。",
    jpAnswer: "酪農の"
  },
  {
    wordNo: 2242,
    word: "stray",
    meaning: "（動物などが）家のない，道に迷った",
    sentence: "They rescued a (   ) cat.",
    jp: "彼らは家のない猫を助けた。",
    jpBlank: "彼らは(   )猫を助けた。",
    jpAnswer: "家のない"
  },
  {
    wordNo: 2243,
    word: "dormant",
    meaning: "（火山などが）休止状態の，眠っている",
    sentence: "The volcano has been (   ) for years.",
    jp: "その火山は長年休止状態だ。",
    jpBlank: "その火山は長年(   )。",
    jpAnswer: "休止状態だ"
  },
  {
    wordNo: 2244,
    word: "comprehensive",
    meaning: "包括的な",
    sentence: "They conducted a (   ) study.",
    jp: "彼らは包括的な研究を行った。",
    jpBlank: "彼らは(   )研究を行った。",
    jpAnswer: "包括的な"
  },
  {
    wordNo: 2245,
    word: "edible",
    meaning: "食用の",
    sentence: "Are these mushrooms (   )?",
    jp: "これらのキノコは食用に適しているのですか。",
    jpBlank: "これらのキノコは(   )のですか。",
    jpAnswer: "食用に適している"
  },
  {
    wordNo: 2246,
    word: "perishable",
    meaning: "（食べ物などが）腐りやすい",
    sentence: "Keep (   ) food cool.",
    jp: "腐りやすい食べ物は冷やしておきなさい。",
    jpBlank: "(   )食べ物は冷やしておきなさい。",
    jpAnswer: "腐りやすい"
  },
  {
    wordNo: 2247,
    word: "naive",
    meaning: "世間知らずの，愚直な",
    sentence: "It was (   ) of me to trust him.",
    jp: "彼を信じるとは私は世間知らずだった。",
    jpBlank: "彼を信じるとは私は(   )。",
    jpAnswer: "世間知らずだった"
  },
  {
    wordNo: 2248,
    word: "zealous",
    meaning: "熱心な",
    sentence: "She is a (   ) supporter.",
    jp: "彼女は熱心な支持者だ。",
    jpBlank: "彼女は(   )支持者だ。",
    jpAnswer: "熱心な"
  },
  {
    wordNo: 2249,
    word: "timid",
    meaning: "臆病な",
    sentence: "The rabbit is a (   ) animal.",
    jp: "ウサギは臆病な動物だ。",
    jpBlank: "ウサギは(   )動物だ。",
    jpAnswer: "臆病な"
  },
  {
    wordNo: 2250,
    word: "delinquent",
    meaning: "非行の",
    sentence: "They discussed (   ) behavior.",
    jp: "彼らは非行の問題行動について議論した。",
    jpBlank: "彼らは(   )問題行動について議論した。",
    jpAnswer: "非行の"
  },
  {
    wordNo: 2251,
    word: "sober",
    meaning: "（酒に）酔っていない",
    sentence: "He stayed (   ) all evening.",
    jp: "彼は一晩中酒に酔っていなかった。",
    jpBlank: "彼は一晩中(   )。",
    jpAnswer: "酒に酔っていなかった"
  },
  {
    wordNo: 2251,
    word: "sober",
    meaning: "（人，習慣などが）真面目な",
    sentence: "She took a (   ) view of the situation.",
    jp: "彼女は状況を真面目に捉えた。",
    jpBlank: "彼女は状況を(   )捉えた。",
    jpAnswer: "真面目に"
  },
  {
    wordNo: 2252,
    word: "obstinate",
    meaning: "頑固な，強情な",
    sentence: "He is (   ) about his opinions.",
    jp: "彼は自分の意見について頑固だ。",
    jpBlank: "彼は自分の意見について(   )。",
    jpAnswer: "頑固だ"
  },
  {
    wordNo: 2253,
    word: "solitary",
    meaning: "（人が）孤高の",
    sentence: "She lives a (   ) life.",
    jp: "彼女は孤高の生活を送っている。",
    jpBlank: "彼女は(   )生活を送っている。",
    jpAnswer: "孤高の"
  },
  {
    wordNo: 2253,
    word: "solitary",
    meaning: "ただひとつの",
    sentence: "There was a (   ) tree on the hill.",
    jp: "丘にはただ一つの木があった。",
    jpBlank: "丘には(   )木があった。",
    jpAnswer: "ただ一つの"
  },
  {
    wordNo: 2254,
    word: "vulgar",
    meaning: "（人，行動が）品がない",
    sentence: "He made a (   ) remark.",
    jp: "彼は品のない発言をした。",
    jpBlank: "彼は(   )発言をした。",
    jpAnswer: "品のない"
  },
  {
    wordNo: 2254,
    word: "vulgar",
    meaning: "（冗談などが）卑わいな",
    sentence: "He told a (   ) joke.",
    jp: "彼は卑わいな冗談を言った。",
    jpBlank: "彼は(   )冗談を言った。",
    jpAnswer: "卑わいな"
  },
  {
    wordNo: 2255,
    word: "skeptical",
    meaning: "懐疑的な",
    sentence: "I am (   ) about his claim.",
    jp: "私は彼の主張に懐疑的だ。",
    jpBlank: "私は彼の主張に(   )。",
    jpAnswer: "懐疑的だ"
  },
  {
    wordNo: 2256,
    word: "accustomed",
    meaning: "（to 〜）（〜に）慣れている",
    sentence: "She is (   ) to cold weather.",
    jp: "彼女は寒い天気に慣れている。",
    jpBlank: "彼女は寒い天気に(   )。",
    jpAnswer: "慣れている"
  },
  {
    wordNo: 2257,
    word: "obsessed",
    meaning: "（with [by] 〜）（〜に）取りつかれて，頭が一杯で",
    sentence: "He is (   ) with his weight.",
    jp: "彼は体重のことに取りつかれている。",
    jpBlank: "彼は体重のことに(   )。",
    jpAnswer: "取りつかれている"
  },
  {
    wordNo: 2258,
    word: "preoccupied",
    meaning: "（with 〜）（〜に）夢中になった，（〜で）頭がいっぱいで",
    sentence: "She is (   ) with work.",
    jp: "彼女は仕事のことで頭がいっぱいだ。",
    jpBlank: "彼女は仕事のことで(   )。",
    jpAnswer: "頭がいっぱいだ"
  },
  {
    wordNo: 2259,
    word: "prone",
    meaning: "（be - to do）（好ましくないことを）〜しがちである",
    sentence: "He is (   ) to catch colds.",
    jp: "彼は風邪をひきがちだ。",
    jpBlank: "彼は風邪を(   )。",
    jpAnswer: "ひきがちだ"
  },
  {
    wordNo: 2260,
    word: "apt",
    meaning: "（be - to do）（本来的に）〜する傾向がある",
    sentence: "This river is (   ) to dry up in summer.",
    jp: "この川は夏に干上がる傾向がある。",
    jpBlank: "この川は夏に干上がる(   )。",
    jpAnswer: "傾向がある"
  },
  {
    wordNo: 2261,
    word: "empirical",
    meaning: "経験［実験］による",
    sentence: "The conclusion is based on (   ) evidence.",
    jp: "結論は経験による証拠に基づいている。",
    jpBlank: "結論は(   )証拠に基づいている。",
    jpAnswer: "経験による"
  },
  {
    wordNo: 2262,
    word: "susceptible",
    meaning: "（to 〜）（〜の）影響を受けやすい",
    sentence: "Older people are (   ) to infection.",
    jp: "高齢者は感染症の影響を受けやすい。",
    jpBlank: "高齢者は感染症の(   )。",
    jpAnswer: "影響を受けやすい"
  },
  {
    wordNo: 2263,
    word: "pivotal",
    meaning: "極めて重要な",
    sentence: "She played a (   ) role.",
    jp: "彼女は極めて重要な役割を果たした。",
    jpBlank: "彼女は(   )役割を果たした。",
    jpAnswer: "極めて重要な"
  },
  {
    wordNo: 2264,
    word: "fabulous",
    meaning: "とても素敵な",
    sentence: "We stayed at a (   ) hotel.",
    jp: "私たちはとても素敵なホテルに泊まった。",
    jpBlank: "私たちは(   )ホテルに泊まった。",
    jpAnswer: "とても素敵な"
  },
  {
    wordNo: 2264,
    word: "fabulous",
    meaning: "莫大な",
    sentence: "He inherited a (   ) fortune.",
    jp: "彼は莫大な財産を相続した。",
    jpBlank: "彼は(   )財産を相続した。",
    jpAnswer: "莫大な"
  },
  {
    wordNo: 2265,
    word: "splendid",
    meaning: "素晴らしい",
    sentence: "She wore (   ) jewels.",
    jp: "彼女は素晴らしい宝石を身に着けていた。",
    jpBlank: "彼女は(   )宝石を身に着けていた。",
    jpAnswer: "素晴らしい"
  },
  {
    wordNo: 2266,
    word: "intriguing",
    meaning: "興味深い",
    sentence: "He told an (   ) story.",
    jp: "彼は興味深い話をした。",
    jpBlank: "彼は(   )話をした。",
    jpAnswer: "興味深い"
  },
  {
    wordNo: 2267,
    word: "ingenious",
    meaning: "独創的な",
    sentence: "They invented an (   ) device.",
    jp: "彼らは独創的な装置を発明した。",
    jpBlank: "彼らは(   )装置を発明した。",
    jpAnswer: "独創的な"
  },
  {
    wordNo: 2268,
    word: "affluent",
    meaning: "裕福な",
    sentence: "They live in an (   ) country.",
    jp: "彼らは裕福な国に住んでいる。",
    jpBlank: "彼らは(   )国に住んでいる。",
    jpAnswer: "裕福な"
  },
  {
    wordNo: 2269,
    word: "renowned",
    meaning: "有名な",
    sentence: "The town is (   ) for its cuisine.",
    jp: "その町は料理で有名だ。",
    jpBlank: "その町は料理で(   )。",
    jpAnswer: "有名だ"
  },
  {
    wordNo: 2270,
    word: "eminent",
    meaning: "著名な，地位が高い",
    sentence: "An (   ) scientist gave the lecture.",
    jp: "著名な科学者が講義をした。",
    jpBlank: "(   )科学者が講義をした。",
    jpAnswer: "著名な"
  },
  {
    wordNo: 2271,
    word: "conspicuous",
    meaning: "目立つ",
    sentence: "His red coat was (   ).",
    jp: "彼の赤いコートは目立った。",
    jpBlank: "彼の赤いコートは(   )。",
    jpAnswer: "目立った"
  },
  {
    wordNo: 2272,
    word: "adept",
    meaning: "（at 〜）（〜に）熟練した",
    sentence: "She is (   ) at solving problems.",
    jp: "彼女は問題の解決に熟練している。",
    jpBlank: "彼女は問題の解決に(   )。",
    jpAnswer: "熟練している"
  },
  {
    wordNo: 2273,
    word: "proficient",
    meaning: "熟達した",
    sentence: "He is (   ) in English.",
    jp: "彼は英語に熟達している。",
    jpBlank: "彼は英語に(   )。",
    jpAnswer: "熟達している"
  },
  {
    wordNo: 2274,
    word: "immense",
    meaning: "莫大な，膨大な",
    sentence: "They crossed an (   ) desert.",
    jp: "彼らは広大な砂漠を横断した。",
    jpBlank: "彼らは(   )砂漠を横断した。",
    jpAnswer: "広大な"
  },
  {
    wordNo: 2275,
    word: "unanimous",
    meaning: "満場一致の",
    sentence: "They reached a (   ) decision.",
    jp: "彼らは満場一致の決定に達した。",
    jpBlank: "彼らは(   )決定に達した。",
    jpAnswer: "満場一致の"
  },
  {
    wordNo: 2276,
    word: "reckless",
    meaning: "無謀な",
    sentence: "His (   ) driving caused the accident.",
    jp: "彼の無謀な運転が事故を起こした。",
    jpBlank: "彼の(   )運転が事故を起こした。",
    jpAnswer: "無謀な"
  },
  {
    wordNo: 2277,
    word: "futile",
    meaning: "無駄な",
    sentence: "They made a (   ) attempt.",
    jp: "彼らは無駄な試みをした。",
    jpBlank: "彼らは(   )試みをした。",
    jpAnswer: "無駄な"
  },
  {
    wordNo: 2278,
    word: "brutal",
    meaning: "残忍な",
    sentence: "The attack was (   ).",
    jp: "攻撃は残忍だった。",
    jpBlank: "攻撃は(   )。",
    jpAnswer: "残忍だった"
  },
  {
    wordNo: 2279,
    word: "ominous",
    meaning: "不吉な",
    sentence: "There was an (   ) silence.",
    jp: "不吉な沈黙があった。",
    jpBlank: "(   )沈黙があった。",
    jpAnswer: "不吉な"
  },
  {
    wordNo: 2280,
    word: "detrimental",
    meaning: "（to 〜）（〜に）有害な",
    sentence: "UV light can be (   ) to your eyesight.",
    jp: "紫外線は視力に有害なことがある。",
    jpBlank: "紫外線は視力に(   )ことがある。",
    jpAnswer: "有害な"
  },
  {
    wordNo: 2281,
    word: "wicked",
    meaning: "邪悪な",
    sentence: "The witch cast a (   ) spell.",
    jp: "魔女は邪悪な呪文をかけた。",
    jpBlank: "魔女は(   )呪文をかけた。",
    jpAnswer: "邪悪な"
  },
  {
    wordNo: 2282,
    word: "cynical",
    meaning: "冷笑的な",
    sentence: "He took a (   ) attitude toward life.",
    jp: "彼は人生に冷笑的な態度を取った。",
    jpBlank: "彼は人生に(   )態度を取った。",
    jpAnswer: "冷笑的な"
  },
  {
    wordNo: 2283,
    word: "savage",
    meaning: "（とても）容赦ない，どう猛な",
    sentence: "They suffered a (   ) attack.",
    jp: "彼らは容赦ない攻撃を受けた。",
    jpBlank: "彼らは(   )攻撃を受けた。",
    jpAnswer: "容赦ない"
  },
  {
    wordNo: 2284,
    word: "arbitrary",
    meaning: "独断的な，勝手な",
    sentence: "It was an (   ) decision.",
    jp: "それは独断的な決定だった。",
    jpBlank: "それは(   )決定だった。",
    jpAnswer: "独断的な"
  },
  {
    wordNo: 2285,
    word: "monotonous",
    meaning: "単調な",
    sentence: "The work was (   ).",
    jp: "その仕事は単調だった。",
    jpBlank: "その仕事は(   )。",
    jpAnswer: "単調だった"
  },
  {
    wordNo: 2286,
    word: "crude",
    meaning: "粗末な，粗野な",
    sentence: "They built a (   ) rope bridge.",
    jp: "彼らは粗末なつり橋を作った。",
    jpBlank: "彼らは(   )つり橋を作った。",
    jpAnswer: "粗末な"
  },
  {
    wordNo: 2286,
    word: "crude",
    meaning: "加工されていない",
    sentence: "The factory processes (   ) oil.",
    jp: "その工場は加工されていない石油である原油を処理する。",
    jpBlank: "その工場は(   )石油である原油を処理する。",
    jpAnswer: "加工されていない"
  },
  {
    wordNo: 2287,
    word: "extravagant",
    meaning: "法外な，金遣いが荒い",
    sentence: "He made an (   ) demand.",
    jp: "彼は法外な要求をした。",
    jpBlank: "彼は(   )要求をした。",
    jpAnswer: "法外な"
  },
  {
    wordNo: 2288,
    word: "obsolete",
    meaning: "廃れた",
    sentence: "The machine is now (   ).",
    jp: "その機械は今では廃れている。",
    jpBlank: "その機械は今では(   )。",
    jpAnswer: "廃れている"
  },
  {
    wordNo: 2289,
    word: "devoid",
    meaning: "（of 〜）（〜を完全に）欠いている",
    sentence: "His speech was (   ) of humor.",
    jp: "彼の話にはユーモアが全く欠けていた。",
    jpBlank: "彼の話にはユーモアが(   )。",
    jpAnswer: "全く欠けていた"
  },
  {
    wordNo: 2290,
    word: "scarce",
    meaning: "乏しい",
    sentence: "Food is (   ) in the region.",
    jp: "その地域では食料が乏しい。",
    jpBlank: "その地域では食料が(   )。",
    jpAnswer: "乏しい"
  },
  {
    wordNo: 2291,
    word: "solemn",
    meaning: "（場所，祝祭が）厳粛な，（音楽が）荘厳な",
    sentence: "They held a (   ) ceremony.",
    jp: "彼らは厳粛な儀式を行った。",
    jpBlank: "彼らは(   )儀式を行った。",
    jpAnswer: "厳粛な"
  },
  {
    wordNo: 2291,
    word: "solemn",
    meaning: "（態度が）真面目な",
    sentence: "He looked (   ).",
    jp: "彼は真面目な様子だった。",
    jpBlank: "彼は(   )様子だった。",
    jpAnswer: "真面目な"
  },
  {
    wordNo: 2292,
    word: "rigid",
    meaning: "硬い",
    sentence: "The cup is made of (   ) plastic.",
    jp: "カップは硬いプラスチック製だ。",
    jpBlank: "カップは(   )プラスチック製だ。",
    jpAnswer: "硬い"
  },
  {
    wordNo: 2292,
    word: "rigid",
    meaning: "（規則・行為・人などが）厳格な",
    sentence: "The school has (   ) rules.",
    jp: "学校には厳格な規則がある。",
    jpBlank: "学校には(   )規則がある。",
    jpAnswer: "厳格な"
  },
  {
    wordNo: 2293,
    word: "robust",
    meaning: "がっしりした，（経済が）活発な",
    sentence: "The bicycle has a (   ) frame.",
    jp: "その自転車はがっしりしたフレームを持つ。",
    jpBlank: "その自転車は(   )フレームを持つ。",
    jpAnswer: "がっしりした"
  },
  {
    wordNo: 2294,
    word: "tangible",
    meaning: "触れられる，明確な",
    sentence: "We need (   ) evidence.",
    jp: "私たちは明確な証拠を必要としている。",
    jpBlank: "私たちは(   )証拠を必要としている。",
    jpAnswer: "明確な"
  },
  {
    wordNo: 2295,
    word: "superficial",
    meaning: "表面的な",
    sentence: "He has only (   ) knowledge of history.",
    jp: "彼は歴史について表面的な知識しか持たない。",
    jpBlank: "彼は歴史について(   )知識しか持たない。",
    jpAnswer: "表面的な"
  },
  {
    wordNo: 2296,
    word: "spatial",
    meaning: "空間の",
    sentence: "The test measures (   ) awareness.",
    jp: "その検査は空間の認識能力を測る。",
    jpBlank: "その検査は(   )認識能力を測る。",
    jpAnswer: "空間の"
  },
  {
    wordNo: 2297,
    word: "hollow",
    meaning: "空洞の",
    sentence: "The tree has a (   ) trunk.",
    jp: "その木は幹が空洞の状態だ。",
    jpBlank: "その木は幹が(   )状態だ。",
    jpAnswer: "空洞の"
  },
  {
    wordNo: 2297,
    word: "hollow",
    meaning: "（物の表面が）くぼんだ",
    sentence: "He had (   ) cheeks.",
    jp: "彼はくぼんだ頬をしていた。",
    jpBlank: "彼は(   )頬をしていた。",
    jpAnswer: "くぼんだ"
  },
  {
    wordNo: 2297,
    word: "hollow",
    meaning: "うわべだけの",
    sentence: "It was a (   ) promise.",
    jp: "それはうわべだけの約束だった。",
    jpBlank: "それは(   )約束だった。",
    jpAnswer: "うわべだけの"
  },
  {
    wordNo: 2298,
    word: "homogeneous",
    meaning: "均質の，同種の",
    sentence: "The group is culturally (   ).",
    jp: "その集団は文化的に均質だ。",
    jpBlank: "その集団は文化的に(   )。",
    jpAnswer: "均質だ"
  },
  {
    wordNo: 2299,
    word: "feasible",
    meaning: "（計画・方法などが）実現［実行］可能な",
    sentence: "The plan is technically (   ).",
    jp: "その計画は技術的に実行可能だ。",
    jpBlank: "その計画は技術的に(   )。",
    jpAnswer: "実行可能だ"
  },
  {
    wordNo: 2300,
    word: "viable",
    meaning: "（計画などが）実行可能な",
    sentence: "They offered a (   ) alternative.",
    jp: "彼らは実行可能な代替案を提示した。",
    jpBlank: "彼らは(   )代替案を提示した。",
    jpAnswer: "実行可能な"
  }
]
  };


  // ====== 状態 ======
  let currentUnit = [];
  let currentIndex = 0;
  let wrongWords = [];
  let isRandom = false;
  let quizMode = "normal"; // normal | sessionReview
  let consecutiveCorrect = 0;
  let inputStartTime = null;
  let animSerial = 0;
  let animMode = "simple";
  /** 音声: true のとき次は単語、false のとき次は例文（交互） */
  let speechNextIsWord = true;
  let quizDirection = "jaToEn"; // jaToEn | enToJa

  // ====== DOM ======
  const home = document.getElementById("home");
  const quiz = document.getElementById("quiz");
  const resultScreen = document.getElementById("resultScreen");
  const themeToggle = document.getElementById("themeToggle");

  const sentenceEl = document.getElementById("sentence");
  const jpEl = document.getElementById("jp");
  const input = document.getElementById("answerInput");
  const resultEl = document.getElementById("result");
  const progress = document.getElementById("progress");

  const judgeBtn = document.getElementById("judgeBtn");
  const nextBtn = document.getElementById("nextBtn");
  const speakBtn = document.getElementById("speakBtn");
  const reviewBtn = document.getElementById("reviewBtn");
  const backHomeBtn = document.getElementById("backHome");
  const meaningEl = document.getElementById("meaning");
  const etymologyEl = document.getElementById("etymology");
  const etymologyStoryEl = document.getElementById("etymologyStory");
  const exampleImagePanel = document.getElementById("exampleImagePanel");
  const exampleImageEl = document.getElementById("exampleImage");
  const exampleImageCaptionEl = document.getElementById("exampleImageCaption");
  const exampleImageSourceEl = document.getElementById("exampleImageSource");
  const exampleImageLicenseEl = document.getElementById("exampleImageLicense");
  const exampleImageCreditsEl = document.getElementById("exampleImageCredits");
  const etymologySourceEl = document.getElementById("etymologySource");
  const pronunciationEl = document.getElementById("pronunciation");
  const rangeStartInput = document.getElementById("rangeStart");
  const rangeEndInput = document.getElementById("rangeEnd");
  const rangeCountSelect = document.getElementById("rangeCount");
  const rangeLimitToggle = document.getElementById("rangeLimitToggle");
  const rangeCountField = document.getElementById("rangeCountField");
  const rangeSizeHint = document.getElementById("rangeSizeHint");
  const rangeModeInputs = document.querySelectorAll('input[name="rangeMode"]');
  const rangeTestBtn = document.getElementById("rangeTestBtn");
  const appModal = document.getElementById("appModal");
  const appModalBackdrop = document.getElementById("appModalBackdrop");
  const appModalTitle = document.getElementById("appModalTitle");
  const appModalMessage = document.getElementById("appModalMessage");
  const appModalCancel = document.getElementById("appModalCancel");
  const appModalOk = document.getElementById("appModalOk");


  // ====== Word Animation DOM ======
  const animModeEl = document.getElementById("animMode");
  const matchRateEl = document.getElementById("matchRate");
  const wordStageEl = document.getElementById("wordStage");
  const wordSilhouetteEl = document.getElementById("wordSilhouette");
  const wordRippleEl = document.getElementById("wordRipple");
  const wordFallingEl = document.getElementById("wordFalling");
  const wordBreakLayerEl = document.getElementById("wordBreakLayer");
  const quizCardEl = document.querySelector("#quiz .card");
  const globalFxEl = document.getElementById("globalFx");
  const comboDisplayEl = document.getElementById("comboDisplay");
  let appModalResolve = null;
  let appModalIsConfirm = false;

  function closeAppModal(result) {
    if (!appModal || !appModalResolve) return;
    appModal.classList.add("hidden");
    const resolve = appModalResolve;
    appModalResolve = null;
    appModalIsConfirm = false;
    resolve(result);
  }

  function openAppModal({
    title = "お知らせ",
    message = "",
    okText = "はい",
    cancelText = "キャンセル",
    isConfirm = false
  }) {
    if (!appModal || !appModalTitle || !appModalMessage || !appModalOk || !appModalCancel) {
      return Promise.resolve(isConfirm ? false : true);
    }

    appModalTitle.textContent = title;
    appModalMessage.textContent = message;
    appModalOk.textContent = okText;
    appModalCancel.textContent = cancelText;
    appModalCancel.classList.toggle("hidden", !isConfirm);
    appModal.classList.remove("hidden");
    appModalIsConfirm = isConfirm;

    return new Promise(resolve => {
      appModalResolve = resolve;
      setTimeout(() => appModalOk.focus(), 0);
    });
  }

  function showAppAlert(message, title = "お知らせ") {
    return openAppModal({ title, message, isConfirm: false, okText: "はい" });
  }

  function showAppConfirm(message, title = "確認") {
    return openAppModal({
      title,
      message,
      isConfirm: true,
      okText: "はい",
      cancelText: "いいえ"
    });
  }

  appModalOk?.addEventListener("click", () => closeAppModal(true));
  appModalCancel?.addEventListener("click", () => closeAppModal(false));
  appModalBackdrop?.addEventListener("click", () => {
    if (!appModalIsConfirm) closeAppModal(true);
  });
  document.addEventListener(
    "keydown",
    e => {
      if (!appModal || appModal.classList.contains("hidden")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeAppModal(appModalIsConfirm ? false : true);
        return;
      }
      if (e.key === "Enter" || e.key === "NumpadEnter") {
        e.preventDefault();
        e.stopPropagation();
        closeAppModal(true);
      }
    },
    true
  );



  // Unit一覧（番号ボタン）は非表示 — 範囲テスト・ランダム出題のみ使用

  // ====== 設定 ======
  const settingsToggle = document.getElementById("settingsToggle");
  const settingsPanel = document.getElementById("settingsPanel");
  settingsToggle.addEventListener("click", () => {
    const opened = !settingsPanel.classList.toggle("hidden");
    settingsToggle.setAttribute("aria-expanded", String(opened));
  });
  const imageToggle = document.getElementById("imageToggle");
  imageToggle.checked = localStorage.getItem("quizImage") === "1";
  imageToggle.addEventListener("change", () => {
    localStorage.setItem("quizImage", imageToggle.checked ? "1" : "0");
  });
  const randomToggleEl = document.getElementById("randomToggle");
  const etymologyToggle = document.getElementById("etymologyToggle");
  etymologyToggle.checked = localStorage.getItem("quizEtymology") === "1";
  etymologyToggle.addEventListener("change", () => {
    localStorage.setItem("quizEtymology", etymologyToggle.checked ? "1" : "0");
  });
  const pronunciationToggle = document.getElementById("pronunciationToggle");
  pronunciationToggle.checked = localStorage.getItem("quizPronunciation") === "1";
  pronunciationToggle.addEventListener("change", () => {
    localStorage.setItem("quizPronunciation", pronunciationToggle.checked ? "1" : "0");
  });
  const savedRandom = localStorage.getItem("quizRandom") === "1";
  isRandom = savedRandom;
  if (randomToggleEl) randomToggleEl.checked = savedRandom;

  if (randomToggleEl) {
    randomToggleEl.onchange = e => {
      isRandom = e.target.checked;
      localStorage.setItem("quizRandom", isRandom ? "1" : "0");
    };
  }

  const getSelectedQuizDirection = () => {
    const checked = document.querySelector('input[name="quizDirection"]:checked');
    return checked?.value === "enToJa" ? "enToJa" : "jaToEn";
  };

  const quizDirectionInputs = document.querySelectorAll('input[name="quizDirection"]');
  const savedDirection = localStorage.getItem("quizDirection");
  if (savedDirection === "enToJa" || savedDirection === "jaToEn") {
    quizDirection = savedDirection;
    const savedInput = document.querySelector(`input[name="quizDirection"][value="${savedDirection}"]`);
    if (savedInput) savedInput.checked = true;
  }

  quizDirectionInputs.forEach(el => {
    el.addEventListener("change", () => {
      quizDirection = getSelectedQuizDirection();
      localStorage.setItem("quizDirection", quizDirection);
    });
  });

  const getSelectedRangeMode = () => {
    const checked = document.querySelector('input[name="rangeMode"]:checked');
    return checked?.value === "weak" ? "weak" : "normal";
  };

  const persistRangeInputs = () => {
    if (rangeStartInput) localStorage.setItem("quizRangeStart", rangeStartInput.value);
    if (rangeEndInput) localStorage.setItem("quizRangeEnd", rangeEndInput.value);
    if (rangeCountSelect) localStorage.setItem("quizRangeCount", rangeCountSelect.value);
    if (rangeLimitToggle) {
      localStorage.setItem("quizRangeLimitEnabled", rangeLimitToggle.checked ? "1" : "0");
    }
    localStorage.setItem("quizRangeMode", getSelectedRangeMode());
  };

  const bindRangeInput = (el) => {
    if (!el) return;
    el.addEventListener("change", () => {
      updateRangeCountOptions();
      persistRangeInputs();
    });
    el.addEventListener("input", () => {
      updateRangeCountOptions();
      persistRangeInputs();
    });
    el.addEventListener("blur", persistRangeInputs);
  };

  function syncRangeUiState() {
    const mode = getSelectedRangeMode();
    if (mode === "weak" && rangeLimitToggle) {
      rangeLimitToggle.checked = true;
    }
    const limitOn = !!rangeLimitToggle?.checked;
    rangeCountField?.classList.toggle("hidden", !limitOn);
    updateRangeCountOptions();
  }

  function updateRangeCountOptions() {
    const allWords = getAllWords();
    const maxNumber = allWords.reduce((max, entry) => Math.max(max, entry.number || 0), 0);
    const start = Number.parseInt(rangeStartInput?.value || "", 10);
    const end = Number.parseInt(rangeEndInput?.value || "", 10);
    const hasValidRange =
      Number.isInteger(start) &&
      Number.isInteger(end) &&
      start >= 1 &&
      end >= 1 &&
      start <= maxNumber &&
      end <= maxNumber &&
      start <= end;

    if (!hasValidRange) {
      rangeSizeHint?.classList.add("hidden");
      if (rangeCountSelect) {
        rangeCountSelect.innerHTML = "";
        rangeCountSelect.disabled = true;
      }
      return;
    }

    const rangeWords = getWordsInRange(allWords, start, end);
    const rangeSize = rangeWords.length;

    if (rangeSizeHint) {
      rangeSizeHint.textContent = `この範囲: ${rangeSize}問`;
      rangeSizeHint.classList.remove("hidden");
    }

    if (!rangeCountSelect || !rangeLimitToggle?.checked) return;

    const savedCount = Number.parseInt(localStorage.getItem("quizRangeCount") || "", 10);
    const defaultCount = Number.isInteger(savedCount)
      ? savedCount
      : Math.max(1, Math.min(30, rangeSize - 1));

    rangeCountSelect.disabled = rangeSize < 1;
    rangeCountSelect.innerHTML = "";
    for (let i = 1; i <= rangeSize; i++) {
      const option = document.createElement("option");
      option.value = String(i);
      option.textContent = String(i);
      rangeCountSelect.appendChild(option);
    }

    const selectedCount = Math.max(1, Math.min(defaultCount, rangeSize));
    rangeCountSelect.value = String(selectedCount);
  }

  if (rangeStartInput) {
    const s = localStorage.getItem("quizRangeStart");
    if (s !== null) rangeStartInput.value = s;
    bindRangeInput(rangeStartInput);
  }
  if (rangeEndInput) {
    const s = localStorage.getItem("quizRangeEnd");
    if (s !== null) rangeEndInput.value = s;
    bindRangeInput(rangeEndInput);
  }
  if (rangeLimitToggle) {
    rangeLimitToggle.checked = localStorage.getItem("quizRangeLimitEnabled") === "1";
    rangeLimitToggle.addEventListener("change", () => {
      if (getSelectedRangeMode() === "weak") {
        rangeLimitToggle.checked = true;
      }
      syncRangeUiState();
      persistRangeInputs();
    });
  }
  if (rangeCountSelect) {
    rangeCountSelect.addEventListener("change", persistRangeInputs);
  }
  rangeModeInputs.forEach(radio => {
    const savedMode = localStorage.getItem("quizRangeMode");
    if (savedMode && radio.value === savedMode) radio.checked = true;
    radio.addEventListener("change", () => {
      syncRangeUiState();
      persistRangeInputs();
    });
  });
  syncRangeUiState();

  // アニメ演出モード
  if (animModeEl) {
    animMode = localStorage.getItem("animMode") || "simple";
    animModeEl.value = animMode;
    animModeEl.onchange = e => {
      animMode = e.target.value;
      localStorage.setItem("animMode", animMode);
    };
  }

  // テーマ切り替え
  if (themeToggle) {
    const moonIconPath = "images/月のアイコン.png";
    const setThemeIcon = isDark => {
      if (isDark) {
        themeToggle.textContent = "☀";
        return;
      }
      themeToggle.innerHTML = `<img src="${moonIconPath}" alt="月アイコン" class="theme-icon">`;
    };

    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
      document.body.classList.add("dark");
    }
    setThemeIcon(savedTheme === "dark");

    themeToggle.onclick = () => {
      const isDark = document.body.classList.toggle("dark");
      setThemeIcon(isDark);
      localStorage.setItem("theme", isDark ? "dark" : "light");
    };
  }

  const homeBtn = document.getElementById("homeBtn");

  homeBtn.style.display = "none";

homeBtn.onclick = async () => {
  const shouldGoHome = await showAppConfirm("クイズを中断してホームに戻りますか？", "確認");
  if (shouldGoHome) {
    hideExampleImage();
    quiz.classList.add("hidden");
    resultScreen.classList.add("hidden");
    home.classList.remove("hidden");

    currentUnit = [];
    currentIndex = 0;
    wrongWords = [];
    quizMode = "normal";

    homeBtn.style.display = "none";
  }
};

  // ====== 開始 ======
  function startUnit(key) {
    const unitWords = units[key].map(entry => ({ ...entry }));
    startQuizWithWords(unitWords, "normal");
  }

  function startQuizWithWords(words, mode = "normal", options = {}) {
    quizMode = mode;
    quizDirection = getSelectedQuizDirection();
    currentUnit = [...words];
    if (!options.skipShuffle && isRandom) shuffle(currentUnit);

    currentIndex = 0;
    wrongWords = [];
    consecutiveCorrect = 0;
    inputStartTime = null;

    home.classList.add("hidden");
    quiz.classList.remove("hidden");

    homeBtn.style.display = "block";

    showCard();
  }

  // ====== 表示 ======
  function jpMainText(jp) {
    return (jp || "").replace(/（[^）]*）/g, "");
  }

  function formatJpBlankForDisplay(jpBlank, jp, jpAnswer) {
    const BLANK = "(   )";
    // 括弧内の補足訳が解答の場合もあるため、補足を一律削除しない。
    if (jpBlank && jpBlank.split(BLANK).length === 2 && jpBlank.replace(BLANK, jpAnswer) === jp) {
      return jpBlank;
    }
    if (jp && jpAnswer && jp.includes(jpAnswer)) return jp.replace(jpAnswer, BLANK);
    return jpBlank || "";
  }

  function showCard() {
    const q = currentUnit[currentIndex];

    speechNextIsWord = true;

    if (quizDirection === "enToJa") {
      sentenceEl.textContent = sentenceForDisplay(q);
      jpEl.textContent = formatJpBlankForDisplay(q.jpBlank, q.jp, q.jpAnswer);
      input.placeholder = "日本語を入力";
      quiz.classList.add("mode-en-to-ja");
    } else {
      sentenceEl.textContent = q.sentence;
      jpEl.textContent = q.jp;
      input.placeholder = "";
      quiz.classList.remove("mode-en-to-ja");
    }

    input.value = "";
    input.disabled = false;
    judgeBtn.disabled = false;
    inputStartTime = null;

    resultEl.textContent = "";
    resultEl.className = "";

    meaningEl.textContent = "";
    meaningEl.classList.add("hidden");
    hideEtymology();
    hideExampleImage();
    quiz.classList.toggle("image-mode", imageToggle.checked);
    quiz.classList.toggle("reading-mode", pronunciationToggle.checked);
    showPronunciation(q, quizDirection === "enToJa" && pronunciationToggle.checked);

    matchRateEl?.classList.add("hidden");

    // レイヤー状態リセット
    wordStageEl?.classList.add("hidden");
    wordStageEl?.classList.remove("state-correct", "state-incorrect");
    wordFallingEl?.classList.remove("anim-correct", "anim-wrong-shift", "anim-wrong-rotate", "anim-wrong-drift", "anim-wrong-ugly");
    wordRippleEl?.classList.remove("play");
    if (wordBreakLayerEl) {
      wordBreakLayerEl.innerHTML = "";
      wordBreakLayerEl.classList.remove("play");
    }

    // コンボ表示リセット
    if (comboDisplayEl) {
      comboDisplayEl.classList.add("hidden");
      comboDisplayEl.classList.remove("tier-1", "tier-2", "play");
      comboDisplayEl.textContent = "";
    }

    // 全画面FX状態リセット
    document.body.classList.remove(
      "scene-correct",
      "scene-incorrect",
      "scene-hold",
      "scene-audio-pulse",
      "fx-combo-1",
      "fx-combo-2"
    );
    if (globalFxEl) {
      globalFxEl.classList.add("hidden");
      globalFxEl.classList.remove("scene-hold");
      const particlesWrap = globalFxEl.querySelector(".fx-particles");
      if (particlesWrap) particlesWrap.innerHTML = "";
    }

    nextBtn.classList.add("hidden");
    speakBtn.classList.add("hidden");

    const numberLabel = q.number ? `No.${q.number} ` : "";
    progress.textContent = `${numberLabel}${currentIndex + 1} / ${currentUnit.length}`;
    window.scrollTo?.(0, 0);
    input.focus({ preventScroll: true });
  }

  // ====== Word Animation helpers ======
  function normalizeWord(str) {
    return (str || "")
      .normalize("NFKC")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function hideEtymology() {
    etymologyEl.classList.add("hidden");
    etymologyStoryEl.textContent = "";
    etymologySourceEl.removeAttribute("href");
  }

  function showEtymologyDetails(q) {
    const detail = etymologyDetails[q.wordNo];
    etymologyStoryEl.textContent = detail?.story || etymologies[q.wordNo] || "語源未収録";
    if (detail?.source) etymologySourceEl.href = detail.source;
    etymologyEl.classList.remove("hidden");
  }

  function hideExampleImage() {
    quiz.classList.remove("with-example-image");
    exampleImagePanel.classList.add("hidden");
    exampleImageEl.onload = null;
    exampleImageEl.onerror = null;
    exampleImageEl.removeAttribute("src");
    exampleImageEl.alt = "";
    exampleImageCreditsEl.open = false;
  }

  function showExampleImage(q) {
    const selection = exampleImages[q.wordNo + "|" + q.sentence];
    const picture = selection && (exampleImageAssets[selection.image] || etymologyImages[selection.image]);
    if (!picture) return false;
    exampleImageCaptionEl.textContent = selection.caption;
    exampleImageEl.alt = selection.caption;
    exampleImageSourceEl.textContent = picture.artist || "Wikimedia Commons";
    exampleImageSourceEl.href = picture.page;
    exampleImageLicenseEl.textContent = picture.license;
    exampleImageLicenseEl.href = picture.licenseUrl || picture.page;
    let triedOriginal = false;
    exampleImageEl.onerror = () => {
      if (picture.originalUrl && !triedOriginal) {
        triedOriginal = true;
        exampleImageEl.src = picture.originalUrl;
        return;
      }
      exampleImageEl.classList.add("hidden");
      exampleImageCaptionEl.textContent = selection.caption + "（画像は出典リンクから確認できます）";
      exampleImageCreditsEl.open = true;
    };
    exampleImageEl.onload = () => exampleImageEl.classList.remove("hidden");
    exampleImageEl.classList.remove("hidden");
    exampleImagePanel.classList.remove("hidden");
    quiz.classList.add("with-example-image");
    exampleImageEl.src = picture.url;
    return true;
  }

  function getPronunciation(q) {
    return contextualPronunciations[q.wordNo + "|" + q.sentence] ||
      pronunciations[q.word.toLowerCase()] || "";
  }

  function showPronunciation(q, show) {
    const reading = show ? getPronunciation(q) : "";
    pronunciationEl.textContent = reading ? `読み方：${reading}` : "";
    pronunciationEl.classList.toggle("hidden", !reading);
  }

  function normalizeJapanese(str) {
    return (str || "").trim().normalize("NFKC");
  }

  function normalizeAnswer(str, direction = quizDirection) {
    return direction === "enToJa" ? normalizeJapanese(str) : normalizeWord(str);
  }

  function sentenceForDisplay(q) {
    return (q.sentence || "").replace(/\(\s+\)/g, q.word);
  }

  function getCorrectAnswer(q) {
    return quizDirection === "enToJa" ? q.jpAnswer : q.word;
  }

  // 挿入・削除・置換・隣接文字の入れ替えを各1文字の誤りとして数える。
  function calcMatchRate(userStr, targetStr, direction = quizDirection) {
    const u = Array.from(normalizeAnswer(userStr, direction));
    const t = Array.from(normalizeAnswer(targetStr, direction));
    const maxLen = Math.max(u.length, t.length);
    if (maxLen === 0) return 100;
    let previous = Array.from({length: t.length + 1}, (_, i) => i);
    let beforePrevious = previous;
    for (let i = 1; i <= u.length; i++) {
      const row = [i];
      for (let j = 1; j <= t.length; j++) {
        row[j] = Math.min(previous[j] + 1, row[j - 1] + 1,
          previous[j - 1] + (u[i - 1] === t[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && u[i - 1] === t[j - 2] && u[i - 2] === t[j - 1]) {
          row[j] = Math.min(row[j], beforePrevious[j - 2] + 1);
        }
      }
      beforePrevious = previous;
      previous = row;
    }
    const distance = previous[t.length];
    return distance === 0 ? 100 : Math.min(99, Math.round((1 - distance / maxLen) * 100));
  }

  function getComboTier(count) {
    if (count >= 5) return 2;
    if (count >= 3) return 1;
    return 0;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function randBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  // --- Audio (WebAudio) ---
  let audioCtx = null;
  function ensureAudioCtx() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
    return audioCtx;
  }

  // スマホ対策：AudioContextはユーザー操作直後にresumeしないと無音になりがち
  function primeAudio() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  function playTone(freq, durationMs, type = "sine", gainValue = 0.03) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;

      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + durationMs / 1000 + 0.02);
    } catch {
      // 音が鳴らなくても学習体験は止めない
    }
  }

  let correct2AudioEl = null;
  function playCorrect2Sound() {
    primeAudio();
    try {
      if (!correct2AudioEl) {
        correct2AudioEl = new Audio("クイズ正解2.mp3");
        correct2AudioEl.preload = "auto";
      }
      correct2AudioEl.pause();
      correct2AudioEl.currentTime = 0;
      void correct2AudioEl.play().catch(() => {});
    } catch {
      // ignore
    }
  }

  function playJudgeSound(kind) {
    // kind: fall / click / wrong / correct2（correct2 はクイズ正解2.mp3）
    // 正解時：刺さりにくい（低め・サイン寄り・音量控えめ）
    if (kind === "fallCorrect") playTone(560, 45, "sine", 0.012);
    if (kind === "fallWrong") playTone(190, 65, "triangle", 0.012);
    if (kind === "fall") playTone(520, 55, "sine", 0.012);

    // 正解時クリック：高音域より「ふわっとした短い音」（2音）
    if (kind === "click") {
      playTone(880, 75, "sine", 0.018);
      setTimeout(() => playTone(1320, 55, "sine", 0.009), 12);
    }
    if (kind === "correct2") playCorrect2Sound();
    if (kind === "wrong") playTone(180, 140, "triangle", 0.018);
  }

  function scheduleFallingRhythm(serial, fallDurationMs, isExact) {
    if (!fallDurationMs || fallDurationMs < 1) return;
    const beats = isExact ? 3 : 4;
    const baseAt = Math.round(fallDurationMs * 0.22);
    for (let i = 0; i < beats; i++) {
      const t = baseAt + Math.round((fallDurationMs * 0.58) * (i / (beats - 1)));
      setTimeout(() => {
        if (serial !== animSerial) return;
        playJudgeSound(isExact ? "fallCorrect" : "fallWrong");
        triggerAudioPulse();
      }, t);
    }
  }

  function createBreakdown(userDisplay, matchRate) {
    if (!wordBreakLayerEl) return;
    wordBreakLayerEl.innerHTML = "";

    const text = normalizeWord(userDisplay);
    const chars = text.split("");
    const mismatch = 1 - matchRate / 100;

    // mismatchが大きいほど飛び散る（違和感増幅）
    const scatterX = 10 + mismatch * 18;
    const scatterY = 20 + mismatch * 35;
    const scatterRot = 45 + mismatch * 120;
    const baseDelay = 60 + mismatch * 90;

    chars.forEach(ch => {
      const span = document.createElement("span");
      span.className = "break-char" + (ch === " " ? " space" : "");
      span.textContent = ch === " " ? " " : ch;

      const dx = randBetween(-scatterX, scatterX);
      const dy = randBetween(-scatterY * 0.9, -scatterY * 0.2);
      const dr = randBetween(-scatterRot, scatterRot);
      const delay = Math.round(Math.random() * baseDelay);

      span.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      span.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      span.style.setProperty("--dr", `${dr.toFixed(1)}deg`);
      span.style.setProperty("--delay", `${delay}ms`);

      wordBreakLayerEl.appendChild(span);
    });
  }

  function runWordAnimation({
    userDisplay,
    userNorm,
    correctDisplay,
    correctNorm,
    isExact,
    matchRate,
    comboTier,
    elapsedMs
  }) {
    const serial = ++animSerial;

    if (!wordStageEl || !wordFallingEl || !wordSilhouetteEl) return 700;

    // Stage位置合わせ（カード内で入力位置と重ねる）
    if (quizCardEl) {
      const cardRect = quizCardEl.getBoundingClientRect();
      const inputRect = input.getBoundingClientRect();
      const stageY = (inputRect.top - cardRect.top) + inputRect.height * 0.55;
      wordStageEl.style.top = `${stageY}px`;
      wordStageEl.style.left = `${inputRect.left - cardRect.left + inputRect.width / 2}px`;
      wordStageEl.style.width = `${inputRect.width}px`;
    }

    // mode + combo
    wordStageEl.classList.remove("anim-mode-simple", "anim-mode-neon", "anim-mode-pop");
    wordStageEl.classList.add(`anim-mode-${animMode}`);

    wordStageEl.classList.remove("combo-tier-0", "combo-tier-1", "combo-tier-2");
    wordStageEl.classList.add(`combo-tier-${comboTier}`);

    // コンボ上位は色で気持ちよさを強化
    if (comboTier >= 2) {
      if (animMode === "simple") wordStageEl.style.setProperty("--glow", "rgba(124, 58, 237, 0.95)");
      if (animMode === "neon") wordStageEl.style.setProperty("--glow", "rgba(217, 70, 239, 0.95)");
      if (animMode === "pop") wordStageEl.style.setProperty("--glow", "rgba(249, 115, 22, 0.95)");
      wordStageEl.style.setProperty("--rippleBoost", "1.55");
    } else if (comboTier === 1) {
      wordStageEl.style.setProperty("--rippleBoost", "1.25");
    }

    // speed連動（速いほど短く・ズレにくく）
    const elapsedClamped = Math.max(0, Math.min(2500, elapsedMs || 0));
    const fastness = Math.max(0, Math.min(1, 1 - elapsedClamped / 2500)); // 1=超速い
    const fallDuration = Math.round(lerp(900, 560, fastness));

    wordStageEl.style.setProperty("--fallDuration", `${fallDuration}ms`);
    wordStageEl.style.setProperty("--startY", `${Math.round(-140 - (1 - fastness) * 20)}px`);

    // 影の濃さ（不正解ほど徐々に濃く、かつ一致率が低いほど濃く）
    const mismatch = 1 - matchRate / 100;
    const silhEnd = Math.min(0.9, 0.58 + mismatch * 0.36);
    wordStageEl.style.setProperty("--silhEndOpacity", silhEnd.toFixed(2));

    // テキスト更新
    wordSilhouetteEl.textContent = correctDisplay;
    wordFallingEl.textContent = isExact
      ? correctDisplay
      : ((userDisplay && userDisplay.trim().length > 0) ? userDisplay : correctDisplay);
    wordRippleEl?.classList.remove("play");
    if (wordBreakLayerEl) {
      wordBreakLayerEl.innerHTML = "";
      wordBreakLayerEl.classList.remove("play");
    }

    // 初期状態クラス
    wordStageEl.classList.remove("state-correct", "state-incorrect");
    wordFallingEl.classList.remove("anim-correct", "anim-wrong-shift", "anim-wrong-rotate", "anim-wrong-drift", "anim-wrong-ugly");

    // --- 正解 ---
    if (isExact) {
      wordStageEl.classList.add("state-correct");
      wordFallingEl.classList.add("anim-correct");

      wordStageEl.classList.remove("state-incorrect");

      // リズム音（落下中）
      scheduleFallingRhythm(serial, fallDuration, true);

      // 波紋（余韻）
      const rippleAt = Math.round(fallDuration * 0.78);
      setTimeout(() => {
        if (serial !== animSerial) return;
        if (!wordRippleEl) return;
        wordRippleEl.classList.remove("play");
        void wordRippleEl.offsetWidth; // 再生を確実にする
        wordRippleEl.classList.add("play");
        // 正解音2は judge 側で読み上げに合わせて再生
      }, rippleAt);

      // 表示開始
      wordStageEl.classList.remove("hidden");
      return fallDuration;
    }

    // --- 不正解 ---
    wordStageEl.classList.add("state-incorrect");

    // ランダム演出（少しズレ / 回転 / 横にズレ続ける）
    // 不一致が大きいほど「歪み拒否（ugly）」に寄せる
    const variants = ["shift", "rotate", "drift", "ugly"];
    let variant = variants[Math.floor(Math.random() * variants.length)];
    if (mismatch >= 0.18 && Math.random() < 0.55 + mismatch * 0.25) variant = "ugly";
    if (matchRate < 75 && Math.random() < 0.75) variant = "ugly";

    // 速いほどズレを減らす（ぴったり一致しやすく）
    const driftFactor = 0.85 + (1 - fastness) * 0.55;
    const driftBase = (mismatch * 20 + 6) * driftFactor;

    const endX = randBetween(-driftBase, driftBase);
    const endRot = randBetween(-driftBase * 0.12, driftBase * 0.12);
    const driftX = randBetween(-driftBase, driftBase);

    // "気持ち悪い"ほど、ズレを強める（歪み拒否）
    if (variant === "ugly") {
      const uglyEndX = endX * randBetween(1.25, 1.9);
      const uglyEndRot = endRot * randBetween(1.35, 2.1);
      const jitterX = randBetween(-Math.abs(uglyEndX) * 0.35, Math.abs(uglyEndX) * 0.35);
      const jitterY = randBetween(-14 - mismatch * 22, -4 - mismatch * 10);
      const jitterRot = randBetween(-Math.abs(uglyEndRot) * 0.75, Math.abs(uglyEndRot) * 0.75);

      wordStageEl.style.setProperty("--startY", `${Math.round(-190 - (1 - fastness) * 30)}px`);
      wordStageEl.style.setProperty("--endX", `${uglyEndX.toFixed(1)}px`);
      wordStageEl.style.setProperty("--endRot", `${uglyEndRot.toFixed(2)}deg`);
      wordStageEl.style.setProperty("--jitterX", `${jitterX.toFixed(1)}px`);
      wordStageEl.style.setProperty("--jitterY", `${jitterY.toFixed(1)}px`);
      wordStageEl.style.setProperty("--jitterRot", `${jitterRot.toFixed(2)}deg`);

      wordFallingEl.classList.add("anim-wrong-ugly");
    } else if (variant === "shift") {
      wordStageEl.style.setProperty("--endX", `${endX.toFixed(1)}px`);
      wordStageEl.style.setProperty("--endRot", `${endRot.toFixed(2)}deg`);
      wordFallingEl.classList.add("anim-wrong-shift");
    } else if (variant === "rotate") {
      wordStageEl.style.setProperty("--endX", `${endX.toFixed(1)}px`);
      wordStageEl.style.setProperty("--endRot", `${endRot.toFixed(2)}deg`);
      wordFallingEl.classList.add("anim-wrong-rotate");
    } else {
      wordStageEl.style.setProperty("--endX", `0px`);
      wordStageEl.style.setProperty("--endRot", `${endRot.toFixed(2)}deg`);
      wordStageEl.style.setProperty("--driftX", `${driftX.toFixed(1)}px`);
      wordFallingEl.classList.add("anim-wrong-drift");
    }

    // （不正解）落下中のリズム音を鈍く
    // ※ズレ/歪み演出は別で強制されるので、ここは気持ち悪さの質感に寄せる
    scheduleFallingRhythm(serial, fallDuration, false);

    // 入力単語の崩壊（分解して消える）
    const breakAt = Math.round(fallDuration * 0.64);
    setTimeout(() => {
      if (serial !== animSerial) return;
      if (!wordBreakLayerEl) return;
      createBreakdown(userDisplay || "", matchRate);
      wordBreakLayerEl.classList.remove("play");
      void wordBreakLayerEl.offsetWidth;
      wordBreakLayerEl.classList.add("play");
      playJudgeSound("wrong");
    }, breakAt);

    wordStageEl.classList.remove("hidden");
    return fallDuration;
  }

  // ====== Global scene FX helpers ======
  let sceneSerial = 0;
  let audioPulseSerial = 0;

  function setComboClass(comboTier) {
    document.body.classList.remove("fx-combo-1", "fx-combo-2");
    if (comboTier >= 2) document.body.classList.add("fx-combo-2");
    else if (comboTier === 1) document.body.classList.add("fx-combo-1");
  }

  function showGlobalFx() {
    if (!globalFxEl) return;
    globalFxEl.classList.remove("hidden");
  }

  function hideGlobalFxLater(serial, ms) {
    if (!globalFxEl) return;
    setTimeout(() => {
      if (serial !== sceneSerial) return;
      globalFxEl.classList.add("hidden");
      const particlesWrap = globalFxEl.querySelector(".fx-particles");
      if (particlesWrap) particlesWrap.innerHTML = "";
    }, ms);
  }

  function triggerAudioPulse() {
    const body = document.body;
    const serial = ++audioPulseSerial;
    body.classList.remove("scene-audio-pulse");
    // 小さな揺れは毎回付け直す
    body.classList.add("scene-audio-pulse");
    setTimeout(() => {
      if (serial !== audioPulseSerial) return;
      body.classList.remove("scene-audio-pulse");
    }, 90);
  }

  function createParticles(comboTier) {
    if (!globalFxEl) return;
    const wrap = globalFxEl.querySelector(".fx-particles");
    if (!wrap) return;
    wrap.innerHTML = "";

    const count = comboTier >= 2 ? 52 : (comboTier === 1 ? 36 : 24);
    const spread = comboTier >= 2 ? 340 : (comboTier === 1 ? 280 : 220);
    const centerX = window.innerWidth * 0.5;
    const centerY = window.innerHeight * 0.42;

    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "p";

      // start/end: center -> random direction
      const a = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.7) * spread;
      const ex = Math.cos(a) * r;
      const ey = Math.sin(a) * r;

      // ほぼ中心開始
      p.style.left = `${centerX}px`;
      p.style.top = `${centerY}px`;
      p.style.setProperty("--sx", "0px");
      p.style.setProperty("--sy", "0px");
      p.style.setProperty("--ex", `${ex.toFixed(1)}px`);
      p.style.setProperty("--ey", `${ey.toFixed(1)}px`);

      const delay = Math.round(Math.random() * 90);
      const dur = Math.round(650 + Math.random() * 220);
      p.style.setProperty("--ptDelay", `${delay}ms`);
      p.style.setProperty("--ptDur", `${dur}ms`);

      if (comboTier >= 1) {
        // コンボほど色を増やす
        const hue = comboTier >= 2 ? 265 : 206;
        const sat = comboTier >= 2 ? 95 : 85;
        p.style.background = `hsla(${hue}, ${sat}%, 75%, 0.95)`;
        p.style.boxShadow = `0 0 18px hsla(${hue}, ${sat}%, 55%, 0.45)`;
      }

      wrap.appendChild(p);
    }
  }

  function triggerScene(isExact, comboTier) {
    sceneSerial++;
    const serial = sceneSerial;

    document.body.classList.remove(
      "scene-correct",
      "scene-incorrect",
      "scene-hold",
      "scene-audio-pulse",
      "fx-combo-1",
      "fx-combo-2"
    );

    document.body.classList.add(isExact ? "scene-correct" : "scene-incorrect");
    setComboClass(comboTier);

    if (globalFxEl) {
      showGlobalFx();
      if (isExact) {
        createParticles(comboTier);
      }
    }

    // 不正解の場合はユーザーが「次へ」を押すまで待つので、ぼかし等が残り続けないように一定時間で解除
    const cleanupMs = isExact ? 1100 : 720;
    setTimeout(() => {
      if (serial !== sceneSerial) return;
      document.body.classList.remove(
        "scene-correct",
        "scene-incorrect",
        "scene-hold",
        "scene-audio-pulse",
        "fx-combo-1",
        "fx-combo-2"
      );
    }, cleanupMs);

    // 余韻で隠す
    hideGlobalFxLater(serial, isExact ? 1200 : 800);
  }

  function showComboText(consecutiveCount, comboTier) {
    if (!comboDisplayEl) return;

    if (comboTier < 1 || consecutiveCount < 3) {
      comboDisplayEl.classList.add("hidden");
      comboDisplayEl.classList.remove("tier-1", "tier-2", "play");
      return;
    }

    comboDisplayEl.textContent = `COMBO x${consecutiveCount}`;
    comboDisplayEl.classList.remove("hidden", "tier-1", "tier-2", "play");
    comboDisplayEl.classList.add(`tier-${comboTier}`);

    // アニメ再生を確実にする
    void comboDisplayEl.offsetWidth;
    comboDisplayEl.classList.add("play");
  }

  const ATTEMPT_STATS_KEY = "attemptStats_v1";
  const WEAK_MIN_ATTEMPTS = 2;

  function getEntryId(entry) {
    return `${entry.wordNo ?? 0}|${entry.sentence}|${quizDirection}`;
  }

  function loadAttemptStats() {
    try {
      const raw = localStorage.getItem(ATTEMPT_STATS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveAttemptStats(stats) {
    localStorage.setItem(ATTEMPT_STATS_KEY, JSON.stringify(stats));
  }

  function recordAttempt(entry, isExact) {
    const id = getEntryId(entry);
    const stats = loadAttemptStats();
    const current = stats[id] || {
      attemptCount: 0,
      wrongCount: 0,
      correctCount: 0,
      lastAt: 0
    };

    current.attemptCount += 1;
    if (isExact) current.correctCount += 1;
    else current.wrongCount += 1;
    current.lastAt = Date.now();
    stats[id] = current;
    saveAttemptStats(stats);
  }

  function getWeaknessScore(stat) {
    if (!stat || stat.attemptCount < WEAK_MIN_ATTEMPTS || stat.wrongCount < 1) return -1;
    return stat.wrongCount / stat.attemptCount;
  }

  function rankWordsByWeakness(words, limit) {
    const stats = loadAttemptStats();
    return words
      .map(entry => {
        const stat = stats[getEntryId(entry)];
        return {
          entry,
          score: getWeaknessScore(stat),
          wrongCount: stat?.wrongCount ?? 0
        };
      })
      .filter(item => item.score >= 0)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return b.wrongCount - a.wrongCount;
      })
      .slice(0, limit)
      .map(item => item.entry);
  }

  function getWordsInRange(allWords, start, end) {
    return allWords.filter(entry => entry.number >= start && entry.number <= end);
  }

  // ====== 判定 ======
  function judge() {
    if (input.disabled) return;

    // ユーザー操作（判定ボタン/Enter）直後にSE用AudioContextを起こす
    primeAudio();

    const q = currentUnit[currentIndex];
    const userDisplay = input.value.trim();
    const correctDisplay = getCorrectAnswer(q);
    const userNorm = normalizeAnswer(userDisplay);
    const correctNorm = normalizeAnswer(correctDisplay);
    const isExact = userNorm === correctNorm;
    const matchRate = calcMatchRate(userDisplay, correctDisplay);
    const nextComboCount = isExact ? consecutiveCorrect + 1 : 0;
    const comboTier = getComboTier(nextComboCount);
    const elapsedMs = inputStartTime ? (performance.now() - inputStartTime) : 0;

    input.disabled = true;
    judgeBtn.disabled = true;

    // 意味表示
    meaningEl.textContent = `意味：${q.meaning}`;
    meaningEl.classList.remove("hidden");
    const showEtymology = quizDirection === "jaToEn" && etymologyToggle.checked;
    const showReading = pronunciationToggle.checked;
    const showImage = imageToggle.checked && showExampleImage(q);
    showPronunciation(q, showReading);
    if (showEtymology) {
      showEtymologyDetails(q);
    }

    matchRateEl && (matchRateEl.textContent = `${matchRate}% match`);
    matchRateEl?.classList.remove("hidden");

    // アニメ中は誤操作防止
    speakBtn.disabled = true;
    nextBtn.disabled = true;
    speakBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");

    // ====== 全画面シーン演出 ======
    triggerScene(isExact, comboTier);
    if (isExact) {
      if (globalFxEl) {
        globalFxEl.classList.add("scene-hold");
        setTimeout(() => globalFxEl.classList.remove("scene-hold"), 120);
      }
    }

    const fallDuration = runWordAnimation({
      userDisplay,
      userNorm,
      correctDisplay,
      correctNorm,
      isExact,
      matchRate,
      comboTier,
      elapsedMs
    });

    if (isExact) {
      consecutiveCorrect = nextComboCount;
      recordAttempt(q, true);
      resultEl.textContent = "⭕ 正解";
      resultEl.className = "correct";

      // コンボ表示（3連続以上）
      showComboText(nextComboCount, comboTier);

      // 正解音2 → わずかに先行してから読み上げ（同時感を出しつつ先に入る）
      playJudgeSound("correct2");
      setTimeout(() => {
        if (quizDirection === "enToJa") {
          speakWord(sentenceForDisplay(q));
        } else {
          speakWord(q.word);
        }
        speechNextIsWord = false;
      }, 36);

      setTimeout(() => {
        if (currentUnit[currentIndex] !== q) return;
        if (showImage || showEtymology || (showReading && quizDirection === "jaToEn")) {
          speakBtn.disabled = false;
          nextBtn.disabled = false;
          speakBtn.classList.remove("hidden");
          nextBtn.classList.remove("hidden");
        } else {
          next();
        }
      }, fallDuration + 120);
    } else {
      consecutiveCorrect = 0;
      if (comboDisplayEl) {
        comboDisplayEl.classList.add("hidden");
        comboDisplayEl.classList.remove("play");
      }
      resultEl.textContent = `❌ 不正解：${correctDisplay}`;
      resultEl.className = "wrong";
      wrongWords.push(q);
      recordAttempt(q, false);

      if (quizDirection === "enToJa") {
        speakJapanese(q.jp);
      } else {
        speakWord(q.word);
      }
      speechNextIsWord = false;

      setTimeout(() => {
        if (currentUnit[currentIndex] !== q || input.disabled === false) return;
        speakBtn.disabled = false;
        nextBtn.disabled = false;
        speakBtn.classList.remove("hidden");
        nextBtn.classList.remove("hidden");
      }, fallDuration + 40);
    }
  }
  // ====== 次 ======
  function next() {
    currentIndex++;
    if (currentIndex >= currentUnit.length) {
      endUnit();
    } else {
      showCard();
    }
  }

  // ====== 終了 ======
  function endUnit() {
    hideExampleImage();
    quiz.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    homeBtn.style.display = "none";

    if (wrongWords.length > 0) {
      reviewBtn.classList.remove("hidden");
    } else {
      reviewBtn.classList.add("hidden");
    }
  }

  // ====== 復習 ======
  reviewBtn.onclick = () => {
    currentUnit = [...wrongWords];
    wrongWords = [];
    currentIndex = 0;
    consecutiveCorrect = 0;
    inputStartTime = null;
    quizMode = "sessionReview";

    resultScreen.classList.add("hidden");
    quiz.classList.remove("hidden");

    homeBtn.style.display = "block";

    showCard();
  };

  // ====== ホーム ======
  backHomeBtn.onclick = () => {
    resultScreen.classList.add("hidden");
    home.classList.remove("hidden");
    quizMode = "normal";
  };

// ====== 発音（スマホ対応 改良版） ======
function isLikelyFemaleVoiceName(name) {
  if (!name) return false;
  const n = name.toLowerCase();
  if (n.includes("female")) return true;
  const hints = [
    "zira",
    "jenny",
    "aria",
    "samantha",
    "victoria",
    "karen",
    "tessa",
    "moira",
    "fiona",
    "serena",
    "veena",
    "emma",
    "amy",
    "olivia",
    "sarah",
    "hazel",
    "martha",
    "catherine",
    "google us english female",
    "google uk english female"
  ];
  return hints.some(h => n.includes(h));
}

function resolveEnglishVoice() {
  const voices = window.speechSynthesis.getVoices();
  if (!voices?.length) return null;

  const langNorm = s => (s || "").toLowerCase().replace("_", "-");

  function rankGoogleUsFemale(v) {
    const name = (v.name || "").toLowerCase();
    const lang = langNorm(v.lang);
    if (!name.includes("google")) return -1;
    if (lang !== "en-us" && !lang.startsWith("en-us")) return -1;
    let r = 0;
    if (name.includes("female")) r += 120;
    else if (/wavenet-f|neural2-f|neural-f|[-_]f\b|_f_/i.test(name)) r += 100;
    if (name.includes("journey")) r += 55;
    if (name.includes("generative")) r += 50;
    if (name.includes("premium")) r += 42;
    if (name.includes("neural2")) r += 38;
    if (name.includes("wavenet")) r += 35;
    if (name.includes("neural")) r += 32;
    if (name.includes("studio")) r += 28;
    if (name.includes("polyglot")) r += 22;
    if (name.includes("us english")) r += 18;
    if (name.includes("en-us")) r += 8;
    return r;
  }

  /** 同スコア時は「明るい／高めになりやすい」エンジンを優先 */
  function tieBreakGoogleFemale(a, b) {
    const key = v => {
      const n = (v.name || "").toLowerCase();
      let k = 0;
      if (n.includes("journey")) k += 80;
      if (n.includes("generative")) k += 70;
      if (n.includes("neural2")) k += 60;
      if (n.includes("premium")) k += 50;
      if (n.includes("wavenet")) k += 40;
      if (n.includes("neural")) k += 35;
      if (n.includes("studio")) k += 30;
      if (n.includes("female")) k += 25;
      return k;
    };
    return key(b) - key(a);
  }

  const googleUsFemaleCandidates = voices
    .map(v => ({ v, r: rankGoogleUsFemale(v) }))
    .filter(x => x.r >= 100)
    .sort((a, b) => {
      if (b.r !== a.r) return b.r - a.r;
      return tieBreakGoogleFemale(a.v, b.v);
    });
  if (googleUsFemaleCandidates.length > 0) return googleUsFemaleCandidates[0].v;

  const englishVoices = voices.filter(v => langNorm(v.lang).startsWith("en"));
  if (englishVoices.length === 0) return null;

  const femaleVoices = englishVoices.filter(v => isLikelyFemaleVoiceName(v.name));

  const femalePriority = [
    "Google US English Female",
    "Google UK English Female",
    "Microsoft Jenny",
    "Microsoft Aria",
    "Microsoft Zira",
    "Samantha",
    "Victoria",
    "Karen",
    "Tessa",
    "Moira",
    "Fiona"
  ];
  for (const name of femalePriority) {
    const found = femaleVoices.find(v => v.name.indexOf(name) !== -1);
    if (found) return found;
  }
  if (femaleVoices.length > 0) return femaleVoices[0];

  const softFemaleNames = ["Samantha", "Victoria", "Karen", "Moira", "Tessa", "Fiona", "Serena"];
  for (const name of softFemaleNames) {
    const found = englishVoices.find(v => v.name.indexOf(name) !== -1);
    if (found) return found;
  }

  const googleUs = englishVoices.find(
    v => /google/i.test(v.name) && /us english/i.test(v.name.toLowerCase())
  );
  if (googleUs) return googleUs;

  return englishVoices[0];
}

function speakWord(word) {
  if (!('speechSynthesis' in window)) return;

  const synth = window.speechSynthesis;
  synth.cancel();

  const doSpeak = () => {
    const utter = new SpeechSynthesisUtterance(word);
    utter.lang = "en-US";
    utter.rate = 1.05;
    utter.pitch = 1.26;
    const v = resolveEnglishVoice();
    if (v) utter.voice = v;
    synth.speak(utter);
  };

  if (resolveEnglishVoice()) {
    doSpeak();
    return;
  }

  // voiceschanged はブラウザによって複数回飛ぶ。毎回 speak すると二重読み上げになるので1回だけ実行する
  let spoken = false;
  const fireOnce = () => {
    if (spoken) return;
    spoken = true;
    synth.removeEventListener("voiceschanged", onVoicesChanged);
    clearTimeout(fallbackTimer);
    doSpeak();
  };
  const onVoicesChanged = () => fireOnce();
  const fallbackTimer = setTimeout(fireOnce, 800);
  synth.addEventListener("voiceschanged", onVoicesChanged);
  void synth.getVoices();
}

function sentenceForSpeech(q) {
  return sentenceForDisplay(q);
}

function resolveJapaneseVoice() {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices?.length) return null;

  const langNorm = s => (s || "").toLowerCase().replace("_", "-");
  const jaVoices = voices.filter(v => {
    const lang = langNorm(v.lang);
    return lang === "ja-jp" || lang.startsWith("ja-") || lang === "ja";
  });
  if (jaVoices.length === 0) return null;

  function rankJapaneseVoice(v) {
    const name = (v.name || "").toLowerCase();
    let score = 0;

    if (name.includes("google")) {
      score += 90;
      if (name.includes("日本語") || name.includes("japanese")) score += 40;
      if (/wavenet|neural2|neural|journey|generative|premium|studio|polyglot/.test(name)) score += 70;
      if (/female|[-_]f\b|_f_|wavenet-f|neural2-f|neural-f/.test(name)) score += 35;
    }

    const namedPriority = [
      ["nanami", 160],
      ["haruka", 150],
      ["ayumi", 120],
      ["kyoko", 130],
      ["sayaka", 100],
      ["google 日本語", 110],
      ["otoya", 70],
      ["takehiro", 65],
      ["keita", 60]
    ];
    for (const [key, pts] of namedPriority) {
      if (name.includes(key)) score += pts;
    }

    if (name.includes("natural")) score += 55;
    if (name.includes("desktop")) score += 15;
    if (v.localService) score += 10;

    if (name.includes("ichiro")) score -= 100;
    if (/compact|legacy|mobile/.test(name)) score -= 40;

    return score;
  }

  const ranked = jaVoices
    .map(v => ({ v, score: rankJapaneseVoice(v) }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const preferLocal = (v) => (v.localService ? 1 : 0);
      return preferLocal(b.v) - preferLocal(a.v);
    });

  return ranked[0]?.v ?? jaVoices[0];
}

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) return;

  const synth = window.speechSynthesis;
  synth.cancel();

  const doSpeak = () => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = 0.96;
    utter.pitch = 1.05;
    const v = resolveJapaneseVoice();
    if (v) utter.voice = v;
    synth.speak(utter);
  };

  if (resolveJapaneseVoice()) {
    doSpeak();
    return;
  }

  let spoken = false;
  const fireOnce = () => {
    if (spoken) return;
    spoken = true;
    synth.removeEventListener("voiceschanged", onVoicesChanged);
    clearTimeout(fallbackTimer);
    doSpeak();
  };
  const onVoicesChanged = () => fireOnce();
  const fallbackTimer = setTimeout(fireOnce, 800);
  synth.addEventListener("voiceschanged", onVoicesChanged);
  void synth.getVoices();
}

function playAlternatingSpeech() {
  if (!("speechSynthesis" in window)) return;
  const q = currentUnit[currentIndex];
  if (!q) return;
  primeAudio();

  if (quizDirection === "enToJa") {
    if (speechNextIsWord) {
      speakWord(sentenceForDisplay(q));
    } else {
      speakJapanese(q.jp);
    }
  } else {
    const text = speechNextIsWord ? q.word : sentenceForSpeech(q);
    speakWord(text);
  }
  speechNextIsWord = !speechNextIsWord;
}

speakBtn.onclick = () => {
  playAlternatingSpeech();
};

  // ====== イベント ======
  judgeBtn.onclick = judge;
  nextBtn.onclick = next;

  input.addEventListener("focus", () => {
    if (inputStartTime === null) inputStartTime = performance.now();
  });

  input.addEventListener("input", () => {
    if (inputStartTime === null && input.value.trim().length > 0) inputStartTime = performance.now();
  });

  input.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    if (!input.disabled) {
      judge();
      return;
    }

    const canGoNextAfterJudge =
      !nextBtn.disabled && !nextBtn.classList.contains("hidden");
    if (canGoNextAfterJudge) next();
  });

  // inputがdisabled中はinput自身でkeydownを受け取れないため、画面全体でもEnterを監視
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    if (appModal && !appModal.classList.contains("hidden")) return;
    if (quiz.classList.contains("hidden")) return;
    if (!input.disabled) return;

    const canGoNextAfterJudge =
      !nextBtn.disabled && !nextBtn.classList.contains("hidden");
    if (!canGoNextAfterJudge) return;

    e.preventDefault();
    next();
  });

  // V: 判定後のみ。単語と例文を交互に読み上げ（判定前は v を英文に打てるようにする）
  document.addEventListener("keydown", e => {
    if (e.key !== "v" && e.key !== "V") return;
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (appModal && !appModal.classList.contains("hidden")) return;
    if (quiz.classList.contains("hidden")) return;
    if (!input.disabled) return;

    e.preventDefault();
    playAlternatingSpeech();
  });

  // Unit終了画面: Enter で「間違えた単語を復習」（表示中なら）／なければホームへ
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    if (e.repeat) return;
    if (appModal && !appModal.classList.contains("hidden")) return;
    if (resultScreen.classList.contains("hidden")) return;

    e.preventDefault();
    if (!reviewBtn.classList.contains("hidden")) {
      reviewBtn.click();
    } else {
      backHomeBtn.click();
    }
  });

  // Alt+H: クイズ中はホームボタン（🏠）と同じ／Unit終了画面ならホームへ戻る
  document.addEventListener("keydown", e => {
    if (!e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key !== "h" && e.key !== "H") return;
    if (e.repeat) return;
    if (appModal && !appModal.classList.contains("hidden")) return;

    const appEl = document.getElementById("app");
    if (!appEl || appEl.style.display === "none") return;

    if (!quiz.classList.contains("hidden") && homeBtn.style.display === "block") {
      e.preventDefault();
      homeBtn.click();
      return;
    }
    if (!resultScreen.classList.contains("hidden")) {
      e.preventDefault();
      backHomeBtn?.click();
    }
  });

  // ====== シャッフル ======
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  function login() {
    const password = document.getElementById("pw").value;
    const correctPassword = ""; // 好きなパスワード

    if (password === correctPassword) {
      document.getElementById("login").style.display = "none";
      document.getElementById("app").style.display = "block";
    } else {
      showAppAlert("パスワードが違います", "入力エラー");
    }
  }
  function getAllWords() {
    let all = [];
    Object.values(units).forEach(arr => {
      arr.forEach(entry => {
        all.push({ ...entry, number: entry.wordNo ?? 0 });
      });
    });
    return all;
  }
  const random10Btn = document.getElementById("random10Btn");

  random10Btn.onclick = () => {
    let allWords = getAllWords();

    shuffle(allWords);         // 既存のシャッフル関数使う
    startQuizWithWords(allWords.slice(0, 10)); // 先頭10個だけ取る
  };

  rangeTestBtn?.addEventListener("click", async () => {
    const allWords = getAllWords();
    const maxNumber = allWords.reduce((max, entry) => Math.max(max, entry.number || 0), 0);
    const start = Number.parseInt(rangeStartInput?.value || "", 10);
    const end = Number.parseInt(rangeEndInput?.value || "", 10);

    if (!Number.isInteger(start) || !Number.isInteger(end)) {
      await showAppAlert(`開始番号と終了番号を入力してください（1〜${maxNumber}）。`, "入力エラー");
      return;
    }
    if (start < 1 || end < 1 || start > maxNumber || end > maxNumber) {
      await showAppAlert(`番号は1〜${maxNumber}の範囲で入力してください。`, "入力エラー");
      return;
    }
    if (start > end) {
      await showAppAlert("開始番号は終了番号以下にしてください。", "入力エラー");
      return;
    }

    const selectedWords = getWordsInRange(allWords, start, end);
    if (selectedWords.length === 0) {
      await showAppAlert("指定範囲に単語がありません。", "お知らせ");
      return;
    }

    const rangeMode = getSelectedRangeMode();
    const limitEnabled = !!rangeLimitToggle?.checked;
    const rangeSize = selectedWords.length;

    if (rangeMode === "weak") {
      if (!limitEnabled) {
        await showAppAlert("苦手克服モードでは出題数を指定してください。", "入力エラー");
        return;
      }

      const count = Number.parseInt(rangeCountSelect?.value || "", 10);
      if (!Number.isInteger(count) || count < 1) {
        await showAppAlert("出題数を選択してください。", "入力エラー");
        return;
      }
      if (count >= rangeSize) {
        await showAppAlert(
          `出題数は範囲の単語数より少なくしてください（${rangeSize}問中${count}問）。`,
          "入力エラー"
        );
        return;
      }

      const quizWords = rankWordsByWeakness(selectedWords, count);
      if (quizWords.length === 0) {
        await showAppAlert(
          "この範囲に苦手データがありません。通常モードで先に解いてください。",
          "お知らせ"
        );
        return;
      }

      shuffle(quizWords);
      startQuizWithWords(quizWords, "normal", { skipShuffle: true });
      return;
    }

    let quizWords = selectedWords;
    if (limitEnabled) {
      const count = Number.parseInt(rangeCountSelect?.value || "", 10);
      if (!Number.isInteger(count) || count < 1) {
        await showAppAlert("出題数を選択してください。", "入力エラー");
        return;
      }
      if (count > rangeSize) {
        await showAppAlert(`出題数は指定範囲の単語数（${rangeSize}語）以下にしてください。`, "入力エラー");
        return;
      }
      if (count < rangeSize) {
        quizWords = [...selectedWords];
        if (isRandom) shuffle(quizWords);
        quizWords = quizWords.slice(0, count);
      }
    }

    startQuizWithWords(quizWords, "normal");
  });


