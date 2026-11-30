const choices = {
  purpose: ['ブロマイド|vertical portrait, relaxed pose, balanced breathing room', 'キャラクター設定シート|character reference sheet, full-body front side and back views, face close-up, identical outfit in each view, plain background', 'アイコン|square face-centered avatar, readable expression, safe margins for a circular crop'],
  age: ['子ども|child','10代|teenager','20代|adult in their twenties','30代|adult in their thirties','40代|adult in their forties','50代|adult in their fifties','60代以上|older adult'],
  gender: ['女性的|feminine presentation','男性的|masculine presentation','中性的|androgynous presentation'],
  photoStyle: ['スナップ|candid photograph','ポートレート|portrait photograph','ドキュメンタリー風|documentary photograph','フィルム写真風|analog film photograph'],
  artStyle: ['手描きアニメ|hand-drawn anime illustration','セル画風|traditional cel illustration','漫画|manga illustration','半写実|semi-realistic illustration','水彩|watercolor illustration','厚塗り|painterly illustration'],
  photoBody: ['自然な比率|natural body proportions','モデル体型|long-legged fashion model proportions','小柄|petite build','筋肉質|muscular build','ふくよか|full build'],
  build: ['スリム|slim build','標準|medium build','肥満（大きめの体格）|large-bodied with a high body-fat build'],
  artBody: ['写実寄り・8頭身|realistic eight-head proportions','漫画体型・6頭身|stylized six-head manga proportions','デフォルメ・4頭身|stylized four-head proportions','SD・2頭身|two-head-tall chibi proportions'],
  wardrobe: ['学生の制服|school uniform','カジュアル|casual outfit','ビジネス|business attire','フォーマル|formal attire','スポーツ|sportswear','作業着|workwear','自由入力|custom attire'],
  season: ['春|spring clothes','夏|summer clothes','秋|autumn clothes','冬|winter clothes'],
  framing: ['全身|full-body framing','膝上|knees-up framing','腰上|waist-up framing','胸上|bust portrait','肩上|head-and-shoulders framing','顔アップ|face close-up','ドアップ|extreme facial close-up with the face filling the frame'],
  lineWidth: ['極細線|hairline-thin contours','細線|fine contours','中太線|medium-weight contours','太線|bold, thick contours','輪郭は太く、細部は細く|bold outer contours and fine interior lines'],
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
  bangs: ['前髪なし|no bangs','ぱっつん|straight blunt bangs','シースルーバング|wispy see-through bangs','斜め流し|side-swept bangs','カーテンバング|curtain bangs'],
  gaze: ['カメラ・鑑賞者を見る|looking directly at the viewer','画面左を見る|looking toward the left side of the image','画面右を見る|looking toward the right side of the image','上を見る|looking upward','伏し目|eyes cast downward','遠くを見る|gazing into the distance','目を閉じる|eyes closed'],
  expression: ['無表情|neutral expression','控えめな微笑み|subtle closed-mouth smile','歯を見せて笑う|open smile showing teeth','大笑い|laughing openly','照れ笑い|bashful smile','真剣|serious expression','困惑|puzzled expression','驚き|surprised expression','悲しげ|sad expression','不機嫌|slightly annoyed expression','怒り|angry expression'],
  blur: ['なし|crisp image without blur','弱い背景ぼけ|subtle background blur, face in sharp focus','強い背景ぼけ|strong background blur, face in sharp focus','前景ぼけ|soft foreground blur, subject in focus','動きぶれ|localized motion blur'],
  grime: ['清潔|clean and well kept','軽い着用感|slight signs of wear','汗|sweat','ほこり|dust','泥汚れ|mud stains','強い汚れ|heavy grime'],
  skin: ['自然な質感|natural skin texture','毛穴|subtle visible pores','乾燥|dry skin texture','赤み|mild redness','日焼け|sun-tanned skin','そばかす|freckles','古い傷跡|faint healed scars','擦り傷|minor abrasions'],
  lenses: ['なし|natural eye color','ブラウン|brown contact lenses','グレー|gray contact lenses','ブルー|blue contact lenses','グリーン|green contact lenses','左右で異なる色|different-colored contact lenses in each eye'],
  lensEdge: ['細いフチ|subtle limbal ring','太いフチ|prominent limbal ring','フチなし|no visible limbal ring'],
  dye: ['自然な髪色|natural undyed hair','おしゃれ染め|dyed hair','ブリーチ|bleached hair','根元が伸びたブリーチ|bleached hair with grown-out roots','色落ち|faded hair dye','インナーカラー|contrasting inner hair color'],
  damage: ['控えめ|subtle','中程度|moderate','目立つ|pronounced'],
  face: ['輪郭|face shape','額|forehead','頬骨|cheekbones','顎|jawline','眉|eyebrows','目|eyes','まぶた|eyelids','鼻|nose','小鼻|nostrils','口角|corners of the mouth','唇|lips','耳|ears'],
  faceTrait: ['左側だけに特徴|a distinctive feature on the left side','右側だけに特徴|a distinctive feature on the right side','左右で少し異なる|slight natural asymmetry','丸みがある|rounded','細い|slender','幅広|wide','小さい|small'],
  garment: ['トップス|top','羽織り|outerwear','ボトムス|bottoms','靴|shoes','バッグ|bag','小物|accessory','帽子|hat','眼鏡|eyeglasses','ピアス|earrings'],
  material: ['綿|cotton','麻|linen','ウール|wool','ウール混|wool blend','デニム|denim','レザー|leather','シルク|silk','ナイロン|nylon','ポリエステル|polyester'],
  fit: ['ジャストサイズ|regular fit','ゆったり|relaxed fit','細身|slim fit','オーバーサイズ|oversized'],
  wear: ['新品に近い|like new','洗い込んだ|well washed','折りじわ|natural creases','色あせ|fading','ほつれ|fraying'],
  color: ['黒|black','白|white','紺|navy','グレー|gray','茶|brown','赤|red','青|blue','緑|green','ベージュ|beige','ピンク|pink','金|blonde','銀|silver'],
  pattern: ['無地|solid color','ストライプ|striped','チェック|checked','花柄|floral'],
  uniform: ['ブレザー|blazer school uniform','セーラー服|sailor-style school uniform','学ラン|stand-collar school uniform','夏の半袖制服|short-sleeve summer school uniform'],
  mood: ['柔らかな窓光|soft window light','曇り空の拡散光|overcast diffuse light','夕方の逆光|late-afternoon backlight','蛍光灯|fluorescent indoor light'],
  gesture: ['振り向く途中|caught mid-turn','視線だけ先に向ける|eyes shift before the head turns','口を開きかける|lips just parting to speak','一息ついて目を伏せる|gaze lowered while pausing for a breath'],
  ratio: ['縦 9:16|9:16','縦 2:3|2:3','横 3:2|3:2','正方形 1:1|1:1','横長 16:9|16:9'],
  resolution: ['4K|4K','8K|8K'],
  finishEffect: ['スーパークリア|ultra-clear rendering, crisp edges and finely resolved detail','4色版ズレ|four-color CMYK print with visibly offset ink plates','ダブルトーン|two-ink duotone treatment with one ink for shadows and the other for highlights','ローキー|low-key lighting with deep shadows and restrained highlights','ハイコントラスト（硬調）モノクロ|hard-contrast black-and-white rendering with deep blacks and bright whites','リソグラフ|risograph print with grainy ink and subtle registration drift','活版印刷|letterpress print with lightly debossed ink on textured paper','シルクスクリーン|screen print with flat layers of opaque spot-color ink','粗いハーフトーン|coarse halftone shading with large visible dots','ドット|regular visible dot pattern','アメリカンコミック風|American comic-book finish with bold ink contours, flat spot colors and Ben-Day dots'],
};

choices.expression.push(
  '涙をながす|tears running down the cheeks',
  'うるうる|watery eyes with tears welling at the lower eyelids',
  'ふくれっ面|pouting with puffed cheeks',
  'ウインク|winking with one eye closed and the other open',
  '変顔|making a silly exaggerated face',
  'おどける|playfully clowning with a mischievous grin',
  'イィ～ダ！|playful teasing face, pulling down one lower eyelid with a finger and sticking out the tongue'
);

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
  'ピアス|earrings': ['小さなスタッド|small stud earrings','フープ|hoop earrings','揺れるドロップ|dangling drop earrings','両耳に複数|multiple piercings in both ears','片耳だけ|a piercing in one ear only','軟骨ピアス|cartilage piercing'],
};
// Midjourneyのモデル（--v / --niji）
choices.midVersion = ['V8.2（最新・既定）|--v 8.2','V8.1|--v 8.1','V7|--v 7','V6.1|--v 6.1','niji 7（アニメ・イラスト向け）|--niji 7','niji 6（アニメ・イラスト向け）|--niji 6'];
const schoolBag = '紺のスクールバッグかリュック（チャーム付き）|navy school bag or backpack with a small hanging charm';
