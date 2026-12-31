const choices = {
  purpose: ['キャラクター設定シート|character reference sheet, full-body front side and back views, face close-up, identical outfit in each view, plain background', 'アイコン|square face-centered avatar, readable expression, safe margins for a circular crop'],
  // 旧「年齢帯」。今は年齢を数字で記入するため、以前の履歴を開いたときの読み替えにだけ使う
  age: ['子ども|child','10代|teenager','20代|adult in their twenties','30代|adult in their thirties','40代|adult in their forties','50代|adult in their fifties','60代以上|older adult'],
  gender: ['女性的|feminine presentation','男性的|masculine presentation','中性的|androgynous presentation'],
  photoStyle: ['スナップ|candid photograph','ブロマイド|bromide portrait photograph','ポートレート|portrait photograph','ドキュメンタリー風|documentary photograph','フィルム写真風|analog film photograph'],
  artStyle: ['手描きアニメ|hand-drawn anime illustration','ブロマイド|bromide-style character portrait illustration','セル画風|traditional cel illustration','漫画|manga illustration','半写実|semi-realistic illustration','水彩|watercolor illustration','厚塗り|painterly illustration','幼児絵|naive childlike crayon drawing, as if drawn by a young child','アカデミック|academic classical realism, atelier-style drawing with precise anatomy and chiaroscuro shading','水彩リアル|realistic watercolor painting with fine detail, controlled washes and soft natural pigment blooms','POPアート|pop art illustration with bold flat colors, thick outlines and Ben-Day dots','点描画風|pointillism, image built entirely from small distinct dots of pure color','少女漫画（昭和時代）|1970s-80s Showa-era shoujo manga illustration, large sparkling starry eyes, delicate fine lines, screentone, flowers and sparkles','少女漫画（BL風）|boys-love shoujo manga illustration, slender elegant figures, long limbs, refined sharp features, delicate linework, soft screentone','リアルゲームアニメ風|high-end anime-style game art, detailed realistic rendering with anime facial features, cinematic lighting','浮世絵風|ukiyo-e woodblock print style, flat colors, bold contour lines, traditional Japanese composition','ガッシュ|gouache painting with opaque matte colors and visible brushwork','色鉛筆|colored pencil drawing with visible pencil strokes and paper texture','色鉛筆（スーパーリアル）|hyperrealistic colored pencil drawing, meticulous layered strokes, photographic detail on paper','パステル|soft pastel drawing with powdery blended colors and textured paper','クレヨン画|crayon drawing with waxy textured strokes and bright colors','ピクセルアート|pixel art with a limited color palette and crisp visible pixels','ヴィクトリア朝|Victorian-era illustration, ornate engraving-like detail, muted antique colors','スチームパンク風|steampunk illustration with brass, gears, Victorian industrial details and sepia tones','シルエット|silhouette illustration, figure rendered as a solid dark shape against a contrasting background','アールデコ風|Art Deco illustration with geometric elegance, symmetrical lines, gold and black accents','サイケデリック風|psychedelic illustration with swirling patterns and vivid saturated neon colors','アメリカンダイナー|1950s American diner retro illustration, chrome, pastel and cherry-red colors, vintage advertising look','バウハウス風|Bauhaus style illustration with primary colors, simple geometric shapes and clean modernist layout','ビンテージポスター風|vintage poster illustration with aged paper, limited muted palette and retro print texture','シアノタイプ風|cyanotype print style, Prussian blue and white monochrome with sun-print texture','西洋童話絵本風|classic European fairy-tale picture book illustration, gentle ink and watercolor, storybook charm','しかけ絵本風|pop-up book style, layered paper cutout elements with depth and soft shadows','クラフトペーパー風|illustration on brown kraft paper, muted inks with white highlights and paper fiber texture','鉛筆デッサン風|graphite pencil drawing study with careful shading, hatching and paper texture','木炭画風|charcoal drawing with smudged rich blacks, soft gradients and rough paper texture','アイソメトリック風|isometric illustration with clean 30-degree projection and crisp vector shapes','ジオメトリック風|geometric illustration composed of polygons, triangles and flat-colored facets','ローポリ3D|low-poly 3D render with visible flat-shaded polygons and simple geometry','バイオパンク風|biopunk illustration with organic biotechnology, glowing fluids, veins and grotesque living machinery','フォーヴィスム（エネルギッシュ）風|Fauvism painting with wild energetic brushstrokes and intense non-naturalistic colors','キュビズム風|Cubism painting with fragmented geometric planes and multiple simultaneous viewpoints','印象派|Impressionist painting with loose visible brushstrokes and shimmering natural light','シュルレアリスム|surrealist painting with dreamlike, illogical imagery rendered in a precise painterly manner','抽象表現主義|abstract expressionist painting with gestural brushwork, drips and bold color fields','ミニマム|minimalist illustration with very few elements, simple shapes, ample negative space and a restrained palette','コラージュ風|mixed-media collage with cut paper, magazine clippings and layered textures','グリッチアート風|glitch art with digital distortion, RGB channel shifts, pixel sorting and scanline artifacts'],
  photoBody: ['自然な比率|natural body proportions','モデル体型|long-legged fashion model proportions','小柄|petite build','筋肉質|muscular build','ふくよか|full build'],
  build: ['スリム|slim build','標準|medium build','肥満（大きめの体格）|large-bodied with a high body-fat build'],
  artBody: ['写実寄り・8頭身|realistic eight-head proportions','漫画体型・6頭身|stylized six-head manga proportions','デフォルメ・4頭身|stylized four-head proportions','SD・2頭身|two-head-tall chibi proportions'],
  wardrobe: ['学生の制服|school uniform','カジュアル|casual outfit','ビジネス|business attire','フォーマル|formal attire','スポーツ|sportswear','作業着|workwear','和装|traditional Japanese clothing','ルームウェア|loungewear','職業の制服|work uniform','部活|school club attire','水着|swimwear','自由入力|custom attire'],
  season: ['春|spring clothes','夏|summer clothes','秋|autumn clothes','冬|winter clothes'],
  framing: ['全身|full-body framing','膝上|knees-up framing','腰上|waist-up framing','胸上|bust portrait','肩上|head-and-shoulders framing','顔アップ|face close-up','ドアップ|extreme facial close-up with the face filling the frame'],
  lineWidth: ['極細線|hairline-thin contours','細線|fine contours','中太線|medium-weight contours','太線|bold, thick contours','輪郭は太く、細部は細く|bold outer contours and fine interior lines','輪郭線なし（色面と陰影で形を描く）|lineless style with no outlines, forms defined only by color blocks and shading'],
  linePressure: ['弱め・軽いタッチ|light pen pressure with delicate strokes','均一・強弱を抑える|even pen pressure with restrained stroke variation','強め・力強いタッチ|firm pen pressure with emphatic strokes','強弱をつける|variable pen pressure with broad-to-tapered strokes'],
  placement: ['中央|subject centered in the frame','左寄せ|subject positioned left in the frame','右寄せ|subject positioned right in the frame','上寄せ|subject positioned in the upper part of the frame','下寄せ|subject positioned in the lower part of the frame','左上の三分割交点|subject focal point on the upper-left rule-of-thirds intersection','右上の三分割交点|subject focal point on the upper-right rule-of-thirds intersection'],
  subjectScale: ['小さめ・余白を広く|subject occupies a small portion of the frame with generous surrounding space','中くらい・余白とバランス|moderate subject size balanced against surrounding space','大きめ・画面いっぱい|subject fills most of the frame'],
  negativeSpace: ['左側に余白|open negative space on the left','右側に余白|open negative space on the right','上側に余白|open negative space above the subject','下側に余白|open negative space below the subject','周囲に均等な余白|even breathing room around the subject'],
  cameraAngle: [
    ['地面すれすれから見上げる','ground-level worm’s-eye view looking steeply up'],
    ['ローアングル（腰の高さから見上げる）','low-angle view looking up from waist height'],
    ['目の高さ（水平）','level view at the subject’s eye height'],
    ['ハイアングル（頭より高い位置から見下ろす）','high-angle view looking down from above head height'],
    ['斜め上からの俯瞰','oblique overhead view looking steeply down'],
    ['真上からの俯瞰（90°）','directly overhead, looking straight down at 90 degrees'],
  ],
  cameraLens: [
    ['魚眼（8–16mm相当）','8–16mm equivalent fisheye lens','pronounced fisheye curvature toward the edges'],
    ['超広角（16–24mm相当）','16–24mm equivalent ultra-wide lens','expansive field of view with exaggerated near-to-far perspective'],
    ['広角（28–35mm相当）','28–35mm equivalent wide-angle lens','wide field of view with a clear sense of the surrounding space'],
    ['標準（50mm相当）','50mm equivalent standard lens','natural-looking perspective and a moderate field of view'],
    ['中望遠（85–105mm相当）','85–105mm equivalent short telephoto lens','portrait perspective with mildly compressed depth'],
    ['望遠（135–200mm相当）','135–200mm equivalent telephoto lens','narrow field of view and visually compressed depth'],
    ['マクロ（等倍接写）','1:1 macro lens for extreme close-up detail','macro-style composition emphasizing minute details'],
  ],
  hairstyle: ['ベリーショート|very short cropped hair','ショート|short hair','ピクシーカット|pixie cut','前下がりボブ|angled bob','切りっぱなしボブ|blunt bob','ミディアムレイヤー|medium-length layered hair','肩までのウェーブ|shoulder-length wavy hair','ロングストレート|long straight hair','ロングカール|long curly hair','ポニーテール|ponytail','ツインテール|twin tails','三つ編み|braided hair','お団子|hair in a bun','ハーフアップ|half-up hairstyle','センターパート|center-parted hair','サイドパート|side-parted hair','刈り上げ|undercut','坊主|buzz cut'],
  hairState: ['寝起き（寝ぐせ）|bed head, hair flattened on one side with strands sticking up from sleep','バサバサ（乾燥して広がった髪）|dry, frizzy, rough hair with split ends and flyaway strands','無精（伸ばしっぱなし）|unkempt, overgrown hair left uncut and uncombed','風呂上がり（濡れた髪）|damp, freshly washed hair after a bath, wet strands clinging together'],
  bangs: ['前髪なし|no bangs','ぱっつん|straight blunt bangs','シースルーバング|wispy see-through bangs','斜め流し|side-swept bangs','カーテンバング|curtain bangs'],
  blur: ['なし|crisp image without blur','弱い背景ぼけ|subtle background blur, face in sharp focus','強い背景ぼけ|strong background blur, face in sharp focus','前景ぼけ|soft foreground blur, subject in focus','動きぶれ|localized motion blur'],
  grime: ['清潔|clean and well kept','軽い着用感|slight signs of wear','汗|sweat','ほこり|dust','泥汚れ|mud stains','強い汚れ|heavy grime'],
  skin: ['自然な質感|natural skin texture','毛穴|subtle visible pores','乾燥|dry skin texture','赤み|mild redness','日焼け|sun-tanned skin','そばかす|freckles','ニキビ|a few red acne pimples','ニキビ跡|acne scars with slight redness and shallow marks','ほくろ|a small mole','古い傷跡|faint healed scars','擦り傷|minor abrasions'],
  lenses: ['なし|natural eye color','ブラウン|brown contact lenses','グレー|gray contact lenses','ブルー|blue contact lenses','グリーン|green contact lenses','左右で異なる色|different-colored contact lenses in each eye'],
  lensEdge: ['細いフチ|subtle limbal ring','太いフチ|prominent limbal ring','フチなし|no visible limbal ring'],
  irisSize: ['大きめ|large irises','標準|natural-sized irises','小さめ（三白眼ぎみ）|small irises with white showing below (sanpaku eyes)'],
  irisColor: ['黒|black irises','ダークブラウン|dark brown irises','明るいブラウン|light brown irises','ヘーゼル|hazel irises','アンバー|amber irises','グレー|gray irises','ブルー|blue irises','グリーン|green irises','左右で異なる色（オッドアイ）|heterochromia, a different iris color in each eye'],
  irisShine: ['ハイライト強め（キラキラ）|bright sparkling catchlights in the eyes','自然なハイライト|soft natural catchlights','ハイライトなし（光のない目）|dull eyes without catchlights'],
  lashes: ['自然|natural eyelashes','長い|long natural eyelashes','目立つ（濃い・マスカラ）|bold, dark mascara-coated eyelashes','つけまつげ|dramatic false eyelashes','下まつげを強調|defined lower lashes','少ない・薄い|sparse, light eyelashes'],
  eyeBags: ['あり|small, soft, smooth roll of fullness directly beneath the lower lash line','なし|smooth, flat under-eye area without aegyo-sal'],
  eyeBagSize: ['ほんのり|barely noticeable and very thin','控えめ|subtle and slim','ふつう|moderate fullness','ぷっくり|clearly plump and rounded','大きめ|large and prominent'],
  eyeBagShade: ['肌になじませる（影なし）|even, bright skin tone matching the cheeks','明るいツヤ|slightly brighter than the cheeks with a soft satin highlight','ほんのりピンク|soft pink tint with an even, bright skin tone','うっすら影をつける|a faint, thin soft shadow only along its lower edge'],
  makeup: ['すっぴん|bare face with no makeup','自然（ナチュラル）|natural no-makeup makeup look','薄い|light, minimal makeup','濃い|heavy, full-coverage makeup with bold eyes and lips','ギャル|Japanese gyaru makeup: bold black eyeliner, big false lashes, light contour','ヤマンバ|Japanese yamanba gyaru makeup: deep tan skin, white concealer around the eyes and on the lips, white eyeshadow, bold colorful accents','宝塚風（舞台メイク）|Takarazuka-style stage makeup: dramatic winged eyeliner, heavy false lashes, strong contour, sharply defined brows','地雷系|jirai-kei makeup: pale skin, pink-red eyeshadow under the eyes, droopy eyeliner','韓国風（オルチャン）|Korean ulzzang makeup: dewy skin, straight brows, gradient lips','昭和アイドル風|1980s Japanese idol makeup: soft pink blush, glossy lips','ゴス|gothic makeup: smoky black eyes, dark lipstick','歌舞伎風（隈取）|kabuki kumadori face paint with bold red lines on a white base'],
  dye: ['自然な髪色|natural undyed hair','おしゃれ染め|dyed hair','ブリーチ|bleached hair','根元が伸びたブリーチ|bleached hair with grown-out roots','色落ち|faded hair dye','インナーカラー|contrasting inner hair color'],
  damage: ['控えめ|subtle','中程度|moderate','目立つ|pronounced'],
  face: ['輪郭|face shape','額|forehead','頬骨|cheekbones','顎|jawline','眉|eyebrows','目|eyes','まぶた|eyelids','鼻|nose','小鼻|nostrils','口角|corners of the mouth','唇|lips','耳|ears'],
  faceTrait: ['左側だけに特徴|a distinctive feature on the left side','右側だけに特徴|a distinctive feature on the right side','左右で少し異なる|slight natural asymmetry','丸みがある|rounded','細い|slender','幅広|wide','小さい|small'],
  garment: ['トップス|top','羽織り|outerwear','ボトムス|bottoms','靴|shoes','バッグ|bag','小物|accessory','帽子|hat','眼鏡|eyeglasses','ピアス|earrings','和装小物|traditional Japanese accessory'],
  material: ['綿|cotton','麻|linen','ウール|wool','ウール混|wool blend','デニム|denim','レザー|leather','シルク|silk','ナイロン|nylon','ポリエステル|polyester'],
  fit: ['ジャストサイズ|regular fit','ゆったり|relaxed fit','細身|slim fit','オーバーサイズ|oversized'],
  color: ['黒|black','白|white','紺|navy','グレー|gray','茶|brown','赤|red','オレンジ|orange','青|blue','緑|green','ベージュ|beige','ピンク|pink','金|blonde','銀|silver'],
  pattern: ['無地|solid color','ストライプ|striped','チェック|checked','花柄|floral'],
  uniform: ['ブレザー|blazer school uniform','セーラー服|sailor-style school uniform','学ラン|stand-collar school uniform','夏の半袖制服|short-sleeve summer school uniform'],
  ratio: ['縦 9:16|9:16','縦 2:3|2:3','横 3:2|3:2','正方形 1:1|1:1','横長 16:9|16:9'],
  resolution: ['4K|4K','8K|8K'],
  finishEffect: ['スーパークリア|ultra-clear rendering, crisp edges and finely resolved detail','4色版ズレ|four-color CMYK print with visibly offset ink plates','ダブルトーン|two-ink duotone treatment with one ink for shadows and the other for highlights','ローキー|low-key lighting with deep shadows and restrained highlights','ハイコントラスト（硬調）モノクロ|hard-contrast black-and-white rendering with deep blacks and bright whites','リソグラフ|risograph print with grainy ink and subtle registration drift','活版印刷|letterpress print with lightly debossed ink on textured paper','シルクスクリーン|screen print with flat layers of opaque spot-color ink','粗いハーフトーン|coarse halftone shading with large visible dots','ドット|regular visible dot pattern','アメリカンコミック風|American comic-book finish with bold ink contours, flat spot colors and Ben-Day dots'],
};


