/* ==========================================================================
   英語の語源アトラス（English Etymology Atlas）— Data Module 1 (Core & Lab)
   - 英語語彙の5つの地層（Finkenstaedt & Wolff, 1973 調査に基づく構成比）
   - 6つの時代区分年表（印欧祖語 → 古英語 → 中英語 → 初期近代英語 → 世界展開 → 現代）
   - グリムの法則（Grimm's Law）子音推移対照表
   - 単語解剖シミュレーター用 36語データ
   - 語源ブロック合成ビルダー用 12語根 × 接頭辞マトリクス
   ========================================================================== */

window.ETYM_CORE = (function () {
  "use strict";

  const STRATA = [
    {
      id: "french",
      label: "フランス語系",
      shortLabel: "仏語 29%",
      percent: 29,
      color: "#2b4570",
      originClass: "origin-french",
      period: "1066年 ノルマン征服以降〜中英語期",
      role: "政治・法律・軍事・料理・芸術・社交の洗練された語彙",
      description:
        "1066年のヘイスティングズの戦いでノルマンディー公ウィリアムがイングランドを征服したことで、王侯貴族・裁判所・宮廷の言語がフランス語（アングロ＝ノルマン語）になりました。以来、統治・裁判・ファッション・高級料理に関わる膨大な語彙が英語に流入しました。",
      examples: [
        { word: "government", jp: "政府" },
        { word: "justice", jp: "正義・司法" },
        { word: "parliament", jp: "議会（parler＝話す）" },
        { word: "beef / pork", jp: "牛肉・豚肉" },
        { word: "royal", jp: "王室の" },
        { word: "cuisine", jp: "料理" }
      ]
    },
    {
      id: "latin",
      label: "ラテン語系",
      shortLabel: "ラテン 29%",
      percent: 29,
      color: "#8b2635",
      originClass: "origin-latin",
      period: "キリスト教伝来（597年）＆ ルネサンス期（16–17世紀）",
      role: "学術・抽象概念・ビジネス・論理・医学・宗教の語彙",
      description:
        "ローマ帝国の共通語であり、中世ヨーロッパの教会と大学の公用語だったラテン語。特にルネサンス以降、科学・法学・哲学の専門書を通じて数万語が直接輸入されました。接頭辞＋語根＋接尾辞の「組み立て式」で語彙が増えるため、語源学習で最もレバレッジが効く地層です。",
      examples: [
        { word: "education", jp: "教育（引き出すこと）" },
        { word: "transport", jp: "輸送（越えて運ぶ）" },
        { word: "inspect", jp: "検査する（中を見る）" },
        { word: "data / agenda", jp: "与えられたもの・議題" },
        { word: "subscribe", jp: "署名・購読する" },
        { word: "university", jp: "大学（全体へ回る）" }
      ]
    },
    {
      id: "germanic",
      label: "ゲルマン（古英語・古ノルド）系",
      shortLabel: "ゲルマン 26%",
      percent: 26,
      color: "#996419",
      originClass: "origin-germanic",
      period: "5世紀アングロ＝サクソン定住 ＆ 9–11世紀ヴァイキング接触",
      role: "身体・家族・自然・基本動作・前置詞・代名詞など英語の骨格",
      description:
        "英語の本来の幹にあたる地層です。辞書の見出し語数では26%ですが、日常会話・文章で最頻出する基本100語の実に9割以上を占めます。短く力強い1音節語が多く、心の琴線に触れる直接的な響きを持ちます。古ノルド語（ヴァイキング）からは sky, window, they/them が入りました。",
      examples: [
        { word: "water / fire", jp: "水・火" },
        { word: "mother / father", jp: "母・父" },
        { word: "heart / hand", jp: "心臓・手" },
        { word: "window", jp: "窓（古ノルド語：風の目）" },
        { word: "they / them", jp: "彼ら（古ノルド語由来）" },
        { word: "think / speak", jp: "考える・話す" }
      ]
    },
    {
      id: "greek",
      label: "ギリシャ語系",
      shortLabel: "希語 6%",
      percent: 6,
      color: "#1d5b57",
      originClass: "origin-greek",
      period: "ルネサンス期〜現代の科学技術命名",
      role: "科学・医学・哲学・民主主義・演劇・テクノロジーの専門用語",
      description:
        "比率は6%ながら、現代の科学・医療・学術・ITの世界では圧倒的な存在感を放ちます。photo-（光）、bio-（生命）、tele-（遠く）、chrono-（時間）、-logy（学問）のように2つの語根を連結して新語を造る力が極めて高く、telephone や photograph のように近代以降の発明品にもギリシャ語パーツが選ばれました。",
      examples: [
        { word: "democracy", jp: "民主主義（民衆の支配）" },
        { word: "philosophy", jp: "哲学（知への愛）" },
        { word: "telescope", jp: "望遠鏡（遠くを見る）" },
        { word: "biology", jp: "生物学（生命の学問）" },
        { word: "sympathy", jp: "共感（共に感じる）" },
        { word: "photograph", jp: "写真（光で描く）" }
      ]
    },
    {
      id: "other",
      label: "世界の借用語・固有名詞ほか",
      shortLabel: "その他 10%",
      percent: 10,
      color: "#5e5348",
      originClass: "origin-other",
      period: "大航海時代〜現代グローバル社会",
      role: "世界各地の文化・食・科学・生活用品・固有名詞由来の語彙",
      description:
        "英語は世界中の言語から語彙を貪欲に取り込んできた「開かれた言語」です。アラビア語の数学・天文学用語（algebra, zero, algorithm）、インドの生活語（shampoo, pajama）、オランダ語の航海語（yacht, cruise）、チェコ語の robot、そして日本語の tsunami, tycoon, emoji まで多彩な地層が広がります。",
      examples: [
        { word: "algorithm", jp: "アラビア語（数学者の名）" },
        { word: "shampoo", jp: "ヒンディー語（揉む）" },
        { word: "robot", jp: "チェコ語（強制労働）" },
        { word: "umbrella", jp: "イタリア語（小さな影）" },
        { word: "tsunami / emoji", jp: "日本語（津波・絵文字）" },
        { word: "chocolate", jp: "ナワトル語（アステカ）" }
      ]
    }
  ];

  const TIMELINE = [
    {
      id: "pie",
      year: "c. 4500–2500 BCE",
      shortName: "印欧祖語（PIE）",
      title: "すべてのはじまり：インド・ヨーロッパ祖語（PIE）",
      summary:
        "英語・ドイツ語・ラテン語・ギリシャ語・ロシア語・サンスクリット語まで、ユーラシア大陸の広大な言語群は、かつて黒海・カスピ海北岸の草原地帯で話されていたとされる単一の祖先言語「印欧祖語（Proto-Indo-European）」から枝分かれしました。",
      highlights: [
        "文字記録は残っていないが、比較言語学によって *pəter-（父）や *ped-（足）などの語根が精密に再構されている。",
        "ゲルマン語派で起きた規則的な子音変化「グリムの法則」により、同じ祖先から foot（英語）と pedal（ラテン系）のように異なる姿が生まれた。",
        "数字（1〜10）、親族名（mother, brother）、身体部位（heart, knee）、天体（star, sun）に共通の痕跡が色濃く残る。"
      ],
      words: [
        { word: "*pəter-", desc: "英語 father / ラテン paternal / ギリシャ patriarch" },
        { word: "*ped-", desc: "英語 foot / ラテン pedal / ギリシャ tripod" },
        { word: "*kerd-", desc: "英語 heart / ラテン cordial / ギリシャ cardiac" },
        { word: "*gno-", desc: "英語 know / ラテン ignore / ギリシャ diagnosis" },
        { word: "*bher-", desc: "英語 bear（運ぶ） / ラテン transfer / ギリシャ metaphor" }
      ]
    },
    {
      id: "oe",
      year: "450–1066",
      shortName: "古英語期",
      title: "アングロ＝サクソン定住とヴァイキングの衝撃（Old English）",
      summary:
        "5世紀半ば、北ドイツ・デンマーク付近からアングル人・サクソン人・ジュート人がブリテン島へ渡来し、古英語（アングロ＝サクソン語）が誕生します。さらに9〜11世紀には北欧ヴァイキング（古ノルド語）がイングランド北東部を支配し、日常語と文法を劇的に簡素化させました。",
      highlights: [
        "597年のキリスト教伝来により、ラテン文字と教会関連の初期ラテン語（angel, candle, school, bishop）が導入された。",
        "古ノルド語との密接な接触で、英語は三人称複数代名詞 they / them / their すら借用した（言語学的に極めて珍しい現象）。",
        "同じゲルマン祖語から古英語 shirt と古ノルド語 skirt が並び立ち、意味を分化させた。"
      ],
      words: [
        { word: "window", desc: "古ノルド語 vindauga（風の目）" },
        { word: "sky", desc: "古ノルド語 ský（もともとは「雲」の意味）" },
        { word: "husband", desc: "古ノルド語 húsbóndi（家の住人・家長）" },
        { word: "lord / lady", desc: "古英語 hlāfweard（パンの番人）/ hlǣfdīge（パンをこねる人）" },
        { word: "gospel", desc: "古英語 gōdspell（良い知らせ＝福音）" }
      ]
    },
    {
      id: "me",
      year: "1066–1500",
      shortName: "中英語・ノルマン征服",
      title: "1066年ノルマン征服：英語が二重構造になった歴史的転換点",
      summary:
        "1066年、フランス語を話すノルマンディー公ウィリアムがイングランド王に即位。以後約300年にわたり支配層はフランス語、庶民は英語を話す二言語社会が続き、英語の語彙体系に約1万語ものフランス語が雪崩れ込みました。",
      highlights: [
        "家畜を育てる農民の古英語（cow, pig, sheep）と、食卓で味わう貴族のフランス語（beef, pork, mutton）が共存した。",
        "古英語にあった複雑な名詞の性や格変化が大きく脱落し、語順（SVO）重視の近代的な文法へ移行した。",
        "14世紀末のチョーサー『カンタベリー物語』の頃には、フランス語と融合した中英語が文学語として復権した。"
      ],
      words: [
        { word: "beef / pork", desc: "古仏語 boef / porc（料理としての食肉）" },
        { word: "court / judge", desc: "王宮・司法を担ったノルマン統治の語彙" },
        { word: "parliament", desc: "古仏語 parlement（parler＝話す場）" },
        { word: "soldier / battle", desc: "軍事制度とともに定着した仏語系語彙" },
        { word: "beauty / art", desc: "宮廷文化・美学とともに定着した語彙" }
      ]
    },
    {
      id: "eme",
      year: "1500–1700",
      shortName: "ルネサンス＆大母音推移",
      title: "ルネサンスの学術革命と「綴りと発音のズレ」の誕生",
      summary:
        "活版印刷の普及（1476年キャクストン）、シェイクスピアの活躍、そして科学革命が重なった初期近代英語期。古典ラテン語・ギリシャ語から膨大な知の語彙が直接取り込まれる一方、発音側では「大母音推移（Great Vowel Shift）」が進行しました。",
      highlights: [
        "長母音の発音が玉突き状に変化した（例：name が「ナーメ→ネイム」、bite が「ビーテ→バイト」）。印刷術が変化途中の綴りを固定したため、現代英語の「綴りと発音のズレ」が生じた。",
        "シェイクスピアは eyeball, lonely, bedroom, generous など1,700語以上の初出・普及に関わったとされる。",
        "ラテン語に似せようとした学者の誤解で debt（古仏語 dette にラテン語 debitum の b を挿入）や island（古英語 igland にラテン語 insula の s を誤挿入）の黙字が生まれた。"
      ],
      words: [
        { word: "democracy", desc: "ギリシャ語 dēmokratia（16世紀英語に定着）" },
        { word: "atmosphere", desc: "ギリシャ語 atmos（蒸気）+ sphaira（球）" },
        { word: "debt / doubt", desc: "ルネサンス期にラテン語綴りへ寄せて黙字 b を挿入" },
        { word: "island", desc: "ラテン語 insula との混同で黙字 s が追加された" },
        { word: "skeleton", desc: "ギリシャ語 skeletos（乾いた身体）" }
      ]
    },
    {
      id: "empire",
      year: "1700–1900",
      shortName: "世界展開と借用語",
      title: "大英帝国・産業革命・世界中の言語との出会い",
      summary:
        "産業革命で新しい技術・社会概念が次々と命名されると同時に、海洋交易と植民地ネットワークを通じて、アジア・中東・アメリカ大陸・オセアニアの言葉が英語の辞書に次々と登録されました。",
      highlights: [
        "1755年サミュエル・ジョンソンの『英語辞典』、1884年刊行開始の『オックスフォード英語辞典（OED）』が語源研究を科学へと押し上げた。",
        "電信・鉄道・写真・生物学の誕生に合わせ、telegraph, photograph, dinosaur（恐ろしいトカゲ）などギリシャ語由来の新造語が爆発的に増えた。",
        "幕末・明治の日本からは tycoon（大君＝将軍）、rickshaw（人力車）、kimono、ju-jitsu などが英語圏へ広まった。"
      ],
      words: [
        { word: "dinosaur", desc: "1841年オーウェン造語：ギリシャ語 deinos（恐ろしい）+ sauros（トカゲ）" },
        { word: "shampoo", desc: "ヒンディー語 chāmpo（押す・揉む）から18世紀に流入" },
        { word: "tycoon", desc: "日本語「大君（たいくん）」がリンカーン大統領の愛称にもなった" },
        { word: "kangaroo", desc: "オーストラリア先住民グーグ・イミディル語 gangurru" },
        { word: "pajamas", desc: "ペルシア語 pāy-jāma（脚の衣服）がインド経由で定着" }
      ]
    },
    {
      id: "modern",
      year: "1900–現在",
      shortName: "現代・デジタル時代",
      title: "グローバル英語とデジタル・ミームの語源",
      summary:
        "20世紀以降の英語は国際共通語となり、かばん語（混成語）・頭字語・既存の日常語のメタファー転用によって、現在進行形で新しい語彙を生み出し続けています。",
      highlights: [
        "かばん語（Portmanteau）：breakfast + lunch → brunch、smoke + fog → smog、iPod + broadcast → podcast。",
        "IT用語は身近な比喩と古典語が交差する：mouse（ネズミ）、cloud（雲図）、firewall（防火壁）、algorithm（9世紀ペルシアの数学者）。",
        "日本のサブカルチャーと生活文化からは anime, manga, karaoke, emoji（絵文字）, umami（旨味）, bento が国際語として定着。"
      ],
      words: [
        { word: "robot", desc: "1920年チェコの劇作家チャペック『R.U.R.』：robota（強制労働）" },
        { word: "podcast", desc: "2004年登場のかばん語：iPod + broadcast" },
        { word: "cybernetics", desc: "ギリシャ語 kybernētēs（舵取り・操縦士）→ cyber- へ" },
        { word: "emoji", desc: "日本語「絵文字」。emotion と偶然似るが語源は完全に別！" },
        { word: "laser", desc: "Light Amplification by Stimulated Emission of Radiation の頭字語" }
      ]
    }
  ];

  const GRIMM_LAW = [
    {
      shift: "p → f",
      note: "無声両唇破裂音が摩擦音 f へ",
      pairs: [
        { classical: "pater (羅) / paternal", native: "father (父)" },
        { classical: "ped- (羅) / pedal", native: "foot (足)" },
        { classical: "piscis (羅) / Pisces", native: "fish (魚)" },
        { classical: "plenus (羅) / plenty", native: "full (満ちた)" }
      ]
    },
    {
      shift: "t → th",
      note: "無声歯茎破裂音が摩擦音 th へ",
      pairs: [
        { classical: "tres (羅) / triple", native: "three (3)" },
        { classical: "tu (羅) / tutelage", native: "thou (汝)" },
        { classical: "frater (羅) / fraternal", native: "brother (兄弟)" },
        { classical: "tenuis (羅) / tenuous", native: "thin (薄い)" }
      ]
    },
    {
      shift: "k (c) → h",
      note: "無声軟口蓋破裂音が気音 h へ",
      pairs: [
        { classical: "cor, cord- (羅) / cordial", native: "heart (心臓)" },
        { classical: "cornu (羅) / unicorn", native: "horn (角)" },
        { classical: "centum (羅) / century", native: "hundred (100)" },
        { classical: "canis (羅) / canine", native: "hound (猟犬)" }
      ]
    },
    {
      shift: "d → t",
      note: "有声破裂音 d が無声破裂音 t へ",
      pairs: [
        { classical: "dent- (羅) / dentist", native: "tooth (歯)" },
        { classical: "decem (羅) / decimal", native: "ten (10)" },
        { classical: "duo (羅) / dual", native: "two (2)" },
        { classical: "domare (羅) / indomitable", native: "tame (飼い慣らす)" }
      ]
    },
    {
      shift: "g → k (c)",
      note: "有声破裂音 g が無声破裂音 k/c へ",
      pairs: [
        { classical: "genu (羅) / genuflect", native: "knee (膝)" },
        { classical: "genus (羅) / generate", native: "kin (親族)" },
        { classical: "gnoscere (羅) / ignore", native: "know (知る)" },
        { classical: "ager (羅) / agriculture", native: "acre (エーカー・畑)" }
      ]
    },
    {
      shift: "dh / bh → d / b",
      note: "印欧祖語の帯気有声音が単純な有声音へ",
      pairs: [
        { classical: "ferre (羅) / transfer", native: "bear (運ぶ・産む)" },
        { classical: "frater (羅) / fraternity", native: "brother (兄弟)" },
        { classical: "fagus (羅) / ブナ", native: "beech (ブナの木)" },
        { classical: "ruber (羅) / ruby", native: "red (赤)" }
      ]
    }
  ];

  // Mode A: 単語解剖シミュレーター用 36語
  const DISSECTOR_WORDS = [
    {
      word: "transportation",
      ipa: "/ˌtrænspɔːrˈteɪʃən/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "輸送・交通機関",
      rootId: "port",
      parts: [
        { text: "trans-", role: "prefix", gloss: "越えて・向こうへ" },
        { text: "port", role: "root", gloss: "運ぶ（portare）" },
        { text: "-ation", role: "suffix", gloss: "〜すること（名詞化）" }
      ],
      formula: "向こう側へ（trans）＋ 運ぶ（port）＋ こと（-ation）→ 荷や人を別の場所へ運ぶ「輸送」",
      note: "語根 port（運ぶ）は空港 airport、輸出 export、輸入 import、携帯できる portable まで一挙に繋がります。",
      exampleEn: "Public transportation connects every corner of the city.",
      exampleJp: "公共交通機関が街の隅々を結んでいる。",
      siblings: ["export", "import", "portable", "support", "report"]
    },
    {
      word: "respect",
      ipa: "/rɪˈspekt/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "尊敬する・敬意・点",
      rootId: "spect",
      parts: [
        { text: "re-", role: "prefix", gloss: "再び・振り返って" },
        { text: "spect", role: "root", gloss: "見る（specere）" }
      ],
      formula: "振り返って（re）＋ もう一度見る（spect）→ 一目置く・わざわざ見直す対象＝「尊敬する」",
      note: "「もう一度わざわざ見返したくなる人物」という身体感覚が「尊敬」の原義です。",
      exampleEn: "We deeply respect her lifelong dedication to linguistics.",
      exampleJp: "私たちは彼女の言語学への生涯の献身を深く尊敬している。",
      siblings: ["inspect", "expect", "prospect", "perspective", "spectator"]
    },
    {
      word: "education",
      ipa: "/ˌedʒuˈkeɪʃən/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "教育",
      rootId: "duc",
      parts: [
        { text: "e-", role: "prefix", gloss: "外へ（ex- の短縮形）" },
        { text: "duc", role: "root", gloss: "導く（ducere）" },
        { text: "-ation", role: "suffix", gloss: "〜すること（名詞化）" }
      ],
      formula: "外へ（e）＋ 導き出す（duc）＋ こと（-ation）→ 知識を詰め込むのではなく「才能を引き出すこと」",
      note: "子音 d の前で ex- が e- に簡略化。conduct（指揮する）、introduce（中へ導く＝紹介する）と同じ語根です。",
      exampleEn: "True education draws out the potential within each learner.",
      exampleJp: "真の教育は、それぞれの学習者の内にある可能性を引き出す。",
      siblings: ["introduce", "produce", "reduce", "conduct", "deduce"]
    },
    {
      word: "international",
      ipa: "/ˌɪntərˈnæʃənəl/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "国際的な",
      rootId: "nat",
      parts: [
        { text: "inter-", role: "prefix", gloss: "〜の間で・相互に" },
        { text: "nat", role: "root", gloss: "生まれる（nasci）" },
        { text: "-ion", role: "suffix", gloss: "集合・状態（→ nation 国民・国家）" },
        { text: "-al", role: "suffix", gloss: "〜の（形容詞化）" }
      ],
      formula: "間（inter）＋ 生まれを同じくする集団（nation）＋ の（-al）→ 国と国との間の＝「国際的な」",
      note: "1780年に哲学者ジェレミ・ベンサムが法律用語として造語した比較的新しいラテン系合成語です。",
      exampleEn: "International treaties require careful wording across languages.",
      exampleJp: "国際条約は複数の言語にまたがる慎重な表現を必要とする。",
      siblings: ["native", "nature", "renaissance", "innate", "prenatal"]
    },
    {
      word: "predictable",
      ipa: "/prɪˈdɪktəbəl/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "予測できる・予想通りの",
      rootId: "dict",
      parts: [
        { text: "pre-", role: "prefix", gloss: "前もって・先に" },
        { text: "dict", role: "root", gloss: "言う（dicere）" },
        { text: "-able", role: "suffix", gloss: "〜できる（形容詞化）" }
      ],
      formula: "前もって（pre）＋ 言う（dict）＋ できる（-able）→ 起こる前に言い当てられる＝「予測可能な」",
      note: "dict（言う）は dictionary（辞書）、contradict（反対に言う＝矛盾する）、verdict（真実を言う＝評決）に広がります。",
      exampleEn: "Sound changes in language are often surprisingly predictable.",
      exampleJp: "言語の音韻変化はしばしば驚くほど予測可能である。",
      siblings: ["dictionary", "contradict", "verdict", "indict", "dictate"]
    },
    {
      word: "invisible",
      ipa: "/ɪnˈvɪzəbəl/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "目に見えない",
      rootId: "vid",
      parts: [
        { text: "in-", role: "prefix", gloss: "〜でない（否定）" },
        { text: "vis", role: "root", gloss: "見る（videre の過去分詞語幹）" },
        { text: "-ible", role: "suffix", gloss: "〜できる（-able の異形）" }
      ],
      formula: "ない（in）＋ 見る（vis）＋ できる（-ible）→ 見ることができない＝「目に見えない」",
      note: "語根 vid / vis は video（私は見る）、provide（前もって見る＝備える・供給する）、revise（見直す）と同源。",
      exampleEn: "Etymology reveals the invisible threads linking everyday words.",
      exampleJp: "語源学は日常語どうしを結ぶ目に見えない糸を明らかにする。",
      siblings: ["vision", "video", "provide", "revise", "supervise"]
    },
    {
      word: "construct",
      ipa: "/kənˈstrʌkt/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "建設する・組み立てる",
      rootId: "struct",
      parts: [
        { text: "con-", role: "prefix", gloss: "共に・一緒に（まとめる）" },
        { text: "struct", role: "root", gloss: "積み上げる・築く（struere）" }
      ],
      formula: "一緒に（con）＋ 積み上げる（struct）→ 部品を集めて組み上げる＝「建設する」",
      note: "接頭辞を替えるだけで destroy/destruct（下へ崩す＝破壊）、instruct（中に築く＝指導）、obstruct（前に塞ぐ＝妨害）へ変化します。",
      exampleEn: "Scholars construct Proto-Indo-European roots by comparing cognates.",
      exampleJp: "学者たちは同源語を比較して印欧祖語の語根を再構する。",
      siblings: ["structure", "instruct", "destroy", "obstruct", "instrument"]
    },
    {
      word: "progress",
      ipa: "/ˈprɑːɡres/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "進歩・前進・進行",
      rootId: "grad",
      parts: [
        { text: "pro-", role: "prefix", gloss: "前へ・前方へ" },
        { text: "gress", role: "root", gloss: "歩む（gradi）" }
      ],
      formula: "前へ（pro）＋ 歩む（gress）→ 一歩ずつ前方へ進むこと＝「進歩・進行」",
      note: "grad / gress は grade（段階）、graduate（段階を終える＝卒業する）、aggressive（相手へ踏み込む＝攻撃的な）と同源。",
      exampleEn: "Steady daily reading yields visible progress in vocabulary.",
      exampleJp: "毎日の着実な読書は語彙力に目に見える進歩をもたらす。",
      siblings: ["grade", "graduate", "congress", "aggressive", "regress"]
    },
    {
      word: "attractive",
      ipa: "/əˈtræktɪv/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "魅力的な・引きつける",
      rootId: "tract",
      parts: [
        { text: "at-", role: "prefix", gloss: "〜の方へ（ad- が t の前で同化）" },
        { text: "tract", role: "root", gloss: "引く（trahere）" },
        { text: "-ive", role: "suffix", gloss: "〜の性質を持つ（形容詞化）" }
      ],
      formula: "こちらへ（ad→at）＋ 引き寄せる（tract）＋ 性質（-ive）→ 人の心を惹きつける＝「魅力的な」",
      note: "【子音同化の典型】ad- + tract が発音しやすいように d が t に同化し attract になります。",
      exampleEn: "An attractive design makes complex reference material inviting.",
      exampleJp: "魅力的なデザインは複雑な資料も親しみやすいものにする。",
      siblings: ["contract", "extract", "distract", "abstract", "tractor"]
    },
    {
      word: "impossible",
      ipa: "/ɪmˈpɑːsəbəl/",
      level: "基礎",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "不可能な",
      rootId: "pos",
      parts: [
        { text: "im-", role: "prefix", gloss: "〜でない（in- が p の前で同化）" },
        { text: "poss", role: "root", gloss: "力がある・できる（posse）" },
        { text: "-ible", role: "suffix", gloss: "〜できる（形容詞化）" }
      ],
      formula: "ない（in→im）＋ 能力がある（poss）＋ できる（-ible）→ 成し得ない＝「不可能な」",
      note: "【子音同化】両唇音 p / b / m の前では n を発音しにくいため、唇を閉じる m に変化（in- → im-）します。",
      exampleEn: "Without etymology, memorizing ten thousand words feels impossible.",
      exampleJp: "語源なしでは、1万語を丸暗記するのは不可能に思える。",
      siblings: ["possible", "power", "potent", "possess", "potential"]
    },
    {
      word: "conference",
      ipa: "/ˈkɑːnfərəns/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "会議・協議会",
      rootId: "fer",
      parts: [
        { text: "con-", role: "prefix", gloss: "共に・一箇所へ" },
        { text: "fer", role: "root", gloss: "運ぶ・持ち寄る（ferre）" },
        { text: "-ence", role: "suffix", gloss: "こと・場（名詞化）" }
      ],
      formula: "一箇所へ（con）＋ 意見を持ち寄る（fer）＋ こと（-ence）→ 皆が考えを持ち寄る「会議」",
      note: "fer（運ぶ）は英語最重要語根の1つ。differ（離れて運ぶ＝異なる）、prefer（前に運ぶ＝好む）、offer（向かって運ぶ＝提供する）。",
      exampleEn: "Linguists gathered at the annual conference in Oxford.",
      exampleJp: "言語学者たちはオックスフォードの年次会議に集まった。",
      siblings: ["transfer", "differ", "prefer", "refer", "offer"]
    },
    {
      word: "subscription",
      ipa: "/səbˈskrɪpʃən/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "定期購読・サブスクリプション・署名",
      rootId: "scrib",
      parts: [
        { text: "sub-", role: "prefix", gloss: "下に" },
        { text: "script", role: "root", gloss: "書く（scribere の過去分詞語幹）" },
        { text: "-ion", role: "suffix", gloss: "こと（名詞化）" }
      ],
      formula: "契約書の末尾（下＝sub）に ＋ 名前を書く（script）＋ こと（-ion）→ 同意の署名 → 「定期購読・継続契約」",
      note: "describe（書き下す＝描写する）、prescribe（あらかじめ書く＝処方する）、manuscript（手で書いたもの＝原稿）も同源。",
      exampleEn: "Our monthly journal offers both print and digital subscriptions.",
      exampleJp: "私たちの月刊誌は紙版とデジタル版の定期購読を提供している。",
      siblings: ["describe", "prescribe", "manuscript", "postscript", "inscribe"]
    },
    {
      word: "correspond",
      ipa: "/ˌkɔːrəˈspɑːnd/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "一致する・相当する・文通する",
      rootId: "spond",
      parts: [
        { text: "cor-", role: "prefix", gloss: "互いに・共に（con- が r の前で同化）" },
        { text: "re-", role: "prefix", gloss: "返して・応じて" },
        { text: "spond", role: "root", gloss: "約束する・誓う（spondere）" }
      ],
      formula: "互いに（con→cor）＋ 返答し（re）＋ 約束し合う（spond）→ ぴたりと響き合う＝「一致する・文通する」",
      note: "spond（誓う）は sponsor（保証人・スポンサー）、spouse（結婚を誓った配偶者）、responsible（応答できる＝責任ある）の語源です。",
      exampleEn: "English 'f' systematically corresponds to Latin 'p' under Grimm's Law.",
      exampleJp: "グリムの法則のもとで、英語の f はラテン語の p に体系的に対応する。",
      siblings: ["respond", "responsible", "sponsor", "spouse", "despondent"]
    },
    {
      word: "negotiate",
      ipa: "/nɪˈɡoʊʃieɪt/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "交渉する・うまく切り抜ける",
      rootId: "neg",
      parts: [
        { text: "neg-", role: "prefix", gloss: "ない（ラテン語 nec＝否定）" },
        { text: "oti", role: "root", gloss: "余暇・くつろぎ（otium）" },
        { text: "-ate", role: "suffix", gloss: "〜する（動詞化）" }
      ],
      formula: "余暇（otium）が ＋ ない（neg）＋ 状態にする（-ate）→ 休まず商売に励む → 「取引・交渉する」",
      note: "英語の business（busy + -ness＝忙しいこと）とまったく同じ発想！ラテン語でも「仕事（negotium）」は「余暇の否定」でした。",
      exampleEn: "Both parties met to negotiate the licensing terms.",
      exampleJp: "双方はライセンス条件を交渉するために会談した。",
      siblings: ["negative", "neglect", "deny", "renegade"]
    },
    {
      word: "collaborate",
      ipa: "/kəˈlæbəreɪt/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "協力する・共同制作する",
      rootId: "labor",
      parts: [
        { text: "col-", role: "prefix", gloss: "共に（con- が l の前で同化）" },
        { text: "labor", role: "root", gloss: "働く・労苦する（laborare）" },
        { text: "-ate", role: "suffix", gloss: "〜する（動詞化）" }
      ],
      formula: "共に（con→col）＋ 働く（labor）＋ する（-ate）→ 力を合わせて作業する「協働する」",
      note: "elaborate（外へ労力を注ぎ出す＝精巧な）、laboratory（働く場所＝研究室）も同じ語根 labor です。",
      exampleEn: "Designers and historians collaborated to build this atlas.",
      exampleJp: "デザイナーと歴史家が協力してこのアトラスを作り上げた。",
      siblings: ["labor", "laboratory", "elaborate", "laborious"]
    },
    {
      word: "implement",
      ipa: "/ˈɪmplɪment/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "実行する・実装する・道具",
      rootId: "ple",
      parts: [
        { text: "im-", role: "prefix", gloss: "中に（in- が p の前で同化）" },
        { text: "ple", role: "root", gloss: "満たす（plere）" },
        { text: "-ment", role: "suffix", gloss: "こと・手段（名詞・転じて動詞）" }
      ],
      formula: "中を（im）＋ 満たす（ple）＋ 手段（-ment）→ 計画や枠組みに中身を満たす＝「実行・実装する」",
      note: "ple（満たす）は complete（完全に満たす）、supply（下から補い満たす）、plenty（満ち足りた量）と繋がります。",
      exampleEn: "The engineering team will implement the search index this week.",
      exampleJp: "開発チームは今週中に検索インデックスを実装する予定だ。",
      siblings: ["complete", "complement", "supply", "plenty", "deplete"]
    },
    {
      word: "entrepreneur",
      ipa: "/ˌɑːntrəprəˈnɜːr/",
      level: "TOEIC・ビジネス",
      origin: "french",
      originLabel: "フランス語系",
      meaning: "起業家・実業家",
      rootId: "cap",
      parts: [
        { text: "entre-", role: "prefix", gloss: "間に（仏語←羅 inter-）" },
        { text: "pren", role: "root", gloss: "掴む・引き受ける（仏 prendre←羅 prehendere）" },
        { text: "-eur", role: "suffix", gloss: "〜する人（仏語の名詞接尾辞）" }
      ],
      formula: "リスクの間に（entre）＋ 自ら掴み取る（pren）＋ 人（-eur）→ 新事業を請け負う「起業家」",
      note: "同じフランス語根から enterprise（企て・企業）、comprehend（心で掴む＝理解する）、surprise（上から不意に掴む＝驚かせる）が生まれました。",
      exampleEn: "An entrepreneur spots unmet needs and takes calculated risks.",
      exampleJp: "起業家は満たされていない需要を見抜き、計算されたリスクを取る。",
      siblings: ["enterprise", "comprehend", "apprehend", "surprise", "prison"]
    },
    {
      word: "executive",
      ipa: "/ɪɡˈzekjətɪv/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "実行力のある・経営幹部・行政の",
      rootId: "sequ",
      parts: [
        { text: "ex-", role: "prefix", gloss: "外へ・最後まで徹底的に" },
        { text: "secut", role: "root", gloss: "続く・追う（sequi の過去分詞語幹）" },
        { text: "-ive", role: "suffix", gloss: "〜する性質・人（形容詞・名詞化）" }
      ],
      formula: "最後まで（ex）＋ 追い遂げる（secut）＋ 人（-ive）→ 決定を最後までやり遂げる「実行者・重役」",
      note: "ex- の [ks] 音と secut の s が融合して execute の綴りになりました。sequence（順序）、consequence（結果）、second（次に続く＝2番目）と同源。",
      exampleEn: "Executive leadership turns strategy into measurable action.",
      exampleJp: "経営幹部のリーダーシップは戦略を測定可能な行動へ変える。",
      siblings: ["sequence", "consequence", "subsequent", "pursue", "second"]
    },
    {
      word: "compensation",
      ipa: "/ˌkɑːmpənˈseɪʃən/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "補償・報酬・埋め合わせ",
      rootId: "pend",
      parts: [
        { text: "com-", role: "prefix", gloss: "共に・釣り合わせて（con-）" },
        { text: "pens", role: "root", gloss: "量る・吊るす・支払う（pendere）" },
        { text: "-ation", role: "suffix", gloss: "こと（名詞化）" }
      ],
      formula: "天秤の両側を一緒に（com）＋ 量って釣り合わせる（pens）＋ こと（-ation）→ 損失や労力に見合う「補償・報酬」",
      note: "昔は貴金属を天秤に吊るして（pend）重さを量って支払ったため、expense（出費）、pension（年金）、depend（ぶら下がる＝依存する）がすべて繋がります。",
      exampleEn: "Fair compensation reflects both skill and responsibility.",
      exampleJp: "公正な報酬はスキルと責任の両方を反映する。",
      siblings: ["depend", "expense", "pension", "suspend", "appendix"]
    },
    {
      word: "sustainable",
      ipa: "/səˈsteɪnəbəl/",
      level: "TOEIC・ビジネス",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "持続可能な",
      rootId: "ten",
      parts: [
        { text: "sus-", role: "prefix", gloss: "下から支えて（sub- の異形）" },
        { text: "tain", role: "root", gloss: "保つ・握る（tenere の仏語経由形）" },
        { text: "-able", role: "suffix", gloss: "〜できる（形容詞化）" }
      ],
      formula: "下から（sub→sus）＋ しっかり保ち支える（tain）＋ できる（-able）→ 長く支え続けられる「持続可能な」",
      note: "ten / tain は contain（中に保つ＝含む）、maintain（手で保つ＝維持する）、obtain（手に入れる）、tenant（借りて保つ人＝借主）の大ファミリー。",
      exampleEn: "Sustainable forestry balances harvest with regeneration.",
      exampleJp: "持続可能な林業は伐採と再生のバランスを取る。",
      siblings: ["contain", "maintain", "obtain", "retain", "continue"]
    },
    {
      word: "perspective",
      ipa: "/pərˈspektɪv/",
      level: "学術・大学入試",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "視点・見通し・遠近法",
      rootId: "spect",
      parts: [
        { text: "per-", role: "prefix", gloss: "突き抜けて・隅々まで" },
        { text: "spect", role: "root", gloss: "見る（specere）" },
        { text: "-ive", role: "suffix", gloss: "〜の性質・もの" }
      ],
      formula: "奥まで突き抜けて（per）＋ 見通す（spect）＋ こと（-ive）→ 空間を見通す「遠近法」→ 転じて「ものの見方・視点」",
      note: "ルネサンス絵画の線遠近法（perspectiva）から生まれ、現代では思考の「視点・大局観」を意味する重要語になりました。",
      exampleEn: "Historical linguistics offers a fresh perspective on modern spelling.",
      exampleJp: "歴史言語学は現代の綴りに対して新鮮な視点を与えてくれる。",
      siblings: ["respect", "inspect", "prospect", "retrospect", "spectrum"]
    },
    {
      word: "philosophy",
      ipa: "/fɪˈlɑːsəfi/",
      level: "学術・大学入試",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "哲学・原理",
      rootId: "phil",
      parts: [
        { text: "philo-", role: "root", gloss: "愛する（philein）" },
        { text: "soph", role: "root", gloss: "知恵（sophia）" },
        { text: "-y", role: "suffix", gloss: "状態・学問（名詞化）" }
      ],
      formula: "知恵（sophia）を ＋ 愛すること（philo）→ ピタゴラスが「賢者ではなく知を愛する者」と名乗ったのが由来とされる「哲学」",
      note: "soph（知恵）は sophisticated（洗練された）、sophomore（大学2年生＝知恵＋愚か moros に由来するユーモラスな語）にも顔を出します。",
      exampleEn: "Ancient Greek philosophy shaped Western logic and science.",
      exampleJp: "古代ギリシャ哲学は西洋の論理学と科学を形づくった。",
      siblings: ["philanthropy", "bibliophile", "sophisticated", "symphony"]
    },
    {
      word: "contradiction",
      ipa: "/ˌkɑːntrəˈdɪkʃən/",
      level: "学術・大学入試",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "矛盾・反論",
      rootId: "dict",
      parts: [
        { text: "contra-", role: "prefix", gloss: "反対に・逆らって" },
        { text: "dict", role: "root", gloss: "言う（dicere）" },
        { text: "-ion", role: "suffix", gloss: "こと（名詞化）" }
      ],
      formula: "反対のことを（contra）＋ 言う（dict）＋ こと（-ion）→ 自分の言葉と逆を言う＝「矛盾」",
      note: "日本語の「矛盾」は韓非子の「どんな盾も貫く矛と、どんな矛も防ぐ盾」の故事、英語は「逆を言うこと」と発想の違いも面白い対比です。",
      exampleEn: "The witness's second statement stood in direct contradiction to the first.",
      exampleJp: "証人の2度目の供述は最初の供述と真っ向から矛盾していた。",
      siblings: ["predict", "dictionary", "verdict", "contrast", "contrary"]
    },
    {
      word: "circumstance",
      ipa: "/ˈsɜːrkəmstæns/",
      level: "学術・大学入試",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "状況・事情・環境",
      rootId: "sta",
      parts: [
        { text: "circum-", role: "prefix", gloss: "周囲に・ぐるりと（円周）" },
        { text: "sta", role: "root", gloss: "立つ（stare）" },
        { text: "-nce", role: "suffix", gloss: "状態・こと（名詞化）" }
      ],
      formula: "自分の周りに（circum）＋ 立っている（sta）＋ ものごと（-nce）→ 取り囲む「状況・環境」",
      note: "sta（立つ）は英語屈指の巨大語根：stand, state, station, constant, distant, obstacle, understand すべて同じ印欧祖語 *stā- です。",
      exampleEn: "Under normal circumstances, the archive opens at nine.",
      exampleJp: "通常の状況であれば、その資料館は9時に開館する。",
      siblings: ["constant", "distant", "instance", "substance", "station"]
    },
    {
      word: "renaissance",
      ipa: "/ˈrenəsɑːns/",
      level: "学術・大学入試",
      origin: "french",
      originLabel: "フランス語系",
      meaning: "ルネサンス・文芸復興・再生",
      rootId: "nat",
      parts: [
        { text: "re-", role: "prefix", gloss: "再び" },
        { text: "naiss", role: "root", gloss: "生まれる（仏 naître ← 羅 nasci）" },
        { text: "-ance", role: "suffix", gloss: "こと・状態（名詞化）" }
      ],
      formula: "再び（re）＋ 生まれる（naiss）＋ こと（-ance）→ 古典ギリシャ・ローマ文化の「再生・復興」",
      note: "ラテン語の nasci（生まれる）は英語の native, nation, nature, naive のすべてを生みました。",
      exampleEn: "The Renaissance poured thousands of Latin and Greek words into English.",
      exampleJp: "ルネサンス期には数千ものラテン語・ギリシャ語が英語へ流れ込んだ。",
      siblings: ["native", "nation", "nature", "naive", "innate"]
    },
    {
      word: "democracy",
      ipa: "/dɪˈmɑːkrəsi/",
      level: "学術・大学入試",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "民主主義・民主政治",
      rootId: "cracy",
      parts: [
        { text: "demo-", role: "root", gloss: "民衆・人々（dēmos）" },
        { text: "-cracy", role: "root", gloss: "支配・権力（kratos）" }
      ],
      formula: "民衆（dēmos）による ＋ 支配・統治（kratos）→ 「民主主義」",
      note: "demo- は pandemic（すべての民衆の＝世界的大流行）、demographics（人口統計）にも登場。-cracy は bureaucracy（官僚制）、aristocracy（貴族制）に共通します。",
      exampleEn: "Classical Athens pioneered direct democracy in the fifth century BCE.",
      exampleJp: "古典期のアテネは紀元前5世紀に直接民主制を切り開いた。",
      siblings: ["pandemic", "epidemic", "bureaucracy", "aristocracy", "autocracy"]
    },
    {
      word: "ambiguous",
      ipa: "/æmˈbɪɡjuəs/",
      level: "学術・大学入試",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "曖昧な・多義的な",
      rootId: "ag",
      parts: [
        { text: "ambi-", role: "prefix", gloss: "両方へ・ぐるりと" },
        { text: "ig", role: "root", gloss: "動かす・駆り立てる（agere の変化形）" },
        { text: "-uous", role: "suffix", gloss: "〜の傾向がある（形容詞化）" }
      ],
      formula: "どちらの方向へも（ambi）＋ 動く（ig）＋ 性質（-uous）→ 2通り以上に解釈が揺れる＝「曖昧な」",
      note: "ambi-（両方）は ambidextrous（両利きの）、ambivalent（相反する感情を抱く）にも使われます。",
      exampleEn: "Legal contracts avoid ambiguous phrasing whenever possible.",
      exampleJp: "法的な契約書は可能な限り曖昧な表現を避ける。",
      siblings: ["agent", "agenda", "active", "ambivalent", "navigate"]
    },
    {
      word: "consequence",
      ipa: "/ˈkɑːnsəkwəns/",
      level: "学術・大学入試",
      origin: "latin",
      originLabel: "ラテン語系",
      meaning: "結果・成り行き・重要性",
      rootId: "sequ",
      parts: [
        { text: "con-", role: "prefix", gloss: "完全に・密接に" },
        { text: "sequ", role: "root", gloss: "続く・従う（sequi）" },
        { text: "-ence", role: "suffix", gloss: "こと（名詞化）" }
      ],
      formula: "密接に（con）＋ あとに続いてくる（sequ）＋ もの（-ence）→ ある行動の必然的な「結果」",
      note: "sequ（続く）は英語の sequel（続編）、subsequent（その後の）、pursue（追い求める）と同源です。",
      exampleEn: "The Norman Conquest had profound consequences for English vocabulary.",
      exampleJp: "ノルマン征服は英語の語彙に深遠な結果をもたらした。",
      siblings: ["sequence", "sequel", "subsequent", "executive", "pursue"]
    },
    {
      word: "sympathy",
      ipa: "/ˈsɪmpəθi/",
      level: "学術・大学入試",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "同情・共感",
      rootId: "path",
      parts: [
        { text: "sym-", role: "prefix", gloss: "共に（syn- が p の前で同化）" },
        { text: "path", role: "root", gloss: "感じる・苦しむ（pathos）" },
        { text: "-y", role: "suffix", gloss: "状態（名詞化）" }
      ],
      formula: "相手と共に（syn→sym）＋ 感じる・痛みを分かち合う（path）→ 「同情・共感」",
      note: "接頭辞を変えると empathy（中に入って感じる＝感情移入）、apathy（感じない＝無関心）、antipathy（反感）と4兄弟になります！",
      exampleEn: "Sympathy feels with another person; empathy steps inside their perspective.",
      exampleJp: "sympathy は相手に寄り添って感じ、empathy は相手の内面に入り込んで感じる。",
      siblings: ["empathy", "apathy", "antipathy", "pathology", "telepathy"]
    },
    {
      word: "chronology",
      ipa: "/krəˈnɑːlədʒi/",
      level: "学術・大学入試",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "年代学・年表",
      rootId: "chron",
      parts: [
        { text: "chrono-", role: "root", gloss: "時間（chronos）" },
        { text: "-logy", role: "root", gloss: "言葉・学問・体系（logos）" }
      ],
      formula: "時間（chronos）の ＋ 体系・学問（logos）→ 出来事を時間順に並べる「年代学・年表」",
      note: "chron は synchronize（時間を合わせる＝同期する）、chronic（時間のかかる＝慢性の）、anachronism（時代錯誤）の語根。",
      exampleEn: "The chronology of loanwords mirrors Britain's political history.",
      exampleJp: "借用語の年表は英国の政治史を映し出している。",
      siblings: ["synchronize", "chronic", "chronicle", "anachronism"]
    },
    {
      word: "photosynthesis",
      ipa: "/ˌfoʊtoʊˈsɪnθəsɪs/",
      level: "科学・医療",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "光合成",
      rootId: "photo",
      parts: [
        { text: "photo-", role: "root", gloss: "光（phōs, phōtos）" },
        { text: "syn-", role: "prefix", gloss: "共に・合わせて" },
        { text: "thesis", role: "root", gloss: "置くこと・組み立て（tithenai）" }
      ],
      formula: "光（photo）の力で ＋ 一緒に（syn）＋ 組み立てる（thesis）→ 「光合成」",
      note: "日本語の「光合成」はまさにギリシャ語パーツの直訳！hypothesis（下に置く＝仮説）、antithesis（反対命題）も同じ thesis です。",
      exampleEn: "Plants convert sunlight into chemical energy through photosynthesis.",
      exampleJp: "植物は光合成によって太陽光を化学エネルギーへ変換する。",
      siblings: ["photograph", "photon", "synthesis", "hypothesis", "thesis"]
    },
    {
      word: "antibiotic",
      ipa: "/ˌæntibaɪˈɑːtɪk/",
      level: "科学・医療",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "抗生物質・抗菌の",
      rootId: "bio",
      parts: [
        { text: "anti-", role: "prefix", gloss: "対抗する・反対の" },
        { text: "bio", role: "root", gloss: "生命（bios）" },
        { text: "-tic", role: "suffix", gloss: "〜に関する（形容詞・名詞化）" }
      ],
      formula: "（病原菌の）生命（bio）に ＋ 対抗する（anti）＋ 物質（-tic）→ 「抗生物質」",
      note: "対義の発想が probiotic（生命を助ける＝善玉菌）や symbiosis（共に生きる＝共生）です。",
      exampleEn: "Penicillin became the world's first widely used antibiotic.",
      exampleJp: "ペニシリンは世界で初めて広く使われた抗生物質となった。",
      siblings: ["biology", "biography", "symbiosis", "biodegradable", "probiotic"]
    },
    {
      word: "microscope",
      ipa: "/ˈmaɪkrəskoʊp/",
      level: "科学・医療",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "顕微鏡",
      rootId: "scop",
      parts: [
        { text: "micro-", role: "root", gloss: "極めて小さい（mikros）" },
        { text: "-scope", role: "root", gloss: "見る器具・観察する（skopein）" }
      ],
      formula: "極小のもの（micro）を ＋ 観察する器具（scope）→ 「顕微鏡」",
      note: "ギリシャ語 skopein は実はラテン語 specere（spect）と印欧祖語 *spek- で繋がる遠い親戚です！",
      exampleEn: "Under the microscope, a drop of pond water teems with life.",
      exampleJp: "顕微鏡の下では、一滴の池の水に生命が満ちあふれている。",
      siblings: ["telescope", "stethoscope", "horoscope", "kaleidoscope", "periscope"]
    },
    {
      word: "metamorphosis",
      ipa: "/ˌmetəˈmɔːrfəsɪs/",
      level: "科学・医療",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "変態（生物学）・変身・劇的な変化",
      rootId: "morph",
      parts: [
        { text: "meta-", role: "prefix", gloss: "超えて・変化して" },
        { text: "morph", role: "root", gloss: "形・姿（morphē）" },
        { text: "-osis", role: "suffix", gloss: "過程・状態（ギリシャ語名詞化）" }
      ],
      formula: "別の状態へ移り変わって（meta）＋ 形を変える（morph）＋ 過程（-osis）→ 蝶の「変態」やカフカの『変身』",
      note: "言語学の morpheme（形態素＝意味を持つ最小単位）や、眠りの神モルペウス由来の morphine（モルヒネ）も同じ語根です。",
      exampleEn: "A caterpillar undergoes complete metamorphosis to become a butterfly.",
      exampleJp: "青虫は完全変態を経て蝶になる。",
      siblings: ["morpheme", "morphology", "amorphous", "polymorphism"]
    },
    {
      word: "hemisphere",
      ipa: "/ˈhemɪsfɪər/",
      level: "科学・医療",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "半球（北半球・大脳半球など）",
      rootId: "geo",
      parts: [
        { text: "hemi-", role: "prefix", gloss: "半分（ギリシャ語 hēmi-）" },
        { text: "sphere", role: "root", gloss: "球体（sphaira）" }
      ],
      formula: "半分（hemi）の ＋ 球体（sphere）→ 「半球」",
      note: "「半分」を意味する接頭辞は、ギリシャ語系 hemi-（hemisphere）、ラテン語系 semi-（semicircle）、フランス語系 demi-（demigod）の3系統があります！",
      exampleEn: "Seasons in the Southern Hemisphere are opposite to those in the North.",
      exampleJp: "南半球の季節は北半球とは逆になる。",
      siblings: ["atmosphere", "biosphere", "stratosphere", "semicircle"]
    },
    {
      word: "telepathy",
      ipa: "/təˈlepəθi/",
      level: "科学・医療",
      origin: "greek",
      originLabel: "ギリシャ語系",
      meaning: "テレパシー・遠隔感応",
      rootId: "path",
      parts: [
        { text: "tele-", role: "prefix", gloss: "遠く（tēle）" },
        { text: "path", role: "root", gloss: "感じる（pathos）" },
        { text: "-y", role: "suffix", gloss: "現象・状態（名詞化）" }
      ],
      formula: "遠く離れて（tele）＋ 感じ取る（path）＋ 現象（-y）→ 1882年に心理学研究者F・マイヤーズがギリシャ語から造語",
      note: "tele-（遠く）は telephone（遠い声）、television（遠くを見る）、telegram（遠くへ書く）と19–20世紀の通信革命を象徴します。",
      exampleEn: "Telephone, telescope, and telepathy all begin with Greek 'tele-' (far).",
      exampleJp: "telephone、telescope、telepathy はすべてギリシャ語の tele-（遠く）で始まる。",
      siblings: ["telephone", "telescope", "sympathy", "empathy", "television"]
    }
  ];

  // Mode B: 語源ブロック合成ビルダー（12語根 × 接頭辞マトリクス）
  const SYNTH_PREFIXES = [
    { id: "re", label: "re-", gloss: "再び・後ろへ" },
    { id: "in", label: "in-/im-", gloss: "中へ・否定" },
    { id: "ex", label: "ex-/e-", gloss: "外へ" },
    { id: "con", label: "con-/com-", gloss: "共に・完全に" },
    { id: "pro", label: "pro-", gloss: "前へ・先へ" },
    { id: "sub", label: "sub-/sup-", gloss: "下へ・支えて" },
    { id: "trans", label: "trans-", gloss: "越えて・横切って" },
    { id: "de", label: "de-", gloss: "下へ・離れて" },
    { id: "ad", label: "ad-/at-/ap-", gloss: "〜の方へ" },
    { id: "per", label: "per-", gloss: "貫いて・完全に" },
    { id: "inter", label: "inter-", gloss: "〜の間で" },
    { id: "pre", label: "pre-", gloss: "あらかじめ" }
  ];

  const SYNTH_ROOTS = [
    {
      id: "spect",
      code: "spect / spic",
      origin: "latin",
      originLabel: "ラテン語 specere",
      pie: "*spek-",
      gloss: "見る",
      combos: {
        re: { word: "respect", ipa: "/rɪˈspekt/", meaning: "尊敬する", formula: "re（振り返って）+ spect（見る）", note: "つい振り返って見直したくなる人物 → 尊敬する。", deriv: "respectful / respectable" },
        in: { word: "inspect", ipa: "/ɪnˈspekt/", meaning: "検査する・視察する", formula: "in（中を）+ spect（見る）", note: "表面だけでなく内部までじっと覗き込む → 検査する。", deriv: "inspection / inspector" },
        ex: { word: "expect", ipa: "/ɪkˈspekt/", meaning: "期待する・予期する", formula: "ex（外を）+ (s)pect（見る）", note: "ex の /ks/ と spect の s が融合して s が脱落。外を見つめて待ちわびる。", deriv: "expectation / unexpected" },
        pro: { word: "prospect", ipa: "/ˈprɑːspekt/", meaning: "見通し・見込み・展望", formula: "pro（前方を）+ spect（見る）", note: "これから先の風景を見渡すこと → 将来の見込み。", deriv: "prospective / prospector" },
        sub: { word: "suspect", ipa: "/səˈspekt/", meaning: "疑う・容疑者", formula: "sub→sus（下からそっと）+ spect（見る）", note: "相手を横目・上目遣いでひそかに見張る → 疑う。", deriv: "suspicion / suspicious" },
        per: { word: "perspective", ipa: "/pərˈspektɪv/", meaning: "視点・遠近法", formula: "per（奥まで貫いて）+ spect（見る）+ ive", note: "空間を奥まで見通す技法 → 遠近法・ものの見方。", deriv: "perspicacious（洞察力のある）" },
        ad: { word: "aspect", ipa: "/ˈæspekt/", meaning: "側面・様相", formula: "ad→a（〜の方へ）+ spect（見る）", note: "ある方向から対象を見たときの姿 → 側面。", deriv: "aspectual" },
        de: { word: "despise", ipa: "/dɪˈspaɪz/", meaning: "軽蔑する", formula: "de（下へ）+ spise（見る ← specere）", note: "相手を見下すこと。フランス語経由で綴りが spise に変化。", deriv: "despicable（卑劣な）" }
      }
    },
    {
      id: "port",
      code: "port",
      origin: "latin",
      originLabel: "ラテン語 portare",
      pie: "*per- (導く・渡る)",
      gloss: "運ぶ",
      combos: {
        re: { word: "report", ipa: "/rɪˈpɔːrt/", meaning: "報告する・レポート", formula: "re（元の場所へ）+ port（運ぶ）", note: "現地で得た情報を持ち帰って伝える → 報告する。", deriv: "reporter / reportable" },
        in: { word: "import", ipa: "/ɪmˈpɔːrt/", meaning: "輸入する・重要性", formula: "in→im（中へ）+ port（運ぶ）", note: "p の前で in- が im- へ同化。国内へ運び入れる → 輸入する。", deriv: "important / importation" },
        ex: { word: "export", ipa: "/ɪkˈspɔːrt/", meaning: "輸出する", formula: "ex（外へ）+ port（運ぶ）", note: "国外へ荷を運び出す → 輸出する。", deriv: "exporter / exportation" },
        sub: { word: "support", ipa: "/səˈpɔːrt/", meaning: "支える・支持する", formula: "sub→sup（下から）+ port（運ぶ・担ぐ）", note: "p の前で sub- が sup- に同化。下から荷を担いで支える。", deriv: "supporter / supportive" },
        trans: { word: "transport", ipa: "/trænˈspɔːrt/", meaning: "輸送する・交通機関", formula: "trans（向こうへ越えて）+ port（運ぶ）", note: "境界や距離を越えて運ぶ → 輸送する。", deriv: "transportation / transporter" },
        de: { word: "deport", ipa: "/dɪˈpɔːrt/", meaning: "国外追放する", formula: "de（離れて）+ port（運ぶ）", note: "国から遠くへ運び去る → 強制送還・追放する。", deriv: "deportation / deportment（立ち居振る舞い）" },
        con: { word: "comport", ipa: "/kəmˈpɔːrt/", meaning: "振る舞う・一致する", formula: "con→com（共に）+ port（運ぶ）", note: "自分の身をどう運ぶか → 礼儀正しく振る舞う。", deriv: "comportment" }
      }
    },
    {
      id: "duc",
      code: "duc / duct",
      origin: "latin",
      originLabel: "ラテン語 ducere",
      pie: "*deuk-",
      gloss: "導く",
      combos: {
        re: { word: "reduce", ipa: "/rɪˈduːs/", meaning: "減らす・縮小する", formula: "re（後ろへ）+ duc（導く）", note: "元の小さな状態へ引き戻す → 減らす・還元する。", deriv: "reduction / reducible" },
        in: { word: "induce", ipa: "/ɪnˈduːs/", meaning: "誘発する・説得して〜させる", formula: "in（中へ）+ duc（導く）", note: "ある行動や状態へと引き込む → 誘発する・帰納する。", deriv: "induction / inducement" },
        ex: { word: "educate", ipa: "/ˈedʒukeɪt/", meaning: "教育する", formula: "ex→e（外へ）+ duc（導く）+ ate", note: "内なる素質を外へ引き出す → 教育する。", deriv: "education / educator" },
        con: { word: "conduct", ipa: "/kənˈdʌkt/", meaning: "行う・指揮する・伝導する", formula: "con（一緒に）+ duct（導く）", note: "楽団員や人々を一つにまとめて導く → 指揮・遂行する。", deriv: "conductor / semiconductor（半導体）" },
        pro: { word: "produce", ipa: "/prəˈduːs/", meaning: "生産する・生み出す", formula: "pro（前へ）+ duc（導く）", note: "人の目の前に作品や産物を導き出す → 生産・プロデュース。", deriv: "product / production / productive" },
        de: { word: "deduce", ipa: "/dɪˈduːs/", meaning: "演繹する・推論する", formula: "de（下へ・原理から）+ duc（導く）", note: "一般原理から個別結論を導き出す → 演繹・推理する。", deriv: "deduction / deductive" },
        ad: { word: "abduct / adduce", ipa: "/əˈduːs/", meaning: "（証拠を）引用・提示する", formula: "ad（〜の方へ）+ duc（導く）", note: "議論の場へ根拠を導き寄せる → 証拠として挙げる（ab- だと連れ去る＝誘拐）。", deriv: "abduction（誘拐）" },
        sub: { word: "subdue", ipa: "/səbˈduː/", meaning: "鎮圧する・抑える", formula: "sub（下に）+ duc→due（導く）", note: "フランス語経由で綴りが変化。自分の支配下へ導く → 制圧する。", deriv: "subdued（控えめな）" }
      }
    },
    {
      id: "fer",
      code: "fer",
      origin: "latin",
      originLabel: "ラテン語 ferre",
      pie: "*bher- (英語 bear と同源)",
      gloss: "運ぶ・生む",
      combos: {
        re: { word: "refer", ipa: "/rɪˈfɜːr/", meaning: "言及する・参照する", formula: "re（戻して）+ fer（運ぶ）", note: "情報や根拠を元の情報源へ持ち帰る → 参照・言及する。", deriv: "reference / referee" },
        in: { word: "infer", ipa: "/ɪnˈfɜːr/", meaning: "推測する・推論する", formula: "in（中へ）+ fer（運ぶ）", note: "手がかりから結論を心の中へ導き入れる → 推論する。", deriv: "inference" },
        con: { word: "confer", ipa: "/kənˈfɜːr/", meaning: "協議する・（学位を）授与する", formula: "con（共に）+ fer（持ち寄る）", note: "意見を持ち寄る → 協議する（→ conference 会議）。", deriv: "conference" },
        pro: { word: "proffer", ipa: "/ˈprɑːfər/", meaning: "（助言や手を）差し出す", formula: "pro（前へ）+ fer（運ぶ）", note: "相手の目の前へ差し出す（offer のやや文語的な兄弟）。", deriv: "offer（ob+fer）" },
        sub: { word: "suffer", ipa: "/ˈsʌfər/", meaning: "苦しむ・被る", formula: "sub→suf（下で）+ fer（支える・耐え運ぶ）", note: "重い荷の下でじっと耐え続ける → 苦しむ・経験する。", deriv: "suffering / insufferable" },
        trans: { word: "transfer", ipa: "/trænsˈfɜːr/", meaning: "移す・乗り換える・送金する", formula: "trans（向こうへ）+ fer（運ぶ）", note: "場所・口座・路線を越えて運ぶ → 移動・転送。", deriv: "transferable" },
        de: { word: "defer", ipa: "/dɪˈfɜːr/", meaning: "延期する・敬意を表して従う", formula: "de（離して・下へ）+ fer（運ぶ）", note: "決定を先の時点へ持ち越す → 延期する。", deriv: "deferral / deference" },
        pre: { word: "prefer", ipa: "/prɪˈfɜːr/", meaning: "〜をより好む", formula: "pre（他のものより前に）+ fer（運ぶ）", note: "選択肢の中で一番手前に持ってくる → 好む。", deriv: "preference / preferable" }
      }
    },
    {
      id: "ject",
      code: "ject",
      origin: "latin",
      originLabel: "ラテン語 jacere",
      pie: "*ye- (投げる)",
      gloss: "投げる",
      combos: {
        re: { word: "reject", ipa: "/rɪˈdʒekt/", meaning: "拒絶する・却下する", formula: "re（後ろへ）+ ject（投げ返す）", note: "差し出されたものを投げ返す → 拒絶する。", deriv: "rejection" },
        in: { word: "inject", ipa: "/ɪnˈdʒekt/", meaning: "注射する・注入する", formula: "in（中へ）+ ject（投げ込む）", note: "液体や資金を内部へ勢いよく送り込む → 注射・注入。", deriv: "injection / injector" },
        ex: { word: "eject", ipa: "/ɪˈdʒekt/", meaning: "排出する・脱出させる", formula: "ex→e（外へ）+ ject（投げる）", note: "ディスクやパイロットを外へ放り出す → 排出する。", deriv: "ejection" },
        con: { word: "conjecture", ipa: "/kənˈdʒektʃər/", meaning: "推測・憶測", formula: "con（一緒に）+ ject（投げ合わせる）+ ure", note: "材料を頭の中で投げ合わせて見当をつける → 推測。", deriv: "conjectural" },
        pro: { word: "project", ipa: "/prəˈdʒekt/", meaning: "投影する・計画（プロジェクト）", formula: "pro（前へ）+ ject（投げ出す）", note: "光や構想を前方へ投げかける → 投影・計画。", deriv: "projection / projector" },
        sub: { word: "subject", ipa: "/ˈsʌbdʒɪkt/", meaning: "主題・科目・被験者・支配下に置く", formula: "sub（下に）+ ject（投げ置く）", note: "議論や王の支配の下に置かれたもの → 主題・臣民。", deriv: "subjective（主観的な）" },
        de: { word: "dejected", ipa: "/dɪˈdʒektɪd/", meaning: "落胆した・意気消沈した", formula: "de（下へ）+ ject（投げ落とされた）+ ed", note: "気持ちが地面へ叩き落とされた状態 → 落胆した。", deriv: "dejection" },
        ad: { word: "adjective", ipa: "/ˈædʒɪktɪv/", meaning: "形容詞", formula: "ad（名詞のそばへ）+ ject（投げ添える）+ ive", note: "名詞の横に性質を付け加える語 → 形容詞！", deriv: "adjectival" },
        inter: { word: "interject", ipa: "/ˌɪntərˈdʒekt/", meaning: "（言葉を）差し挟む", formula: "inter（間に）+ ject（投げ込む）", note: "会話の合間にひと言を投げ入れる → 口を挟む。", deriv: "interjection（間投詞）" }
      }
    },
    {
      id: "tract",
      code: "tract",
      origin: "latin",
      originLabel: "ラテン語 trahere",
      pie: "*tragh-",
      gloss: "引く",
      combos: {
        re: { word: "retract", ipa: "/rɪˈtrækt/", meaning: "撤回する・引っ込める", formula: "re（後ろへ）+ tract（引く）", note: "一度出した発言や車輪を元へ引き戻す → 撤回・収納。", deriv: "retraction / retractable" },
        ex: { word: "extract", ipa: "/ɪkˈstrækt/", meaning: "抽出する・抜粋", formula: "ex（外へ）+ tract（引き出す）", note: "成分や文章の一部を引き抜く → 抽出・抜粋。", deriv: "extraction / extractable" },
        con: { word: "contract", ipa: "/ˈkɑːntrækt/", meaning: "契約・収縮する", formula: "con（一緒に）+ tract（引き寄せる）", note: "双方を引き寄せて結ぶ＝契約／内へ引き締める＝収縮する。", deriv: "contractor / contraction" },
        pro: { word: "protract", ipa: "/proʊˈtrækt/", meaning: "長引かせる", formula: "pro（前へ）+ tract（引き延ばす）", note: "時間や交渉を前方へぐっと引き延ばす → 長引かせる。", deriv: "protracted / protractor（分度器）" },
        sub: { word: "subtract", ipa: "/səbˈtrækt/", meaning: "引き算する・差し引く", formula: "sub（下からこっそり）+ tract（引き抜く）", note: "全体から一部を抜き取る → 減算する。", deriv: "subtraction" },
        de: { word: "detract", ipa: "/dɪˈtrækt/", meaning: "（価値を）損なう・そらす", formula: "de（離して）+ tract（引く）", note: "評価や魅力を脇へ引き去る → 価値を減じる。", deriv: "detractor（批判者）" },
        ad: { word: "attract", ipa: "/əˈtrækt/", meaning: "惹きつける・魅了する", formula: "ad→at（こちらへ）+ tract（引く）", note: "t の前で ad- が at- に同化。興味や重力を引き寄せる。", deriv: "attraction / attractive" }
      }
    },
    {
      id: "struct",
      code: "struct",
      origin: "latin",
      originLabel: "ラテン語 struere",
      pie: "*stere- (広げる・積む)",
      gloss: "築く・積む",
      combos: {
        re: { word: "reconstruct", ipa: "/ˌriːkənˈstrʌkt/", meaning: "再建する・復元する", formula: "re（再び）+ con（共に）+ struct（築く）", note: "失われた建物や祖語の形をもう一度組み上げる。", deriv: "reconstruction" },
        in: { word: "instruct", ipa: "/ɪnˈstrʌkt/", meaning: "指導する・指示する", formula: "in（相手の頭の中に）+ struct（知識を築く）", note: "学習者の内側に体系を組み上げる → 教える・指示する。", deriv: "instruction / instructor" },
        con: { word: "construct", ipa: "/kənˈstrʌkt/", meaning: "建設する・構成する", formula: "con（一緒に）+ struct（積み上げる）", note: "資材や論理を組み立てる → 建設する。", deriv: "construction / constructive" },
        de: { word: "destruct", ipa: "/dɪˈstrʌkt/", meaning: "破壊する（destroy と同源）", formula: "de（下へ逆向きに）+ struct（積む）", note: "積み上げたものを下へ崩す → 破壊する。", deriv: "destruction / destructive" },
        sub: { word: "substructure", ipa: "/ˈsʌbstrʌktʃər/", meaning: "下部構造・土台", formula: "sub（下の）+ struct（構造）+ ure", note: "建物や社会を足元で支える基盤構造。", deriv: "infrastructure（インフラ）" }
      }
    },
    {
      id: "scrib",
      code: "scrib / script",
      origin: "latin",
      originLabel: "ラテン語 scribere",
      pie: "*skribh- (刻む)",
      gloss: "書く",
      combos: {
        in: { word: "inscribe", ipa: "/ɪnˈskraɪb/", meaning: "刻み込む・記名する", formula: "in（中に）+ scrib（書く・彫る）", note: "石碑や本の扉に文字を刻み入れる。", deriv: "inscription（碑文）" },
        con: { word: "conscript", ipa: "/kənˈskrɪpt/", meaning: "徴兵する・徴集兵", formula: "con（まとめて）+ script（名簿に書く）", note: "兵役名簿へ名前を書き連ねること → 徴兵する。", deriv: "conscription" },
        sub: { word: "subscribe", ipa: "/səbˈskraɪb/", meaning: "定期購読する・賛同する", formula: "sub（下に）+ scrib（書く）", note: "文書の下に署名する → 申し込み・サブスク登録。", deriv: "subscription / subscriber" },
        trans: { word: "transcribe", ipa: "/trænˈskraɪb/", meaning: "書き写す・文字起こしする", formula: "trans（別の媒体へ越えて）+ scrib（書く）", note: "音声や原本を別の文字・形式へ書き移す。", deriv: "transcript / transcription" },
        de: { word: "describe", ipa: "/dɪˈskraɪb/", meaning: "描写する・説明する", formula: "de（上から下まで完全に）+ scrib（書き下す）", note: "対象の姿を紙に書き写す → 説明する・描写する。", deriv: "description / descriptive" },
        ad: { word: "ascribe", ipa: "/əˈskraɪb/", meaning: "〜のせいにする・帰属させる", formula: "ad→a（〜の方へ）+ scrib（書き添える）", note: "ある原因や作者の欄へ書き入れる → 帰する。", deriv: "ascription" },
        pre: { word: "prescribe", ipa: "/prɪˈskraɪb/", meaning: "処方する・規定する", formula: "pre（あらかじめ）+ scrib（書く）", note: "医師が事前に薬の指示を書く → 処方する。", deriv: "prescription（処方箋）" }
      }
    },
    {
      id: "vis",
      code: "vis / vid",
      origin: "latin",
      originLabel: "ラテン語 videre",
      pie: "*weid- (見る・知る → wit/wise)",
      gloss: "見る",
      combos: {
        re: { word: "revise", ipa: "/rɪˈvaɪz/", meaning: "改訂する・復習する", formula: "re（再び）+ vis（見る）", note: "書いた原稿や知識をもう一度見直す → 修正・改訂する。", deriv: "revision" },
        in: { word: "invisible", ipa: "/ɪnˈvɪzəbəl/", meaning: "目に見えない", formula: "in（ない）+ vis（見る）+ ible", note: "視界に捉えられないもの。", deriv: "visibility / visible" },
        ex: { word: "evident", ipa: "/ˈevɪdənt/", meaning: "明らかな・明白な", formula: "ex→e（外から丸見えに）+ vid（見る）+ ent", note: "隠れようがなく外から誰の目にも見える → 明白な。", deriv: "evidence（証拠）" },
        pro: { word: "provide", ipa: "/prəˈvaɪd/", meaning: "供給する・備える", formula: "pro（前もって）+ vid（見る）", note: "先を見通して必要なものを準備しておく → 供給する。", deriv: "provision / provider" },
        ad: { word: "advise", ipa: "/ədˈvaɪz/", meaning: "助言する・忠告する", formula: "ad（〜の方へ）+ vis（見方を示す）", note: "古仏語 aviser 経由。どう見るべきか見解を示す → 助言する。", deriv: "advice / advisor" },
        pre: { word: "previse / preview", ipa: "/ˈpriːvjuː/", meaning: "下見する・試写・プレビュー", formula: "pre（前もって）+ view（見る ← videre）", note: "view もフランス語経由で videre から生まれた同源語です。", deriv: "review / interview" },
        inter: { word: "interview", ipa: "/ˈɪntərvjuː/", meaning: "面接・インタビュー", formula: "inter（互いに）+ view（見合う ← videre）", note: "フランス語 entrevue（互いに顔を合わせること）が原義。", deriv: "interviewer / interviewee" }
      }
    },
    {
      id: "press",
      code: "press",
      origin: "latin",
      originLabel: "ラテン語 premere",
      pie: "*per- (打つ・押す)",
      gloss: "押す",
      combos: {
        re: { word: "repress", ipa: "/rɪˈpres/", meaning: "抑圧する・感情を抑える", formula: "re（後ろへ）+ press（押し戻す）", note: "湧き上がる感情や反乱を奥へ押し戻す。", deriv: "repression / repressive" },
        in: { word: "impress", ipa: "/ɪmˈpres/", meaning: "感銘を与える・印象づける", formula: "in→im（心の中に）+ press（押し刻む）", note: "p の前で im- に同化。心にスタンプのように深く刻む。", deriv: "impression / impressive" },
        ex: { word: "express", ipa: "/ɪkˈspres/", meaning: "表現する・急行の", formula: "ex（外へ）+ press（押し出す）", note: "内面の思いを言葉や表情として外へ絞り出す → 表現する。", deriv: "expression / expressive" },
        con: { word: "compress", ipa: "/kəmˈpres/", meaning: "圧縮する・要約する", formula: "con→com（一緒に）+ press（押し縮める）", note: "ファイルや気体をぎゅっと一塊に押し縮める。", deriv: "compression / compressor" },
        sub: { word: "suppress", ipa: "/səˈpres/", meaning: "鎮圧する・抑え込む", formula: "sub→sup（下へ）+ press（押しつける）", note: "上から押さえつけて表に出させない → 抑制・もみ消す。", deriv: "suppression" },
        de: { word: "depress", ipa: "/dɪˈpres/", meaning: "落ち込ませる・不況にする", formula: "de（下へ）+ press（押し下げる）", note: "気分や景気を低い位置へ押し下げる → 憂鬱・大恐慌。", deriv: "depression / depressed" }
      }
    },
    {
      id: "mit",
      code: "mit / miss",
      origin: "latin",
      originLabel: "ラテン語 mittere",
      pie: "*meit- (交換・送る)",
      gloss: "送る・放つ",
      combos: {
        re: { word: "remit", ipa: "/rɪˈmɪt/", meaning: "送金する・免除する", formula: "re（戻して）+ mit（送る）", note: "海外や元の相手へお金を送り返す → 送金する。", deriv: "remittance（送金）" },
        ex: { word: "emit", ipa: "/iˈmɪt/", meaning: "放出する・発する", formula: "ex→e（外へ）+ mit（送る・放つ）", note: "光・熱・CO2などを外へ送り出す → 放出する。", deriv: "emission（排出）" },
        con: { word: "commit", ipa: "/kəˈmɪt/", meaning: "委ねる・約束する・（罪を）犯す", formula: "con→com（共に・完全に）+ mit（送り託す）", note: "自分の身をある務めや約束へ完全に送り託す。", deriv: "commitment / committee（委員会）" },
        pro: { word: "promise", ipa: "/ˈprɑːmɪs/", meaning: "約束する・見込み", formula: "pro（前もって）+ mis（送る）", note: "未来へ向けてあらかじめ言葉を送り出しておく → 約束。", deriv: "promising（前途有望な）" },
        sub: { word: "submit", ipa: "/səbˈmɪt/", meaning: "提出する・服従する", formula: "sub（下に）+ mit（送る）", note: "上位者の判断の下に書類や身を差し出す → 提出・服従。", deriv: "submission / submissive" },
        trans: { word: "transmit", ipa: "/trænzˈmɪt/", meaning: "送信する・伝染させる", formula: "trans（向こうへ越えて）+ mit（送る）", note: "電波・熱・文化・ウイルスを相手側へ送る。", deriv: "transmission / transmitter" },
        ad: { word: "admit", ipa: "/ədˈmɪt/", meaning: "認める・入場を許可する", formula: "ad（〜の方へ）+ mit（送り入れる）", note: "中へ通すことを許す → 入場許可・事実を認める。", deriv: "admission / admittance" },
        per: { word: "permit", ipa: "/pərˈmɪt/", meaning: "許可する・許可証", formula: "per（通り抜けて）+ mit（行かせる）", note: "関門をそのまま通り抜けさせる → 許可する。", deriv: "permission / permissive" },
        inter: { word: "intermittent", ipa: "/ˌɪntərˈmɪtənt/", meaning: "断続的な・時折途切れる", formula: "inter（間に）+ mit（送り休む）+ ent", note: "合間に送り出すのをいったん止める → 断続的な。", deriv: "intermission（休憩時間）" }
      }
    },
    {
      id: "pos",
      code: "pos / pon",
      origin: "latin",
      originLabel: "ラテン語 ponere",
      pie: "*apo- + *sinere (離して置く)",
      gloss: "置く",
      combos: {
        re: { word: "repose / repository", ipa: "/rɪˈpɑːzətɔːri/", meaning: "保管庫・リポジトリ", formula: "re（後ろへ大切に）+ pos（置く）+ itory", note: "コードや資料を安全にしまい置く場所 → GitHub の repository！", deriv: "repose（休息）" },
        in: { word: "impose", ipa: "/ɪmˈpoʊz/", meaning: "課す・押しつける", formula: "in→im（上に）+ pos（置く）", note: "税金や義務を相手の上にドンと載せる → 課す。", deriv: "imposition / imposing" },
        ex: { word: "expose", ipa: "/ɪkˈspoʊz/", meaning: "さらす・暴露する", formula: "ex（外へ）+ pos（置く）", note: "覆いを取り払って外に置く → 露出・暴露する。", deriv: "exposure / exposition（博覧会）" },
        con: { word: "compose", ipa: "/kəmˈpoʊz/", meaning: "構成する・作曲する", formula: "con→com（一緒に）+ pos（置く）", note: "音符や要素を調和するよう並べ置く → 作曲・構成する。", deriv: "composer / composition / component" },
        pro: { word: "propose", ipa: "/prəˈpoʊz/", meaning: "提案する・プロポーズする", formula: "pro（前に）+ pos（置く）", note: "相手の目の前に案をそっと差し出す → 提案する。", deriv: "proposal / proposition" },
        sub: { word: "suppose", ipa: "/səˈpoʊz/", meaning: "仮定する・〜だと思う", formula: "sub→sup（土台として下に）+ pos（置く）", note: "ギリシャ語 hypothesis のラテン語直訳！議論の下敷きに置く。", deriv: "supposition" },
        trans: { word: "transpose", ipa: "/trænsˈpoʊz/", meaning: "入れ替える・移調する", formula: "trans（越えて）+ pos（置く）", note: "位置や音階を別の場所へ移し替える。", deriv: "transposition" },
        de: { word: "deposit", ipa: "/dɪˈpɑːzɪt/", meaning: "預金する・沈殿物・保証金", formula: "de（下へ）+ pos（置く）", note: "銀行や川底へ下ろして置く → 預金・堆積物。", deriv: "deposition / depository" },
        inter: { word: "interpose", ipa: "/ˌɪntərˈpoʊz/", meaning: "間に置く・仲裁に入る", formula: "inter（間に）+ pos（置く）", note: "二つの物や争いの間に身を置く → 介入する。", deriv: "interposition" },
        pre: { word: "preposition", ipa: "/ˌprepəˈzɪʃən/", meaning: "前置詞", formula: "pre（前に）+ pos（置く）+ ition", note: "名詞の「前に置く」品詞だからそのまま前置詞！", deriv: "prepositional" }
      }
    }
  ];

  return {
    STRATA,
    TIMELINE,
    GRIMM_LAW,
    DISSECTOR_WORDS,
    SYNTH_PREFIXES,
    SYNTH_ROOTS
  };
})();
