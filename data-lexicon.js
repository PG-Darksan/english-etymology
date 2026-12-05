/* ==========================================================================
   英語の語源アトラス（English Etymology Atlas）— Data Module 2 (Lexicon & Quiz)
   - 最重要語根 48選（ラテン語・ギリシャ語・ゲルマン語）
   - 最重要接頭辞 24選 ＆ 品詞を決める接尾辞 20選 ＆ 子音同化ルール表
   - 三重語（古英語／仏語／ラテン語）・牧場と食卓の二重語・意外な同源語 12選
   - 物語語源ギャラリー 24選・曜日と月の語源・民間語源（ウソ語源）の見破り 6選
   - 実戦語源マスタークイズ 20問
   ========================================================================== */

window.ETYM_LEXICON = (function () {
  "use strict";

  const CORE_ROOTS = [
    {
      id: "spect",
      root: "spect / spic",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "specere",
      pie: "*spek-",
      coreImage: "見る・眺める",
      summary: "視線を向ける行為全般を表す超重要語根。ギリシャ語の -scope（telescope など）とも印欧祖語で同源。",
      derivatives: [
        { word: "respect", split: "re-（再び）+ spect", meaning: "尊敬する", note: "振り返って見直す価値がある" },
        { word: "inspect", split: "in-（中を）+ spect", meaning: "検査する", note: "内部までよく見る" },
        { word: "expect", split: "ex-（外を）+ (s)pect", meaning: "期待する", note: "外を見て待ちわびる" },
        { word: "prospect", split: "pro-（前を）+ spect", meaning: "見通し・展望", note: "前方を見渡すこと" },
        { word: "suspect", split: "sus-（下から）+ spect", meaning: "疑う・容疑者", note: "上目遣いでひそかに見る" },
        { word: "perspective", split: "per-（貫いて）+ spect + -ive", meaning: "視点・遠近法", note: "奥まで見通す視点" }
      ]
    },
    {
      id: "duc",
      root: "duc / duct",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "ducere",
      pie: "*deuk-",
      coreImage: "導く・引っ張る",
      summary: "人や電気、思考をある方向へ案内・誘導するイメージ。duke（公爵＝軍を率いる指導者）も同じ語源。",
      derivatives: [
        { word: "educate", split: "e-（外へ）+ duc + -ate", meaning: "教育する", note: "潜在能力を外へ導き出す" },
        { word: "introduce", split: "intro-（中へ）+ duc", meaning: "紹介する・導入する", note: "輪の中へ導き入れる" },
        { word: "produce", split: "pro-（前へ）+ duc", meaning: "生産する", note: "目の前へ生み出す" },
        { word: "reduce", split: "re-（後ろへ）+ duc", meaning: "減らす・縮小する", note: "元の規模へ引き戻す" },
        { word: "conduct", split: "con-（共に）+ duct", meaning: "行う・指揮する・伝導する", note: "全体をまとめて導く" },
        { word: "deduce", split: "de-（下へ）+ duc", meaning: "演繹する・推論する", note: "原理から結論を導く" }
      ]
    },
    {
      id: "fer",
      root: "fer",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "ferre",
      pie: "*bher-",
      coreImage: "運ぶ・耐える・生む",
      summary: "古英語 bear（運ぶ・耐える・産む）やギリシャ語 -phor（metaphor 隠喩）と印欧祖語 *bher- を共有する巨大ファミリー。",
      derivatives: [
        { word: "transfer", split: "trans-（越えて）+ fer", meaning: "移す・乗り換える", note: "向こうへ運ぶ" },
        { word: "prefer", split: "pre-（前に）+ fer", meaning: "より好む", note: "他より手前に運ぶ" },
        { word: "refer", split: "re-（戻して）+ fer", meaning: "参照する・言及する", note: "元の情報源へ持ち帰る" },
        { word: "differ", split: "dis-→dif-（離れて）+ fer", meaning: "異なる", note: "別々の方向へ運ばれる" },
        { word: "suffer", split: "sub-→suf-（下で）+ fer", meaning: "苦しむ・被る", note: "重荷の下で耐え運ぶ" },
        { word: "offer", split: "ob-→of-（向かって）+ fer", meaning: "提供する・申し出る", note: "相手の前へ運ぶ" }
      ]
    },
    {
      id: "port",
      root: "port",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "portare / portus",
      pie: "*per-",
      coreImage: "運ぶ・港",
      summary: "荷物を運ぶ行為と、荷が集まる「港・門（port）」が同じ印欧祖語 *per-（通り抜ける・運ぶ）に由来。",
      derivatives: [
        { word: "transport", split: "trans-（越えて）+ port", meaning: "輸送する", note: "向こう側へ運ぶ" },
        { word: "import", split: "im-（中へ）+ port", meaning: "輸入する", note: "国内へ運び入れる" },
        { word: "export", split: "ex-（外へ）+ port", meaning: "輸出する", note: "国外へ運び出す" },
        { word: "support", split: "sup-（下から）+ port", meaning: "支える・支持する", note: "下から担いで運ぶ" },
        { word: "portable", split: "port + -able（できる）", meaning: "携帯できる", note: "手で持ち運べる" },
        { word: "opportunity", split: "ob-→op-（向かう）+ port（港）", meaning: "機会・好機", note: "船を港へ運ぶ順風" }
      ]
    },
    {
      id: "fac",
      root: "fac / fic / fect",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "facere",
      pie: "*dhe- (置く・作る)",
      coreImage: "作る・行う",
      summary: "英語で最も派生語が多い語根の一つ。母音が a→i→e と変化し、さらに仏語経由の -fy（simplify など）や feat にも姿を変える。",
      derivatives: [
        { word: "factory", split: "fact + -ory（場所）", meaning: "工場", note: "物を作る場所" },
        { word: "effect", split: "ex-→ef-（外へ）+ fect", meaning: "効果・結果", note: "外へ作り出されたもの" },
        { word: "affect", split: "ad-→af-（〜へ）+ fect", meaning: "影響を与える", note: "対象に働きかける" },
        { word: "perfect", split: "per-（完全に）+ fect", meaning: "完璧な", note: "最後まで作り終えた" },
        { word: "benefit", split: "bene-（良く）+ fit（作る）", meaning: "利益・恩恵", note: "良い行い・恵み" },
        { word: "artificial", split: "art（技術）+ fic + -ial", meaning: "人工の", note: "自然ではなく技術で作った" }
      ]
    },
    {
      id: "cap",
      root: "cap / cept / ceiv",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "capere",
      pie: "*kap- (掴む)",
      coreImage: "掴む・受け取る",
      summary: "手や心で「ガシッと掴み取る」動作。接頭辞が付くと母音が弱化して cept / ceive（仏語経由）に変化する。",
      derivatives: [
        { word: "capture", split: "cap + -ture", meaning: "捕らえる・撮影する", note: "しっかり掴まえる" },
        { word: "accept", split: "ad-→ac-（〜へ）+ cept", meaning: "受け入れる", note: "差し出されたものを掴む" },
        { word: "except", split: "ex-（外へ）+ cept", meaning: "〜を除いて", note: "外へ取り分けておく" },
        { word: "concept", split: "con-（共に）+ cept", meaning: "概念", note: "頭の中で掴みまとめた像" },
        { word: "receive", split: "re-（後ろへ）+ ceive", meaning: "受け取る", note: "手元へ引き取る" },
        { word: "perceive", split: "per-（完全に）+ ceive", meaning: "知覚する・気づく", note: "感覚で隅々まで捉える" }
      ]
    },
    {
      id: "ten",
      root: "ten / tin / tain",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "tenere",
      pie: "*ten- (伸ばす・保つ)",
      coreImage: "保つ・握り続ける",
      summary: "一度手にしたものを離さず維持する感覚。フランス語経由で tain になるパターン（contain, maintain）が頻出。",
      derivatives: [
        { word: "contain", split: "con-（一緒に）+ tain", meaning: "含む・収容する", note: "中にまとめて保つ" },
        { word: "maintain", split: "manu（手で）+ tain", meaning: "維持する・主張する", note: "手で握り続ける" },
        { word: "sustain", split: "sub-→sus-（下から）+ tain", meaning: "支える・持続させる", note: "下から支え保つ" },
        { word: "obtain", split: "ob-（向かって）+ tain", meaning: "手に入れる", note: "対象に手を伸ばして掴む" },
        { word: "continue", split: "con-（共に）+ tin + -ue", meaning: "続ける", note: "途切れず繋ぎ保つ" },
        { word: "tenant", split: "ten + -ant（人）", meaning: "借主・テナント", note: "土地や部屋を借りて保つ人" }
      ]
    },
    {
      id: "sta",
      root: "sta / sist / stit",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "stare / sistere",
      pie: "*stā- (立つ)",
      coreImage: "立つ・据える",
      summary: "英語の stand と同じ印欧祖語 *stā-。日本語の「立つ・立てる」に相当する膨大な抽象語彙の柱となる語根。",
      derivatives: [
        { word: "station", split: "sta + -tion", meaning: "駅・駐屯地", note: "立ち止まる場所" },
        { word: "constant", split: "con-（共に）+ sta + -nt", meaning: "一定の・絶え間ない", note: "揺るがず立ち続ける" },
        { word: "resist", split: "re-（逆らって）+ sist", meaning: "抵抗する", note: "相手に向かって立ち向かう" },
        { word: "insist", split: "in-（上に）+ sist", meaning: "強く主張する", note: "一歩も引かず踏み止まる" },
        { word: "consist", split: "con-（共に）+ sist", meaning: "成り立つ・一致する", note: "要素が集まって立ち上がる" },
        { word: "institute", split: "in-（中に）+ stit + -ute", meaning: "機関・設立する", note: "制度や組織を据え置く" }
      ]
    },
    {
      id: "pos",
      root: "pos / pon",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "ponere",
      pie: "*apo- + *sinere",
      coreImage: "置く・据える",
      summary: "物理的に物を置く動作から、提案・仮定・作曲・預金・前置詞まで幅広い知的概念へ拡張した万能語根。",
      derivatives: [
        { word: "position", split: "pos + -ition", meaning: "位置・立場", note: "置かれている場所" },
        { word: "propose", split: "pro-（前に）+ pos", meaning: "提案する", note: "目の前に案を置く" },
        { word: "compose", split: "com-（共に）+ pos", meaning: "作曲する・構成する", note: "要素を調和させ並べ置く" },
        { word: "expose", split: "ex-（外へ）+ pos", meaning: "さらす・暴露する", note: "覆いを取って外へ置く" },
        { word: "deposit", split: "de-（下へ）+ pos + -it", meaning: "預金・沈殿物", note: "安全な場所へ下ろして置く" },
        { word: "component", split: "com-（共に）+ pon + -ent", meaning: "構成部品", note: "一緒に組み置かれる要素" }
      ]
    },
    {
      id: "mit",
      root: "mit / miss",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "mittere",
      pie: "*meit-",
      coreImage: "送る・放つ",
      summary: "手紙・電波・使節・言葉を向こうへ送り出すイメージ。mission（使命＝送り出された任務）や message も同源。",
      derivatives: [
        { word: "transmit", split: "trans-（越えて）+ mit", meaning: "送信する・伝える", note: "向こう側へ送る" },
        { word: "submit", split: "sub-（下に）+ mit", meaning: "提出する・服従する", note: "上位者のもとへ差し出す" },
        { word: "admit", split: "ad-（〜へ）+ mit", meaning: "認める・入場を許す", note: "中へ送り入れる" },
        { word: "permit", split: "per-（通して）+ mit", meaning: "許可する", note: "通り抜けさせる" },
        { word: "emit", split: "e-（外へ）+ mit", meaning: "放出する", note: "光や気体を外へ放つ" },
        { word: "promise", split: "pro-（前に）+ mis", meaning: "約束する", note: "未来へ向けて言葉を送り出す" }
      ]
    },
    {
      id: "ven",
      root: "ven / vent",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "venire",
      pie: "*gwem- (英語 come と同源)",
      coreImage: "来る・訪れる",
      summary: "英語の come と実は同じ印欧祖語 *gwem-！出来事・発明・冒険・合意など「やって来るもの」を表す。",
      derivatives: [
        { word: "event", split: "e-（外へ）+ vent", meaning: "出来事・イベント", note: "表へ出てきたこと" },
        { word: "invent", split: "in-（中へ）+ vent", meaning: "発明する", note: "新しい発想に行き当たる" },
        { word: "prevent", split: "pre-（先に）+ vent", meaning: "防ぐ・予防する", note: "先回りして立ち塞がる" },
        { word: "adventure", split: "ad-（〜へ）+ vent + -ure", meaning: "冒険", note: "これからやって来る未知の事" },
        { word: "convenient", split: "con-（共に）+ ven + -ient", meaning: "便利な", note: "都合よく集まり合う" },
        { word: "revenue", split: "re-（戻って）+ ven + -ue", meaning: "収益・歳入", note: "手元へ戻ってくるお金" }
      ]
    },
    {
      id: "vert",
      root: "vert / vers",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "vertere",
      pie: "*wer- (回す・曲げる)",
      coreImage: "向ける・回す・変える",
      summary: "方向をくるっと反転・回転させるイメージ。universe（全体が一つへ回る＝宇宙）や anniversary（年が巡る＝記念日）もここ。",
      derivatives: [
        { word: "convert", split: "con-（完全に）+ vert", meaning: "変換する・改宗する", note: "すっかり向きを変える" },
        { word: "reverse", split: "re-（後ろへ）+ vers", meaning: "逆転させる・裏面", note: "反対向きへひっくり返す" },
        { word: "diverse", split: "di-（別々へ）+ vers", meaning: "多様な", note: "さまざまな方向を向いた" },
        { word: "advertise", split: "ad-（〜へ）+ vert + -ise", meaning: "広告する", note: "消費者の意識をこちらへ向ける" },
        { word: "universe", split: "uni-（一つ）+ vers", meaning: "宇宙・全世界", note: "万物が一つのまとまりへ回る" },
        { word: "controversy", split: "contro-（反対）+ vers + -y", meaning: "論争", note: "互いに逆を向いてぶつかる" }
      ]
    },
    {
      id: "vid",
      root: "vid / vis",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "videre",
      pie: "*weid- (英語 wit/wise と同源)",
      coreImage: "見る・見通す",
      summary: "目で直接見るだけでなく「見抜く・備える」という知覚と知恵に直結する語根。video はラテン語そのまま「私は見る」。",
      derivatives: [
        { word: "visible", split: "vis + -ible", meaning: "目に見える", note: "見ることができる" },
        { word: "provide", split: "pro-（前もって）+ vid", meaning: "供給する・備える", note: "先を見越して用意する" },
        { word: "evidence", split: "e-（外へ）+ vid + -ence", meaning: "証拠", note: "誰の目にも明らかなもの" },
        { word: "revise", split: "re-（再び）+ vis", meaning: "改訂する・復習する", note: "もう一度見直す" },
        { word: "supervise", split: "super-（上から）+ vis", meaning: "監督する", note: "全体を上空から見渡す" },
        { word: "envy", split: "in-（悪意を込めて）+ vid", meaning: "羨望・嫉妬", note: "他人をじっと睨み見る" }
      ]
    },
    {
      id: "dict",
      root: "dict",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "dicere",
      pie: "*deik- (指し示す)",
      coreImage: "言う・告げる",
      summary: "声に出して言い渡すこと。英語の teach や token（印）も同じ印欧祖語 *deik-「指し示す」の遠い親戚。",
      derivatives: [
        { word: "dictionary", split: "dict + -ion + -ary", meaning: "辞書", note: "言葉を集めた書物" },
        { word: "predict", split: "pre-（前もって）+ dict", meaning: "予測する", note: "起こる前に言い当てる" },
        { word: "contradict", split: "contra-（反対に）+ dict", meaning: "矛盾する・反論する", note: "逆のことを言う" },
        { word: "verdict", split: "ver（真実）+ dict", meaning: "評決・判断", note: "陪審員が真実を言い渡す" },
        { word: "dictate", split: "dict + -ate", meaning: "書き取らせる・命令する", note: "口述して従わせる" },
        { word: "addict", split: "ad-（〜へ）+ dict", meaning: "中毒者・夢中になる", note: "古代ローマで債務者を債権者へ言い渡したことに由来" }
      ]
    },
    {
      id: "scrib",
      root: "scrib / script",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "scribere",
      pie: "*skribh- (引っ掻く・刻む)",
      coreImage: "書く・刻む",
      summary: "もともとは蝋板や石に尖筆で「引っ掻いて刻む」動作。動詞は scrib-、名詞・形容詞は script- をとるのが定石。",
      derivatives: [
        { word: "describe", split: "de-（下へ）+ scrib", meaning: "描写する・説明する", note: "ありさまを書き下す" },
        { word: "subscribe", split: "sub-（下に）+ scrib", meaning: "購読する・署名する", note: "契約書の下に署名する" },
        { word: "prescribe", split: "pre-（前に）+ scrib", meaning: "処方する・規定する", note: "あらかじめ指示を書く" },
        { word: "manuscript", split: "manu（手で）+ script", meaning: "原稿・写本", note: "手書きされた文書" },
        { word: "transcribe", split: "trans-（越えて）+ scrib", meaning: "書き写す・文字起こし", note: "別媒体へ書き移す" },
        { word: "postscript", split: "post-（後に）+ script", meaning: "追伸（P.S.）", note: "手紙の後に書き足す文" }
      ]
    },
    {
      id: "graph",
      root: "graph / gram",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "graphein",
      pie: "*gerbh- (彫る → 英語 carve)",
      coreImage: "書く・描く・記録する",
      summary: "ラテン語 scrib のギリシャ語版。英語の carve（彫る）と同源。科学・メディア・アートの語彙に欠かせない。",
      derivatives: [
        { word: "photograph", split: "photo（光）+ graph", meaning: "写真", note: "光で描いた記録" },
        { word: "biography", split: "bio（人生）+ graph + -y", meaning: "伝記", note: "ある人の生涯を書いたもの" },
        { word: "geography", split: "geo（大地）+ graph + -y", meaning: "地理学", note: "大地の姿を描き記す学問" },
        { word: "autograph", split: "auto（自分で）+ graph", meaning: "直筆サイン", note: "本人が書いた署名" },
        { word: "program", split: "pro-（前に）+ gram", meaning: "番組・プログラム", note: "事前に書き出した手順書" },
        { word: "grammar", split: "gram + -ar", meaning: "文法", note: "文字と書き方の体系" }
      ]
    },
    {
      id: "log",
      root: "log / logy",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "logos",
      pie: "*leg- (集める・選ぶ)",
      coreImage: "言葉・理性・学問",
      summary: "ギリシャ哲学の核心概念「ロゴス（言葉・論理・宇宙の秩序）」。-logy は「〜学」を作る最強の学術パーツ。",
      derivatives: [
        { word: "logic", split: "log + -ic", meaning: "論理・論理学", note: "筋道立った理性と言葉" },
        { word: "dialogue", split: "dia-（通して）+ log", meaning: "対話", note: "二人の間を言葉が通う" },
        { word: "apology", split: "apo-（離れて）+ log + -y", meaning: "謝罪・弁明", note: "本来は非難を払い退ける弁明" },
        { word: "biology", split: "bio（生命）+ logy", meaning: "生物学", note: "生命についての学問" },
        { word: "psychology", split: "psyche（心）+ logy", meaning: "心理学", note: "心と精神の学問" },
        { word: "catalog", split: "cata-（隅々まで）+ log", meaning: "カタログ・目録", note: "項目を漏れなく数え上げた一覧" }
      ]
    },
    {
      id: "ject",
      root: "ject",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "jacere",
      pie: "*ye-",
      coreImage: "投げる",
      summary: "勢いよく放る・投げかける感覚。jet（ジェット噴射）もフランス語経由で同じ語源。",
      derivatives: [
        { word: "project", split: "pro-（前へ）+ ject", meaning: "計画・投影する", note: "構想や光を前へ投げる" },
        { word: "reject", split: "re-（後ろへ）+ ject", meaning: "拒絶する", note: "投げ返す" },
        { word: "object", split: "ob-（向かって）+ ject", meaning: "物体・反対する", note: "目の前に投げ出された対象" },
        { word: "subject", split: "sub-（下に）+ ject", meaning: "主題・科目・臣民", note: "支配や議論の下に置かれたもの" },
        { word: "inject", split: "in-（中へ）+ ject", meaning: "注射する・注入する", note: "中へ投げ込む" },
        { word: "adjective", split: "ad-（そばへ）+ ject + -ive", meaning: "形容詞", note: "名詞の横に投げ添える語" }
      ]
    },
    {
      id: "tract",
      root: "tract",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "trahere",
      pie: "*tragh-",
      coreImage: "引く・引っ張る",
      summary: "綱でぐっと引き寄せる力強いイメージ。treat（扱う）、portrait（肖像画＝特徴を引き出した絵）、train（列車）も同源。",
      derivatives: [
        { word: "attract", split: "at-（こちらへ）+ tract", meaning: "惹きつける", note: "魅力でこちらへ引く" },
        { word: "contract", split: "con-（共に）+ tract", meaning: "契約・収縮する", note: "双方を引き寄せて結ぶ" },
        { word: "extract", split: "ex-（外へ）+ tract", meaning: "抽出する・抜粋", note: "成分を引き抜く" },
        { word: "distract", split: "dis-（あちこちへ）+ tract", meaning: "気を散らす", note: "注意を脇へ引っ張る" },
        { word: "abstract", split: "abs-（離して）+ tract", meaning: "抽象的な・要約", note: "本質だけを引き離して取り出す" },
        { word: "subtract", split: "sub-（下から）+ tract", meaning: "引き算する", note: "全体から一部を引き抜く" }
      ]
    },
    {
      id: "struct",
      root: "struct",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "struere",
      pie: "*stere- (積む・広げる)",
      coreImage: "積み上げる・築く",
      summary: "レンガや柱を秩序立てて組み上げるイメージ。建築から教育・インフラ・破壊まで接頭辞一つで意味が鮮やかに反転する。",
      derivatives: [
        { word: "structure", split: "struct + -ure", meaning: "構造・建造物", note: "組み上げられた全体" },
        { word: "construct", split: "con-（共に）+ struct", meaning: "建設する", note: "一緒に積み上げる" },
        { word: "instruct", split: "in-（中に）+ struct", meaning: "指導する・指示する", note: "相手の頭の中に知識を築く" },
        { word: "destroy", split: "de-（下へ）+ stroy", meaning: "破壊する", note: "積み上げたものを崩す" },
        { word: "obstruct", split: "ob-（前に）+ struct", meaning: "妨害する・塞ぐ", note: "行く手に壁を積み上げる" },
        { word: "infrastructure", split: "infra-（下に）+ struct + -ure", meaning: "社会基盤（インフラ）", note: "社会を足元から支える構造" }
      ]
    },
    {
      id: "press",
      root: "press",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "premere",
      pie: "*per-",
      coreImage: "押す・圧力をかける",
      summary: "活版印刷機（printing press）から報道機関を the press と呼ぶようになり、心理的表現や経済用語にも広く使われる。",
      derivatives: [
        { word: "express", split: "ex-（外へ）+ press", meaning: "表現する・急行の", note: "思いを言葉にして外へ押し出す" },
        { word: "impress", split: "im-（中に）+ press", meaning: "印象づける", note: "心に深く押し刻む" },
        { word: "depress", split: "de-（下へ）+ press", meaning: "落ち込ませる・不況にする", note: "気分や景気を押し下げる" },
        { word: "compress", split: "com-（共に）+ press", meaning: "圧縮する", note: "一つに押し縮める" },
        { word: "suppress", split: "sup-（下へ）+ press", meaning: "抑え込む・鎮圧する", note: "上から押さえつける" },
        { word: "oppress", split: "op-（向かって）+ press", meaning: "圧迫する・虐げる", note: "重くのしかかって押し潰す" }
      ]
    },
    {
      id: "grad",
      root: "grad / gress",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "gradi / gradus",
      pie: "*ghredh-",
      coreImage: "歩む・段階",
      summary: "階段を一歩ずつ上り下りする感覚。grade（成績・学年）、degree（度・学位）もすべて同じ「歩み・段階」。",
      derivatives: [
        { word: "progress", split: "pro-（前へ）+ gress", meaning: "進歩・前進", note: "前方へ歩み進める" },
        { word: "graduate", split: "grad + -uate", meaning: "卒業する", note: "所定の段階を上り終える" },
        { word: "congress", split: "con-（共に）+ gress", meaning: "議会・大会", note: "代表者が歩み寄って集う場" },
        { word: "aggressive", split: "ag-（相手へ）+ gress + -ive", meaning: "攻撃的な・積極的な", note: "相手に向かって踏み込む" },
        { word: "gradual", split: "grad + -ual", meaning: "徐々の・段階的な", note: "一段ずつゆっくり進む" },
        { word: "degrade", split: "de-（下へ）+ grad", meaning: "品位を落とす・分解する", note: "段階を下げる" }
      ]
    },
    {
      id: "ced",
      root: "ced / ceed / cess",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "cedere",
      pie: "*ked-",
      coreImage: "行く・進む・譲る",
      summary: "一歩進んだり、道を譲ったりする動き。proceed / succeed / exceed の3語だけ -ceed と綴るのが英語綴りの豆知識。",
      derivatives: [
        { word: "succeed", split: "suc-（下から次へ）+ ceed", meaning: "成功する・継承する", note: "狙い通りに次へ進む" },
        { word: "proceed", split: "pro-（前へ）+ ceed", meaning: "続行する・進む", note: "前方へ歩を進める" },
        { word: "exceed", split: "ex-（外へ）+ ceed", meaning: "超える・上回る", note: "枠の外へ行き過ぎる" },
        { word: "access", split: "ac-（〜へ）+ cess", meaning: "接近・アクセス", note: "対象へ歩み寄ること" },
        { word: "process", split: "pro-（前へ）+ cess", meaning: "過程・処理する", note: "前へ進んでいく流れ" },
        { word: "recession", split: "re-（後ろへ）+ cess + -ion", meaning: "景気後退", note: "経済が後ろへ退くこと" }
      ]
    },
    {
      id: "mov",
      root: "mov / mot / mob",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "movere",
      pie: "*meue-",
      coreImage: "動く・動かす",
      summary: "物理的な移動だけでなく、感情（emotion＝心を外へ動かすもの）や動機（motive）までカバーするダイナミックな語根。",
      derivatives: [
        { word: "emotion", split: "e-（外へ）+ mot + -ion", meaning: "感情", note: "心が揺さぶられて外へ動くこと" },
        { word: "promote", split: "pro-（前へ）+ mot", meaning: "促進する・昇進させる", note: "物事や地位を前へ押し進める" },
        { word: "remote", split: "re-（後ろへ）+ mot", meaning: "遠く離れた・リモートの", note: "遠くへ動かされ離れた" },
        { word: "mobile", split: "mob + -ile（できる）", meaning: "可動の・モバイル", note: "自在に動かせる" },
        { word: "motive", split: "mot + -ive", meaning: "動機", note: "人を突き動かす原動力" },
        { word: "moment", split: "mov + -ment", meaning: "瞬間・契機", note: "天秤をわずかに動かす一瞬の重み" }
      ]
    },
    {
      id: "pel",
      root: "pel / puls",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "pellere",
      pie: "*pel- (打つ・押す)",
      coreImage: "押す・駆り立てる",
      summary: "背中からぐいっと推進力を与えるイメージ。propeller（プロペラ＝前へ押し出す装置）や pulse（脈拍）も同源。",
      derivatives: [
        { word: "compel", split: "com-（完全に）+ pel", meaning: "強いる・余儀なくさせる", note: "強く押し立ててやらせる" },
        { word: "expel", split: "ex-（外へ）+ pel", meaning: "追放する・退学させる", note: "外へ押し出す" },
        { word: "repel", split: "re-（後ろへ）+ pel", meaning: "撃退する・撥ねつける", note: "押し返す（撥水・虫除け）" },
        { word: "appeal", split: "ap-（〜へ）+ peal", meaning: "訴える・魅力", note: "相手へ強く働きかける" },
        { word: "impulse", split: "im-（中へ）+ puls", meaning: "衝動・刺激", note: "内側から突き動かす力" },
        { word: "propel", split: "pro-（前へ）+ pel", meaning: "推進する", note: "前方へ押し進める" }
      ]
    },
    {
      id: "pend",
      root: "pend / pens",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "pendere",
      pie: "*spend- (引く・紡ぐ)",
      coreImage: "吊るす・量る・支払う",
      summary: "古代ローマで銀や青銅を天秤に吊るして重さを量り決済したため、「吊るす」と「支払う・考える」が同じ語根になった。",
      derivatives: [
        { word: "depend", split: "de-（下へ）+ pend", meaning: "依存する・〜次第だ", note: "何かからぶら下がっている" },
        { word: "suspend", split: "sus-（下へ）+ pend", meaning: "吊るす・一時停止する", note: "宙ぶらりんに止めておく" },
        { word: "expense", split: "ex-（外へ）+ pens", meaning: "費用・出費", note: "重さを量って外へ支払う" },
        { word: "compensate", split: "com-（共に）+ pens + -ate", meaning: "補償する", note: "天秤で釣り合わせ補う" },
        { word: "pension", split: "pens + -ion", meaning: "年金", note: "定期的に支払われるお金" },
        { word: "pendant", split: "pend + -ant", meaning: "ペンダント", note: "首からぶら下がる飾り" }
      ]
    },
    {
      id: "plic",
      root: "plic / ply / plex",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "plicare",
      pie: "*plek- (編む・折る)",
      coreImage: "折る・重ねる・編む",
      summary: "紙や布を折りたたんだり幾重にも重ねるイメージ。simple（一重の）vs complex（共に織り重なった＝複雑な）の対比が見事。",
      derivatives: [
        { word: "apply", split: "ap-（〜へ）+ ply", meaning: "適用する・申し込む", note: "対象にぴったり折り重ねる" },
        { word: "reply", split: "re-（戻して）+ ply", meaning: "返事する", note: "言葉を折り返す" },
        { word: "imply", split: "im-（中に）+ ply", meaning: "ほのめかす・含意する", note: "言葉の内側に折り込む" },
        { word: "complicate", split: "com-（共に）+ plic + -ate", meaning: "複雑にする", note: "幾重にも折り畳み絡める" },
        { word: "duplicate", split: "du-（2つ）+ plic + -ate", meaning: "複製する", note: "二重に折り重ねる" },
        { word: "explicit", split: "ex-（外へ）+ plic + -it", meaning: "明確な・明示的な", note: "折り目を広げて丸見えにした" }
      ]
    },
    {
      id: "rupt",
      root: "rupt",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "rumpere",
      pie: "*reup- (引き裂く)",
      coreImage: "破る・壊れる・裂ける",
      summary: "張りつめたものが「バチン！」と裂けて破れる鮮烈な語根。route（道＝森を切り裂いた道）や routine も実は同源。",
      derivatives: [
        { word: "interrupt", split: "inter-（間に）+ rupt", meaning: "中断する・割り込む", note: "話の途中に割って入る" },
        { word: "erupt", split: "e-（外へ）+ rupt", meaning: "噴火する・勃発する", note: "地表を破って噴き出す" },
        { word: "corrupt", split: "cor-（完全に）+ rupt", meaning: "腐敗した・汚職の", note: "倫理が根底から壊れた" },
        { word: "bankrupt", split: "bank（両替台）+ rupt", meaning: "破産した", note: "中世イタリアで支払不能な両替商の台を壊した故事" },
        { word: "abrupt", split: "ab-（離れて）+ rupt", meaning: "突然の・ぶっきらぼうな", note: "ぷつんと途切れた" },
        { word: "disrupt", split: "dis-（バラバラに）+ rupt", meaning: "混乱させる・破壊的革新", note: "既存の秩序を打ち破る" }
      ]
    },
    {
      id: "sent",
      root: "sent / sens",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "sentire",
      pie: "*sent- (道を行く・感じる)",
      coreImage: "感じる・思う",
      summary: "五感で受け取る感覚（sense）から、意見・同意・感情までを貫く。日本語の「センス」や「センチメンタル」もここから。",
      derivatives: [
        { word: "sense", split: "sens", meaning: "感覚・意味・分別", note: "感じ取る働きそのもの" },
        { word: "sensitive", split: "sens + -itive", meaning: "敏感な・繊細な", note: "わずかな刺激も感じやすい" },
        { word: "consent", split: "con-（共に）+ sent", meaning: "同意する", note: "相手と同じように感じる" },
        { word: "resent", split: "re-（強く戻して）+ sent", meaning: "憤慨する・恨む", note: "嫌な思いを何度も感じ返す" },
        { word: "sentence", split: "sent + -ence", meaning: "文・判決", note: "心に思ったこと・判断の表明" },
        { word: "consensus", split: "con-（共に）+ sens + -us", meaning: "合意・コンセンサス", note: "全員が一致して感じる結論" }
      ]
    },
    {
      id: "sequ",
      root: "sequ / secut / sue",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "sequi",
      pie: "*sekw- (ついて行く)",
      coreImage: "続く・追う",
      summary: "後ろからぴったりついて行く動き。second（1番目の次についてくる＝2番目）や suit（一揃いのスーツ）もこのファミリー。",
      derivatives: [
        { word: "sequence", split: "sequ + -ence", meaning: "連続・順序", note: "次々と続いていく並び" },
        { word: "consequence", split: "con-（完全に）+ sequ + -ence", meaning: "結果・成り行き", note: "行動に続いて起こる結末" },
        { word: "subsequent", split: "sub-（すぐ後に）+ sequ + -ent", meaning: "その後の", note: "すぐ後に続く" },
        { word: "execute", split: "ex-（最後まで）+ (s)ecut", meaning: "実行する・処刑する", note: "決定を最後まで追い遂げる" },
        { word: "pursue", split: "pur-（前へ）+ sue", meaning: "追求する・追いかける", note: "目標を追い続ける" },
        { word: "second", split: "sec（続く）+ -ond", meaning: "2番目の・秒", note: "1番目に続くもの（秒は分の次の2番目の分割）" }
      ]
    },
    {
      id: "serv",
      root: "serv",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "servare / servire",
      pie: "*ser- (見守る・守る)",
      coreImage: "守る・保つ・仕える",
      summary: "「大切に守り保つ（servare）」と「仕える（servire）」の2つの流れがあり、観察・保存・予約・サービスへ展開する。",
      derivatives: [
        { word: "preserve", split: "pre-（あらかじめ）+ serv", meaning: "保存する・保護する", note: "損なわれる前から守り保つ" },
        { word: "conserve", split: "con-（完全に）+ serv", meaning: "保全する・節約する", note: "資源を大切に守り通す" },
        { word: "reserve", split: "re-（後ろへ）+ serv", meaning: "予約する・取っておく", note: "後のために取り置き守る" },
        { word: "observe", split: "ob-（向かって）+ serv", meaning: "観察する・規則を守る", note: "注意深く見守る" },
        { word: "deserve", split: "de-（完全に）+ serv", meaning: "〜に値する", note: "十分に奉仕して報いに見合う" },
        { word: "service", split: "serv + -ice", meaning: "奉仕・サービス", note: "人のために仕え尽くすこと" }
      ]
    },
    {
      id: "solv",
      root: "solv / solut",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "solvere",
      pie: "*se- + *leu- (離して解く)",
      coreImage: "解く・緩める・溶かす",
      summary: "固く結ばれた紐をほどくイメージ。問題を「解く（solve）」も、水に「溶かす（dissolve）」も、束縛から解き放たれた「絶対（absolute）」も同源。",
      derivatives: [
        { word: "solve", split: "solv", meaning: "解決する・解く", note: "絡まった難問をほどく" },
        { word: "solution", split: "solut + -ion", meaning: "解決策・溶液", note: "解きほぐした結果・溶けた液" },
        { word: "resolve", split: "re-（完全に）+ solv", meaning: "決意する・分解能（解像度）", note: "迷いを解き放って決める" },
        { word: "dissolve", split: "dis-（バラバラに）+ solv", meaning: "溶ける・解散する", note: "結びつきを完全に解く" },
        { word: "absolute", split: "ab-（離れて）+ solut", meaning: "絶対的な", note: "いかなる制限からも解き放たれた" },
        { word: "solvent", split: "solv + -ent", meaning: "溶媒・支払い能力のある", note: "物質を溶かすもの／債務を解ける状態" }
      ]
    },
    {
      id: "spir",
      root: "spir",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "spirare",
      pie: "擬声語起源（息を吹く音）",
      coreImage: "息をする・息吹",
      summary: "命の象徴である「呼吸（息）」を表す美しい語根。spirit（精神・霊）も本来は「生命の息吹」を意味した。",
      derivatives: [
        { word: "inspire", split: "in-（中に）+ spir", meaning: "霊感を与える・鼓舞する", note: "神聖な息吹を心に吹き込む" },
        { word: "expire", split: "ex-（外へ）+ (s)pir", meaning: "期限が切れる・息を引き取る", note: "最後の息を吐き出す" },
        { word: "aspire", split: "ad-→a-（上・目標へ）+ spir", meaning: "熱望する・志す", note: "高みへ向かって息を弾ませる" },
        { word: "conspire", split: "con-（共に）+ spir", meaning: "共謀する", note: "顔を寄せて同じ息を吸うように密談する" },
        { word: "respire", split: "re-（繰り返し）+ spir", meaning: "呼吸する", note: "息を吸って吐くことを繰り返す" },
        { word: "perspire", split: "per-（皮膚を通して）+ spir", meaning: "発汗する", note: "毛穴を通して息のように汗が出る" }
      ]
    },
    {
      id: "tact",
      root: "tact / tang / tig",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "tangere",
      pie: "*tag- (触れる)",
      coreImage: "触れる",
      summary: "指先がそっと触れる瞬間。integer（整数＝触れられていない丸ごとの数）や entire（全体の）も実は in- + tangere に由来！",
      derivatives: [
        { word: "contact", split: "con-（共に）+ tact", meaning: "接触・連絡", note: "互いに触れ合うこと" },
        { word: "intact", split: "in-（ない）+ tact", meaning: "無傷の・手つかずの", note: "誰にも触れられず損なわれていない" },
        { word: "tangible", split: "tang + -ible", meaning: "有形の・触れて分かる", note: "手で触れるほど明確な" },
        { word: "contagious", split: "con-（共に）+ tag + -ious", meaning: "伝染性の", note: "接触によって移る" },
        { word: "tact", split: "tact", meaning: "機転・気配り", note: "相手の繊細な心に触れる感覚" },
        { word: "integrity", split: "in-（ない）+ teg + -rity", meaning: "誠実さ・完全性", note: "欠けるところなく丸ごと保たれた状態" }
      ]
    },
    {
      id: "cred",
      root: "cred",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "credere",
      pie: "*kerd-（心）+ *dhe-（置く）",
      coreImage: "信じる・託す",
      summary: "印欧祖語に遡ると「心臓（心）を相手に預け置く」という感動的な原義！credit（信用）の根底にある語根。",
      derivatives: [
        { word: "credit", split: "cred + -it", meaning: "信用・単位・功績", note: "相手を信じて託すこと" },
        { word: "incredible", split: "in-（ない）+ cred + -ible", meaning: "信じられない・素晴らしい", note: "とても信じられないほどの" },
        { word: "credible", split: "cred + -ible", meaning: "信頼できる", note: "信じるに足る" },
        { word: "credential", split: "cred + -ential", meaning: "資格証明・信任状", note: "人物や権限を証明する書" },
        { word: "creed", split: "cred", meaning: "信条・教義", note: "ラテン語 Credo（私は信じる）から" },
        { word: "grant", split: "古仏 graanter ← credere", meaning: "与える・助成金", note: "信じて認めることから派生" }
      ]
    },
    {
      id: "fid",
      root: "fid",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "fidere / fides",
      pie: "*bheidh-",
      coreImage: "信頼する・誠実",
      summary: "揺るぎない信頼と忠実さ。Wi-Fi の名前のヒントになった Hi-Fi（High Fidelity＝高忠実度）もここから。",
      derivatives: [
        { word: "confident", split: "con-（強く）+ fid + -ent", meaning: "自信のある", note: "自分や相手を強く信じている" },
        { word: "confidential", split: "con- + fid + -ential", meaning: "機密の・内密の", note: "信頼できる相手にだけ打ち明ける" },
        { word: "fidelity", split: "fid + -elity", meaning: "忠実さ・再現精度", note: "原音や約束への忠誠" },
        { word: "defy", split: "de-（離す）+ fy（信頼）", meaning: "公然と逆らう", note: "かつての忠誠の誓いを破棄する" },
        { word: "faith", split: "古仏 feid ← fides", meaning: "信念・信仰", note: "ラテン語 fides が仏語を経て定着" }
      ]
    },
    {
      id: "fin",
      root: "fin",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "finis",
      pie: "*bhid- (境界を区切る)",
      coreImage: "終わり・境界",
      summary: "線引きをして範囲を定めるイメージ。「終わらせる（finish）」「境界を定める＝定義する（define）」「境界がない＝無限（infinite）」。",
      derivatives: [
        { word: "final", split: "fin + -al", meaning: "最終の・決勝", note: "終わりに位置する" },
        { word: "define", split: "de-（はっきりと）+ fin", meaning: "定義する", note: "意味の境界線を明確に引く" },
        { word: "infinite", split: "in-（ない）+ fin + -ite", meaning: "無限の", note: "終わりも境界もない" },
        { word: "confine", split: "con-（共に）+ fin", meaning: "制限する・閉じ込める", note: "境界線の内側にとどめる" },
        { word: "refine", split: "re-（再び）+ fine（極上の）", meaning: "精製する・洗練する", note: "不純物を除き究極まで磨き上げる" },
        { word: "finance", split: "fin（決済・終わり）+ -ance", meaning: "金融・財務", note: "債務に決着（fin）をつけること" }
      ]
    },
    {
      id: "flu",
      root: "flu / flux",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "fluere",
      pie: "*bhleugw-",
      coreImage: "流れる",
      summary: "川の水がよどみなく流れるイメージ。influenza（インフルエンザ）は中世イタリアで「星からの目に見えない影響（influence）が流れ込む病」と考えられた名残！",
      derivatives: [
        { word: "fluent", split: "flu + -ent", meaning: "流暢な", note: "言葉が川のように滑らかに流れる" },
        { word: "influence", split: "in-（中へ）+ flu + -ence", meaning: "影響・影響力", note: "天体や他者から力が流れ込む" },
        { word: "fluid", split: "flu + -id", meaning: "流体・流動的な", note: "形を変えて流れる性質" },
        { word: "affluent", split: "af-（〜へ）+ flu + -ent", meaning: "裕福な", note: "富が豊かに流れ込んでくる" },
        { word: "fluctuate", split: "fluct（波）+ -uate", meaning: "変動する", note: "波のように上下へ揺れ動く" },
        { word: "superfluous", split: "super-（越えて）+ flu + -ous", meaning: "余分な・過剰な", note: "器から溢れ流れてしまう" }
      ]
    },
    {
      id: "gen",
      root: "gen / gn",
      origin: "greek",
      originLabel: "希・羅共通",
      etymon: "genos / genus",
      pie: "*genə- (生む・種族)",
      coreImage: "生む・種族・生まれ",
      summary: "ギリシャ語・ラテン語・ゲルマン語（kin 親族／kind 種類）のすべてにまたがる超巨大印欧語根。生命・起源・才能・世代を貫く。",
      derivatives: [
        { word: "generate", split: "gen + -erate", meaning: "生み出す・発電する", note: "新たなものを発生させる" },
        { word: "gene", split: "gen", meaning: "遺伝子", note: "形質を生み伝える単位" },
        { word: "generation", split: "gen + -eration", meaning: "世代", note: "同じ時期に生まれた人々" },
        { word: "genius", split: "gen + -ius", meaning: "天才", note: "生まれつき宿る守護霊・天賦の才" },
        { word: "generous", split: "gen + -erous", meaning: "寛大な・気前のよい", note: "本来「高貴な生まれの」→ 心が広い" },
        { word: "hydrogen", split: "hydro（水）+ gen（生む）", meaning: "水素", note: "燃やすと水を生み出す元素" }
      ]
    },
    {
      id: "nat",
      root: "nat / nasc / nai",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "nasci (過去分詞 natus)",
      pie: "*genə- (gen と同源)",
      coreImage: "生まれる",
      summary: "実は gen の古い形 *gnasci から語頭の g が落ちた兄弟語根！nature（自然＝生まれつきの姿）や nation（国民）を生んだ。",
      derivatives: [
        { word: "native", split: "nat + -ive", meaning: "生まれつきの・母語の", note: "その土地で生まれた" },
        { word: "nature", split: "nat + -ure", meaning: "自然・本質", note: "生まれ持ったありのままの姿" },
        { word: "nation", split: "nat + -ion", meaning: "国家・国民", note: "生まれを同じくする共同体" },
        { word: "innate", split: "in-（中に）+ nat", meaning: "先天的な", note: "生まれた時から内に備わる" },
        { word: "renaissance", split: "re-（再び）+ naiss + -ance", meaning: "ルネサンス・再生", note: "古典文化の生まれ変わり" },
        { word: "naive", split: "仏 naïf ← nativus", meaning: "純朴な・世間知らずの", note: "native とまったく同じ語源の二重語" }
      ]
    },
    {
      id: "leg",
      root: "leg / lect / lig",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "legere",
      pie: "*leg- (集める・選ぶ)",
      coreImage: "選ぶ・集める・読む",
      summary: "落ち穂を「拾い集める・選び取る」動作が、文字を目で拾う「読む（lecture）」や、間から選び抜く「知性（intelligence）」へと昇華した。",
      derivatives: [
        { word: "collect", split: "col-（共に）+ lect", meaning: "集める・収集する", note: "一箇所に拾い集める" },
        { word: "select", split: "se-（離して）+ lect", meaning: "選ぶ・厳選する", note: "他から分けて選び取る" },
        { word: "elect", split: "e-（外へ）+ lect", meaning: "選挙で選ぶ", note: "候補者の中から選び出す" },
        { word: "lecture", split: "lect + -ure", meaning: "講義・講演", note: "テキストを読み上げて教えること" },
        { word: "intelligent", split: "inter-（間から）+ lig + -ent", meaning: "知的な", note: "物事の間から本質を選び抜く力" },
        { word: "neglect", split: "neg-（ない）+ lect", meaning: "怠る・無視する", note: "拾い上げずに放置する" }
      ]
    },
    {
      id: "val",
      root: "val / vail",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "valere",
      pie: "*wal- (強い)",
      coreImage: "強い・価値がある・健やか",
      summary: "古代ローマで別れの挨拶だった Vale!（健やかであれ！）の動詞。強さ → 価値（value）→ 有効性（valid）へ発展。",
      derivatives: [
        { word: "value", split: "val + -ue", meaning: "価値・尊重する", note: "どれだけの力・重みを持つか" },
        { word: "valid", split: "val + -id", meaning: "有効な・妥当な", note: "法的・論理的に効力（強さ）がある" },
        { word: "evaluate", split: "e-（外へ）+ val + -uate", meaning: "評価する", note: "対象の価値を引き出し見積もる" },
        { word: "available", split: "a- + vail + -able", meaning: "利用できる・手に入る", note: "役に立つ・効力を発揮できる" },
        { word: "prevail", split: "pre-（前に）+ vail", meaning: "普及する・打ち勝つ", note: "他より強い力で優位に立つ" },
        { word: "ambivalent", split: "ambi-（両方）+ val + -ent", meaning: "相反する感情の", note: "正反対の強い力が同時に働く" }
      ]
    },
    {
      id: "viv",
      root: "viv / vit",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "vivere / vita",
      pie: "*gwei- (生きる → bio / quick)",
      coreImage: "生きる・生命",
      summary: "ギリシャ語の bio- や古英語の quick（本来は「生きている」→ quicksand 生き砂）と同じ印欧祖語 *gwei-！",
      derivatives: [
        { word: "survive", split: "sur-（超えて）+ viv", meaning: "生き残る", note: "危機や他者を超えて生き続ける" },
        { word: "revive", split: "re-（再び）+ viv", meaning: "復活する・蘇る", note: "再び命を吹き返す" },
        { word: "vivid", split: "viv + -id", meaning: "生き生きとした・鮮やかな", note: "生命力にあふれた" },
        { word: "vital", split: "vit + -al", meaning: "生命に関わる・不可欠な", note: "命（vita）に直結する" },
        { word: "vitamin", split: "vit（生命）+ amine", meaning: "ビタミン", note: "1912年フンクが命名「生命のアミン」" }
      ]
    },
    {
      id: "voc",
      root: "voc / vok",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "vocare / vox",
      pie: "*wekw- (話す)",
      coreImage: "声・呼ぶ",
      summary: "声を出して呼びかける動作。vocation（天職＝神からの「お呼び」）、vocabulary（語彙＝呼び名の集まり）など知的語彙が豊富。",
      derivatives: [
        { word: "voice", split: "古仏 vois ← vox", meaning: "声", note: "発せられる声そのもの" },
        { word: "vocabulary", split: "voc + -abulary", meaning: "語彙", note: "物事を呼び表す言葉の体系" },
        { word: "advocate", split: "ad-（味方へ）+ voc + -ate", meaning: "擁護する・提唱者", note: "法廷で味方として呼び出された弁護人" },
        { word: "provoke", split: "pro-（外・前へ）+ vok", meaning: "挑発する・引き起こす", note: "相手の反応を外へ呼び出す" },
        { word: "evoke", split: "e-（外へ）+ vok", meaning: "（記憶や感情を）呼び起こす", note: "心の奥から呼び出す" },
        { word: "vocation", split: "voc + -ation", meaning: "天職・職業", note: "本来は「召し出し・天命」" }
      ]
    },
    {
      id: "cor",
      root: "cor / cord / cour",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "cor, cordis",
      pie: "*kerd- (英語 heart と同源)",
      coreImage: "心臓・心",
      summary: "グリムの法則（k→h）で英語の heart と繋がる！record（録音・記録）は本来「心に再び刻み込む＝暗記する」だった。",
      derivatives: [
        { word: "core", split: "cor", meaning: "核心・芯", note: "物事の中心にある心臓部" },
        { word: "courage", split: "cour（心）+ -age", meaning: "勇気", note: "フランス語 cœur（心）に由来する心の強さ" },
        { word: "encourage", split: "en-（与える）+ cour + -age", meaning: "励ます", note: "相手の心に勇気を注ぐ" },
        { word: "record", split: "re-（再び）+ cord（心）", meaning: "記録する・レコード", note: "心に呼び戻し留めておくこと" },
        { word: "accord", split: "ac-（〜へ）+ cord", meaning: "一致・協定", note: "心と心がぴったり合うこと" },
        { word: "cordial", split: "cord + -ial", meaning: "心からの・温厚な", note: "心のこもった歓待" }
      ]
    },
    {
      id: "man",
      root: "man / manu",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "manus",
      pie: "*man- (手)",
      coreImage: "手",
      summary: "人間の「手」に由来する語根。manage（手綱をさばいて管理する）や emancipate（奴隷の手を放して解放する）に鮮やかな身体イメージが宿る。",
      derivatives: [
        { word: "manual", split: "manu + -al", meaning: "手動の・手引き書", note: "手で行う／手に取れる小冊子" },
        { word: "manufacture", split: "manu（手で）+ fact（作る）", meaning: "製造する", note: "もともとは手工業で作ること" },
        { word: "manuscript", split: "manu（手で）+ script（書く）", meaning: "原稿・写本", note: "印刷以前に手で書かれた文書" },
        { word: "manage", split: "伊 maneggiare ← manus", meaning: "管理する・やり遂げる", note: "もともとは馬を「手で扱う・調教する」" },
        { word: "manipulate", split: "mani（手）+ pul（満たす）+ -ate", meaning: "巧みに操る", note: "手の中で思い通りに扱う" },
        { word: "maintain", split: "main（手）+ tain（保つ）", meaning: "維持する", note: "手で支え続ける" }
      ]
    },
    {
      id: "ped",
      root: "ped / pod",
      origin: "latin",
      originLabel: "羅・希共通",
      etymon: "pes, pedis (羅) / pous, podos (希)",
      pie: "*ped- (英語 foot と同源)",
      coreImage: "足",
      summary: "グリムの法則（p→f）で英語の foot と直結！ラテン系は ped-（pedal）、ギリシャ系は pod-（tripod, octopus 8本足）になる。※pediatric の ped- はギリシャ語 pais（子ども）で別語源。",
      derivatives: [
        { word: "pedal", split: "ped + -al", meaning: "ペダル", note: "足で踏む装置" },
        { word: "pedestrian", split: "ped + -estrian", meaning: "歩行者・平凡な", note: "徒歩で行く人" },
        { word: "expedition", split: "ex-（外へ）+ ped + -ition", meaning: "探検・遠征", note: "足かせを外して軽快に出発すること" },
        { word: "impede", split: "im-（中に）+ ped", meaning: "妨げる", note: "足かせをはめて歩みを止める" },
        { word: "tripod", split: "tri-（3）+ pod（希：足）", meaning: "三脚", note: "3本の足を持つ台" },
        { word: "octopus", split: "octo-（8）+ pous（希：足）", meaning: "タコ", note: "8本足の生き物" }
      ]
    },
    {
      id: "capit",
      root: "cap / capit / chief",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "caput, capitis",
      pie: "*kaput- (英語 head と同源)",
      coreImage: "頭・頂点",
      summary: "首都（capital）・大文字（capital letter）・船長（captain）・料理長（chef）・本の章（chapter＝見出し頭）まで全部「頭」！",
      derivatives: [
        { word: "capital", split: "capit + -al", meaning: "首都・資本・大文字", note: "国の頭／商売の元手（頭金）" },
        { word: "captain", split: "capit + -ain", meaning: "船長・主将", note: "チームの頭に立つ指導者" },
        { word: "chapter", split: "古仏 chapitre ← capitulum", meaning: "章", note: "書物の小さな頭（見出し区分）" },
        { word: "chief / chef", split: "古仏 chef ← caput", meaning: "長・シェフ", note: "頭領がフランス語音変化で chief と chef に分岐" },
        { word: "achieve", split: "a- + chief（頭・頂点へ）", meaning: "達成する", note: "頂点（頭）に到達させる" },
        { word: "per capita", split: "per（〜ごとに）+ capita（頭数）", meaning: "1人あたり", note: "頭数割り（経済指標の定番）" }
      ]
    },
    {
      id: "luc",
      root: "luc / lum / lust",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "lux, lucis / lumen",
      pie: "*leuk- (英語 light と同源)",
      coreImage: "光・輝き",
      summary: "英語の light や lunar（月＝輝くもの）と同じ印欧祖語 *leuk-。イラスト（illustrate）は本来「言葉に光を当てて分かりやすく照らす」こと！",
      derivatives: [
        { word: "illustrate", split: "il-（中に）+ lustr（光）+ -ate", meaning: "説明する・挿絵を入れる", note: "光を当てて明るく照らし出す" },
        { word: "illuminate", split: "il-（上に）+ lumin（光）+ -ate", meaning: "照らす・解明する", note: "イルミネーション／知的に照らす" },
        { word: "lucid", split: "luc + -id", meaning: "明晰な・澄んだ", note: "光を通すように透き通って明快" },
        { word: "translucent", split: "trans-（通して）+ luc + -ent", meaning: "半透明の", note: "光を柔らかく通す" },
        { word: "luxury", split: "luxuria（過剰な繁茂）", meaning: "贅沢・豪華", note: "※lux（光）とは別語源 luxus（過剰）の注意語" }
      ]
    },
    {
      id: "chron",
      root: "chron",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "chronos",
      pie: "ギリシャ語固有語根",
      coreImage: "時間",
      summary: "時の流れを表すギリシャ語根。現代のコンピュータ科学の「同期（synchronize）」から医学の「慢性（chronic）」まで広く活躍。",
      derivatives: [
        { word: "chronology", split: "chrono + -logy（学問）", meaning: "年代学・年表", note: "時間の順序を体系化" },
        { word: "synchronize", split: "syn-（共に）+ chron + -ize", meaning: "同期する", note: "時計・タイミングを一緒に合わせる" },
        { word: "chronic", split: "chron + -ic", meaning: "慢性の・長引く", note: "長い時間にわたり続く症状" },
        { word: "chronicle", split: "chron + -icle", meaning: "年代記・クロニクル", note: "時代順に綴った歴史記録" },
        { word: "anachronism", split: "ana-（逆らう）+ chron + -ism", meaning: "時代錯誤", note: "時代考証に合わない配置" }
      ]
    },
    {
      id: "bio",
      root: "bio",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "bios",
      pie: "*gwei- (viv / quick と同源)",
      coreImage: "生命・生き方",
      summary: "生物学・医療・環境分野の中核をなすギリシャ語根。日本語でも「バイオ」として日常に浸透している。",
      derivatives: [
        { word: "biology", split: "bio + -logy（学問）", meaning: "生物学", note: "生命の仕組みを探る学問" },
        { word: "biography", split: "bio + graph（書く）+ -y", meaning: "伝記", note: "人の生き様を書き記したもの" },
        { word: "antibiotic", split: "anti-（対抗）+ bio + -tic", meaning: "抗生物質", note: "細菌の生命に対抗する薬" },
        { word: "symbiosis", split: "sym-（共に）+ bio + -sis", meaning: "共生", note: "異なる生物が共に生きること" },
        { word: "biodegradable", split: "bio + de- + grad + -able", meaning: "生分解性の", note: "微生物の力で自然に分解される" }
      ]
    },
    {
      id: "geo",
      root: "geo",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "gē / gaia",
      pie: "ギリシャ語（大地の女神ガイア）",
      coreImage: "大地・地球",
      summary: "幾何学（geometry）は古代エジプトでナイル川の氾濫後に「大地（geo）を測量（metron）した」ことから生まれた！",
      derivatives: [
        { word: "geography", split: "geo + graph（描く）+ -y", meaning: "地理学", note: "大地の姿を描き記す" },
        { word: "geology", split: "geo + -logy（学問）", meaning: "地質学", note: "地球の構造と歴史の学問" },
        { word: "geometry", split: "geo + metr（測る）+ -y", meaning: "幾何学", note: "もともとは土地測量術" },
        { word: "geothermal", split: "geo + therm（熱）+ -al", meaning: "地熱の", note: "地球内部の熱を利用する" },
        { word: "geopolitics", split: "geo + politics（政治）", meaning: "地政学", note: "地理的条件と国際政治の関係" }
      ]
    },
    {
      id: "phon",
      root: "phon",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "phōnē",
      pie: "*bha- (話す → fame / fable)",
      coreImage: "音・声",
      summary: "音響・音楽・言語学・通信に広がるギリシャ語根。telephone（遠い声）、symphony（共に響く音＝交響曲）。",
      derivatives: [
        { word: "telephone", split: "tele-（遠く）+ phon", meaning: "電話", note: "遠くへ声を届ける装置" },
        { word: "symphony", split: "sym-（共に）+ phon + -y", meaning: "交響曲・調和", note: "多数の楽器の音が共に響く" },
        { word: "microphone", split: "micro-（小さい）+ phon", meaning: "マイク", note: "小さな音を拾って大きくする" },
        { word: "phonetics", split: "phon + -etics", meaning: "音声学", note: "人間の発する言語音の科学" },
        { word: "cacophony", split: "caco-（悪い）+ phon + -y", meaning: "不協和音・騒音", note: "耳障りな悪い音の重なり" }
      ]
    },
    {
      id: "photo",
      root: "photo",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "phōs, phōtos",
      pie: "*bha- (輝く)",
      coreImage: "光",
      summary: "ラテン語 luc / lum のギリシャ語対応形。光学・物理学・生物学・写真技術に必須のパーツ。",
      derivatives: [
        { word: "photograph", split: "photo + graph（描く）", meaning: "写真", note: "光が感光面に描いた像" },
        { word: "photosynthesis", split: "photo + syn- + thesis", meaning: "光合成", note: "光を使って栄養を合成する" },
        { word: "photon", split: "photo + -on（粒子）", meaning: "光子", note: "光のエネルギーの最小単位" },
        { word: "photogenic", split: "photo + gen（生む）+ -ic", meaning: "写真映えする", note: "写真に美しく写る性質" },
        { word: "phosphorus", split: "phos（光）+ phor（運ぶ）", meaning: "リン（元素）", note: "暗闇で光を運ぶ（発光する）元素" }
      ]
    },
    {
      id: "path",
      root: "path",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "pathos",
      pie: "*kwent(h)- (耐える・感じる)",
      coreImage: "感情・苦しみ・病",
      summary: "「心の深い感情（パトス）」と「身体の苦しみ＝病（pathology 病理学）」の2側面を持つ、表現力豊かな語根。",
      derivatives: [
        { word: "sympathy", split: "sym-（共に）+ path + -y", meaning: "同情・共感", note: "相手の痛みを共に感じる" },
        { word: "empathy", split: "em-（中へ）+ path + -y", meaning: "感情移入・共感力", note: "相手の心の中に入り込んで感じる" },
        { word: "apathy", split: "a-（ない）+ path + -y", meaning: "無関心・無気力", note: "感情が動かない状態" },
        { word: "antipathy", split: "anti-（反対）+ path + -y", meaning: "反感・嫌悪", note: "相手と反発する感情" },
        { word: "pathology", split: "path（病）+ -logy（学問）", meaning: "病理学", note: "病気の原因と仕組みの学問" },
        { word: "telepathy", split: "tele-（遠く）+ path + -y", meaning: "テレパシー", note: "距離を超えて直接感じ取る" }
      ]
    },
    {
      id: "phil",
      root: "phil / phile",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "philein / philos",
      pie: "ギリシャ語固有語根",
      coreImage: "愛する・好む",
      summary: "親愛の情や知的好奇心を表す語根。フィラデルフィア（Philadelphia）は「兄弟（adelphos）の愛（phil）の街」！",
      derivatives: [
        { word: "philosophy", split: "philo + soph（知恵）+ -y", meaning: "哲学", note: "知恵を愛し求めること" },
        { word: "philanthropy", split: "phil + anthrop（人間）+ -y", meaning: "博愛・慈善活動", note: "人類全体への愛" },
        { word: "bibliophile", split: "biblio（本）+ phile", meaning: "愛書家", note: "本をこよなく愛する人" },
        { word: "philharmonic", split: "phil + harmony（調和）+ -ic", meaning: "フィルハーモニー（交響楽団）", note: "音楽の調和を愛する団体" },
        { word: "hydrophilic", split: "hydro（水）+ phil + -ic", meaning: "親水性の", note: "水となじみやすい性質（化学）" }
      ]
    },
    {
      id: "morph",
      root: "morph",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "morphē",
      pie: "ギリシャ語固有語根",
      coreImage: "形・姿",
      summary: "生物学・言語学・物理学・CG（モーフィング）まで縦断する「形」の語根。",
      derivatives: [
        { word: "metamorphosis", split: "meta-（変化）+ morph + -osis", meaning: "変態・変身", note: "姿かたちが劇的に変わること" },
        { word: "morpheme", split: "morph + -eme", meaning: "形態素", note: "言語で意味を担う最小の形" },
        { word: "morphology", split: "morph + -logy", meaning: "形態学・形態論", note: "生物や単語の形を研究する学問" },
        { word: "amorphous", split: "a-（ない）+ morph + -ous", meaning: "無定形の・アモルファス", note: "決まった結晶形を持たない" },
        { word: "polymorphism", split: "poly-（多）+ morph + -ism", meaning: "多態性（ポリモーフィズム）", note: "同じ名で多様な形・振る舞いをとる" }
      ]
    },
    {
      id: "auto",
      root: "auto",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "autos",
      pie: "ギリシャ語固有語根",
      coreImage: "自ら・自動の",
      summary: "「他者に頼らず自分自身で」が原義。automobile（馬ではなく自ら動く車）から自動車の略語 auto になった。",
      derivatives: [
        { word: "automatic", split: "auto + mat（動く・思う）+ -ic", meaning: "自動の", note: "自らの仕組みで動く" },
        { word: "autonomy", split: "auto + nom（法・規則）+ -y", meaning: "自律・自治", note: "自分自身で法を定めて治める" },
        { word: "autobiography", split: "auto + bio + graph + -y", meaning: "自伝", note: "自分の生涯を自分で書く" },
        { word: "authentic", split: "auto + hentes（実行者）+ -ic", meaning: "本物の・真正の", note: "本人の手による正真正銘のもの" },
        { word: "autocracy", split: "auto + cracy（支配）", meaning: "独裁政治", note: "ただ一人の自己支配" }
      ]
    },
    {
      id: "arch",
      root: "arch / archy",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "arkhein / arkhē",
      pie: "ギリシャ語固有語根",
      coreImage: "始まり・支配者・最古",
      summary: "「最初にあるもの」と「頂点に立つ指導者」の2つの意味が同居する重要語根。architecture（建築）は「親方（arch）大工（tektōn）」！",
      derivatives: [
        { word: "architect", split: "arch（筆頭）+ tect（職人）", meaning: "建築家・設計者", note: "職人たちを統べる総設計者" },
        { word: "monarchy", split: "mono-（単独）+ archy", meaning: "君主制", note: "一人の君主による統治" },
        { word: "hierarchy", split: "hier（神聖な）+ archy", meaning: "階層制・ヒエラルキー", note: "本来は聖職者の位階秩序" },
        { word: "anarchy", split: "an-（ない）+ archy", meaning: "無政府状態", note: "支配者や統治が不在の状態" },
        { word: "archive", split: "arkheion（公文書庁舎）", meaning: "アーカイブ・記録保管庫", note: "執政官の公的記録を納めた場所" },
        { word: "archaeology", split: "archaeo（太古の）+ -logy", meaning: "考古学", note: "最古の時代の痕跡を辿る学問" }
      ]
    },
    {
      id: "cracy",
      root: "cracy / crat",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "kratos",
      pie: "*kar- (硬い・強い)",
      coreImage: "支配・権力",
      summary: "政治体制や社会の権力構造を表すギリシャ語パーツ。-cracy が「〜主義・〜制」、-crat が「〜主義者・〜階級の人」。",
      derivatives: [
        { word: "democracy", split: "demo（民衆）+ cracy", meaning: "民主主義", note: "民衆が権力を持つ統治" },
        { word: "aristocracy", split: "aristo（最良の）+ cracy", meaning: "貴族政治", note: "本来「最も優れた人々」による統治" },
        { word: "bureaucracy", split: "bureau（仏：執務机）+ cracy", meaning: "官僚制", note: "執務机（役所）が支配する体制" },
        { word: "meritocracy", split: "merit（功績）+ cracy", meaning: "実力主義・能力主義", note: "家柄ではなく業績で評価する社会" },
        { word: "technocrat", split: "techno（技術）+ crat", meaning: "技術官僚", note: "専門技術に基づき統治を担う人" }
      ]
    },
    {
      id: "scop",
      root: "scop / scope",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "skopein",
      pie: "*spek- (ラテン語 spect と同源！)",
      coreImage: "観察する・狙いを定める",
      summary: "ラテン語の spect と実は同じ印欧祖語 *spek- から生まれたギリシャ語版の「見る」。科学観測機器の定番語根。",
      derivatives: [
        { word: "telescope", split: "tele-（遠く）+ scope", meaning: "望遠鏡", note: "遠くの天体を見る器具" },
        { word: "microscope", split: "micro-（極小）+ scope", meaning: "顕微鏡", note: "極小の世界を見る器具" },
        { word: "stethoscope", split: "stetho（胸）+ scope", meaning: "聴診器", note: "胸の内側を診る器具" },
        { word: "horoscope", split: "horo（時刻）+ scope", meaning: "星占い・天宮図", note: "誕生時刻の星の配置を見る" },
        { word: "scope", split: "skopos（的・視野）", meaning: "範囲・視野", note: "見渡せる領域の広さ" }
      ]
    },
    {
      id: "ag",
      root: "ag / act",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "agere",
      pie: "*ag- (駆り立てる)",
      coreImage: "動かす・行う・駆り立てる",
      summary: "もともとは牧童が家畜を前へ「追い立てる」素朴な動作。そこから行動（action）、議題（agenda）、航海（navigate）まで広がった。",
      derivatives: [
        { word: "action", split: "act + -ion", meaning: "行動・作用", note: "実際に動かすこと" },
        { word: "agent", split: "ag + -ent（人・もの）", meaning: "代理人・エージェント", note: "代わりに動く存在" },
        { word: "agenda", split: "ag + -enda（なすべきこと）", meaning: "議題・予定表", note: "ラテン語複数形「これから行うべき事柄」" },
        { word: "navigate", split: "nav（船）+ ig（動かす）+ -ate", meaning: "航海する・案内する", note: "船を操って進める" },
        { word: "ambiguous", split: "ambi-（両方へ）+ ig + -uous", meaning: "曖昧な", note: "どちらへも動き解釈が定まらない" },
        { word: "exact", split: "ex-（完全に）+ act", meaning: "正確な", note: "基準通り寸分違わず量り出した" }
      ]
    },
    {
      id: "ple",
      root: "ple / plet / ply",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "plere / plenus",
      pie: "*pelə- (英語 full と同源)",
      coreImage: "満たす・いっぱい",
      summary: "グリムの法則（p→f）で英語の full と同源！不足を埋めて器をいっぱいにする充実のイメージ。",
      derivatives: [
        { word: "complete", split: "com-（完全に）+ plet", meaning: "完全な・完了する", note: "隅々まで満たし終える" },
        { word: "supply", split: "sup-（下から）+ ply", meaning: "供給する", note: "足りない分を下から補い満たす" },
        { word: "implement", split: "im-（中に）+ ple + -ment", meaning: "実行する・実装する", note: "計画に中身を満たして形にする" },
        { word: "plenty", split: "plen（満ちた）+ -ty", meaning: "豊富・たっぷり", note: "満ち足りた量" },
        { word: "complement", split: "com- + ple + -ment", meaning: "補完するもの・補語", note: "互いに欠けを補い完全にする" },
        { word: "deplete", split: "de-（逆向きに）+ plet", meaning: "枯渇させる", note: "満たされた中身を空にする" }
      ]
    },
    {
      id: "labor",
      root: "labor",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "labor / laborare",
      pie: "*lab- (重荷によろめく)",
      coreImage: "働く・労苦を注ぐ",
      summary: "重荷を背負って汗を流す営み。協働（collaborate）や丹念な仕上げ（elaborate）に直結する。",
      derivatives: [
        { word: "labor", split: "labor", meaning: "労働・労力", note: "心身を注ぐ働き" },
        { word: "collaborate", split: "col-（共に）+ labor + -ate", meaning: "協力する・コラボする", note: "共に力を合わせて働く" },
        { word: "elaborate", split: "e-（外へ）+ labor + -ate", meaning: "精巧な・詳しく述べる", note: "手間ひまかけて仕上げる" },
        { word: "laboratory", split: "labor + -atory（場所）", meaning: "研究室・実験室", note: "研究作業を行う場所（略してラボ）" },
        { word: "belabor", split: "be-（徹底的に）+ labor", meaning: "くどくど論じる", note: "一つの論点をしつこくこね回す" }
      ]
    },
    {
      id: "spond",
      root: "spond / spons",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "spondere",
      pie: "*spend- (神へ献酒して誓う)",
      coreImage: "誓う・約束する・応える",
      summary: "古代ローマで神前に酒を注いで厳粛に「誓う」儀式が原点。責任（responsible）、配偶者（spouse）、スポンサー（sponsor）が一つに繋がる。",
      derivatives: [
        { word: "respond", split: "re-（返して）+ spond", meaning: "応答する・反応する", note: "問いかけに約束を返すように応える" },
        { word: "responsible", split: "re- + spons + -ible", meaning: "責任がある", note: "自分の行動について説明・応答できる" },
        { word: "correspond", split: "cor-（互いに）+ re- + spond", meaning: "一致する・文通する", note: "双方がぴったり呼応し合う" },
        { word: "sponsor", split: "spons + -or（人）", meaning: "スポンサー・後援者", note: "保証人として誓約を引き受ける人" },
        { word: "spouse", split: "古仏 espous ← sponsus", meaning: "配偶者", note: "結婚の誓いを交わした相手" }
      ]
    },
    {
      id: "neg",
      root: "neg / ne",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "negare / nec",
      pie: "*ne- (英語 no / not と同源)",
      coreImage: "否定する・ない",
      summary: "「いいえ」と打ち消す印欧語最古級の要素。negotiate（余暇がない＝交渉する）や deny（強く否定する）の芯に隠れている。",
      derivatives: [
        { word: "negative", split: "neg + -ative", meaning: "否定的な・陰性の", note: "NOを示す性質" },
        { word: "negotiate", split: "neg（ない）+ otium（余暇）+ -ate", meaning: "交渉する", note: "休む間もなく商務を取りまとめる" },
        { word: "neglect", split: "neg（ない）+ lect（選ぶ）", meaning: "怠る・無視する", note: "拾い上げない" },
        { word: "deny", split: "de-（完全に）+ ny（← negare）", meaning: "否定する・拒む", note: "フランス語経由で綴りが変化" },
        { word: "renegade", split: "re- + neg + -ade", meaning: "背教者・裏切り者", note: "かつての信念を否定して離れた人" }
      ]
    },
    {
      id: "know",
      root: "gno / cogn / know",
      origin: "germanic",
      originLabel: "印欧共通（ゲルマン・羅・希）",
      etymon: "cnāwan (古英) / gnoscere (羅) / gignōskein (希)",
      pie: "*gno- (知る)",
      coreImage: "知る・見分ける",
      summary: "英語 know の黙字 k は古英語で実際に発音されていた名残！ラテン語 ignore / recognize、ギリシャ語 diagnosis（診断）まですべて同一の印欧祖語 *gno-！",
      derivatives: [
        { word: "know / knowledge", split: "古英 cnāwan", meaning: "知る・知識", note: "グリムの法則 g→k の直系子孫" },
        { word: "recognize", split: "re-（再び）+ cogn（知る）+ -ize", meaning: "認識する・見覚えがある", note: "以前知っていた対象だと見分ける" },
        { word: "ignore", split: "in-（ない）+ gno（知る）", meaning: "無視する", note: "知らないふりをする（ignorance 無知）" },
        { word: "diagnosis", split: "dia-（見通して）+ gno（希：知る）", meaning: "診断", note: "症状を見通して病名を知る" },
        { word: "noble", split: "羅 nobilis ← *gnobilis", meaning: "高貴な・気高い", note: "広く「知られた・名高い」人物" },
        { word: "can / cunning", split: "古英 cunnan（知っている）", meaning: "〜できる・巧妙な", note: "「やり方を知っている」→「できる」へ発展！" }
      ]
    }
  ];

  // 最重要接頭辞 24選
  const CORE_PREFIXES = [
    { code: "re-", group: "方向・時間", meaning: "再び・後ろへ・元へ", variants: "red-", desc: "「もう一度（反復）」と「後ろへ戻す（返還・反発）」の2大イメージを持つ最重要接頭辞。", examples: ["return（戻る）", "respect（見直す→尊敬）", "reject（投げ返す→拒絶）"] },
    { code: "in- / im-", group: "方向・位置", meaning: "中へ・上に（方向）", variants: "il-, ir-, en-, em-", desc: "内側へ入れる動き。※否定の in- と綴りが同じなので文脈で見分けるのがコツ。", examples: ["import（輸入する）", "inspect（中を見る→検査）", "impress（心に刻む）"] },
    { code: "in- / im-", group: "否定・反対", meaning: "〜でない（否定）", variants: "il-, ir-, ig-", desc: "形容詞・名詞を打ち消すラテン系否定接頭辞。後ろの子音に合わせて im-/il-/ir- に同化。", examples: ["impossible（不可能な）", "illegal（違法の）", "irregular（不規則な）"] },
    { code: "ex- / e-", group: "方向・位置", meaning: "外へ・完全に・元の", variants: "ef-, ec-", desc: "内側から外へ押し出す感覚。ex-president のように「前の・元の」の意味でも活躍。", examples: ["export（輸出する）", "educate（引き出す→教育）", "express（外へ押す→表現）"] },
    { code: "con- / com-", group: "関係・集合", meaning: "共に・一緒に・完全に", variants: "col-, cor-, co-", desc: "複数の要素を1つにまとめる力。「徹底的に・すっかり」という強意の働きも持つ。", examples: ["connect（共に結ぶ）", "collaborate（協働する）", "complete（完全に満たす）"] },
    { code: "pro-", group: "方向・時間", meaning: "前へ・賛成・代わりに", variants: "pur-, por-", desc: "未来や前方へ突き進むポジティブな方向感。pro-democracy（民主化賛成）のように賛成も表す。", examples: ["progress（前へ歩む→進歩）", "produce（前へ導く→生産）", "pronoun（名詞の代わり→代名詞）"] },
    { code: "pre-", group: "時間・順序", meaning: "前もって・先に", variants: "prae-", desc: "時間的にも空間的にも「より前」を示すラテン系接頭辞。", examples: ["predict（先に言う→予測）", "prevent（先回りして防ぐ）", "preview（下見・試写）"] },
    { code: "post-", group: "時間・順序", meaning: "後に・〜以後", variants: "—", desc: "pre- の対義語。出来事の後ろ・次世代を示す。", examples: ["postpone（後に置く→延期）", "postscript（追伸 P.S.）", "postwar（戦後の）"] },
    { code: "sub-", group: "方向・位置", meaning: "下に・下から支えて・副〜", variants: "suc-, suf-, sup-, sus-", desc: "「下方・従属」だけでなく、support や sustain のように「下からどっしり支える」意味も重要。", examples: ["subway（地下鉄）", "support（下から支える）", "suffer（下で耐える→苦しむ）"] },
    { code: "super- / sur-", group: "方向・程度", meaning: "上に・超えて・極度に", variants: "supra-", desc: "sub- の対義語。sur- はフランス語経由の短縮形（surface, survive）。", examples: ["supervise（上から監督）", "survive（危機を超えて生きる）", "surplus（余剰）"] },
    { code: "de-", group: "方向・否定", meaning: "下へ・離れて・完全に・逆動作", variants: "—", desc: "下方向への移動、分離、元の状態を打ち消す動作（decode 復号、deforestation 森林伐採）まで幅広い。", examples: ["depress（押し下げる）", "decrease（減少する）", "describe（書き下す→描写）"] },
    { code: "dis-", group: "否定・反対", meaning: "離れて・バラバラ・否定", variants: "di-, dif-", desc: "1つだったものを引き離す感覚。動詞を反対の意味にする（agree ↔ disagree）。", examples: ["discover（覆いを外す→発見）", "differ（離れて運ぶ→異なる）", "distract（気を散らす）"] },
    { code: "ad-", group: "方向・位置", meaning: "〜の方へ・付加・接近", variants: "a-, ac-, af-, ag-, al-, ap-, ar-, as-, at-", desc: "英語で最も変身（子音同化）が多い接頭辞！二重子音（ac-, at-, ap- 等）を見たらまず ad- を疑おう。", examples: ["attract（引き寄せる）", "accept（受け取る）", "arrive（岸へ着く）"] },
    { code: "trans-", group: "方向・位置", meaning: "横切って・越えて・変換して", variants: "tra-, tran-", desc: "境界線や状態を一気に乗り越える動き。", examples: ["transport（輸送する）", "translate（別言語へ運ぶ→翻訳）", "transparent（光が透ける→透明）"] },
    { code: "per-", group: "方向・程度", meaning: "貫いて・隅々まで・完全に", variants: "par-", desc: "針が布を端から端まで貫くイメージ → 「徹底的に・完璧に」。", examples: ["perfect（完全に作った）", "perspective（見通す→視点）", "permit（通り抜けさせる→許可）"] },
    { code: "inter-", group: "関係・位置", meaning: "〜の間で・相互に", variants: "enter- (仏語経由)", desc: "2つ以上の対象の間を結ぶ。internet（ネットワーク間接続）もこの接頭辞。", examples: ["international（国際的な）", "interview（互いに見合う→面接）", "interrupt（間に割って入る）"] },
    { code: "ob-", group: "方向・反対", meaning: "向かって・目の前に・逆らって", variants: "oc-, of-, op-", desc: "相手と真正面から向き合う感覚。「提供（offer）」にも「反対（oppose）」にもなる。", examples: ["object（反対する・物体）", "offer（目の前へ運ぶ→提供）", "obstacle（行く手に立つ障害）"] },
    { code: "anti- / contra-", group: "否定・反対", meaning: "反対の・対抗する", variants: "ant-, contro-, counter-", desc: "anti- はギリシャ語系、contra-/counter- はラテン語系の「反対」。", examples: ["antibiotic（抗生物質）", "contradict（矛盾する）", "counterpart（対応する相手）"] },
    { code: "un-", group: "否定・反対", meaning: "〜でない・動作を元に戻す", variants: "—", desc: "古英語由来のネイティブ否定接頭辞。undo（取り消す）・unlock（鍵を開ける）など逆動作も作る。", examples: ["unknown（未知の）", "undo（元に戻す）", "unforgettable（忘れがたい）"] },
    { code: "mis-", group: "否定・評価", meaning: "誤って・悪く", variants: "—", desc: "古英語由来。「やり損なう・間違える」を明快に表す。", examples: ["misunderstand（誤解する）", "mistake（取り違える→誤り）", "mislead（誤った方向へ導く）"] },
    { code: "mono- / uni-", group: "数量・程度", meaning: "1つの・単独の", variants: "mon-, un-", desc: "mono- はギリシャ語系、uni- はラテン語系でどちらも「1」。", examples: ["monologue（独白）", "unique（唯一無二の）", "university（全体が1つに回る→大学）"] },
    { code: "bi- / di- / tri-", group: "数量・程度", meaning: "2つの（bi/di）・3つの（tri）", variants: "du-, duo-", desc: "bi-（羅）と di-（希）が「2」、tri- が「3」。言語・科学・日常語で大活躍。", examples: ["bilingual（2言語の）", "dilemma（2つの前提の板挟み）", "triangle（三角形）"] },
    { code: "multi- / poly-", group: "数量・程度", meaning: "多くの・多数の", variants: "—", desc: "multi- はラテン語系、poly- はギリシャ語系の「多い」。", examples: ["multilingual（多言語の）", "polygon（多角形）", "polyglot（多言語話者）"] },
    { code: "syn- / sym-", group: "関係・集合", meaning: "共に・同時に（ギリシャ語系）", variants: "syl-, sy-", desc: "ラテン語 con-/com- のギリシャ語対応形。p/b/m の前で sym- に同化する。", examples: ["sympathy（共に感じる→共感）", "synchronize（時間を合わせる）", "synthesis（共に置く→合成）"] }
  ];

  // 品詞を決める接尾辞 20選
  const CORE_SUFFIXES = [
    { code: "-tion / -sion / -ion", group: "名詞化", meaning: "行為・状態・結果（〜すること）", desc: "ラテン系動詞を抽象名詞にする最頻出接尾辞。直前の音節に強勢（アクセント）が来やすいのも特徴。", examples: ["educate → education", "decide → decision", "express → expression"] },
    { code: "-ment", group: "名詞化", meaning: "動作の結果・手段・状態", desc: "動詞について具体的な結果や仕組み・組織を表す名詞を作る。", examples: ["develop → development", "govern → government", "implement（実行手段）"] },
    { code: "-ance / -ence", group: "名詞化", meaning: "状態・性質・行為", desc: "形容詞 -ant / -ent とペアになって対応する抽象名詞を作る。", examples: ["important → importance", "evident → evidence", "differ → difference"] },
    { code: "-ty / -ity", group: "名詞化", meaning: "〜であること・性質・度合い", desc: "形容詞を抽象名詞にするラテン系接尾辞。直前音節に強勢が置かれる。", examples: ["possible → possibility", "equal → equality", "real → reality"] },
    { code: "-ness", group: "名詞化", meaning: "〜さ・状態（古英語由来）", desc: "ほぼどんな形容詞にも付けられる極めて生産性の高いゲルマン系名詞接尾辞。", examples: ["kind → kindness", "aware → awareness", "dark → darkness"] },
    { code: "-er / -or / -ist", group: "名詞化（人・器具）", meaning: "〜する人・〜する装置・専門家", desc: "-er は古英語系（汎用）、-or はラテン系動詞由来、-ist はギリシャ系で専門家・主義者を表す。", examples: ["teach → teacher", "act → actor", "linguist（言語学者）"] },
    { code: "-ism", group: "名詞化", meaning: "主義・思想・現象・特徴", desc: "ギリシャ語由来。思想体系や行動様式・病態まで広く名付ける。", examples: ["optimism（楽観主義）", "criticism（批評）", "bilingualism（二言語併用）"] },
    { code: "-ship / -hood", group: "名詞化", meaning: "関係・地位（-ship）／時代・状態（-hood）", desc: "古英語由来の名詞接尾辞。人間関係やライフステージを温かみのある語感で表す。", examples: ["friendship（友情）", "leadership（指導力）", "childhood（幼少期）"] },
    { code: "-able / -ible", group: "形容詞化", meaning: "〜できる・〜に値する", desc: "可能・適性を表す超頻出形容詞パーツ。直訳「〜しうる」で初見の単語の意味が一気に開ける。", examples: ["portable（運べる）", "visible（見える）", "sustainable（持続できる）"] },
    { code: "-al / -ial / -ical", group: "形容詞化", meaning: "〜の・〜に関する", desc: "名詞を「〜的な」という形容詞へ変える定番接尾辞。※arrival / proposal のように名詞を作る用法もある。", examples: ["nation → national", "history → historical", "origin → original"] },
    { code: "-ive / -ative", group: "形容詞化", meaning: "〜する性質・傾向を持つ", desc: "動詞の動作が外へ向かって働く積極的な性質を表す。", examples: ["attract → attractive", "create → creative", "act → active"] },
    { code: "-ous / -ious", group: "形容詞化", meaning: "〜に満ちた・〜の性質を持つ", desc: "ラテン語 -osus 由来。ある特性がたっぷり詰まっているニュアンス。", examples: ["danger → dangerous", "curious（好奇心に満ちた）", "ambiguous（曖昧な）"] },
    { code: "-ful / -less", group: "形容詞化", meaning: "〜で満ちた（-ful）／〜がない（-less）", desc: "古英語 full / lēas 由来の明快な対義ペア。useful ↔ useless のように意味が真っ向から反転する。", examples: ["meaningful ↔ meaningless", "hopeful ↔ hopeless", "careful ↔ careless"] },
    { code: "-ic", group: "形容詞化", meaning: "〜の性質の・〜に関する（希・羅）", desc: "学術・科学・芸術の形容詞を大量に作る。直前音節に強勢が来やすい。", examples: ["economy → economic", "science → scientific", "symbol → symbolic"] },
    { code: "-ant / -ent", group: "形容詞・名詞化", meaning: "〜している（性質）／〜する人・物質", desc: "ラテン語の現在分詞に由来。「〜している状態の」形容詞と「〜する主体（agent, student）」の名詞を作る。", examples: ["different（異なっている）", "confident（自信のある）", "resident（居住者）"] },
    { code: "-ate", group: "動詞化（形容詞も）", meaning: "〜にする・〜させる", desc: "ラテン語の過去分詞語幹に由来。学術・ビジネス動詞の定番（動詞発音は /-eɪt/、形容詞は /-ət/）。", examples: ["educate（教育する）", "collaborate（協働する）", "create（創造する）"] },
    { code: "-ize / -ise", group: "動詞化", meaning: "〜化する・〜にする", desc: "ギリシャ語由来。現代でもグローバル化（globalize）、デジタル化（digitize）と新語を量産中。", examples: ["modern → modernize", "real → realize", "organize（組織化する）"] },
    { code: "-ify / -fy", group: "動詞化", meaning: "〜にする（ラテン語 facere＝作る）", desc: "実は語根 fac（作る）が接尾辞化したもの！simplify は「シンプルに作る」。", examples: ["simple → simplify", "clear → clarify", "class → classify"] },
    { code: "-en", group: "動詞化・形容詞化", meaning: "〜にする・〜になる（古英語）", desc: "短いゲルマン系形容詞を動詞化する（広げる widen、強める strengthen）。木製 wooden などの材質形容詞も作る。", examples: ["wide → widen", "bright → brighten", "strength → strengthen"] },
    { code: "-ly", group: "副詞化（一部形容詞）", meaning: "〜のように（古英語 līc＝姿・体）", desc: "「〜らしい姿で」が原義！形容詞＋ly で副詞（quickly）、名詞＋ly で形容詞（friendly＝友らしい）になる。", examples: ["quick → quickly", "clear → clearly", "friend → friendly（形容詞）"] }
  ];

  // 子音同化ルール表
  const ASSIMILATION_RULES = [
    { prefix: "ad-（〜の方へ）", trigger: "c, f, g, l, n, p, r, s, t", forms: "ac-, af-, ag-, al-, an-, ap-, ar-, as-, at-", examples: "accept, affect, aggressive, allow, announce, appear, arrive, assist, attract", why: "d の音を後続の子音と同じ口の形へ寄せることで、滑らかに発音できるように変化。" },
    { prefix: "con-（共に）", trigger: "b, m, p / l / r / 母音・h", forms: "com- / col- / cor- / co-", examples: "combine, compare, collect, correspond, cooperate", why: "唇を閉じる b/m/p の前では n より同じ両唇音の m が自然。l・r にも完全同化。" },
    { prefix: "in-（中へ／否定）", trigger: "b, m, p / l / r", forms: "im- / il- / ir-", examples: "impossible, import, illegal, illustrate, irregular, irrigate", why: "con- と全く同じ法則！in + possible → impossible、in + legal → illegal。" },
    { prefix: "sub-（下へ）", trigger: "c, f, g, p, r / c, p, t", forms: "suc-, suf-, sug-, sup-, sur- / sus-", examples: "succeed, suffer, suggest, support, sustain, suspect", why: "b が後続子音へ同化。support（sub+port）や suffer（sub+fer）の謎が一気に解ける！" },
    { prefix: "ob-（向かって）", trigger: "c, f, p", forms: "oc-, of-, op-", examples: "occur, offer, oppose, opportunity", why: "ob + fer → offer、ob + pose → oppose と二重子音になるのが目印。" },
    { prefix: "ex- / syn-", trigger: "f（ex）／ b, m, p, l（syn）", forms: "ef-, e- ／ sym-, syl-", examples: "effect, effort, educate ／ sympathy, symbol, syllable", why: "ギリシャ語 syn- もラテン語 con- と同じく p/b/m の前で sym- へ同化する。" }
  ];

  // 三重語（古英語／フランス語／ラテン語）12選
  const TRIPLETS = [
    { meaning: "尋ねる", oe: "ask", oeNote: "日常・会話", fr: "question", frNote: "やや改まった・質疑", la: "interrogate", laNote: "尋問・公式調査" },
    { meaning: "王の・王らしい", oe: "kingly", oeNote: "素朴・威厳ある", fr: "royal", frNote: "王室・宮廷の", la: "regal", laNote: "荘厳・格式高い" },
    { meaning: "上がる・昇る", oe: "rise", oeNote: "自然な上昇", fr: "mount", frNote: "登る・騎乗する", la: "ascend", laNote: "仰々しく上昇する" },
    { meaning: "火・炎", oe: "fire", oeNote: "日常の火", fr: "flame", frNote: "ゆらめく炎", la: "conflagration", laNote: "大火災（文語・報道）" },
    { meaning: "速い・確かな", oe: "fast", oeNote: "しっかり固定・速い", fr: "firm", frNote: "堅固な・引き締まった", la: "secure", laNote: "安全な・確保された" },
    { meaning: "時・時代", oe: "time", oeNote: "日常の時間", fr: "age", frNote: "時代・年齢", la: "epoch", laNote: "画期・地質時代（希→羅）" },
    { meaning: "聖なる", oe: "holy", oeNote: "信仰・親しみある聖", fr: "sacred", frNote: "神聖な・侵しがたい", la: "consecrated", laNote: "聖別された（儀式語）" },
    { meaning: "人々・民衆", oe: "folk", oeNote: "庶民・民族の温かみ", fr: "people", frNote: "一般の人々・国民", la: "populace", laNote: "大衆（社会学・文語）" },
    { meaning: "終える", oe: "end", oeNote: "率直な終わり", fr: "finish", frNote: "仕上げて終える", la: "conclude", laNote: "結論づけて終結する" },
    { meaning: "助ける", oe: "help", oeNote: "身近な手助け", fr: "aid", frNote: "援助・支援", la: "assist", laNote: "公式な補佐・介助" },
    { meaning: "始める", oe: "begin", oeNote: "日常的な開始", fr: "commence", frNote: "式典・業務の開始", la: "initiate", laNote: "制度・計画の始動" },
    { meaning: "恐れる", oe: "fear", oeNote: "直接的な恐怖", fr: "terror", frNote: "激しい恐怖", la: "trepidation", laNote: "戦慄・不安（硬い文語）" }
  ];

  // 牧場（古英語）vs 食卓（フランス語）の二重語
  const FARM_TABLE = [
    { farm: "cow / ox", farmJp: "牛（育てる家畜）", table: "beef", tableJp: "牛肉（仏 boeuf）", note: "農民は古英語で牛を飼い、城の貴族はフランス語でローストビーフを味わった。" },
    { farm: "pig / swine", farmJp: "豚（家畜）", table: "pork", tableJp: "豚肉（仏 porc）", note: "生きている豚は pig/swine、皿に盛られた瞬間にノルマン仏語の pork に変わる。" },
    { farm: "sheep", farmJp: "羊（家畜）", table: "mutton", tableJp: "羊肉（仏 mouton）", note: "現代フランス語でも羊は mouton。英語では食肉専門の語として生き残った。" },
    { farm: "calf", farmJp: "子牛（家畜）", table: "veal", tableJp: "子牛肉（仏 veau）", note: "古仏語 veel（←ラテン語 vitellus）が料理用語として定着。" },
    { farm: "deer", farmJp: "鹿（森の獣）", table: "venison", tableJp: "鹿肉（仏 venaison）", note: "もともと deer は「あらゆる野生動物」を意味し、venison は「狩猟肉」の意味だった。" },
    { farm: "chicken / fowl", farmJp: "鶏・家禽", table: "poultry", tableJp: "家禽肉（仏 poulet）", note: "ラテン語 pullus（ひな鳥）→ 仏語 poule（鶏）を経て食肉カテゴリー語に。" }
  ];

  // 意外な同源語（Doublets）12選
  const DOUBLETS = [
    {
      words: ["hospital", "hotel", "hostel", "host", "guest"],
      root: "PIE *ghos-ti-（見知らぬ客・主）→ 羅 hospes",
      story: "古代社会では「旅人をもてなす主人」と「迎えられる客」は互恵関係で同じ語根でした。ラテン語 hospes から病院（本来は巡礼者宿泊所）・ホテル・ホステル・ホストが生まれ、ゲルマン語派の音変化（gh→g）で英語の guest になりました！"
    },
    {
      words: ["salary", "salad", "sauce", "sausage", "salsa"],
      root: "ラテン語 sal（塩）",
      story: "すべて「塩」の親戚！salary はローマ兵の塩の支給手当（salarium）、salad は塩を振った生野菜（herba salata）、sauce は塩味のだし汁、sausage は塩漬け腸詰肉（salsicia）から誕生しました。"
    },
    {
      words: ["shirt", "skirt"],
      root: "ゲルマン祖語 *skurtaz（短い衣服）",
      story: "同じ「短い服」という語が、古英語では音が軟化して shirt（シャツ）になり、後からヴァイキングが持ち込んだ古ノルド語では硬い sk 音を保った skirt（スカート）として定着。2語とも残って上半身と下半身で役割分担しました。"
    },
    {
      words: ["fragile", "frail"],
      root: "ラテン語 fragilis（壊れやすい）",
      story: "ラテン語からそのまま学者が借りたのが fragile（壊れやすい）、口語のフランス語（fraile）を経由して真ん中の g が溶け落ちたのが frail（か弱い・虚弱な）。経由ルートが違うだけで完全に同じ語です。"
    },
    {
      words: ["legal", "loyal"],
      root: "ラテン語 legalis（法に基づく ← lex 法）",
      story: "ラテン語直輸入が legal（法的な）、フランス語（loial）経由が loyal（忠実な）。中世封建社会では「法と契約に忠実であること」が忠誠心（loyalty）を意味しました。"
    },
    {
      words: ["guard", "ward", "guarantee", "warranty"],
      root: "ゲルマン祖語 *wardōn（見張る）",
      story: "ゲルマン語の w 音が古フランス語へ入ると gu- に変わりました。そのため、英語本来の ward / warranty と、ノルマン仏語経由で逆輸入された guard / guarantee がペアで共存しています！"
    },
    {
      words: ["disc", "dish", "desk", "dais"],
      root: "ギリシャ語 diskos（円盤）→ 羅 discus",
      story: "古代ギリシャの円盤投げの円盤 diskos が、平たい皿（dish）、文字を書く平たい板（desk）、高座（dais）、そして現代の光ディスク（disc）へと四方に姿を変えました。"
    },
    {
      words: ["compute", "count"],
      root: "ラテン語 computare（共に数え整える）",
      story: "ラテン語そのままの姿が compute（コンピュータの語源！）、口語の古フランス語 conter を経て短く縮まったのが count（数える）。account（口座・説明）も同じ仲間です。"
    },
    {
      words: ["chief", "chef", "capital", "chapter", "cape"],
      root: "ラテン語 caput（頭）",
      story: "ラテン語の「頭」が、長（chief）、料理長（chef）、首都・資本（capital）、書物の章（chapter）、陸地が海へ突き出た岬（cape）まで驚くほど多彩な日常語へ分化しました。"
    },
    {
      words: ["camera", "chamber", "comrade"],
      root: "ギリシャ語 kamara → 羅 camera（アーチ天井の部屋）",
      story: "「暗い部屋（camera obscura＝ピンホール暗箱）」が短縮されて写真機の camera に！フランス語経由で部屋・議場（chamber）になり、さらに「同じ部屋を分け合う仲間」がスペイン語 camarada 経由で comrade（同志）になりました。"
    },
    {
      words: ["naive", "native"],
      root: "ラテン語 nativus（生まれつきの）",
      story: "同じ「生まれつきの」が、英語の学術ルートでは native（生来の・母語の）、フランス語のニュアンス（飾らない自然な→世間知らずな）経由では naive（純朴な・ナイーブな）に分かれました。"
    },
    {
      words: ["regal", "royal", "real (通貨)"],
      root: "ラテン語 regalis（王の ← rex 王）",
      story: "ラテン語直輸入の regal、仏語経由の royal。さらにスペイン・ポルトガル語で「王の貨幣」を意味した real（ブラジルの通貨レアル）もまったく同じ「王の」に由来します。"
    }
  ];

  // 物語で覚える語源ギャラリー 24選
  const STORIES = [
    {
      word: "panic",
      jp: "パニック・恐慌",
      category: "神話・古典",
      origin: "greek",
      originLabel: "ギリシャ神話",
      etymon: "ギリシャ語 panikos（牧神パンの）",
      body: "羊飼いと森の神パン（Pan）は、昼寝を邪魔されると凄まじい叫び声を上げ、森の旅人や敵軍に理由の分からない恐怖を引き起こしたとされます。そこから突然の集団的恐慌を panic と呼ぶようになりました。"
    },
    {
      word: "clue",
      jp: "手がかり・ヒント",
      category: "神話・古典",
      origin: "germanic",
      originLabel: "古英語＋ギリシャ神話",
      etymon: "古英語 clīwen / clew（毛糸の玉）",
      body: "もともとは「糸玉（clew）」という純粋な古英語。ギリシャ神話でテセウスが怪物ミノタウロスの迷宮から脱出する際、アリアドネからもらった糸玉を辿った逸話から「難題を解く手がかり」へと意味が転じ、綴りも clue になりました。"
    },
    {
      word: "mentor",
      jp: "メンター・良き指導者",
      category: "神話・古典",
      origin: "greek",
      originLabel: "ギリシャ神話",
      etymon: "ホメロス『オデュッセイア』の登場人物 Mentōr",
      body: "トロイア戦争へ出征する英雄オデュッセウスが、幼い息子テレマコスの教育と後見を託した老友の名がメントール。さらに知恵の女神アテナが彼の姿に変身して助言を与えたことから、信頼できる助言者の代名詞となりました。"
    },
    {
      word: "tantalize",
      jp: "じらす・見せびらかして焦らす",
      category: "神話・古典",
      origin: "greek",
      originLabel: "ギリシャ神話",
      etymon: "リディア王タンタロス（Tantalos）",
      body: "神々の怒りを買った王タンタロスは冥界で顎まで水に浸からされ、頭上には果実が実っているのに、飲もうとすると水が引き、手を伸ばすと枝が逃げる罰を受けました。手が届きそうで届かない焦らしが語源です。"
    },
    {
      word: "cereal",
      jp: "シリアル・穀物",
      category: "神話・古典",
      origin: "latin",
      originLabel: "ローマ神話",
      etymon: "豊穣と農耕の女神ケレス（Ceres）",
      body: "ローマ神話で穀物と大地の恵みを司る女神ケレスの形容詞 cerealis（ケレスの贈り物）が由来。朝食のコーンフレークから小麦・大麦まで、人類を養う穀物に女神の名が刻まれています。"
    },
    {
      word: "museum / music",
      jp: "博物館・音楽",
      category: "神話・古典",
      origin: "greek",
      originLabel: "ギリシャ神話",
      etymon: "芸術と学問の9柱の女神ムーサ（Mousa / Muses）",
      body: "music は「ムーサたちの技（mousikē）」、museum は「ムーサたちの神殿（mouseion）」。紀元前3世紀のアレクサンドリアのムセイオンは図書館と研究所を兼ねた古代最大の知の殿堂でした。"
    },
    {
      word: "martial",
      jp: "軍事の・武道の（martial arts）",
      category: "神話・古典",
      origin: "latin",
      originLabel: "ローマ神話",
      etymon: "ローマの軍神マルス（Mars）",
      body: "戦いの神マルスに由来し、martial law（戒厳令）や martial arts（武術・格闘技）に使われます。3月の March（かつてのローマ暦の新年・遠征開始月）と火星 Mars も同じ軍神の名です。"
    },
    {
      word: "atlas",
      jp: "地図帳・アトラス",
      category: "神話・古典",
      origin: "greek",
      originLabel: "ギリシャ神話",
      etymon: "天空を支える巨神アトラス（Atlas）",
      body: "16世紀の地理学者メルカトルが、出版した世界地図帳の表紙に天球を肩に担ぐ巨神アトラスの銅版画を飾ったことから、地図帳や体系的図鑑を「アトラス」と呼ぶ伝統が生まれました。"
    },
    {
      word: "muscle",
      jp: "筋肉",
      category: "意外な日常語",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "ラテン語 musculus（小さなネズミ ← mus ネズミ）",
      body: "力こぶ（上腕二頭筋）をぐっと曲げると、皮膚の下でまるで「小さなネズミ」がちょろちょろ動いているように見えたことから、ローマ人が筋肉を musculus と名付けました。英語 mouse と同源です！"
    },
    {
      word: "window",
      jp: "窓",
      category: "意外な日常語",
      origin: "germanic",
      originLabel: "古ノルド語",
      etymon: "古ノルド語 vindauga（vindr 風 + auga 目）",
      body: "ガラス窓が普及する前、壁に開けた小さな穴は光と風を通す「風の目」でした。ヴァイキングがもたらしたこの詩的な表現が、古英語の本来の語 ēagþȳrel（目の穴）に取って代わりました。"
    },
    {
      word: "companion",
      jp: "仲間・連れ（company も同源）",
      category: "意外な日常語",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "俗ラテン語 companio（com- 共に + panis パン）",
      body: "原義は「同じパンを分け合って食べる人」！日本語の「同じ釜の飯を食う仲間」と驚くほどそっくりの発想です。会社を意味する company も、同じパンを囲む仲間の集まりが原点でした。"
    },
    {
      word: "candidate",
      jp: "候補者・志願者",
      category: "意外な日常語",
      origin: "latin",
      originLabel: "ラテン語",
      etymon: "ラテン語 candidatus（白衣を着た人 ← candidus 純白の）",
      body: "古代ローマの選挙で、公職への立候補者は潔白さと誠実さを示すため、チョークで真っ白に漂白したトガ（toga candida）を纏って広場に立ちました。率直な意味の candid やろうそく candle も同源です。"
    },
    {
      word: "disaster",
      jp: "大災害・惨事",
      category: "意外な日常語",
      origin: "greek",
      originLabel: "伊→希・羅",
      etymon: "伊 disastro（dis- 悪い + astro 星 ← 希 astron）",
      body: "直訳すると「悪い星回り」！かつては地震や疫病などの災厄は不吉な天体の配置によって引き起こされると信じられていました。astronomy（天文学）や asterisk（星印 *）と同じ「星」が入っています。"
    },
    {
      word: "quarantine",
      jp: "検疫・隔離期間",
      category: "意外な日常語",
      origin: "latin",
      originLabel: "イタリア語（ヴェネツィア方言）",
      etymon: "伊 quaranta giorni（40日間 ← 羅 quadraginta 40）",
      body: "14世紀のペスト（黒死病）流行時、港湾都市ヴェネツィアが感染拡大を防ぐため、入港するすべての船に「40日間」沖合での停泊と隔離を義務づけた制度が語源です。"
    },
    {
      word: "tragedy",
      jp: "悲劇",
      category: "意外な日常語",
      origin: "greek",
      originLabel: "ギリシャ語",
      etymon: "ギリシャ語 tragōidia（tragos 雄ヤギ + ōidē 歌）",
      body: "直訳は「ヤギの歌」！古代ギリシャの酒神ディオニュソスの祭礼で、ヤギを賞品（あるいは生贄）にして演じられた合唱劇、またはヤギの皮を纏ったサテュロスの合唱に由来すると考えられています。"
    },
    {
      word: "sabotage",
      jp: "サボタージュ・破壊工作（日本語「サボる」の語源）",
      category: "意外な日常語",
      origin: "french",
      originLabel: "フランス語",
      etymon: "フランス語 sabot（木靴）+ -age",
      body: "フランス語の「木靴（サボ）」で乱暴に踏み歩いたり、労働争議でわざと不器用に作業を遅らせたこと（木靴を機械に投げ入れたという逸話も有名だが、学術的には「木靴でガタガタ歩くように仕事をする」説が有力）が由来。"
    },
    {
      word: "algorithm",
      jp: "アルゴリズム（計算手順）",
      category: "世界・日本からの借用語",
      origin: "other",
      originLabel: "アラビア語（ペルシア人学者名）",
      etymon: "9世紀の数学者アル＝フワーリズミー（al-Khwārizmī）",
      body: "バグダッドの知恵の館で活躍した数学者アル＝フワーリズミーのラテン語音写 Algorismus が語源。彼の別の著書の題名 al-jabr（復元・移項）からは代数学 algebra が生まれました！"
    },
    {
      word: "zero / cipher",
      jp: "ゼロ・暗号",
      category: "世界・日本からの借用語",
      origin: "other",
      originLabel: "サンスクリット → アラビア語",
      etymon: "梵 śūnya（空）→ 亜 ṣifr → 伊 zefiro → zero / 仏 chiffre → cipher",
      body: "インドで発見された「空（シューニャ）」がアラビア語 sifr となり、イタリア語ルートで zero に、フランス語ルートで cipher（数字→暗号）へと分岐した壮大な文明伝播の二重語です。"
    },
    {
      word: "tycoon",
      jp: "大物実業家・大君",
      category: "世界・日本からの借用語",
      origin: "other",
      originLabel: "日本語",
      etymon: "日本語「大君（たいくん）」",
      body: "幕末の日米和親条約交渉で、江戸幕府が将軍の外交称号として用いた「大君」をペリー艦隊が英語圏へ紹介。リンカーン大統領が側近から親しみを込めて「the Tycoon」と呼ばれ、やがて大実業家の意味で定着しました。"
    },
    {
      word: "shampoo",
      jp: "シャンプー",
      category: "世界・日本からの借用語",
      origin: "other",
      originLabel: "ヒンディー語",
      etymon: "ヒンディー語 chāmpo（押す・揉む・マッサージする）",
      body: "18世紀に英国人がインドで体験した頭皮・身体マッサージの命令形 chāmpo が語源。当初は洗髪液ではなく「揉みほぐすこと」を指し、19世紀後半に石鹸で髪を洗う意味へと定着しました。"
    },
    {
      word: "robot",
      jp: "ロボット",
      category: "世界・日本からの借用語",
      origin: "other",
      originLabel: "チェコ語",
      etymon: "チェコ語 robota（強制労働・賦役）",
      body: "1920年にチェコの劇作家カレル・チャペックが戯曲『R.U.R.（ロッサム万能ロボット会社）』で、兄ヨゼフの提案により命名。わずか数年で世界中の言語に広まった20世紀最大の成功造語の一つです。"
    },
    {
      word: "bank / bankrupt",
      jp: "銀行・破産",
      category: "ビジネス・IT",
      origin: "latin",
      originLabel: "イタリア語（←ゲルマン語）",
      etymon: "伊 banca（両替商の長いベンチ・机）+ rotta（壊れた）",
      body: "ルネサンス期イタリアの広場で両替商が貨幣を並べていた木製の作業台が banca（英語 bench と同源）。支払い不能になるとその台が叩き壊された（banca rotta）ことから bankrupt（破産）が生まれました。"
    },
    {
      word: "budget",
      jp: "予算",
      category: "ビジネス・IT",
      origin: "french",
      originLabel: "フランス語（←ケルト語）",
      etymon: "古仏語 bougette（小さな革袋 ← 羅 bulga）",
      body: "18世紀の英国議会で、財務大臣が新年度の歳入・歳出案の書類を詰めた革の鞄（budget）を開く慣習を「opening the budget」と風刺したことから、鞄の中身である「国家予算・予算」を意味するようになりました。"
    },
    {
      word: "mortgage",
      jp: "住宅ローン・抵当権",
      category: "ビジネス・IT",
      origin: "french",
      originLabel: "古フランス語",
      etymon: "古仏語 mort（死んだ）+ gage（誓約・質入れ）",
      body: "直訳すると「死んだ質（dead pledge）」！借金を完済しても、逆に返済不能で差し押さえられても、契約の効力がそこで「死んで（終了して）」消滅することに由来する中世法学の表現です。"
    }
  ];

  // 曜日の語源（7日）
  const DAYS = [
    { en: "Sunday", jp: "日曜日", deity: "太陽（Sun）", desc: "古英語 Sunnandæg。ローマ暦の「太陽の日（dies Solis）」をゲルマン語へ翻訳。" },
    { en: "Monday", jp: "月曜日", deity: "月（Moon）", desc: "古英語 Mōnandæg。ローマ暦の「月の日（dies Lunae）」の直訳。" },
    { en: "Tuesday", jp: "火曜日", deity: "戦神ティウ（Tiw / Tyr）", desc: "古英語 Tīwesdæg。ローマの軍神マルス（火星）を北欧の戦神ティールに対応させた。" },
    { en: "Wednesday", jp: "水曜日", deity: "主神ウォーデン（Woden / Odin）", desc: "古英語 Wōdnesdæg。ローマのメルクリウス（水星）を北欧の最高神オーディンに対応。" },
    { en: "Thursday", jp: "木曜日", deity: "雷神トール（Thor）", desc: "古英語 Þunresdæg。ローマの雷神ユピテル（木星）を北欧の雷神トールに対応。" },
    { en: "Friday", jp: "金曜日", deity: "愛と家庭の女神フリッグ（Frigg）", desc: "古英語 Frīgedæg。ローマの美の女神ウェヌス（金星）を北欧の女神フリッグに対応。" },
    { en: "Saturday", jp: "土曜日", deity: "農耕神サトゥルヌス（Saturn）", desc: "古英語 Sæternesdæg。7曜日の中で唯一、北欧神話に置き換えずローマの土星神をそのまま採用！" }
  ];

  // 月の語源（12か月）
  const MONTHS = [
    { en: "January", jp: "1月", deity: "門の神ヤヌス（Janus）", desc: "過去と未来を見る2つの顔を持つ扉・始まりの神に捧げられた月。" },
    { en: "February", jp: "2月", deity: "清めの祭フェブルア（Februa）", desc: "古代ローマで年の終わりに罪を清める浄化祭が行われた月。" },
    { en: "March", jp: "3月", deity: "軍神マルス（Mars）", desc: "古いローマ暦では3月が新年！春の雪解けとともに軍事遠征が始まった。" },
    { en: "April", jp: "4月", deity: "開く（aperire）または女神アプロディテ", desc: "春の蕾が「開く（aperire）」説とエトルリア経由のアプロディテ説がある。" },
    { en: "May", jp: "5月", deity: "成長の女神マイア（Maia）", desc: "大地と植物の成長を司る春の女神マイアに由来。" },
    { en: "June", jp: "6月", deity: "結婚の女神ユノ（Juno）", desc: "ユピテルの妃で結婚と出産の守護神ユノ。「ジューンブライド」の由来。" },
    { en: "July", jp: "7月", deity: "ユリウス・カエサル（Julius Caesar）", desc: "旧名 Quintilis（第5の月）。暦を改革したカエサルの誕生月として改名。" },
    { en: "August", jp: "8月", deity: "初代皇帝アウグストゥス（Augustus）", desc: "旧名 Sextilis（第6の月）。ローマ帝国初代皇帝を称えて改名。" },
    { en: "September", jp: "9月", deity: "ラテン語 septem（7）", desc: "3月始まりの旧ローマ暦では「7番目の月」。1・2月追加で2か月ズレた！" },
    { en: "October", jp: "10月", deity: "ラテン語 octo（8）", desc: "旧暦の「8番目の月」。octopus（8本足）や octave（8度音程）と同源。" },
    { en: "November", jp: "11月", deity: "ラテン語 novem（9）", desc: "旧暦の「9番目の月」。ラテン語の数字9の名残。" },
    { en: "December", jp: "12月", deity: "ラテン語 decem（10）", desc: "旧暦の「10番目の月」。decade（10年）や decimal（10進法）と同源。" }
  ];

  // 要注意！有名な民間語源（ウソ語源）6選
  const FOLK_MYTHS = [
    {
      word: "news",
      myth: "× 俗説：North, East, West, South（東西南北）の頭文字説",
      truth: "○ 事実：単に形容詞 new の複数形（新しいこと・新報）。中英語期にフランス語 nouvelles（新しいものども）を真似て作られた語で、方角とは無関係です。"
    },
    {
      word: "golf",
      myth: "× 俗説：Gentlemen Only, Ladies Forbidden の頭文字説",
      truth: "○ 事実：15世紀スコットランド英語の記録があり、中世オランダ語 kolf（打撃用の棍棒・クラブ）に由来する説が有力。頭字語（バクロニム）は20世紀の創作です。"
    },
    {
      word: "posh",
      myth: "× 俗説：Port Out, Starboard Home（行きは左舷、帰りは右舷の高級船室）説",
      truth: "○ 事実：英国〜インド航路の豪華客船にそんな予約規定があったという一次史料は見つかっておらず、OED も「証拠のない民間語源」と否定しています。"
    },
    {
      word: "tip",
      myth: "× 俗説：To Insure Promptness（迅速さを保証するため）の頭文字説",
      truth: "○ 事実：17世紀のロンドンの俗語で「こっそり渡す・軽く触れる」を意味した動詞 tip に由来。チップ入れ箱の頭字語説は後付けの創作です。"
    },
    {
      word: "sincere",
      myth: "△ 有名説：ラテン語 sine cera（蝋なし＝ヒビを蝋で隠していない純粋な大理石）",
      truth: "○ 学術見解：魅力的ですが現代の語源学では民間語源とみなされがち。ラテン語 sincerus は PIE *sem-（一つの）+ *ker-（成長）＝「混じりけなく育った純粋なもの」説が有力です。"
    },
    {
      word: "OK",
      myth: "× 俗説：軍の戦死者ゼロ（0 Killed）やドイツ語 Alles Klar 説",
      truth: "○ 事実（しかも面白い！）：1839年ボストンの新聞で流行した「わざと綴りを間違えて略す言葉遊び」から誕生した oll korrect（all correct のジョーク綴り）の略が、翌年の大統領選の合言葉 Old Kinderhook で全米に定着しました。"
    }
  ];

  // 実戦語源マスタークイズ 20問
  const QUIZ = [
    {
      category: "語根・接辞推理",
      question: "語根 spect（見る）と接頭辞 per-（突き抜けて）が組み合わさった単語 perspective の原義として最も適切なのはどれ？",
      options: ["振り返って見直すこと", "奥まで突き抜けて見通すこと（遠近法・視点）", "下からそっと見張ること", "外を見て待ちわびること"],
      answer: 1,
      explain: "per-（突き抜けて）+ spect（見る）+ -ive で「空間を奥まで見通す遠近法」→ 転じて「視点・見通し」になりました。振り返って見るのは respect、下から見るのは suspect です。"
    },
    {
      category: "語根・接辞推理",
      question: "「教育（education）」の語源 e- + duc + -ation が本来表しているイメージは？",
      options: ["知識を頭の中へ詰め込むこと", "内なる才能や可能性を外へ引き出すこと", "規則の下に従わせること", "過去の書物を書き写すこと"],
      answer: 1,
      explain: "e-（ex- の短縮＝外へ）+ duc（導く）+ -ation（こと）。「外へ導き出す」が教育の原義です。"
    },
    {
      category: "語根・接辞推理",
      question: "接頭辞 in-（否定）が legal や possible の前で illegal / impossible に変わる現象を言語学で何と呼ぶ？",
      options: ["大母音推移", "グリムの法則", "子音同化（Assimilation）", "民間語源"],
      answer: 2,
      explain: "後ろに来る子音と発音器官（唇や舌）の動きを揃えて言いやすくする変化を「子音同化」と呼びます。in+possible→impossible、ad+tract→attract、sub+port→support が代表例です。"
    },
    {
      category: "語根・接辞推理",
      question: "「定期購読・サブスク」を意味する subscribe の直訳はどれ？",
      options: ["上に書き足す", "下に名前を書く（署名する）", "あらかじめ書く", "別の紙へ書き写す"],
      answer: 1,
      explain: "sub-（下に）+ scrib（書く）。契約書や申込書の末尾（下）に署名したことが、現代のサブスクリプションの語源です。"
    },
    {
      category: "語根・接辞推理",
      question: "語根 path（感じる）を使った4語のうち、「無関心・感情が動かない状態」を意味するのはどれ？",
      options: ["sympathy", "empathy", "apathy", "antipathy"],
      answer: 2,
      explain: "ギリシャ語の否定接頭辞 a-（ない）+ path（感情）で apathy（無関心）。sym-（共に）が同情、em-（中へ）が感情移入、anti-（反対）が反感です。"
    },
    {
      category: "語根・接辞推理",
      question: "ラテン語「余暇（otium）」を否定する接頭辞 neg- から生まれ、「休む間もなく商務を取りまとめる」という意味になったビジネス語は？",
      options: ["negotiate", "neglect", "navigate", "neutral"],
      answer: 0,
      explain: "neg-（ない）+ otium（余暇）+ -ate → negotiate（交渉する）。英語の business（busy＝忙しいこと）とまったく同じ発想です。"
    },
    {
      category: "語根・接辞推理",
      question: "「光合成（photosynthesis）」に含まれるギリシャ語パーツの組み合わせとして正しいのは？",
      options: ["光 ＋ 分解する", "光 ＋ 共に組み立てる（置く）", "太陽 ＋ 運ぶ", "生命 ＋ 描く"],
      answer: 1,
      explain: "photo-（光）+ syn-（共に）+ thesis（置くこと・組み立て）で文字通り「光合成」！hypothesis（下に置く＝仮説）と同じ thesis です。"
    },
    {
      category: "語根・接辞推理",
      question: "ラテン語「息をする（spirare）」に由来し、「期限が切れる・息を引き取る」を意味する単語は？",
      options: ["inspire", "aspire", "expire", "conspire"],
      answer: 2,
      explain: "ex-（外へ）+ (s)pir（息をする）で「最後の息を外へ吐き出す」→ expire（失効する・息絶える）。inspire は「息吹を吹き込む」です。"
    },
    {
      category: "歴史・二重語",
      question: "1066年のノルマン征服の結果、英語に定着した「家畜（古英語）と食肉（フランス語）」の組み合わせで正しいペアはどれ？",
      options: ["cow ↔ pork", "pig ↔ mutton", "sheep ↔ mutton", "deer ↔ veal"],
      answer: 2,
      explain: "sheep（古英語）↔ mutton（古仏 mouton）が正解！他は cow ↔ beef、pig ↔ pork、calf ↔ veal、deer ↔ venison が正しいペアです。"
    },
    {
      category: "歴史・二重語",
      question: "グリムの法則（p → f, k → h, t → th）によって、ラテン語由来語根 ped-（pedal）と実は同じ印欧祖語 *ped- から生まれた英語ネイティブ語は？",
      options: ["hand", "foot", "head", "heart"],
      answer: 1,
      explain: "p → f の規則的推移により、ラテン語 ped- / ギリシャ語 pod- と英語 foot は完全に同じ祖先（*ped-）です。ちなみに cord- は k→h で heart に対応します。"
    },
    {
      category: "歴史・二重語",
      question: "英語の語彙構成比（見出し語ベース）ではラテン・フランス系が約58%を占める一方、日常会話の最頻出100語で9割以上を占めるのはどの地層？",
      options: ["ギリシャ語系", "ラテン語系", "フランス語系", "ゲルマン（古英語）系"],
      answer: 3,
      explain: "I, you, the, be, have, water, mother, think など、英語の呼吸そのものを支える基礎語彙は圧倒的にゲルマン（古英語）系です。"
    },
    {
      category: "歴史・二重語",
      question: "次のうち、ラテン語「塩（sal）」を共通の語源に持たない単語はどれ？",
      options: ["salary（給料）", "salad（サラダ）", "sausage（ソーセージ）", "salmon（サーモン）"],
      answer: 3,
      explain: "salary・salad・sauce・sausage はすべてラテン語 sal（塩）のファミリー！一方 salmon（鮭）はラテン語 salire（跳ねる＝滝を遡上して跳ぶ魚）が語源です。"
    },
    {
      category: "歴史・二重語",
      question: "英語の「綴りと発音が大きくズレている（例：name がネイム、bite がバイト）」最大の原因となった15〜17世紀の音韻現象は？",
      options: ["グリムの法則", "大母音推移（Great Vowel Shift）", "子音同化", "ノルマン征服"],
      answer: 1,
      explain: "活版印刷の導入期とちょうど重なって長母音が玉突き状に変化した「大母音推移」により、古い発音ベースの綴りがそのまま固定されてしまいました。"
    },
    {
      category: "歴史・二重語",
      question: "古英語と古ノルド語（ヴァイキングの言語）が同じゲルマン祖語から分岐し、現代英語で意味を分け合って共存している有名なペアは？",
      options: ["shirt と skirt", "legal と loyal", "fragile と frail", "compute と count"],
      answer: 0,
      explain: "shirt（古英語）と skirt（古ノルド語）が同じ「短い服 *skurtaz」からの二重語！他の3組はいずれもラテン語直輸入 vs フランス語経由の二重語です。"
    },
    {
      category: "歴史・二重語",
      question: "次のうち、ラテン語 hospes（印欧祖語 *ghos-ti-）を共通の祖先とするファミリーに「含まれる」ゲルマン系ネイティブ語は？",
      options: ["ghost", "guest", "castle", "house"],
      answer: 1,
      explain: "hospital・hotel・hostel・host と、なんと guest（客）が同じ印欧祖語 *ghos-ti-！古代では迎え入れる側と迎えられる客が同じ言葉で表されました。"
    },
    {
      category: "物語・民間語源",
      question: "10月（October）に「8」を意味する octo- が入っている理由として正しいのは？",
      options: ["昔は1年が10か月ではなく8か月だったから", "古いローマ暦は3月始まりで、10月はもともと8番目の月だったから", "皇帝オクタウィアヌスが8人目の皇帝だったから", "偶然ラテン語の8と綴りが似てしまっただけ"],
      answer: 1,
      explain: "古いローマ暦は春分のある3月（March）が1年の始まりでした。のちに1月・2月が先頭に加えられたため、Sept(7)・Oct(8)・Nov(9)・Dec(10) が2か月ずつズレたのです！"
    },
    {
      category: "物語・民間語源",
      question: "「筋肉（muscle）」のラテン語 musculus の驚きの原義はどれ？",
      options: ["硬いロープ", "小さなネズミ", "動く岩", "強い鉄の鎖"],
      answer: 1,
      explain: "腕の力こぶが皮膚の下でピクピク動く様子が「小さなネズミ（musculus）」に見えたことが由来。mouse と同じ語源です。"
    },
    {
      category: "物語・民間語源",
      question: "英語の「仲間（companion）」および「会社（company）」の原義は？",
      options: ["同じ船に乗る人", "同じパンを分け合って食べる人", "同じ屋根の下で眠る人", "同じ旗を掲げて戦う人"],
      answer: 1,
      explain: "com-（共に）+ panis（パン）。一緒にパンを食べる仲間（companio）が、現代の companion や company（会社）の原点です。"
    },
    {
      category: "物語・民間語源",
      question: "次の語源説のうち、言語学的に「事実（正しい語源）」として裏付けられているものはどれ？",
      options: [
        "news は North, East, West, South の頭文字である",
        "golf は Gentlemen Only, Ladies Forbidden の略である",
        "OK は 1839年ボストンで流行したジョーク綴り oll korrect の略である",
        "tip は To Insure Promptness の頭文字である"
      ],
      answer: 2,
      explain: "news・golf・tip の頭字語説はいずれも有名な民間語源（ウソ語源）。一方 OK は1839年ボストン・モーニング・ポスト紙の言葉遊び oll korrect（all correct）に由来することが歴史記録で証明されています！"
    },
    {
      category: "物語・民間語源",
      question: "7つの曜日のうち、北欧・ゲルマン神話の神ではなく「ローマ神話の神」の名前がそのまま残っている唯一の曜日はどれ？",
      options: ["Tuesday", "Wednesday", "Thursday", "Saturday"],
      answer: 3,
      explain: "火〜金は Tiw・Woden・Thor・Frigg とゲルマン神話の神に置き換えられましたが、土曜日（Saturday）だけはローマの農耕神サトゥルヌス（Saturn）の名がそのまま採用されました。"
    }
  ];

  return {
    CORE_ROOTS,
    CORE_PREFIXES,
    CORE_SUFFIXES,
    ASSIMILATION_RULES,
    TRIPLETS,
    FARM_TABLE,
    DOUBLETS,
    STORIES,
    DAYS,
    MONTHS,
    FOLK_MYTHS,
    QUIZ
  };
})();