// 見出し（optgroup）付きの選択肢。保存値は「日本語|英語」の文字列なので、並べ替えても過去の履歴は読み込める。
const choiceGroups = {
  gaze: [
    ['鑑賞者を見る',['カメラ・鑑賞者を見る|looking directly at the viewer','横目でこちらを見る|glancing sideways at the viewer','上目遣い|looking up at the viewer from under the lashes','見下ろすようにこちらを見る|looking down at the viewer','肩越しに振り返って見る|looking back over the shoulder at the viewer','顔は横向きで目だけこちらを見る|face turned to the side, eyes looking at the viewer']],
    ['視線をそらす',['画面左を見る|looking toward the left side of the image','画面右を見る|looking toward the right side of the image','上を見る|looking upward','伏し目|eyes cast downward','遠くを見る|gazing into the distance','手元を見る|looking down at the hands','画面外の誰かを見る|looking at someone outside the frame','空を見上げる|looking up at the sky','窓の外を見る|looking out of a window','ぼんやり宙を見つめる|staring blankly into space']],
    ['目の状態',['目を細める|eyes slightly narrowed','目を見開く|eyes wide open','片目をつむる|one eye closed','目を閉じる|eyes closed']],
  ],
  expression: [
    ['笑顔',['控えめな微笑み|subtle closed-mouth smile','歯を見せて笑う|open smile showing teeth','大笑い|laughing openly','照れ笑い|bashful smile','にっこり（目を細めて笑う）|beaming smile with eyes crinkled shut','優しいほほえみ|gentle warm smile','苦笑い|wry smile','いたずらっぽい笑み|mischievous grin','不敵な笑み|confident smirk','はにかみ|shy, hesitant smile']],
    ['落ち着き・真剣',['無表情|neutral expression','真剣|serious expression','穏やか|calm, serene expression','クール・すまし顔|cool, composed expression','物思いにふける|pensive, lost-in-thought expression','眠そう|sleepy, drowsy expression','ぼんやり|absent-minded, dazed expression','決意に満ちた|determined expression']],
    ['驚き・とまどい',['驚き|surprised expression','困惑|puzzled expression','きょとん|blank, puzzled look with a slightly tilted head','あっけにとられる|stunned, open-mouthed expression','照れ・赤面|blushing, flustered expression','気まずそう|awkward, uneasy expression','不安げ|anxious expression','おびえる|frightened expression']],
    ['悲しみ・怒り',['悲しげ|sad expression','涙をながす|tears running down the cheeks','うるうる|watery eyes with tears welling at the lower eyelids','泣きそうなのをこらえる|holding back tears','さみしげ|lonely, wistful expression','不機嫌|slightly annoyed expression','怒り|angry expression','激怒|furious, enraged expression','あきれ顔|exasperated expression','軽蔑のまなざし|contemptuous look','ふくれっ面|pouting with puffed cheeks']],
    ['おどけ・遊び',['ウインク|winking with one eye closed and the other open','舌をぺろっと出す|playfully sticking out the tip of the tongue','変顔|making a silly exaggerated face','おどける|playfully clowning with a mischievous grin','イィ～ダ！|playful teasing face, pulling down one lower eyelid with a finger and sticking out the tongue','ドヤ顔|smug, self-satisfied expression','うっとり|dreamy, enraptured expression']],
  ],
  gesture: [
    ['一瞬の動き',['振り向く途中|caught mid-turn','視線だけ先に向ける|eyes shift before the head turns','口を開きかける|lips just parting to speak','一息ついて目を伏せる|gaze lowered while pausing for a breath','首をかしげる|head tilted to one side','歩きながら振り返る|glancing back while walking','風に髪がなびく|hair blowing in the wind','伸びをする|stretching both arms overhead']],
    ['手・顔まわり',['髪を耳にかける|tucking hair behind one ear','髪をかき上げる|running fingers through the hair','頬杖をつく|resting the cheek on one hand','あごに手を当てる|hand on the chin in thought','口元を手で隠す|covering the mouth with one hand','頬に手を添える|hand resting softly on the cheek','頭をかく|scratching the back of the head','眼鏡を押し上げる|pushing up glasses with one finger','帽子のつばに触れる|touching the brim of a hat']],
    ['手のポーズ',['手を振る|waving one hand','ピースサイン|making a peace sign','指で指し示す|pointing with one finger','手を差し伸べる|reaching out a hand toward the viewer','両手でハートを作る|making a heart shape with both hands','サムズアップ|giving a thumbs-up','敬礼|saluting','人差し指を口に当てる（しーっ）|index finger pressed to the lips in a shushing gesture','カップを両手で包む|holding a cup with both hands']],
    ['姿勢・腕',['腕を組む|arms crossed','腰に手を当てる|hands on the hips','ポケットに手を入れる|hands in the pockets','胸に手を当てる|hand placed over the heart','壁にもたれる|leaning against a wall','膝を抱えて座る|sitting hugging the knees','後ろ手を組む|hands clasped behind the back','両手を広げる|arms spread wide']],
  ],
  scene: [
    ['無地・スタジオ',['無地の背景|plain seamless background','グラデーション背景|smooth gradient backdrop','白ホリゾント|white cyclorama studio backdrop','布の背景幕|draped fabric backdrop']],
    ['屋内（日常）',['自室|cozy bedroom','リビング|living room','キッチン|home kitchen','窓辺|beside a window','玄関|home entryway','浴室・洗面所|bathroom']],
    ['屋内（施設）',['教室|school classroom','図書館|library with bookshelves','オフィス|modern office','カフェ|cozy café','レストラン|restaurant','バー|dimly lit bar','病院|hospital corridor','駅のホーム|train station platform','電車の中|inside a train carriage','美術館|art museum gallery','体育館|school gymnasium','ライブ会場|concert stage']],
    ['屋外（街）',['街角|city street corner','商店街|shopping arcade street','繁華街の夜景|neon-lit downtown street','路地裏|narrow back alley','屋上|rooftop','公園|city park','駅前|in front of a train station','住宅街|quiet residential street','橋の上|on a bridge','歩道橋|pedestrian overpass','高層ビル街|skyscraper district']],
    ['屋外（自然）',['海辺|seaside beach','砂浜と夕日|sandy beach at sunset','森|forest','花畑|flower field','草原|open grassland','山頂|mountain summit','湖畔|lakeside','川辺|riverside','田んぼのあぜ道|path between rice paddies','雪原|snowfield','砂漠|desert dunes']],
    ['和風',['神社|Shinto shrine grounds','寺|Buddhist temple','日本庭園|Japanese garden','縁側|engawa veranda of a traditional house','和室|tatami room','夏祭りの屋台|summer festival stalls with lanterns','竹林|bamboo grove','古い町並み|historic Japanese townscape']],
    ['ファンタジー・SF',['中世ヨーロッパ風の街|medieval European fantasy town','お城の広間|grand castle hall','魔法の森|enchanted forest','宇宙船の内部|spaceship interior','近未来都市|futuristic cityscape','サイバーパンクの路地|cyberpunk alley with neon signs','廃墟|abandoned ruins','雲の上|above the clouds']],
  ],
};
// 衣装・アイテムの状態
choiceGroups.wear = [
  ['新品・きれい',['おろしたての新品|brand-new and crisp, fresh out of the box','新品に近い|like new','デッドストック（未使用の古い品）|unworn deadstock vintage piece in pristine condition']],
  ['ビンテージ',['上質なビンテージ|well-kept vintage piece with a rich patina of age','こなれた古着|thrifted secondhand look, softened and nicely broken-in','年代物（しっかり使い込んだ味）|antique, heavily aged piece with deep patina and visible history']],
  ['洗いざらし・ダメージ',['洗い込んだ|well washed','くたくたの洗いざらし|washed countless times, limp and threadbare-soft, with a faded, uneven tone','毛玉・ヨレ|pilled and stretched out of shape','折りじわ|natural creases','色あせ|fading','ほつれ|fraying','すり切れ・穴あき|worn through, with ragged edges and small holes','おしゃれなダメージ加工|deliberate designer distressing with stylish rips and abrasions']],
];
// 用途「キャラクター設定シート」で選べる背景（この3つのみ。先頭が初期値）
choices.sheetScene = [
  '白いホリゾントのスタジオ|white cyclorama photo studio with a seamless curved backdrop',
  '年季の入った何もない地下倉庫の一角|a corner of an old, weathered, completely empty underground warehouse',
  '背景なし（人物のみ）|no background, isolated figures only',
];
// 用途「キャラクター設定シート」専用：360°ターンアラウンド動画の設定（10秒・3:4・音なしは固定）
// sizes と mute（音声オフの設定があるか）は、Higgsfieldのモデル一覧で2026-12-29に確認した値
const turnModels = {
  happy_wan:{label:'Happy Wan',sizes:['480p','720p'],mute:true},
  seedance_2_0_mini:{label:'Seedance 2.0 Mini',sizes:['480p','720p'],mute:true},
  muse_video_2_0:{label:'Muse Video 2.0',sizes:['720p'],mute:false},
};
const turnSizes = ['480p','720p'];
for (const [key,groups] of Object.entries(choiceGroups)) choices[key] = groups.flatMap(([,items]) => items);
Object.assign(choices, {
  timeOfDay: ['夜明け前|pre-dawn blue hour','早朝|early morning','朝|morning','昼|midday','午後|afternoon','夕方|late afternoon','夕暮れ・マジックアワー|golden hour at dusk','黄昏（日没直後）|twilight just after sunset','夜|night','深夜|late at night'],
  weather: ['快晴|clear cloudless sky','晴れ|sunny with a few clouds','曇り|overcast sky','小雨|light drizzle','大雨|heavy rain','雨上がり|just after the rain, wet reflective ground','雪|falling snow','吹雪|blizzard','霧・もや|misty haze','雷雨|thunderstorm','強い風|strong wind','虹|rainbow in the sky','星空|starry night sky','満月|full moon'],
  sceneSeason: ['桜の季節|cherry blossom season','新緑|fresh spring greenery','梅雨|rainy season with hydrangeas','真夏|midsummer heat','紅葉|autumn foliage','落ち葉|fallen autumn leaves','冬枯れ|bare winter trees','雪景色|snow-covered scenery','クリスマス|Christmas decorations','お正月|New Year decorations'],
  sceneDensity: ['背景なし（人物のみ）|isolated subject with no background','シンプル|simple, uncluttered background','ほどよく描き込む|moderately detailed background','細かく描き込む|richly detailed background','人物の周囲だけ描く|background only partially rendered around the subject, fading out at the edges'],
  expressionIntensity: ['かすか|very subtle expression','自然|natural expression','はっきり|clearly readable expression','大げさ|exaggerated, theatrical expression'],
});

// 描画タイプ共通の「デフォルメ度」。値なし（指定しない）のときはプロンプトに入れない。
const deformLevels = {
  faithful: {
    photo: ['実物に忠実な比率と質感の写実表現。誇張なし','true-to-life proportions and textures, no stylization or exaggeration'],
    art: ['実在の人体比率に忠実な描写。誇張なし','faithful realistic anatomy and proportions, no exaggeration'],
  },
  middle: {
    photo: ['写実を保ちつつ、顔立ちや体形を少しだけ誇張・様式化','mostly realistic with subtle stylization and gently exaggerated features'],
    art: ['適度に簡略化・誇張した、写実とデフォルメの中間の描写','moderately stylized proportions, halfway between realistic and deformed'],
  },
  deform: {
    photo: ['特徴を大きく誇張したデフォルメ表現（カリカチュア風）','strongly stylized, exaggerated caricature-like proportions and features'],
    art: ['頭を大きく体を小さくした強いデフォルメ（ちびキャラ風）','heavily deformed chibi-like proportions with a large head and a small simplified body'],
  },
  // 落書きはイラストのみ。実写では選べない。
  scribble: {
    art: ['ノートの余白に描いたようなラフな落書き。走り書きの線、雑な塗り、崩れた比率','rough doodle as if scribbled in a notebook margin, loose sketchy lines, careless coloring, wobbly off-model proportions'],
  },
};

// The second value is the exact form used in Midjourney. Visual constraints
// that need context go in the main description rather than in --no.
const avoid = {
  photo: {
    smoothing: ['強すぎる美肌補正・プラスチック肌','natural uneven skin texture with subtle pores'],
    eyes: ['ガラス玉のような瞳','natural iris detail and subtle catchlights'],
    symmetry: ['過度に左右対称な顔','subtle natural facial asymmetry'],
    hdr: ['強すぎるHDR・輪郭強調','soft tonal transitions and natural edge detail'],
    smile: ['作り笑い','relaxed, spontaneous expression'],
  },
  art: {
    outline: ['輪郭線の二重化・色のはみ出し','intentional clean contours and controlled color boundaries'],
    lighting: ['影の方向の不一致','a consistent light direction across the illustration'],
    gloss: ['画風に合わない光沢・過度な立体感','surface shading consistent with the selected illustration style'],
    proportions: ['指定した頭身からのズレ','consistent selected body proportions'],
    eyesMismatch: ['意図しない左右の瞳色の違い','consistent iris color on both sides'],
  },
  common: {
    anatomy: ['余分な指・手足','believable limb and finger anatomy'],
    watermark: ['透かし','watermark',true],
    logo: ['意図しないロゴ','logo',true],
    text: ['意図しない文字','text',true],
  },
  purpose: {
    portrait: {blurFace:['顔にかかるぼけ','face in sharp focus'],crowd:['背景の余計な人物','a single subject, uncluttered background']},
    sheet: {drift:['ビューごとの衣装・髪型・頭身のズレ','identical hairstyle, outfit and proportions across views'],crop:['全身の見切れ','full figure visible in each turnaround view']},
    icon: {iconCrop:['丸い切り抜きで顔が見切れる','clear margin around the face for a circular crop'],background:['細かすぎる背景','simple background and clearly readable eyes']},
  },
};


// 画材・版画系のスタイル（シルエット・ピクセルアート・水彩などは既存の選択肢を使う）
choices.artStyle.push(
  '油彩|oil painting with rich impasto brushwork and visible canvas texture',
  '木版画|woodblock print with carved wood-grain texture, bold shapes and a few flat ink colors',
  'リノカット|linocut print with bold carved lines, strong contrast and rough ink edges',
  'ステンドグラス|stained glass artwork with bright translucent color panes separated by dark lead lines',
  '切り絵|paper cut-out art made of layered cut paper shapes with crisp cut edges and soft shadows',
  '墨絵|sumi-e ink wash painting with expressive black ink brushstrokes and graded gray washes',
  'ペン画|pen and ink drawing with fine linework, hatching and cross-hatching',
);
choices.finishEffect.push('スクリーントーン|manga screentone shading with fine dot-pattern tone sheets');
// 仕上げ効果の強さ（効果を選んだときだけ表示）
choices.finishStrength = ['普通|applied at a moderate, natural intensity','強く|applied strongly so the effect is clearly visible','極強|pushed to an extreme, dominant and exaggerated intensity'];
// カメラ（視点）の向き：人物に対して水平方向のどこから撮る・描くか。左右は人物から見た左右
choices.cameraDirection = [
  '正面から|straight-on front view, camera facing the subject directly',
  '人物の左斜め前から（3/4ビュー）|three-quarter front view, camera positioned at the subject\'s front-left',
  '人物の右斜め前から（3/4ビュー）|three-quarter front view, camera positioned at the subject\'s front-right',
  '人物の左真横から（横顔）|side profile view, camera positioned directly to the subject\'s left',
  '人物の右真横から（横顔）|side profile view, camera positioned directly to the subject\'s right',
  '人物の左斜め後ろから|rear three-quarter view, camera positioned behind the subject on their left',
  '人物の右斜め後ろから|rear three-quarter view, camera positioned behind the subject on their right',
  '真後ろから（背面）|view from directly behind the subject',
];
choices.cameraTilt = ['少し傾ける（ダッチアングル）|slight Dutch angle, frame tilted about 10 degrees','大きく傾ける（ダッチアングル）|strong Dutch angle, frame tilted about 30 degrees'];
// ピント（焦点）：どこに合わせるか・合う範囲・特殊なピント表現
choiceGroups.focus = [
  ['ピントの位置',['目にピント|sharp focus on the eyes','手前の目にピント|focus locked on the eye nearest the camera','顔全体にピント|whole face in sharp focus','全身にピント|entire figure in sharp focus','手元・持ち物にピント（顔は少しぼける）|focus on the hands and the held object, face slightly soft','前景の物にピント（人物は奥でぼける）|focus on a foreground object, subject softly out of focus behind it','背景にピント（人物はぼける）|focus on the background, subject softly out of focus']],
  ['ピントの合う範囲',['浅い（ピントが薄く、前後が大きくぼける）|very shallow depth of field with a razor-thin focal plane','ほどよい（人物はくっきり、背景は少しぼける）|moderate depth of field, subject fully sharp, background gently soft','パンフォーカス（手前から奥まですべてくっきり）|deep focus, everything sharp from foreground to background']],
  ['特殊なピント',['ソフトフォーカス（全体をふんわり）|soft-focus lens effect, a dreamy glow over otherwise sharp details','ティルトシフト（ミニチュア風）|tilt-shift effect, a narrow band of focus that makes the scene look like a miniature','ピント送りの途中（映画風）|rack focus caught mid-transition, cinematic','スプリットディオプター（手前と奥の両方にピント）|split-diopter shot, both a near and a far subject in sharp focus','わざとピンボケ|intentionally out-of-focus, dreamy blurred image']],
];
choices.focus = choiceGroups.focus.flatMap(([,items]) => items);
// 光の当たり方（光源）：自然光・室内の明かり・撮影照明・光の向き・色や演出
choiceGroups.mood = [
  ['自然光',['柔らかな窓光|soft window light','曇り空の拡散光|overcast diffuse light','夕方の逆光|late-afternoon backlight','真昼の直射日光（影がくっきり）|harsh midday direct sunlight with crisp shadows','ゴールデンアワーの斜光（夕日・朝日の金色の光）|warm golden-hour side light','木漏れ日|dappled sunlight filtering through leaves','月明かり|cool silvery moonlight','ブルーアワーの青い光（日の出前・日没後）|cool blue-hour ambient light','雪や水面の照り返し|bright light bouncing up from snow or water']],
  ['室内・人工の明かり',['蛍光灯|fluorescent indoor light','白熱電球の暖かい光|warm tungsten incandescent light','ろうそくの灯り|flickering warm candlelight','焚き火・暖炉の火|warm firelight from a campfire or fireplace','ネオンサイン|colorful neon sign light','夜の街灯|orange sodium streetlight at night','スマホ・モニターの光（顔だけ照らす）|cool glow of a phone or monitor screen lighting the face','舞台のスポットライト|single theatrical spotlight from above','カメラのフラッシュ直当て|direct on-camera flash with hard shadow behind the subject']],
  ['撮影照明（スタジオ）',['ソフトボックス（大きく柔らかい光）|large softbox key light, soft even studio lighting','リングライト（瞳に輪の映り込み）|ring light with circular catchlights in the eyes','レンブラント（頬に三角の光）|Rembrandt lighting with a small triangle of light on the shadowed cheek','バタフライ（正面上から・鼻下に小さな影）|butterfly lighting from high in front, small shadow under the nose','スプリット（顔の半分だけ照らす）|split lighting, one half of the face lit and the other in shadow','リムライト（輪郭が光る）|rim light outlining the hair and shoulders','ハイキー（白く明るく影が少ない）|high-key lighting, bright with minimal shadows','キアロスクーロ（明暗の差が強い）|chiaroscuro lighting with strong contrast between light and dark']],
  ['光の向き',['順光（正面から）|front lighting from the camera direction','横からの光（サイド光）|hard side lighting from one side','逆光（シルエット気味）|strong backlight, subject partly silhouetted','真上からの光（トップライト）|overhead top light casting shadows under the eyes','下からの光（ホラー風）|eerie under-lighting from below the face']],
  ['色・演出',['2色のカラーライト（青緑とオレンジ）|teal and orange two-color lighting','ピンクと青のネオン|pink and blue neon lighting','赤い非常灯|red emergency light','光の筋（ゴッドレイ）|visible god rays streaming through the air','ブラインド越しの縞模様の光|striped light and shadow through window blinds','水面に揺らぐ反射光|rippling caustic light reflected from water','ステンドグラスの色光|colored light cast through stained glass']],
];
choices.mood = choiceGroups.mood.flatMap(([,items]) => items);
// イラストのスタイルのうち、画材に依存せず実写でも成立するもの（時代・世界観・構図・加工）を実写用に言い換えて追加
choices.photoStyle.push(
  'POPアート|pop-art styled photograph with bold flat saturated color blocking, graphic backdrop and hard high-contrast lighting',
  'シルエット|silhouette photograph, backlit subject rendered as a solid dark shape against a bright background',
  'ヴィクトリア朝|Victorian-era styled photograph with period costume and props, ornate interior and muted antique tones',
  'スチームパンク風|steampunk styled photograph with brass, gears, leather and Victorian industrial props, sepia-tinted grade',
  'アールデコ風|Art Deco styled photograph with a geometric symmetrical set, gold and black accents and 1920s glamour lighting',
  'サイケデリック風|psychedelic photograph with swirling colored light projections and vivid saturated neon colors',
  'アメリカンダイナー|1950s American diner retro photograph, chrome, pastel and cherry-red colors, vintage advertising look',
  'バウハウス風|Bauhaus-inspired photograph with primary colors, simple geometric set pieces and a clean modernist composition',
  'ビンテージポスター風|vintage advertising photograph with aged print texture and a limited muted palette',
  'シアノタイプ風|cyanotype photographic print, Prussian blue and white monochrome with sun-print texture',
  'バイオパンク風|biopunk styled photograph with organic biotech props, glowing fluids and living-machine set dressing',
  'シュルレアリスム|surreal photograph with dreamlike, illogical staging rendered photorealistically',
  'ミニマム|minimalist photograph with very few elements, ample negative space and a restrained palette',
  'コラージュ風|photo collage of cut and layered photographic fragments with mixed-media textures',
  'グリッチアート風|glitch art photograph with digital distortion, RGB channel shifts, pixel sorting and scanline artifacts',
);
// カラー表現。未選択なら用途プリセットの推奨値を使う。
choices.colorTone = [
  'フルカラー|full natural color palette',
  'パステル|soft pastel palette with light, low-saturation hues',
  'ビビッド（高彩度）|vivid, highly saturated colors',
  '限定色（スクリーンプリント風2〜3色）|limited palette of only two or three flat spot colors, screen-print style',
  '限定色（レトロポスター風）|limited retro poster palette of a few muted, slightly faded colors',
  'セピア|sepia-toned monochrome like an old photograph',
  'モノクロ（グレースケール）|black-and-white grayscale',
  'モノクロ（白黒2値）|pure black and white only, no gray tones',
];
const colorfulTones = choices.colorTone.slice(0,5);
// 画像の用途プリセット。色（color）とタッチ（説明文）は用途に合わせて自動でプロンプトへ入る。
// lineArt: 線画向け（実写では警告）／mono: 白黒向け（カラー指定で警告）
const usagePresets = [
  // 同じ証明写真を6枚並べたL判シート。10:7 はL判（127×89mm）の比率
  {key:'idphoto',group:'基本',label:'証明写真',name:'ID photo print sheet',ratio:'10:7',color:'フルカラー',
    ja:'証明写真の1枚シート（L判・横長 127mm×89mm）を、真上から見た平面で画面いっぱいに描く。まったく同じ証明写真を横3列×縦2段の計6枚、同じ大きさ（1枚は縦40mm×横30mmの縦長）で等間隔に並べる。どの写真も人物は真正面を向いてカメラをまっすぐ見つめ、顔を中央に置き、頭の上に少し余白を残す。照明は正面からの均一な光で、顔にも背景にも影を出さない。写真の台紙は白地に水色の細かい方眼。',
    en:'A single ID photo print sheet (Japanese L size, landscape, 127 mm x 89 mm), seen flat from directly above and filling the whole image. The exact same ID photo is repeated six times in a neat grid of 3 columns and 2 rows, all equal in size (each a portrait rectangle 40 mm high and 30 mm wide) with even gaps. In every photo the person faces straight forward and looks directly into the camera, head centered with a little space above it, under flat, even frontal lighting with no shadows on the face or background. The backing sheet is white with a fine light-blue graph-paper grid.',
    avoid:{idDrift:['6枚の顔・髪型・服装の違い','all six photos are identical copies of one photo'],idBackdrop:['写真の背景のグラデーション・影・模様','perfectly flat, single-color photo backdrop']}},
  {key:'picturebook',group:'アート',label:'絵本の挿絵',name:'picture book illustration',ratio:'3:2',color:'パステル',
    ja:'絵本の挿絵。温かみのある手描きのタッチとやさしい色で、物語の一場面として読める構図。',
    en:'Picture book illustration, warm hand-drawn touch and gentle colors, composed as a readable scene from a story.'},
  {key:'mangaPanel',group:'アート',label:'漫画のコマ',name:'manga panel',ratio:'2:3',color:'モノクロ（グレースケール）',
    ja:'漫画の1コマ。白黒のペン線とスクリーントーン、動きと感情が伝わる構図。',
    en:'Single manga panel, black ink linework with screentone shading, dynamic composition conveying motion and emotion.'},
  {key:'poster',group:'アート',label:'ポスター・アートプリント',name:'poster or art print',ratio:'2:3',
    ja:'額装して飾れるポスター／アートプリント。完成度の高い一枚絵で、全体の色と形にまとまりを持たせる。',
    en:'Poster or art print suitable for framing, a polished standalone artwork with a cohesive composition and palette.'},
  {key:'concept',group:'アート',label:'コンセプトアート（設定画）',name:'concept art',ratio:'16:9',color:'フルカラー',
    ja:'コンセプトアート。人物と世界観・空気感が伝わる背景を、絵画的なタッチで描く。',
    en:'Concept art showing the character within their world, atmospheric environment, painterly rendering.'},
  {key:'expressions',group:'エンタメ',label:'表情集（喜怒哀楽の差分）',name:'expression sheet',ratio:'3:2',color:'フルカラー',
    ja:'同じ人物の表情差分シート。喜・怒・哀・楽の顔を並べ、髪型・衣装・画風を統一。無地背景。',
    en:'Expression sheet of the same character showing joy, anger, sorrow and delight side by side, identical hairstyle, outfit and art style, plain background.',
    avoid:{exprDrift:['表情ごとの顔立ち・髪型のズレ','identical facial features and hairstyle in every expression']}},
  {key:'standing',group:'エンタメ',label:'ゲーム立ち絵',name:'game character sprite',ratio:'2:3',color:'フルカラー',
    ja:'ゲームの立ち絵。正面寄りの立ちポーズで、切り抜きやすいはっきりした輪郭、くっきりとしたアニメ塗り。',
    en:'Game character standing sprite, standing pose facing mostly forward, clean silhouette for easy cutout, crisp cel-style shading.',
    avoid:{standBg:['ごちゃついた背景','plain uncluttered background for easy cutout']}},
  {key:'tcg',group:'エンタメ',label:'トレーディングカード風',name:'trading card art',ratio:'2:3',color:'ビビッド（高彩度）',
    ja:'トレーディングカードのイラスト。迫力ある決めポーズ、ドラマチックな光と背景エフェクト。',
    en:'Trading card game illustration, dynamic hero pose, dramatic lighting and background effects.',
    avoid:{cardFrame:['カードの枠・文字の描き込み','card frame',true]}},
  {key:'stamp',group:'エンタメ',label:'LINEスタンプ',name:'chat sticker',ratio:'1:1',color:'ビビッド（高彩度）',
    ja:'チャット用スタンプのイラスト。一目で伝わる誇張した表情とポーズ、太めの輪郭線、白フチ付きで背景なし。',
    en:'Chat sticker illustration, exaggerated expression and pose readable at a glance, bold outlines, white sticker border, no background.',
    avoid:{tinyDetail:['小さくすると潰れる細部','simple shapes that stay readable at small sizes']}},
  {key:'flat',group:'プロフェッショナル',label:'ビジネス資料用フラットイラスト',name:'flat business illustration',ratio:'3:2',color:'フルカラー',
    ja:'ビジネス資料向けのフラットイラスト。シンプルな形と陰影を抑えたベタ塗り、落ち着いた配色、白背景。',
    en:'Flat vector-style illustration for business slides, simple shapes, solid fills with minimal shading, calm corporate palette, white background.'},
  {key:'mascot',group:'プロフェッショナル',label:'マスコット・ブランドキャラクター',name:'brand mascot',ratio:'1:1',color:'ビビッド（高彩度）',
    ja:'企業・ブランドのマスコット。親しみやすく覚えやすい形、すっきりした輪郭、少ない色数、無地背景。',
    en:'Brand mascot character design, friendly and memorable shape, clean outlines, few colors, plain background.',
    avoid:{tinyDetail:['小さくすると潰れる細部','simple shapes that stay readable at small sizes']}},
  {key:'manual',group:'プロフェッショナル',label:'説明図・マニュアル用の線画',name:'instructional line drawing',ratio:'3:2',color:'モノクロ（白黒2値）',lineArt:true,mono:true,
    ja:'説明図・マニュアル用の線画。均一な黒い線のみで、陰影やグラデーションなし。白背景でモノクロ印刷向け。',
    en:'Instructional line drawing for manuals, uniform black lines only, no shading or gradients, white background, suitable for monochrome printing.',
    avoid:{shading:['陰影・グラデーション','line-only drawing without shading or gradients']}},
  {key:'textbook',group:'プロフェッショナル',label:'教材・図鑑風',name:'educational illustration',ratio:'2:3',color:'フルカラー',
    ja:'教材・図鑑風のイラスト。正確で分かりやすい描写、均一な光、白背景、説明に使いやすい中立的なポーズ。',
    en:'Educational encyclopedia-style illustration, accurate and clear depiction, even lighting, white background, neutral pose suited to explanation.'},
  {key:'medical',group:'プロフェッショナル',label:'医療・科学イラスト',name:'medical and scientific illustration',ratio:'2:3',color:'フルカラー',
    ja:'医療・科学イラスト。解剖学的に正確で誇張なし、清潔で落ち着いた配色、白背景。',
    en:'Medical and scientific illustration, anatomically accurate with no exaggeration, clean restrained palette, white background.'},
  {key:'banner',group:'プロフェッショナル',label:'広告バナー',name:'advertising banner',ratio:'16:9',color:'ビビッド（高彩度）',
    ja:'広告バナー用の横長ビジュアル。人物を片側に寄せ、反対側に文字を載せる余白を確保。目を引く明るい配色。',
    en:'Wide advertising banner visual, subject placed to one side with clear empty copy space on the other side, eye-catching bright colors.',
    avoid:{copyBlock:['文字用の余白をふさぐ要素','clear empty copy space']}},
  {key:'logo',group:'プロフェッショナル',label:'名刺・ロゴ用のシンプル版',name:'simple logo mark',ratio:'1:1',color:'限定色（スクリーンプリント風2〜3色）',
    ja:'名刺やロゴに使えるシンプルなマーク。最小限の線と面、少ない色数、小さくしても判別できる形、無地背景。',
    en:'Simple emblem version for business cards and logos, minimal lines and shapes, very few colors, recognizable at small sizes, plain background.',
    avoid:{tinyDetail:['小さくすると潰れる細部','simple shapes that stay readable at small sizes'],gradient:['グラデーション・細かい陰影','flat solid shapes without gradients']}},
  {key:'coloring',group:'実用・出力',label:'塗り絵用の線画',name:'coloring page line art',ratio:'2:3',color:'モノクロ（白黒2値）',lineArt:true,mono:true,
    ja:'塗り絵用の線画。白地にはっきりした黒い輪郭線のみ。線を閉じて塗り分けやすくし、色・陰影・グレーは入れない。',
    en:'Coloring book line art, clean bold black outlines on pure white, closed shapes easy to color in, no color, shading or gray fills.',
    avoid:{fills:['色塗り・陰影・グレーの塗り','pure line art with unfilled white areas'],openLines:['途切れた輪郭線','closed continuous outlines']}},
  {key:'fax',group:'実用・出力',label:'白黒印刷・FAX向け（高コントラスト）',name:'high-contrast print version',ratio:'2:3',color:'モノクロ（白黒2値）',mono:true,
    ja:'白黒印刷・FAX向けの高コントラスト画像。くっきりした黒と白で、中間調や細かいグラデーションを避ける。',
    en:'High-contrast black-and-white image for monochrome printing and fax, crisp blacks and whites, avoiding midtones and fine gradients.',
    avoid:{midtone:['中間調・細かいグラデーション','crisp black and white without midtones']}},
  {key:'goods',group:'実用・出力',label:'グッズ用（Tシャツ・ステッカー／背景透過）',name:'merchandise design',ratio:'1:1',color:'ビビッド（高彩度）',
    ja:'Tシャツやステッカー用のグッズデザイン。人物だけを切り抜いた構図で輪郭をくっきりさせ、背景は透過（できない場合は切り抜きやすい単色）。',
    en:'Merchandise design for T-shirts and stickers, isolated character with crisp edges, transparent background (or a plain solid backdrop that is easy to remove).',
    avoid:{goodsBg:['背景の描き込み','isolated subject with no background scenery']}},
];
for (const preset of usagePresets) {
  preset.option = `${preset.label}|${preset.name}`;
  preset.tone = choices.colorTone.find(tone => tone.startsWith(`${preset.color}|`)) || '';
  choices.purpose.push(preset.option);
  if (preset.avoid) avoid.purpose[preset.key] = preset.avoid;
}

// 私立コトワザ学園の制服プリセット
choices.schoolPreset = [
  '冬服・女子（焦げ茶ブレザー）|winter school uniform: dark brown blazer with gold buttons over a white long-sleeve shirt, burgundy tie with thin navy and white stripes, beige pleated skirt, white socks, black loafers, no emblem',
  '冬服・男子（紺ブレザー）|winter school uniform: navy blazer over a white long-sleeve shirt, navy tie with thin white diagonal stripes, gray slacks, black loafers, no emblem',
  '夏服・女子（紺Vネックベスト）|summer school uniform: navy V-neck vest over a white short-sleeve shirt',
  '夏服・男子（紺Vネックベスト）|summer school uniform: navy V-neck vest over a white short-sleeve shirt, gray necktie, gray slacks',
];
// 帽子・眼鏡・ピアスの種類（アイテムの種類に応じて表示）
const itemVariants = {
  '帽子|hat': ['キャップ|baseball cap','ニット帽|knit beanie','バケットハット|bucket hat','ベレー帽|beret','麦わら帽子|straw hat','ハンチング|flat cap','中折れ帽|fedora'],
  '眼鏡|eyeglasses': ['丸眼鏡|wearing round eyeglasses','スクエア|wearing rectangular eyeglasses','ボストン|wearing boston-shaped eyeglasses','ウェリントン|wearing wellington eyeglasses','細いメタルフレーム|wearing thin metal-frame eyeglasses','太い黒縁|wearing thick black-rimmed eyeglasses','ハーフリム|wearing half-rim eyeglasses','縁なし|wearing rimless eyeglasses','サングラス|wearing sunglasses'],
  '和装小物|traditional Japanese accessory': ['下駄|geta wooden sandals','草履|zori sandals','足袋|white tabi socks','帯：文庫結び|obi tied in a bunko bow','帯：お太鼓結び|obi tied in an otaiko drum knot','兵児帯|soft heko obi sash','かんざし|kanzashi hairpin','巾着|kinchaku drawstring bag'],
  'ピアス|earrings': ['小さなスタッド|small stud earrings','フープ|hoop earrings','揺れるドロップ|dangling drop earrings','両耳に複数|multiple piercings in both ears','片耳だけ|a piercing in one ear only','軟骨ピアス|cartilage piercing'],
};
// 顔パーツごとの特徴（共通の3項目＋パーツ別）
const faceTraitCommon = ['左側だけに特徴|a distinctive feature on the left side','右側だけに特徴|a distinctive feature on the right side','左右で少し異なる|slight natural asymmetry'];
const faceTraits = {
  '輪郭|face shape': ['卵型|oval','丸顔|round','面長|long','ベース型（エラ張り）|square with a prominent jaw angle','逆三角形|inverted triangle (heart-shaped)'],
  '額|forehead': ['広い|broad','狭い|narrow','丸みがある|rounded'],
  '頬骨|cheekbones': ['高い|high','目立たない|subtle'],
  '顎|jawline': ['尖った|pointed chin','丸い|rounded','角ばった|angular','割れ顎|cleft chin','小さい|small chin'],
  '眉|eyebrows': ['太い|thick','細い|thin','平行眉|straight','アーチ眉|arched','下がり眉|downturned','上がり眉|upturned','薄い|sparse'],
  '目|eyes': ['大きい|large','細い|narrow','つり目|upturned outer corners','たれ目|downturned outer corners','丸い|round','アーモンド形|almond-shaped','離れ目|wide-set'],
  'まぶた|eyelids': ['一重|monolid','奥二重|hooded double eyelid','二重|double eyelid','腫れぼったい|puffy','蒙古襞あり|pronounced epicanthic fold','蒙古襞なし|no epicanthic fold'],
  '鼻|nose': ['高い|high-bridged','低い|low-bridged','鷲鼻|aquiline','団子鼻|bulbous tip','小さい|small','細い|narrow'],
  '小鼻|nostrils': ['小さい|small','張っている|flared'],
  '口角|corners of the mouth': ['上がっている|upturned','下がっている|downturned'],
  '唇|lips': ['厚い|full','薄い|thin','上唇がふっくら|full upper lip','小さい口|small mouth','大きい口|wide mouth'],
  '耳|ears': ['大きい|large','小さい|small','立ち耳|protruding','福耳|large earlobes'],
};
// 衣装カテゴリごとのスタイル（[グループ名, [選択肢]]）
const wardrobeStyles = {
  'カジュアル|casual outfit': [['',['Tシャツ＋デニム|T-shirt and jeans','パーカー|casual hoodie outfit','シャツ＋チノパン|button-up shirt and chinos','ワンピース|casual one-piece dress','ニット＋スカート|knit sweater and skirt','ストリート系|streetwear outfit with oversized layers','古着風|vintage thrift-store outfit']]],
  'ビジネス|business attire': [['',['紺のスーツ|navy business suit','グレーのスーツ|gray business suit','ジャケット＋スラックス|blazer with slacks','ブラウス＋タイトスカート|blouse with a pencil skirt','オフィスカジュアル|business-casual office outfit']]],
  'フォーマル|formal attire': [['',['タキシード|tuxedo','イブニングドレス|evening gown','着物（訪問着）|formal houmongi kimono','袴|formal hakama']]],
  'スポーツ|sportswear': [['',['ジャージ|track suit','ランニングウェア|running wear','野球のユニフォーム|baseball uniform','サッカーのユニフォーム|soccer uniform','バスケのユニフォーム|basketball uniform','柔道着|judo gi','剣道着|kendo uniform with hakama']]],
  '作業着|workwear': [['',['つなぎ|work coveralls','エプロン|work apron over plain clothes','白衣|white lab coat','調理服|white cook\'s uniform','作業ジャンパー|work jacket and work pants']]],
  '和装|traditional Japanese clothing': [
    ['夏',['浴衣（朝顔柄）|yukata with a morning glory pattern','浴衣（金魚柄）|yukata with a goldfish pattern','浴衣（花火柄）|yukata with a fireworks pattern','甚平|jinbei','夏着物（絽・紗）|sheer summer kimono of ro or sha silk']],
    ['普段着',['小紋|komon kimono with an all-over small pattern','紬|tsumugi pongee kimono','木綿着物|cotton kimono','大正ロマン風（着物＋ブーツ）|Taisho-romantic style kimono with lace-up boots']],
    ['礼装',['振袖|furisode kimono with long flowing sleeves','訪問着|houmongi formal kimono','留袖|tomesode formal kimono','紋付袴（男性）|men\'s crested montsuki kimono with hakama','白無垢|shiromuku white bridal kimono','色打掛|colorful iro-uchikake bridal robe']],
    ['袴',['女性の袴（卒業式風）|women\'s hakama over a kimono in graduation-ceremony style','剣道・弓道の袴|martial-arts hakama for kendo or kyudo']],
    ['作業・職人',['作務衣|samue work clothes','法被|happi festival coat','割烹着|white kappogi apron over a kimono','羽織＋股引（職人風）|craftsman\'s haori with momohiki trousers']],
    ['防寒・羽織もの',['羽織|kimono with a haori jacket','道行コート|kimono with a michiyuki coat','半纏|hanten padded jacket','冬の着物＋ショール|winter kimono with a shawl']],
  ],
  'ルームウェア|loungewear': [
    ['パジャマ',['前開きのシャツ型|button-front pajamas','ワンピース型（ネグリジェ）|nightgown','半袖・短パン|short-sleeve pajama top and shorts','着ぐるみパジャマ|animal onesie pajamas with a hood']],
    ['スウェット・ジャージ',['スウェット上下|matching sweatshirt and sweatpants','ジャージ上下（家着）|matching track jacket and pants worn at home','パーカー＋ショートパンツ|hoodie and shorts']],
    ['リラックス着',['もこもこルームウェア|fluffy fleece loungewear set','ゆるいTシャツ＋レギンス|loose T-shirt and leggings','カーディガンを羽織る|loungewear with a cardigan draped over','甚平（夏）|jinbei for summer','半纏・どてら（冬）|padded hanten or dotera for winter']],
    ['寝起き・お風呂上がり',['バスローブ|bathrobe','タオルを首にかけたTシャツ姿|T-shirt with a towel around the neck']],
  ],
  '職業の制服|work uniform': [
    ['公共・安全',['警察官|police officer uniform','交番の巡査（夏服）|short-sleeve summer police uniform','消防士（防火服）|firefighter turnout gear','救急隊員|paramedic uniform','自衛官（迷彩服）|camouflage military fatigues','警備員|security guard uniform']],
    ['医療・福祉',['看護師（スクラブ）|nurse scrubs','看護師（白衣）|white nurse uniform','医師（白衣＋聴診器）|doctor\'s white coat with a stethoscope','薬剤師|pharmacist\'s white coat','介護士（ポロシャツ）|caregiver polo shirt uniform','歯科衛生士|dental hygienist uniform']],
    ['交通',['駅員|railway station staff uniform','電車の運転士|train driver uniform','バス運転手|bus driver uniform','パイロット|airline pilot uniform','客室乗務員|flight attendant uniform','タクシー運転手|taxi driver uniform']],
    ['飲食・接客',['カフェ店員（エプロン）|café staff uniform with an apron','ファミレス店員|family-restaurant server uniform','コンビニ店員|convenience store clerk uniform','バーテンダー|bartender\'s vest and bow tie','ホテルのフロント係|hotel front desk uniform','ベルボーイ|bellhop uniform']],
    ['専門職',['シェフ（コック帽）|chef\'s whites with a tall toque','パティシエ|pastry chef uniform','寿司職人|sushi chef\'s white coat and headband','美容師|hair stylist\'s black apron outfit','保育士（エプロン）|nursery teacher\'s apron outfit','宅配ドライバー|delivery driver uniform']],
    ['学校・宗教・伝統',['教師（ジャージ）|teacher in a track suit','教師（スーツ）|teacher in a suit','巫女|shrine maiden attire with a white kimono top and red hakama','神主|Shinto priest robes','僧侶|Buddhist monk robes','旅館の仲居（和装）|ryokan attendant\'s kimono']],
  ],
  '部活|school club attire': [['',['吹奏楽部|school brass band uniform','美術部（エプロン）|art club apron over the school uniform','運動部のジャージ|school sports team track suit']]],
};
// 制服・カジュアルのトップス／ボトムス（[グループ名, [選択肢]]）
const wardrobeParts = {
  '学生の制服|school uniform': {
    top: [
      ['ブレザー',['紺のブレザー|navy school blazer','黒のブレザー|black school blazer','グレーのブレザー|gray school blazer','焦げ茶のブレザー|dark brown school blazer','チェック柄のブレザー|plaid school blazer']],
      ['セーラー服',['紺のセーラー服（白ライン）|navy sailor top with white collar stripes','白のセーラー服（夏）|white short-sleeve summer sailor top','黒のセーラー服|black sailor top','セーラー服＋赤いスカーフ|sailor top with a red neckerchief']],
      ['学ラン・詰襟',['黒の学ラン|black stand-collar gakuran jacket','紺の詰襟|navy stand-collar school jacket','白の夏用詰襟|white summer stand-collar jacket']],
      ['シャツ・ニット',['白シャツ＋ネクタイ|white long-sleeve shirt with a school tie','白ブラウス＋リボン|white long-sleeve blouse with a ribbon bow','白の半袖シャツ|white short-sleeve school shirt','半袖の開襟シャツ|white short-sleeve open-collar shirt','ニットベスト|knit school vest over a white shirt','Vネックセーター|V-neck school sweater over a white shirt','カーディガン|school cardigan over a white shirt','ポロシャツ（夏服）|white polo shirt summer uniform']],
    ],
    bottom: [
      ['スカート',['紺のプリーツスカート|navy pleated skirt','グレーのプリーツスカート|gray pleated skirt','黒のプリーツスカート|black pleated skirt','紺系チェックのスカート|navy plaid pleated skirt','赤系チェックのスカート|red plaid pleated skirt','ベージュのスカート|beige pleated skirt','膝下丈のスカート|below-the-knee pleated skirt','短めのスカート|short pleated skirt']],
      ['ズボン',['黒のスラックス|black school trousers','紺のスラックス|navy school slacks','グレーのスラックス|gray school slacks','チェック柄のスラックス|plaid school slacks']],
    ],
  },
  'カジュアル|casual outfit': {
    top: [
      ['Tシャツ・カットソー',['白の無地Tシャツ|plain white T-shirt','黒の無地Tシャツ|plain black T-shirt','プリントTシャツ|graphic print T-shirt','ボーダーのカットソー|striped long-sleeve top','タンクトップ|tank top','クロップド丈トップス|cropped top']],
      ['シャツ・ブラウス',['白シャツ|white button-up shirt','デニムシャツ|denim shirt','チェックのネルシャツ|plaid flannel shirt','オーバーサイズシャツ|oversized button-up shirt','フリルのブラウス|frilled blouse']],
      ['ニット・スウェット',['ケーブルニット|cable-knit sweater','タートルネック|turtleneck sweater','カーディガン|cardigan over a T-shirt','スウェット|crewneck sweatshirt','パーカー|pullover hoodie']],
      ['アウター',['デニムジャケット|denim jacket over a T-shirt','ライダースジャケット|leather biker jacket over a T-shirt','MA-1|MA-1 bomber jacket over a T-shirt','トレンチコート|trench coat','ダッフルコート|duffle coat','ダウンジャケット|puffer down jacket','マウンテンパーカー|mountain parka']],
    ],
    bottom: [
      ['パンツ',['ブルーデニム|blue jeans','黒のスキニーパンツ|black skinny jeans','ワイドデニム|wide-leg jeans','チノパン|chino pants','カーゴパンツ|cargo pants','スウェットパンツ|sweatpants','ワイドスラックス|wide-leg slacks','ショートパンツ|shorts','デニムショーツ|denim shorts']],
      ['スカート',['デニムスカート|denim skirt','プリーツのミディスカート|pleated midi skirt','フレアスカート|flared skirt','タイトスカート|fitted pencil skirt','ミニスカート|mini skirt','ロングスカート|long maxi skirt']],
    ],
  },
};
// 水着（年齢を問わず選べるのは「体を覆うタイプ」だけ。それ以外は18歳以上のときに表示）
const swimwear = '水着|swimwear';
const swimCovered = ['体を覆うタイプ',['長袖ラッシュガード＋膝丈サーフパンツ|long-sleeve rash guard with knee-length board shorts','長袖ラッシュガード＋レギンス|long-sleeve rash guard with full-length swim leggings','ウェットスーツ（長袖・長ズボン）|full-length wetsuit','Tシャツ＋ハーフパンツ（水遊び用）|loose T-shirt and knee-length shorts for water play','前を閉じたパーカー＋サーフパンツ|zipped-up beach hoodie with knee-length board shorts']];
wardrobeStyles[swimwear] = [
  ['ワンピース型',['ワンピース水着|classic one-piece swimsuit','スカート付きワンピース水着|skirted one-piece swimsuit','ハイネックのワンピース水着|high-neck one-piece swimsuit','レトロ風ワンピース水着|1950s retro-style one-piece swimsuit']],
  ['セパレート型',['タンキニ|tankini swimsuit','ビキニ|bikini','フリルのビキニ|ruffled bikini','ハイウエストビキニ|high-waisted retro bikini','ビキニ＋パレオ|bikini with a sarong wrap','ビキニ＋ショートパンツ|bikini top with denim shorts']],
  ['メンズ',['サーフパンツ（膝丈）|knee-length board shorts','ショート丈の水着|short swim trunks','サーフパンツ＋前開きシャツ|board shorts with an open short-sleeve shirt']],
  ['競技・フィットネス',['競泳用ワンピース|competitive racing one-piece swimsuit','競泳用スパッツ|competitive jammer swim shorts','フィットネス水着（半袖・膝丈）|short-sleeve knee-length fitness swimsuit']],
  swimCovered,
];
choices.swimColor = ['黒|black','白|white','紺|navy','赤|red','青|blue','水色|light blue','ターコイズ|turquoise','緑|green','黄|yellow','オレンジ|orange','ピンク|pink','紫|purple','パステルカラー|pastel colors','2色の切り替え|two-tone color blocking'];
choices.swimPattern = ['無地|solid color','ボーダー|horizontal stripes','ストライプ|vertical stripes','水玉|polka dots','ギンガムチェック|gingham check','花柄|floral print','トロピカル柄|tropical print','ヤシの葉柄|palm leaf print','マリン柄|nautical print','幾何学模様|geometric print','グラデーション|color gradient','タイダイ|tie-dye'];
const styleList = category => (wardrobeStyles[category] || []).flatMap(([,items]) => items);
const partList = (category,part) => (wardrobeParts[category]?.[part] || []).flatMap(([,items]) => items);
// Midjourneyのモデル（--v / --niji）
choices.midVersion = ['V9（最新・既定）|--v 9','V8.2|--v 8.2','V8.1|--v 8.1','V7|--v 7','V6.1|--v 6.1','niji 8（アニメ・イラスト向けの最新）|--niji 8','niji 7（アニメ・イラスト向け）|--niji 7','niji 6（アニメ・イラスト向け）|--niji 6'];
const schoolBag = '紺のスクールバッグかリュック（チャーム付き）|navy school bag or backpack with a small hanging charm';
// カオスな体形（イラストのみ）：わざと崩した比率と、それをおしゃれに見せる仕上げ方。3つめは日本語プロンプト用の説明
choiceGroups.chaosBody = [
  ['脚・腕',[
    'ガニ股×極細脚|bow-legged stance with knees pointing outward, extremely thin noodle-like legs, a narrow tube-shaped torso and comically oversized shoes|膝が外に開いたガニ股で、麺のように極端に細い脚。胴は細長い筒形で、靴だけが不釣り合いに大きい',
    '竹馬みたいな超ロング脚|absurdly long stilt-like legs taking up most of the height, with a tiny torso on top|身長の大半を占める竹馬のように長い脚と、その上に乗った小さな胴',
    'ゴムホース手足|boneless rubber-hose arms and legs that bend in smooth curves without elbows or knees|関節がなく、ゴムホースのようになめらかに曲がる手足',
    '床に届きそうな長い腕|overlong dangling arms with hands nearly touching the floor|手が床に届きそうなほど長く垂れた腕',
    '内股×大きな足|knock-kneed pigeon-toed stance with skinny legs and huge feet|膝がくっつく内股で、細い脚に大きすぎる足',
    '細い体に巨大な手|spindly body with gigantic expressive hands|ひょろりと細い体に、表情豊かな巨大な手']],
  ['胴体・頭',[
    '逆三角マッチョ×極細脚|enormous inverted-triangle torso and shoulders balanced on tiny toothpick legs|巨大な逆三角形の上半身を、つまようじのような細い脚で支える体形',
    '風船ボディ×細い手足|balloon-round body with stick-thin arms and legs|風船のように丸い胴体に、棒のように細い手足',
    '洋なし体形|exaggerated pear-shaped body, narrow sloping shoulders flowing into a very wide base|細いなで肩から大きく広がる下半身へ流れる、誇張した洋なし形の体',
    'ひょろ長い首×なで肩|very long, slender swan-like neck and steeply sloping shoulders|白鳥のように細長い首と、急な傾斜のなで肩',
    '豆つぶ頭×大きな体|tiny pea-sized head on a massive, towering body|豆粒のように小さい頭と、そびえるほど大きな体',
    '大頭×針金ボディ|oversized head on a wire-thin body|針金のように細い体に、大きすぎる頭']],
  ['全体のかたち',[
    'くねくねS字|whole body flowing in an exaggerated, wobbly S-curve|全身が大げさなS字にくねった体形',
    'カクカク幾何学|body built from sharp mismatched triangles, rectangles and circles|大きさのそろわない三角・四角・丸を組み合わせた、角ばった体',
    '左右ちぐはぐ|deliberately mismatched asymmetrical proportions, one shoulder high, limbs of different thickness|片方の肩が高く、手足の太さも左右で違う、わざとちぐはぐにした体形',
    'おまかせカオス|wildly unconventional, unpredictable body proportions with a memorable silhouette|常識外れで予測できない比率の、一度見たら忘れないシルエット']],
];
for (const key of ['wear','chaosBody']) choices[key] = choiceGroups[key].flatMap(([,items]) => items);
choices.chaosLevel = ['ほどよく|gently exaggerated','しっかり|strongly exaggerated','振り切る|pushed to an absurd extreme'];
choices.chaosTouch = [
  'レトロな海外カートゥーン|1930s newspaper comic-strip charm, springy ink lines and a limited vintage palette',
  'モード誌のファッション画|high-fashion editorial illustration, elegant elongated gesture and sparse, confident lines',
  'フランスのコミック風|French bande dessinée flair, expressive pen line and sophisticated muted colors',
  'ミッドセンチュリー風|mid-century modern graphic style, flat shapes and offbeat color harmony',
  '脱力系のゆる線|loose, wobbly deadpan line with generous white space',
  'インディーズ雑誌（ZINE）風|indie zine aesthetic, raw quirky drawing with bold spot colors',
];
// 顔パーツのうち同時に選べない組み合わせ（同じ行の中ではどれか1つ。書いていないものは重ねて選べる）
const faceTraitExclusive = {
  common: [['左側だけに特徴','右側だけに特徴','左右で少し異なる']],
  '輪郭|face shape': [['卵型','丸顔','面長'],['卵型','丸顔','ベース型（エラ張り）','逆三角形']],
  '額|forehead': [['広い','狭い']],
  '頬骨|cheekbones': [['高い','目立たない']],
  '顎|jawline': [['尖った','丸い','角ばった']],
  '眉|eyebrows': [['太い','細い'],['平行眉','アーチ眉'],['平行眉','下がり眉','上がり眉']],
  '目|eyes': [['大きい','細い'],['つり目','たれ目'],['細い','丸い','アーモンド形']],
  'まぶた|eyelids': [['一重','奥二重','二重'],['蒙古襞あり','蒙古襞なし']],
  '鼻|nose': [['高い','低い'],['鷲鼻','団子鼻'],['団子鼻','細い']],
  '小鼻|nostrils': [['小さい','張っている']],
  '口角|corners of the mouth': [['上がっている','下がっている']],
  '唇|lips': [['厚い','薄い'],['薄い','上唇がふっくら'],['小さい口','大きい口']],
  '耳|ears': [['大きい','小さい']],
  lashes: [['自然','目立つ（濃い・マスカラ）','つけまつげ','少ない・薄い'],['長い','つけまつげ'],['長い','少ない・薄い']],
};
// 用途「キャラクター設定シート」で使わない項目。画面ではグレー表示にし、プロンプトにも入れない
// （正面・側面・背面を同じ条件で並べるシートと、特定の視点・視線・背景の指定が矛盾するため）
const sheetLocked = new Set(['framing','placement','subjectScale','negativeSpace','cameraDirection','cameraTilt','cameraAngle','cameraLens','blur','focus',
  'gaze','gesture','scene','timeOfDay','weather','sceneSeason','sceneDensity','setting']);
// 項目は使えるが、一部の選択肢だけ矛盾するもの
const sheetMoods = ['曇り空の拡散光','蛍光灯','ソフトボックス','リングライト','ハイキー','順光'];
const sheetBlocked = {
  ratio: label => label.startsWith('縦'),
  mood: label => !sheetMoods.some(name => label.startsWith(name)),
  expression: label => ['きょとん','イィ～ダ！'].includes(label),
  finishEffect: label => label === 'ローキー',
  photoStyle: label => ['スナップ','ブロマイド','ドキュメンタリー風','シルエット','シュルレアリスム','コラージュ風','グリッチアート風'].includes(label),
  artStyle: label => ['ブロマイド','シルエット','しかけ絵本風','アイソメトリック風','キュビズム風','シュルレアリスム','抽象表現主義','コラージュ風','グリッチアート風'].includes(label),
};
// 設定シートで、選んでいるスタイルが使えないときの標準スタイル
const sheetStyle = {photoStyle:'スタジオ撮影の写真|clean, evenly lit studio photograph',artStyle:'すっきりしたキャラクターイラスト|clean character design illustration'};
// 用途「証明写真」の写真の背景（先頭が初期値）
choices.idScene = [
  '青1色|flat solid blue backdrop, one uniform color|青1色（グラデーション・影・模様なし）',
  '水色1色|flat solid light-blue backdrop, one uniform color|水色1色（グラデーション・影・模様なし）',
  '白1色|flat solid white backdrop, one uniform color|白1色（グラデーション・影・模様なし）',
  'グレー1色|flat solid light-gray backdrop, one uniform color|グレー1色（グラデーション・影・模様なし）',
];
// 用途「証明写真」で使わない項目（肩から下・背景・カメラ・光・演出など）
const idLocked = new Set(['colorTone','height','photoBody','artBody','chaosBody','chaosLevel','chaosTouch','wardrobeBottom','schoolBag',
  'placement','subjectScale','negativeSpace','cameraDirection','cameraTilt','cameraAngle','cameraLens','blur','focus','mood','finishEffect','finishStrength','inkOne','inkTwo',
  'scene','timeOfDay','weather','sceneSeason','sceneDensity','setting','gaze','gesture','grime','expressionNote','ratio']);
const idBlocked = {
  framing: label => !['胸上','肩上'].includes(label),
  expression: label => !['控えめな微笑み','優しいほほえみ','無表情','真剣','穏やか','クール・すまし顔'].includes(label),
  wardrobe: label => label === '水着',
  photoStyle: sheetBlocked.photoStyle,
  artStyle: sheetBlocked.artStyle,
};
const idStandard = {
  framing:choices.framing.find(item => item.startsWith('肩上|')),
  expression:'素の表情|natural, unposed neutral expression with the mouth closed|作らない素の表情で、口は自然に閉じる',
  makeup:choices.makeup[0],
  photoStyle:'証明写真|plain, evenly lit photorealistic identification photograph|実写の証明写真',
  artStyle:sheetStyle.artStyle,
};
// 用途ごとの決まり。locked：使わない項目／blocked：使わない選択肢／standard：指定なしのときに入る内容／scene：専用の背景欄／slots：使わないアイテム
const purposeRules = {
  sheet:{label:'キャラクター設定シート',locked:sheetLocked,blocked:sheetBlocked,standard:sheetStyle,standardLabel:'シート標準',scene:'sheetScene',slots:[]},
  idphoto:{label:'証明写真',locked:idLocked,blocked:idBlocked,standard:idStandard,standardLabel:'証明写真の標準',scene:'idScene',slots:['ボトムス','靴','バッグ','帽子']},
};
