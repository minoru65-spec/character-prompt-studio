const $ = id => document.getElementById(id);
const defaults = () => ({
  mode:'photo', purpose:'', age:'25', platform:'gpt', language:'ja', nationality:'JP',
  photoStyle:choices.photoStyle[0], artStyle:choices.artStyle[0],
  faces:[], items:[], overrides:{}, negativeText:{photo:'', art:''},
});
function normalize(value) {
  if (!value || typeof value !== 'object' || !['photo','art'].includes(value.mode)) return defaults();
  const result = defaults();
  for (const [key, item] of Object.entries(value)) {
    if (!Object.hasOwn(result, key) && !fields.has(key)) continue;
    if (typeof item === 'string' || typeof item === 'boolean') result[key] = item;
  }
  // 旧「用途：ブロマイド」はスタイルへ移動したため、用途は指定なしに読み替える
  if (typeof result.purpose === 'string' && result.purpose.startsWith('ブロマイド|')) result.purpose = '';
  // バージョンの表示名は更新されるため、保存済みの設定は --v / --niji の番号で照合する
  if (result.midVersion) result.midVersion = choices.midVersion.find(option => option.split('|')[1] === String(result.midVersion).split('|')[1]) || '';
  // 涙袋「あり」は、クマに見えにくい英語表現へ差し替えた
  if (String(result.eyeBags || '').startsWith('あり|')) result.eyeBags = choices.eyeBags[0];
  for (const [key, keys] of [['faces',['part','trait','text','pin']],['items',['slot','variant','name','color','material','pattern','fit','wear']]]) {
    result[key] = Array.isArray(value[key]) ? value[key].filter(row => row && typeof row === 'object').slice(0,100).map(row =>
      Object.fromEntries(keys.filter(k => typeof row[k] === 'string' || typeof row[k] === 'boolean').map(k => [k,row[k]]))) : [];
  }
  result.overrides = Object.fromEntries(Object.entries(value.overrides || {}).filter(([k,v]) => /^[a-zA-Z]+:[a-zA-Z]+$/.test(k) && typeof v === 'boolean'));
  for (const mode of ['photo','art']) {
    if (typeof value.negativeText?.[mode] === 'string') result.negativeText[mode] = value.negativeText[mode];
  }
  return result;
}
const fields = new Set('mode purpose age platform language gender nationality includeNationality occupation profileNote photoStyle artStyle photoBody artBody wardrobe uniform season wardrobeNote framing blur grime skin skinArea damage lenses lensEdge lensNote dye hairColor hairNote artSkin setting gesture mood shotNote ratio resolution'.split(' '));
for (const key of ['hairstyle','bangs','build','gaze','expression','cameraAngle','cameraLens','cameraDirection','cameraTilt','finishStrength','focus']) fields.add(key);
for (const key of ['lineWidth','linePressure','placement','subjectScale','negativeSpace']) fields.add(key);
for (const key of ['height','swimColor','swimPattern']) fields.add(key);
for (const key of ['eyeBagSize','eyeBagShade','wardrobeWear','chaosBody','chaosLevel','chaosTouch']) fields.add(key);
fields.add('hairState');
fields.add('deform');
fields.add('colorTone');
fields.add('sheetScene');
fields.add('idScene');
for (const key of ['turnaround','turnModel','turnSize']) fields.add(key);
for (const key of ['scene','timeOfDay','weather','sceneSeason','sceneDensity','expressionIntensity','expressionNote']) fields.add(key);
for (const key of ['irisSize','irisColor','irisShine','lashes','eyeBags','makeup']) fields.add(key);
const midNumbers = [
  ['stylize','作風の強さ',1000,100],
  ['chaos','構図や案のばらつき',100,0],
  ['weird','意外性',3000,0],
  ['seed','シード',4294967295,0],
];
for (const key of ['schoolPreset','schoolBag','finishEffect','inkOne','inkTwo','midEnabled','midAspect','midNo','midRaw','midVersion','wardrobeStyle','wardrobeTop','wardrobeBottom']) fields.add(key);
for (const [flag] of midNumbers) {
  fields.add(`mid-${flag}`);
  fields.add(`value-${flag}`);
}
const cameraOptions = key => choices[key].map(([label], index) => [String(index + 1), label]);
let state = defaults();
let isEdited = false;
let editBase = '';

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function hint(control, text) {
  control.parentElement.append(node('small', text, 'hint'));
  return control;
}
function fixedOptions(values) {
  return values.map(value => [value, value.split('|')[0]]);
}
const countries = new Intl.DisplayNames(['ja'], {type:'region',fallback:'none'});
const countryEnglish = new Intl.DisplayNames(['en'], {type:'region',fallback:'none'});
const countryCodes = 'JP KR CN TW HK MO MN VN TH ID MY SG PH KH LA MM BN TL IN PK BD NP BT LK MV AF IR IQ IL PS JO LB SY SA AE QA OM KW BH YE TR AM AZ GE KZ KG TJ TM UZ AU NZ FJ PG WS TO TV NR KI MH FM PW SB VU US CA MX GT BZ SV HN NI CR PA CU DO HT JM BS BB TT AG DM GD KN LC VC AR BR CL PE BO PY UY CO VE EC GY SR IS NO SE FI DK GB IE FR DE ES PT IT NL BE LU CH AT LI MC AD SM VA MT GR CY PL CZ SK HU RO BG HR SI RS BA ME MK AL XK EE LV LT UA MD BY RU MA DZ TN LY EG SD SS ET ER DJ SO KE UG TZ RW BI CD CG GA GQ CM CF TD NG NE BJ TG GH CI BF ML SN GM GN GW SL LR MR CV ST AO ZM ZW MW MZ NA BW ZA LS SZ MG MU SC KM'.split(' ');
const countryList = countryCodes.map(code => [code, countries.of(code) || code]).sort((a,b) => (b[0] === 'JP') - (a[0] === 'JP') || a[1].localeCompare(b[1],'ja'));
const nationalityNames = (s,en) => (s.nationality || '').split(',').filter(code => countryCodes.includes(code)).map(code => en ? countryEnglish.of(code) : countries.of(code));

function field(parent, target, key, label, options, config = {}) {
  const wrapper = node('label', label, config.check ? 'check wide' : config.wide ? 'wide' : '');
  const control = node(options ? 'select' : 'input');
  if (options) {
    for (const [value, name] of (config.required ? options : [['','指定なし'],...options])) {
      control.add(new Option(name,value));
    }
    if (config.multiple) {
      control.multiple = true;
      control.size = 4;
      for (const option of control.options) option.selected = (target[key] || '').split(',').includes(option.value);
    } else control.value = target[key] || '';
  } else if (config.check) {
    control.type = 'checkbox';
    control.checked = !!target[key];
    wrapper.prepend(control);
  } else {
    control.value = target[key] || '';
    control.placeholder = config.placeholder || '';
    control.maxLength = 500;
    if (config.max !== undefined) {
      control.type = 'number';
      control.min = '0';
      control.max = config.max;
      control.step = '1';
    }
  }
  if (!config.check) wrapper.append(control);
  control.disabled = !!config.disabled;
  if (target === state) lockForPurpose(control,key);
  parent.append(wrapper);
  control.addEventListener(options || config.check ? 'change' : 'input', () => {
    target[key] = config.check ? control.checked : config.multiple
      ? [...control.selectedOptions].map(option => option.value).join(',')
      : control.value;
    if (config.refresh) render();
    else if (config.negatives) renderNegatives();
    update();
  });
  return control;
}
function groupOptions(control,groups,required) {
  const current = control.value;
  control.replaceChildren(...(required ? [] : [new Option('指定なし','')]), ...groups.map(([name,items]) => {
    const group = document.createElement('optgroup');
    group.label = name;
    group.append(...items.map(item => new Option(item.split('|')[0], item)));
    return group;
  }));
  control.value = current;
  return control;
}
function select(parent,key,label,optionKey=key,config={}) {
  const control = field(parent,state,key,label,fixedOptions(choices[optionKey]),config);
  if (choiceGroups[optionKey]) {
    groupOptions(control,choiceGroups[optionKey],config.required);
    lockForPurpose(control,key);
  }
  return control;
}
// 用途（キャラクター設定シート・証明写真）と矛盾する項目・選択肢をグレーにする。元の設定は state に残し、用途を戻すと復帰する
const purposeRule = s => purposeRules[purposeKey(s)];
const ruleBlocks = (rule,key,item) => !!item && !!rule?.blocked[key]?.(String(item).split('|')[0]);
const slotBlocked = (s,slot) => !!slot && !!purposeRule(s)?.slots.includes(slot.split('|')[0]);
function lockForPurpose(control,key) {
  const rule = purposeRule(state);
  if (!rule) return;
  if (rule.locked.has(key)) {
    control.disabled = true;
    if (control.type === 'checkbox') control.checked = false;
    else control.value = '';
  } else if (rule.blocked[key]) {
    for (const option of control.options) option.disabled = ruleBlocks(rule,key,option.value);
    if (ruleBlocks(rule,key,state[key])) control.value = '';
  }
  if (rule.standard[key] && control.options?.[0]?.value === '') control.options[0].text = `${rule.standardLabel}（${rule.standard[key].split('|')[0]}）`;
}
function purposeSafe(s) {
  const rule = purposeRule(s);
  if (!rule) return s;
  const safe = {...s,items:s.items.filter(row => !slotBlocked(s,row.slot))};
  for (const key of rule.locked) safe[key] = '';
  for (const key of Object.keys(rule.blocked)) if (ruleBlocks(rule,key,safe[key])) safe[key] = '';
  for (const [key,standard] of Object.entries(rule.standard)) safe[key] ||= standard;
  return safe;
}
const splitPicks = raw => String(raw || '').split('\n').filter(Boolean);
// 複数選べるボタン。同時に選べない組み合わせは、後から選んだほうに入れ替わる。値は改行区切りで保存する
function picks(parent,target,key,label,options,exclusive) {
  const group = node('div','','picks wide');
  group.setAttribute('role','group');
  group.setAttribute('aria-label',label);
  group.append(node('span',`${label}（複数選択可）`,'picks-label'));
  const boxes = new Map();
  for (const option of [...options,...splitPicks(target[key]).filter(item => !options.includes(item))]) {
    const name = option.split('|')[0];
    const chip = node('label','','pick');
    const box = node('input');
    box.type = 'checkbox';
    box.checked = splitPicks(target[key]).includes(option);
    chip.append(box,node('span',name));
    boxes.set(option,box);
    box.addEventListener('change',() => {
      if (box.checked) for (const set of exclusive) if (set.includes(name)) {
        for (const [other,otherBox] of boxes) if (otherBox !== box && set.includes(other.split('|')[0])) otherBox.checked = false;
      }
      target[key] = [...boxes].filter(([,item]) => item.checked).map(([item]) => item).join('\n');
      update();
    });
    group.append(chip);
  }
  group.append(node('small','両立しない組み合わせは、後から選んだほうに入れ替わる。','hint'));
  parent.append(group);
}
function input(parent,key,label,placeholder='') {
  return field(parent,state,key,label,null,{placeholder});
}
function listRows(id, rows, draw) {
  const group = $(id);
  group.replaceChildren();
  for (const [index,row] of rows.entries()) {
    const card = node('div','','repeat');
    const grid = node('div','','grid');
    card.append(grid);
    draw(grid,row);
    const remove = node('button','削除');
    remove.type = 'button';
    remove.setAttribute('aria-label',`${index + 1}件目を削除`);
    remove.onclick = () => { rows.splice(index,1); renderRows(); update(); };
    card.append(remove);
    group.append(card);
  }
}
// 顔のパーツ：部位ごとに同列の折りたたみ項目。開閉状態は再描画しても保つ。
const hasEyeBags = s => s.eyeBags === choices.eyeBags[0];
const openParts = new Set();
const shown = (...values) => values.filter(Boolean).map(v => String(v).split('|')[0]).join('・');
function partBox(parent,key,label,summary,draw) {
  const box = document.createElement('details');
  box.className = 'part';
  box.open = openParts.has(key);
  box.ontoggle = () => { if (box.open) openParts.add(key); else openParts.delete(key); };
  const head = node('summary',label);
  const note = node('small',summary());
  head.append(note);
  const grid = node('div','','grid');
  box.append(head,grid);
  draw(grid);
  for (const type of ['change','input']) box.addEventListener(type,() => { note.textContent = summary(); });
  parent.append(box);
}
function renderFaces() {
  const group = $('faces');
  group.replaceChildren();
  const partRow = part => {
    let row = state.faces.find(item => item.part === part);
    if (!row) { row = {part}; state.faces.push(row); }
    return row;
  };
  const standard = part => {
    const row = partRow(part);
    partBox(group,part,part.split('|')[0],() => shown(...splitPicks(row.trait),row.text,row.pin && '優先'),grid => {
      picks(grid,row,'trait','特徴候補',[...(faceTraits[part] || []),...faceTraitCommon],[...faceTraitExclusive.common,...(faceTraitExclusive[part] || [])]);
      field(grid,row,'text','具体的な特徴',null,{placeholder:'例：左眉尻に小さな切れ目'});
      field(grid,row,'pin','人物の特徴として優先する',null,{check:true});
    });
  };
  const eyeIndex = choices.face.findIndex(part => part.startsWith('まぶた|')) + 1;
  for (const part of choices.face.slice(0,eyeIndex)) standard(part);
  partBox(group,'iris','瞳',() => shown(state.irisSize,state.irisColor,state.irisShine,state.lenses && state.lenses !== choices.lenses[0] && 'カラコン'),grid => {
    select(grid,'irisSize','大きさ');
    select(grid,'irisColor','色（裸眼）','irisColor',{negatives:true});
    select(grid,'irisShine','ハイライト');
    select(grid,'lenses','カラコン','lenses',{negatives:true});
    select(grid,'lensEdge','カラコンのフチ');
    input(grid,'lensNote','カラコンの左右の色・発色');
  });
  partBox(group,'lashes','まつげ',() => shown(...splitPicks(state.lashes)),grid => picks(grid,state,'lashes','まつげ',choices.lashes,faceTraitExclusive.lashes));
  partBox(group,'eyeBags','涙袋',() => shown(state.eyeBags,hasEyeBags(state) && state.eyeBagSize,hasEyeBags(state) && state.eyeBagShade),grid => {
    select(grid,'eyeBags','涙袋','eyeBags',{refresh:true});
    if (!hasEyeBags(state)) return;
    select(grid,'eyeBagSize','ふくらみの大きさ');
    hint(field(grid,state,'eyeBagShade','影・色',[['','おまかせ（影なし）'],...fixedOptions(choices.eyeBagShade)],{required:true}),
      'クマに見えるときは「影なし」のまま、大きさを「ほんのり」か「控えめ」に。「うっすら影をつける」はクマに見えやすい。');
  });
  for (const part of choices.face.slice(eyeIndex)) standard(part);
  partBox(group,'makeup','化粧',() => shown(state.makeup),grid => {
    hint(select(grid,'makeup','化粧'),'英語で出力するときは、ヤマンバ・宝塚風などの名前に加えてメイクの特徴も具体的に書き添える。');
  });
}
function renderRows() {
  listRows('items',state.items,(grid,row) => {
    const slot = field(grid,row,'slot','アイテムの種類',fixedOptions(choices.garment),{refresh:true});
    for (const option of slot.options) option.disabled = slotBlocked(state,option.value);
    if (slotBlocked(state,row.slot)) {
      hint(slot,`「${purposeRule(state).label}」には写らないため、このアイテムは使わない。用途を変えると、元の設定に戻る。`);
      return;
    }
    if (itemVariants[row.slot]) field(grid,row,'variant','種類',fixedOptions(itemVariants[row.slot]));
    field(grid,row,'name','アイテム名',null,{placeholder:'例：ローファー / loafers'});
    for (const [key,label] of [['color','色'],['material','素材'],['pattern','柄'],['fit','サイズ感']]) {
      field(grid,row,key,label,fixedOptions(choices[key]));
    }
    groupOptions(field(grid,row,'wear','状態（新品・ビンテージなど）',fixedOptions(choices.wear)),choiceGroups.wear);
  });
}
function purposeKey(s) {
  if (s.purpose === choices.purpose[0]) return 'sheet';
  if (s.purpose === choices.purpose[1]) return 'icon';
  return usagePresets.find(preset => preset.option === s.purpose)?.key || 'portrait';
}
// 設定シートと証明写真の背景は専用の選択肢だけ。通常の背景設定は残したまま使わず、用途を戻すと復帰する
const purposeSceneOf = s => {
  const key = purposeRule(s).scene;
  return choices[key].includes(s[key]) ? s[key] : choices[key][0];
};
// 360°ターンアラウンド動画：設定シートを選び「使用する」にしたときだけ有効
const turnOn = s => purposeKey(s) === 'sheet' && s.turnaround === 'on';
const turnModelOf = s => Object.hasOwn(turnModels,s.turnModel) ? s.turnModel : Object.keys(turnModels)[0];
const turnSizeOf = s => {
  const {sizes} = turnModels[turnModelOf(s)];
  return sizes.includes(s.turnSize) ? s.turnSize : sizes.at(-1);
};
// 身長（cm）：空欄なら出力しない
const heightRange = [30,300];
const heightOf = s => {
  const cm = Number(s.height);
  return /^\d+$/.test(s.height || '') && cm >= heightRange[0] && cm <= heightRange[1] ? cm : 0;
};
function heightText(cm,en) {
  if (!en) return `身長${cm}cm`;
  const inches = Math.round(cm / 2.54);
  return `${cm} cm tall (${Math.floor(inches / 12)}'${inches % 12}\")`;
}
// 年齢（数字）：未記入や範囲外は null。以前の履歴の「年齢帯」はそのままの言葉で出力する
const ageMax = 120;
const ageOf = s => /^\d+$/.test(s.age || '') && Number(s.age) <= ageMax ? Number(s.age) : null;
const ageBandOf = s => choices.age.includes(s.age) ? s.age : '';
const ageText = (age,en) => en ? (age ? `${age} years old` : 'baby under one year old') : `${age}歳`;
const adultAge = 18;
// 18歳以上（旧データは20代以上）で、職業・補足にも未成年を示す言葉がないときだけ成人として扱う
const minorWords = /小学生|中学生|高校生|女子高|男子高|園児|幼児|児童|未成年|少女|少年|子供|子ども|(?<![a-z])(?:JK|JC|JS|DK)(?![a-z])|(?<!\d)(?:\d|1[0-7])\s*(?:歳|才|years?[ -]old|yo\b)|\b(?:child|kid|teen(?:ager|age)?|minor|underage|school ?(?:girl|boy)|(?:middle|high) school (?:student|girl|boy))\b/i;
const isAdult = s => (ageOf(s) === null ? choices.age.indexOf(s.age) >= 2 : ageOf(s) >= adultAge) && !minorWords.test(`${s.occupation || ''} ${s.profileNote || ''}`.normalize('NFKC'));
const swimWords = /水着|ビキニ|スイムウェア|レオタード|swim|bikini|leotard/i;
// 成人と確認できない人物の水着：体を覆う種類に限り、体つきの指定や衣装の自由入力は出力しない
const swimLimited = s => !isAdult(s) && (s.wardrobe === swimwear || swimWords.test([s.wardrobeNote,...s.items.map(row => row.name)].join(' ')));
const swimGroups = s => isAdult(s) ? wardrobeStyles[swimwear] : [swimCovered];
const swimStyleOf = s => swimGroups(s).some(([,items]) => items.includes(s.wardrobeStyle)) ? s.wardrobeStyle : isAdult(s) ? swimwear : swimCovered[1][0];
const isShaved = s => s.hairstyle === choices.hairstyle.at(-1);
const usagePreset = s => usagePresets.find(preset => preset.option === s.purpose);
// カラー表現：明示指定 > 用途プリセットの推奨
const colorToneOf = s => choices.colorTone.includes(s.colorTone) ? s.colorTone : usagePreset(s)?.tone || '';
// 設定シートに文字で記載するプロフィール（年齢・身長・国籍）。空欄の項目は載せない
function sheetProfile(s,en) {
  const age = ageOf(s);
  const band = ageBandOf(s).split('|');
  const height = heightOf(s);
  const nations = nationalityNames(s,en).join(en ? ', ' : '・');
  return [
    (age !== null || band[0]) && (en ? `Age: ${age ?? band[1]}` : `年齢：${age === null ? band[0] : ageText(age,false)}`),
    height && (en ? `Height: ${height} cm` : `身長：${height}cm`),
    nations && (en ? `Nationality: ${nations}` : `国籍：${nations}`),
  ].filter(Boolean);
}
function usageConflicts(s) {
  const preset = usagePreset(s);
  if (!preset) return [];
  const result = [];
  if (preset.lineArt && s.mode === 'photo') result.push(`用途「${preset.label}」は線画向けです。描画タイプは「イラスト」がおすすめです`);
  if (preset.lineArt && isLineless(s)) result.push(`用途「${preset.label}」と「輪郭線なし」が競合しています`);
  if (preset.mono && colorfulTones.includes(s.colorTone)) result.push(`用途「${preset.label}」は白黒向けですが、カラー表現「${s.colorTone.split('|')[0]}」が指定されています`);
  return result;
}
function activeRules(settings) {
  const s = purposeSafe(settings);
  const context = purposeKey(s);
  const rules = {...avoid[s.mode], ...avoid.common, ...avoid.purpose[context]};
  // カオスな体形では「自然な手足」を求めず、本数だけを守らせる
  if (chaosOn(s)) rules.anatomy = [rules.anatomy[0],'exactly two arms and two legs, the correct number of fingers'];
  return rules;
}
// 証明写真シートに印字する作成日（例：26.12.31）
const sheetDate = () => {
  const today = new Date();
  return [today.getFullYear() % 100,today.getMonth() + 1,today.getDate()].map(n => String(n).padStart(2,'0')).join('.');
};
const chaosOn = s => s.mode === 'art' && choices.chaosBody.includes(s.chaosBody);
const isLineless = s => s.mode === 'art' && s.lineWidth === choices.lineWidth.at(-1);
function conflicts(settings,key) {
  const s = purposeSafe(settings);
  const custom = s.negativeText[s.mode] || '';
  if (key === 'outline') return isLineless(s);
  if (key === 'proportions') return chaosOn(s);
  if (key === 'eyesMismatch') return s.lenses === choices.lenses.at(-1) || s.irisColor === choices.irisColor.at(-1);
  if (key === 'blurFace') return s.blur === choices.blur.at(-1) || focusAwayFromFace(s);
  if (key === 'symmetry') return s.faces.some(row => /完全に左右対称|perfect symmetry/i.test(row.text || ''));
  // 証明写真は素の表情が標準で、右端の帯に文字を入れるため、逆向きの指示を外す
  if (key === 'smile' && purposeKey(s) === 'idphoto') return true;
  if (key === 'text' && purposeKey(s) === 'idphoto') return true;
  if (key === 'text') return purposeKey(s) === 'sheet' && sheetProfile(s,false).length > 0 || /ラベル|注釈|文字入れ|caption|labels?/i.test(`${s.shotNote || ''} ${s.expressionNote || ''}`);
  if (key === 'logo') return purposeKey(s) === 'logo' || /ロゴ|logo/i.test(s.wardrobeNote || '') || s.items.some(row => /ロゴ|logo/i.test(row.name || ''));
  if (key === 'custom') return (
    (/ぼかし(?:を)?(?:禁止|なし)|no blur/i.test(custom) && Boolean(s.blur && s.blur !== choices.blur[0])) ||
    (/汚れ(?:を)?(?:禁止|なし)|no dirt/i.test(custom) && choices.grime.slice(2).includes(s.grime)) ||
    (/傷跡(?:を)?(?:禁止|なし)|no scars/i.test(custom) && choices.skin.slice(-2).includes(s.skin))
  );
  return false;
}
// デフォルメ度と、頭身・画風の組み合わせが逆向きの指示になるものを警告する。
// ピントとぼかし効果の組み合わせが逆向きの指示になるものを警告する
const focusLabel = s => choices.focus.includes(s.focus) ? s.focus.split('|')[0] : '';
const focusAwayFromFace = s => /^(手元|前景の物|背景にピント|わざとピンボケ)/.test(focusLabel(s));
function focusConflicts(s) {
  const focus = focusLabel(s);
  if (!focus) return [];
  const blur = choices.blur.indexOf(s.blur);
  const clash = `ピント「${focus.split('（')[0]}」とぼかし効果「${(s.blur || '').split('|')[0]}」が競合しています`;
  if (focus.startsWith('パンフォーカス') && [1,2,3].includes(blur)) return [clash];
  if (/^(手元|背景にピント|わざとピンボケ)/.test(focus) && [1,2].includes(blur)) return [clash];
  if (blur === 0 && /^(浅い|ソフトフォーカス|ティルトシフト|わざとピンボケ|前景の物|背景にピント|手元)/.test(focus)) return [clash];
  return [];
}
function deformConflicts(s) {
  if (s.deform === 'scribble' && s.mode !== 'art') return ['「落書き」はイラストのみです。実写ではデフォルメ度を指定しない扱いになります'];
  if (!deformLevels[s.deform] || s.mode !== 'art') return [];
  const level = {faithful:'忠実',middle:'中間',deform:'デフォルメ',scribble:'落書き'}[s.deform];
  const body = choices.artBody.indexOf(s.artBody);
  const style = s.artStyle?.split('|')[0];
  const clash = {
    faithful:{body:[2,3],style:['幼児絵']},
    middle:{body:[3],style:[]},
    deform:{body:[0,1],style:['アカデミック','半写実','水彩リアル','色鉛筆（スーパーリアル）']},
    scribble:{body:[],style:['アカデミック','半写実','厚塗り','水彩リアル','色鉛筆（スーパーリアル）']},
  }[s.deform];
  const result = [];
  if (s.deform === 'scribble' && isLineless(s)) result.push('デフォルメ度「落書き」と「輪郭線なし」が競合しています');
  if (clash.body.includes(body)) result.push(`デフォルメ度「${level}」と頭身「${s.artBody.split('|')[0]}」が競合しています`);
  if (clash.style.includes(style)) result.push(`デフォルメ度「${level}」とスタイル「${style}」が競合しています`);
  return result;
}
function chaosConflicts(s) {
  if (!chaosOn(s)) return [];
  const name = `カオスな体形「${s.chaosBody.split('|')[0]}」`;
  const style = s.artStyle?.split('|')[0];
  return [
    s.build && `${name}と体形「${s.build.split('|')[0]}」`,
    s.artBody && `${name}と頭身「${s.artBody.split('|')[0]}」`,
    s.deform === 'faithful' && `${name}とデフォルメ度「忠実」`,
    ['半写実','アカデミック','水彩リアル','色鉛筆（スーパーリアル）'].includes(style) && `${name}とスタイル「${style}」`,
    purposeKey(s) === 'medical' && `${name}と用途「医療・科学イラスト」`,
  ].filter(Boolean).map(text => `${text}が競合しています`);
}
function renderNegatives() {
  const group = $('negative');
  group.replaceChildren();
  for (const [key,[label]] of Object.entries(activeRules(state))) {
    const option = `${state.mode}:${key}`;
    const checked = state.overrides[option] ?? !conflicts(state,key);
    const row = node('label','','check');
    const box = node('input');
    box.type = 'checkbox';
    box.dataset.rule = key;
    box.checked = checked;
    row.append(box, label);
    box.onchange = () => { state.overrides[option] = box.checked; update(); };
    group.append(row);
  }
}
function renderWardrobe() {
  const wardrobe = $('wardrobe');
  wardrobe.replaceChildren();
  select(wardrobe,'wardrobe','服装カテゴリ','wardrobe',{refresh:true});
  const category = purposeSafe(state).wardrobe;
  const groupedField = (key,label,groups) => {
    const control = field(wardrobe,state,key,label,fixedOptions(groups.flatMap(([,items]) => items)));
    if (groups.some(([name]) => name)) {
      const current = control.value;
      control.replaceChildren(new Option('指定なし',''), ...groups.map(([name,items]) => {
        const group = document.createElement('optgroup');
        group.label = name;
        group.append(...items.map(item => new Option(item.split('|')[0], item)));
        return group;
      }));
      control.value = current;
    }
    return control;
  };
  if (category === swimwear) {
    const styleControl = groupedField('wardrobeStyle','水着の種類',swimGroups(state));
    if (!isAdult(state)) hint(styleControl,'年齢が17歳以下か未記入（または職業・補足に未成年を示す言葉がある）ため、体を覆うタイプだけを表示。体形・体の比率と衣装の自由入力はプロンプトに入らない。');
    select(wardrobe,'swimColor','水着の色');
    select(wardrobe,'swimPattern','水着の柄');
  } else if (wardrobeStyles[category]) groupedField('wardrobeStyle','スタイル',wardrobeStyles[category]);
  const parts = wardrobeParts[category];
  const school = category === choices.wardrobe[0];
  const partFields = () => {
    groupedField('wardrobeTop','トップス',parts.top);
    groupedField('wardrobeBottom','ボトムス',parts.bottom);
  };
  if (parts && !school) partFields();
  select(wardrobe,'season','季節');
  if (category === choices.wardrobe[0]) {
    select(wardrobe,'schoolPreset','コトワザ学園の制服','schoolPreset',{refresh:true});
    if (!state.schoolPreset) {
      select(wardrobe,'uniform','制服の種類');
      partFields();
    }
    field(wardrobe,state,'schoolBag','通学かばん（紺のバッグかリュック・チャーム付き）',null,{check:true});
  }
  select(wardrobe,'wardrobeWear','衣装の状態（新品・ビンテージなど）','wear');
  field(wardrobe,state,'wardrobeNote','衣装セット・補足',null,{wide:true,placeholder:'例：紺のジャケットと白シャツ'});
}
function render() {
  for (const id of ['profile','appearance','wardrobe','scene','expression','finish','size','format','negative-text']) $(id).replaceChildren();
  document.querySelector(`input[name=mode][value=${state.mode}]`).checked = true;
  document.querySelector(`input[name=deform][value="${deformLevels[state.deform] ? state.deform : ''}"]`).checked = true;
  document.querySelector('input[name=deform][value=scribble]').disabled = state.mode !== 'art';

  const profile = $('profile');
  const photo = state.mode === 'photo';
  const purposeControl = select(profile,'purpose','画像の用途','purpose',{refresh:true});
  const purposeGroups = [['基本',choices.purpose.slice(0,2)]];
  for (const preset of usagePresets) {
    const group = purposeGroups.find(([name]) => name === preset.group);
    if (group) group[1].push(preset.option);
    else purposeGroups.push([preset.group,[preset.option]]);
  }
  purposeControl.replaceChildren(new Option('指定なし',''),...purposeGroups.map(([name,items]) => {
    const group = document.createElement('optgroup');
    group.label = name;
    group.append(...items.map(item => new Option(item.split('|')[0], item)));
    return group;
  }));
  purposeControl.value = state.purpose;
  if (purposeKey(state) === 'sheet') hint(purposeControl,'下の年齢・身長・国籍が、シートの中に文字で記載される。空欄の項目は載らない。');
  if (purposeKey(state) === 'idphoto') hint(purposeControl,'同じ写真を6枚並べたL判の1枚シート。肩上・素の表情・すっぴん・青1色の背景が標準。グレーの項目は使わない。用途を変えると、元の設定に戻る。');
  if (purposeKey(state) === 'sheet') {
    hint(field(profile,state,'turnaround','360°ターンアラウンド（Higgsfield用の動画）',[['','使用しない'],['on','使用する']],{required:true,refresh:true,wide:true}),
      '「使用する」にすると、人物が白い回転台の上で1周する動画用のプロンプトを、設定シートのプロンプトとは別に出力する。');
    if (turnOn(state)) {
      state.turnModel = turnModelOf(state);
      state.turnSize = turnSizeOf(state);
      const {label,sizes} = turnModels[state.turnModel];
      field(profile,state,'turnModel','動画モデル',Object.entries(turnModels).map(([id,model]) => [id,model.label]),{required:true,refresh:true});
      const sizeControl = field(profile,state,'turnSize','動画の解像度',turnSizes.map(size => [size,size.toUpperCase()]),{required:true});
      for (const option of sizeControl.options) option.disabled = !sizes.includes(option.value);
      hint(sizeControl,`10秒・3:4・音なしは固定。${sizes.length < turnSizes.length ? `${label}は${sizes.join('・').toUpperCase()}のみ対応。` : ''}`);
    }
  }
  const toneControl = field(profile,state,'colorTone','カラー表現',[['',`用途に合わせる${usagePreset(state)?.tone ? `（${usagePreset(state).color}）` : '（指定しない）'}`],...fixedOptions(choices.colorTone)],{required:true});
  hint(toneControl,'色の扱い。「用途に合わせる」なら用途ごとのおすすめの色がプロンプトに入る。シルエットやピクセルアートは「構図・質感・仕上げ」のスタイルから選ぶ。');
  const ageControl = field(profile,state,'age','年齢（歳）',null,{max:ageMax,placeholder:'例：25'});
  if (ageBandOf(state)) hint(ageControl,`保存時の年齢帯「${state.age.split('|')[0]}」を使用中。数字を入れると置き換わる。`);
  select(profile,'gender','性別表現');
  hint(field(profile,state,'height','身長（cm）',null,{max:heightRange[1],placeholder:'例：165'}),'空欄なら出力しない。画像AIは数値どおりに描き分けるとは限らないため、目安として伝わる。');
  select(profile,'build','体形');
  select(profile,photo?'photoBody':'artBody',photo?'体の比率・体格の補足':'頭身');
  if (!photo) {
    hint(select(profile,'chaosBody','カオスな体形（イラストのみ）','chaosBody',{refresh:true}),'わざと崩した比率を、個性としておしゃれに見せる。上の「体形」「頭身」は指定なしにすると効きやすい。');
    if (purposeSafe(state).chaosBody) {
      select(profile,'chaosLevel','カオスの強さ');
      field(profile,state,'chaosTouch','おしゃれに見せるタッチ',[['','おまかせ'],...fixedOptions(choices.chaosTouch)],{required:true});
    }
  }
  const occupationControl = input(profile,'occupation','職業・立場');
  field(profile,state,'nationality','国籍（Ctrl / ⌘ で複数選択）',countryList,{multiple:true,required:true,wide:true});
  field(profile,state,'includeNationality',purposeKey(state) === 'sheet' ? '国籍を人物の説明にも含める（シートへの記載とは別）' : '国籍をプロンプトに含める',null,{check:true});
  const noteControl = input(profile,'profileNote','人物の補足・言語など');
  // 年齢や未成年を示す言葉で水着の選択肢が変わるため、入力中の欄はそのままに衣装欄だけ描き直す
  for (const control of [ageControl,occupationControl,noteControl]) control.addEventListener('input',renderWardrobe);

  const appearance = $('appearance');
  select(appearance,'skin','肌の質感・ダメージ');
  select(appearance,'damage','肌の特徴の強さ');
  input(appearance,'skinArea','肌の特徴の部位','例：左頬');
  if (state.mode === 'art') input(appearance,'artSkin','肌の特徴の描き方','例：薄い色面で表現');
  select(appearance,'hairstyle','髪型');
  select(appearance,'hairState','髪の状態');
  select(appearance,'bangs','前髪');
  select(appearance,'dye','ヘアカラー加工');
  select(appearance,'hairColor','髪色','color');
  input(appearance,'hairNote','髪型・色の補足');

  renderWardrobe();

  const finish = $('finish');
  const sheet = purposeKey(state) === 'sheet';
  const rule = purposeRule(state);
  const sheetNote = (parent,text) => { if (rule) parent.append(node('p',`グレーの項目は「${rule.label}」${sheet ? 'と矛盾する' : 'には関係しない'}ため使わない。${text}用途を変えると、元の設定に戻る。`,'hint wide')); };
  sheetNote(finish,'選択肢の一部だけがグレーの欄もある。');
  const styleKey = photo ? 'photoStyle' : 'artStyle';
  if (!rule) state[styleKey] ||= choices[styleKey][0];
  field(finish,state,styleKey,'スタイル',[...(rule ? [['','標準']] : []),...fixedOptions(choices[styleKey])],{required:true});
  select(finish,'lineWidth','線の太さ（イラストのみ）','lineWidth',{disabled:photo});
  select(finish,'linePressure','筆圧（イラストのみ）','linePressure',{disabled:photo});
  select(finish,'framing','人物のトリミング');
  select(finish,'placement','画面内の人物位置');
  select(finish,'subjectScale','画面内の人物の大きさ');
  select(finish,'negativeSpace','余白の位置');
  select(finish,'cameraDirection',photo ? 'カメラの向き（どこから撮るか）' : '視点の向き（どこから見るか）');
  select(finish,'cameraTilt','画面の傾き');
  field(finish,state,'cameraAngle',photo ? 'カメラの高さ・アングル' : '視点の高さ・アングル',cameraOptions('cameraAngle'));
  field(finish,state,'cameraLens',photo ? 'レンズ（35mm判換算）' : 'レンズ風の遠近感',cameraOptions('cameraLens'));
  select(finish,'blur','ぼかし効果','blur',{negatives:true});
  select(finish,'focus',photo ? 'ピント（焦点）' : 'ピント（焦点の表現）','focus',{negatives:true});
  select(finish,'mood','光の当たり方');
  select(finish,'finishEffect','仕上げ効果','finishEffect',{refresh:true});
  if (purposeSafe(state).finishEffect) select(finish,'finishStrength','仕上げ効果の強さ');
  if (choices.finishEffect.some((effect,index) => effect === purposeSafe(state).finishEffect && [2,5,6,7,8,9,10].includes(index))) {
    const duotone = state.finishEffect === choices.finishEffect[2];
    input(finish,'inkOne',duotone ? 'シャドウの色' : '主インク色','例：濃紺 / navy');
    input(finish,'inkTwo',duotone ? 'ハイライトの色' : '補助インク色','例：朱赤 / vermilion');
  }
  field(finish,state,'shotNote','構図などの補足',null,{wide:true});

  const scene = $('scene');
  if (rule) {
    state[rule.scene] = purposeSceneOf(state);
    hint(select(scene,rule.scene,sheet ? '背景（設定シート用）' : '写真の背景（証明写真用）',rule.scene,{required:true}),`「${rule.label}」の背景はこの${choices[rule.scene].length}つから選ぶ。`);
    sheetNote(scene,'');
  }
  select(scene,'scene','場所');
  select(scene,'timeOfDay','時間帯');
  select(scene,'weather','天気・空模様');
  select(scene,'sceneSeason','季節の景色');
  select(scene,'sceneDensity','背景の描き込み');
  field(scene,state,'setting','背景・場所の補足',null,{wide:true,placeholder:'例：駅前の古い喫茶店、窓の外は雨'});

  const expression = $('expression');
  sheetNote(expression,'');
  select(expression,'gaze','目線');
  select(expression,'expression','表情');
  select(expression,'expressionIntensity','表情の強さ');
  select(expression,'gesture','しぐさ');
  select(expression,'grime','清潔感・汚れ');
  field(expression,state,'expressionNote','目線・表情・しぐさの補足',null,{wide:true,placeholder:'例：喜怒哀楽の4表情を並べる'});
  const ratioControl = select($('size'),'ratio','縦横比');
  if (sheet) hint(ratioControl,'設定シートは全身を横に並べるため、縦長は使わない。指定なしなら3:2。');
  if (purposeKey(state) === 'idphoto') hint(ratioControl,'L判（127×89mm）に合わせて10:7で固定。10:7を選べない画像生成サービスでは、近い3:2を選ぶ。');
  select($('size'),'resolution','希望解像度');

  field($('format'),state,'platform','出力先',[['gpt','GPT'],['mid','Midjourney'],['hf','Higgsfield'],['muse','Muse（Meta AI）']],{required:true,refresh:true});
  if (state.platform === 'hf') {}
  else if (state.platform === 'gpt' || state.platform === 'muse') {
    const languageControl = field($('format'),state,'language','出力言語',[['ja','日本語'],['en','English']],{required:true});
    if (state.platform === 'muse') hint(languageControl,'Meta AIの画像生成モデル「Muse Image」向け。会話のような自然な文章で指示するモデル。日本語に対応しているかは未確認のため、うまく出ないときは English を選ぶ。');
  }
  else {
    const settings = $('format');
    const enabled = state.midEnabled !== false;
    const checkbox = (key,label,defaultOn=false) => {
      if (state[key] === undefined && defaultOn) state[key] = true;
      field(settings,state,key,label,null,{check:true,refresh:true,disabled:key !== 'midEnabled' && !enabled});
    };
    checkbox('midEnabled','Midjourneyパラメーターを使う',true);
    checkbox('midAspect','縦横比を付ける（--ar）',true);
    checkbox('midNo','除外対象を付ける（--no）',true);
    checkbox('midRaw','Rawモード（--raw）');
    hint(select(settings,'midVersion','モデルのバージョン','midVersion',{disabled:!enabled}),
      '画像を作るAIモデルの世代。指定なしならMidjourney側の既定（2026年12月時点はV9）で生成。niji はアニメ・イラストが得意なモデル。');
    for (const [flag,label,max,defaultValue] of midNumbers) {
      checkbox(`mid-${flag}`,`${label}（--${flag}）`);
      const key = `value-${flag}`;
      state[key] ??= String(defaultValue);
      const valueField = field(settings,state,key,`${label}の値（0～${max}）`,null,{max,disabled:!enabled || !state[`mid-${flag}`]});
      if (flag === 'seed') hint(valueField,'画像の元になる「乱数の番号」。同じプロンプトで同じ番号を使うと、ほぼ同じ画像を再現できる。プロンプトの一部だけ変えて見比べたいときに便利。');
    }
  }

  field($('negative-text'),state.negativeText,state.mode,'避けたい表現を追加（自由入力）',null,{placeholder:'例：背景の看板やポスターを避ける'});
  renderFaces();
  renderRows();
  renderNegatives();
}

// 動画用プロンプト（英語）。人物・衣装・画風・背景は添付する設定シートの画像で伝わるため、文章では繰り返さず、
// 回転台の動き・カメラ・守ってほしいことだけを書く
function buildTurnaround() {
  return [
    '360-degree character turntable video, one single continuous shot',
    'Use the attached character reference sheet as the only source for the character: match its face, hairstyle, outfit, accessories, colors, body proportions, art style and background exactly. Show one single person, never the sheet layout, multiple views, panels, text or profile box',
    'The character stands upright in a neutral pose at the center of a round white rotating platform, arms relaxed slightly away from the body, feet shoulder-width apart, neutral relaxed expression, mouth closed, eyes looking straight ahead relative to the body',
    'The platform turns slowly at a constant speed through exactly one full 360-degree rotation in 10 seconds: front, side, back, other side, and back to the same front view as the first frame. The character is carried by the platform and holds perfectly still, without stepping, turning the head or gesturing',
    'Locked-off camera at chest height, straight-on, no pan, zoom or cuts. The entire body from head to feet and the whole platform stay in frame, centered, with a small margin, in vertical 3:4 framing',
    'The lighting stays fixed while the character rotates, and the character looks identical at every angle',
    'Completely silent video: no music, no speech, no sound effects',
  ].map(line => line + '.').join(' ');
}

function build(settings) {
  const s = purposeSafe(settings);
  const en = s.platform === 'mid' || s.platform === 'hf' || s.language === 'en';
  const value = raw => {
    if (!raw) return '';
    const option = String(raw).split('|');
    return en ? option[1] || option[0] : option[2] || option[0];
  };
  const pair = (ja,english) => en ? english : ja;
  const join = values => values.map(item => String(item || '').trim()).filter(Boolean).join(en ? ', ' : '、');
  const describe = (label, content) => content ? `${label}${en ? ': ' : '：'}${content}` : '';
  const base = s.mode === 'photo' ? s.photoStyle : s.artStyle;
  const detailedArt = s.mode === 'art' && s.artStyle === '半写実|semi-realistic illustration';
  const medium = detailedArt ? pair(
    `緻密な半写実デジタルイラスト。写実寄りの人体構造と、${isLineless(s) ? '輪郭線を使わない色面' : s.lineWidth ? '手描きの輪郭線' : '手描きの細い輪郭線'}、重ね塗りの陰影、髪や布の細かな筆致が見える描画。`,
    `Intricate hand-drawn semi-realistic digital illustration, realistic anatomy, ${isLineless(s) ? 'no outlines, forms built from color' : s.lineWidth ? 'hand-drawn contours' : 'fine drawn contours'}, layered painted shadows, visible painted strokes in individual hair strands and fabric folds.`
  ) : base?.startsWith('ブロマイド|') ? (s.mode === 'photo'
    ? (s.negativeSpace ? pair('ブロマイド写真。自然なポーズ。','Bromide portrait photograph, relaxed pose.') :
      pair('ブロマイド写真。自然なポーズで、視線の先に余白を取る。','Bromide portrait photograph, relaxed pose, breathing room in the direction of the gaze.'))
    : (s.negativeSpace ? pair('ブロマイド風のイラスト。自然なポーズ。','Bromide-style character portrait illustration, relaxed pose.') :
      pair('ブロマイド風のイラスト。自然なポーズで、視線の先に余白を取る。','Bromide-style character portrait illustration, relaxed pose, breathing room in the direction of the gaze.'))
  ) : value(base);
  const limited = swimLimited(s);
  const height = heightOf(s);
  const shape = s.mode === 'photo' ? s.photoBody : s.artBody;
  const purpose = purposeKey(s);
  const purposeDescriptions = {
    portrait:'',
    sheet:pair('全身の正面・側面・背面と顔アップを並べたキャラクター設定シート。同じ髪型・衣装・頭身・背景を各ビューに反映。','Character reference sheet with full-body front, side and back views and a face close-up. Preserve hairstyle, clothes, proportions and background in each view.'),
    idphoto:pair(
      `${usagePresets[0].ja}シートの右端は白い縦帯で、中の文字は青色で反時計回りに90度回転させる。大きく「証明写真」、小さく「プリント番号：000000」「サイズ：縦40mm×横30mm（L判）」「作成日時：${sheetDate()}」と入れ、帯の上端に小さなQRコード風の模様を置く。これ以外の文字は入れない。`,
      `${usagePresets[0].en} The right edge of the sheet is a plain white vertical strip with blue Japanese text rotated 90 degrees counterclockwise: "証明写真" in large bold letters, and in small letters "プリント番号：000000", "サイズ：縦40mm×横30mm（L判）" and "作成日時：${sheetDate()}". A small QR-code-like pattern sits at the top of the strip. No other text anywhere.`),
    icon:s.placement || s.subjectScale || s.negativeSpace ? pair('人物アイコン。','Character avatar.') :
      s.framing ? pair('人物を中央に配置したアイコン。','Centered character avatar.') :
      pair('正方形のアイコン。顔を中央に置き、円形に切り抜ける余白を確保。','Square face-centered avatar, with safe margins for a circular crop.'),
    ...Object.fromEntries(usagePresets.slice(1).map(preset => [preset.key,pair(preset.ja,preset.en)])),
  };
  const age = ageOf(s);
  const profileText = purpose === 'sheet' ? sheetProfile(s,en) : [];
  const identity = [
    age === null ? value(ageBandOf(s)) : ageText(age,en),value(s.gender),height && heightText(height,en),!limited && value(s.build),!limited && value(shape),
    ...(chaosOn(s) && !limited ? [
      describe(pair('体形デザイン','character body design'),join([value(s.chaosBody),value(s.chaosLevel)])),
      describe(pair('見せ方','styling'),value(s.chaosTouch) || pair('あえて崩した比率を、迷いのない線と整った配色でおしゃれに見せる','deliberate, confident stylization with chic line work and a refined color palette')),
    ] : []),
    s.includeNationality ? describe(pair('国籍','nationality'),join(nationalityNames(s,en))) : '',
    s.occupation,s.profileNote,
  ];
  const faces = [...s.faces].sort((a,b) => Number(!!b.pin) - Number(!!a.pin))
    .filter(row => row.trait || row.text)
    .map(row => describe(join([row.pin ? pair('優先する特徴','key feature to preserve') : '',value(row.part)]) || pair('顔の特徴','facial feature'),join([...splitPicks(row.trait).map(value),row.text])));
  const details = [
    ...faces,
    s.skin && describe(pair('肌','skin'),join([value(s.skin),value(s.damage),s.skinArea,s.mode === 'art' && s.artSkin])),
    describe(pair('瞳','eyes'),join([value(s.irisSize),value(s.irisColor),value(s.irisShine)])),
    describe(pair('カラコン','contact lenses'),join([value(s.lenses),value(s.lensEdge),s.lensNote])),
    describe(pair('まつげ','eyelashes'),join(splitPicks(s.lashes).map(value))),
    describe(pair('涙袋','aegyo-sal'),join([value(s.eyeBags),...(hasEyeBags(s) ? [value(s.eyeBagSize),value(s.eyeBagShade || choices.eyeBagShade[0])] : [])])),
    describe(pair('化粧','makeup'),value(s.makeup)),
    describe(pair('髪','hair'),join([value(s.hairstyle),value(s.hairState),value(s.bangs),value(s.dye),value(s.hairColor),s.hairNote])),
  ];
  const clothes = [
    s.wardrobe === choices.wardrobe[0] && s.schoolPreset ? value(s.schoolPreset) :
      s.wardrobe === choices.wardrobe[0] && s.uniform ? value(s.uniform) :
      s.wardrobe === swimwear ? value(swimStyleOf(s)) :
      styleList(s.wardrobe).includes(s.wardrobeStyle) ? value(s.wardrobeStyle) : value(s.wardrobe),
    ...(s.wardrobe === choices.wardrobe[0] && s.schoolPreset ? [] : [
      partList(s.wardrobe,'top').includes(s.wardrobeTop) ? describe(pair('トップス','top'),value(s.wardrobeTop)) : '',
      partList(s.wardrobe,'bottom').includes(s.wardrobeBottom) ? describe(pair('ボトムス','bottom'),value(s.wardrobeBottom)) : '',
    ]),
    s.wardrobe === choices.wardrobe[0] && s.schoolPreset ? '' : value(s.season),
    s.wardrobe === choices.wardrobe[0] && s.schoolBag ? value(schoolBag) : '',
    s.wardrobe === swimwear && describe(pair('水着の色','swimwear color'),value(s.swimColor)),
    s.wardrobe === swimwear && describe(pair('水着の柄','swimwear pattern'),value(s.swimPattern)),
    !limited && describe(pair('衣装の状態','garment condition'),value(s.wardrobeWear)),
    limited ? pair('体の線を強調しない、ゆとりのある健全な着こなし','modest, loose-fitting, age-appropriate, no emphasis on the body') : s.wardrobeNote,
    ...s.items.map(row => {
      const variant = itemVariants[row.slot]?.includes(row.variant) ? value(row.variant) : '';
      const item = join([variant,!limited && row.name,value(row.color),value(row.material),value(row.pattern),!limited && value(row.fit),!limited && value(row.wear)]);
      return row.slot ? describe(value(row.slot),item) || value(row.slot) : item;
    }),
  ];
  const ratio = value(s.ratio) || ({sheet:'3:2',icon:'1:1',portrait:'2:3'})[purpose] || usagePreset(s)?.ratio || '2:3';
  const tone = colorToneOf(s);
  const angle = choices.cameraAngle[Number(s.cameraAngle) - 1];
  const lens = choices.cameraLens[Number(s.cameraLens) - 1];
  const camera = join([
    value(s.cameraDirection),
    angle && pair(angle[0],angle[1]),
    value(s.cameraTilt),
    lens && (s.mode === 'photo' ? pair(lens[0],lens[1]) : pair(`${lens[0]}風の遠近感`,lens[2])),
  ]);
  const background = purposeRule(s) ? [value(purposeSceneOf(s))] : [
    value(s.scene),value(s.timeOfDay),value(s.weather),value(s.sceneSeason),value(s.sceneDensity),s.setting,
  ];
  const acting = [
    describe(pair('目線','gaze'),value(s.gaze)),
    describe(pair('表情','expression'),join([value(s.expression),value(s.expressionIntensity)])),
    describe(pair('しぐさ','gesture'),value(s.gesture)),
    describe(pair('清潔感・汚れ','wear and dirt'),value(s.grime)),
    s.expressionNote,
  ];
  const effect = [
    describe(pair('仕上げ効果','finish effect'),s.finishEffect && (en ? join([value(s.finishEffect),value(s.finishStrength)]) :
      value(s.finishEffect) + (s.finishStrength ? `（強さ：${value(s.finishStrength)}）` : ''))),
    [2,5,6,7,8,9,10].some(index => s.finishEffect === choices.finishEffect[index]) &&
      describe(pair('インク配色','ink palette'),join([
        describe(s.finishEffect === choices.finishEffect[2] ? pair('シャドウ','shadow ink') : pair('主色','primary ink'),s.inkOne),
        describe(s.finishEffect === choices.finishEffect[2] ? pair('ハイライト','highlight ink') : pair('補助色','secondary ink'),s.inkTwo),
      ])),
  ];
  const finish = [
    value(s.framing),
    describe(s.mode === 'photo' ? pair('カメラ','Camera') : pair('描画の視点・遠近感','Illustrated viewpoint and perspective'),camera),
    describe(pair('画面内の構図','composition within frame'),join([value(s.placement),value(s.subjectScale),value(s.negativeSpace)])),
    value(s.mood),
    value(s.blur),describe(pair('ピント','focus'),value(s.focus)),s.shotNote,
    ...effect,
    s.resolution && describe(pair('希望解像度','requested resolution'),value(s.resolution)),
    s.platform !== 'mid' && describe(pair('縦横比','aspect ratio'),ratio),
  ];
  const rules = Object.entries(activeRules(s)).filter(([key]) => s.overrides[`${s.mode}:${key}`] ?? !conflicts(s,key));
  const warnings = rules.filter(([key]) => conflicts(s,key)).map(([,rule]) => rule[0]);
  if (conflicts(s,'custom')) warnings.push('避けたい表現の自由入力');
  if (purpose === 'icon' && ratio !== '1:1') warnings.push('アイコンの構図と縦横比');
  if (s.build && s.mode === 'photo' && s.photoBody === choices.photoBody.at(-1) && s.build === choices.build[0]) warnings.push('スリムな体形とふくよかな体格');
  if (s.gaze?.startsWith('目を閉じる|') && s.gesture?.startsWith('視線だけ先に向ける|')) warnings.push('「目を閉じる」と「視線だけ先に向ける」が競合しています');
  if (!purposeRule(s) && s.sceneDensity?.startsWith('背景なし') && (s.scene || s.timeOfDay || s.weather || s.sceneSeason || s.setting)) warnings.push('「背景なし」と場所・時間帯などの背景指定が競合しています');
  if (s.framing === choices.framing.at(-1) && s.subjectScale === choices.subjectScale[0]) warnings.push('「ドアップ」と「人物を小さめに配置」が競合しています');
  if (s.mood?.startsWith('ハイキー') && s.finishEffect?.startsWith('ローキー|')) warnings.push('光の当たり方「ハイキー」と仕上げ効果「ローキー」が競合しています');
  if (s.hairState && isShaved(s)) warnings.push(`髪型「坊主」と髪の状態「${s.hairState.split('|')[0]}」が競合しています`);
  if (s.age && age === null && !ageBandOf(s)) warnings.push(`年齢には0～${ageMax}の整数を入力してください`);
  if (s.height && !height) warnings.push(`身長には${heightRange[0]}～${heightRange[1]}の整数を入力してください`);
  if (limited) warnings.push('成人と確認できない人物の水着のため、体を覆う種類に限定し、体形・体の比率と衣装の自由入力は出力していません');
  warnings.push(...deformConflicts(s),...chaosConflicts(s));
  warnings.push(...focusConflicts(s));
  warnings.push(...usageConflicts(s));
  if (isLineless(s) && s.linePressure) warnings.push('「輪郭線なし」と筆圧の指定が競合しています');
  if (isLineless(s) && ['漫画','セル画風','少女漫画（昭和時代）','少女漫画（BL風）','浮世絵風','POPアート'].includes(s.artStyle?.split('|')[0])) warnings.push(`「輪郭線なし」とスタイル「${s.artStyle.split('|')[0]}」が競合しています`);
  if (s.irisColor && s.lenses && s.lenses !== choices.lenses[0]) warnings.push('瞳の色（裸眼）とカラコンの色が両方指定されています');
  if (s.makeup === choices.makeup[0] && splitPicks(s.lashes).some(item => [choices.lashes[2],choices.lashes[3]].includes(item))) warnings.push(`化粧「すっぴん」とまつげ「${shown(...splitPicks(s.lashes))}」が競合しています`);
  const side = [undefined,'左','右','上','下','左','右'][choices.placement.indexOf(s.placement)];
  if (side && s.negativeSpace?.startsWith(side+'側')) warnings.push(`人物と余白が同じ${side}側に指定されています`);
  const custom = s.negativeText[s.mode].trim();
  const deform = deformLevels[s.deform]?.[s.mode];
  const lines = [
    medium,deform && describe(pair('デフォルメ度','Stylization'),pair(deform[0],deform[1])),purposeDescriptions[purpose],
    profileText.length && pair(
      `シートの余白に、小さく読みやすい文字のプロフィール欄を1か所だけ入れ、次のとおり記載する：${profileText.map(text => `「${text}」`).join('')}。これ以外の文字は入れない。`,
      `Include one small, clearly legible profile box in an empty margin of the sheet with exactly this text: ${profileText.map(text => `"${text}"`).join(', ')}. No other text anywhere.`),
    describe(pair('色の扱い','Color treatment'),value(tone)),
    s.mode === 'art' && describe(pair('描線','Linework'),join([value(s.lineWidth),value(s.linePressure)])),
    describe(pair('人物','Subject'),join(identity)),
    describe(pair('顔・肌・髪','Face, skin and hair'),join(details)),
    describe(pair('衣装','Wardrobe'),join(clothes)),
    describe(purpose === 'idphoto' ? pair('6枚の写真の背景','Backdrop inside each photo') : pair('背景','Setting'),join(background)),
    describe(pair('目線・表情・しぐさ','Gaze, expression and gesture'),join(acting)),
    describe(pair('構図・仕上げ','Framing and finish'),join(finish)),
  ].filter(Boolean);
  if (s.platform === 'mid') {
    const positive = rules.filter(([,rule]) => !rule[2]).map(([,rule]) => rule[1]);
    const exclude = rules.filter(([,rule]) => rule[2]).map(([,rule]) => rule[1]);
    if (detailedArt) exclude.push('photograph');
    if (hasEyeBags(s)) exclude.push('dark circles');
    const params = [];
    const useParams = s.midEnabled !== false;
    const useNo = useParams && s.midNo !== false;
    if (useParams) {
      if (s.midAspect !== false) params.push(`--ar ${ratio}`);
      if (choices.midVersion.includes(s.midVersion)) params.push(value(s.midVersion));
      if (s.midRaw) params.push('--raw');
      for (const [flag,label,max] of midNumbers) {
        if (!s[`mid-${flag}`]) continue;
        const raw = String(s[`value-${flag}`] ?? '');
        if (/^\d+$/.test(raw) && Number(raw) <= max) params.push(`--${flag} ${Number(raw)}`);
        else warnings.push(`${label}には0～${max}の整数を入力してください`);
      }
      if (useNo && exclude.length) params.push(`--no ${exclude.join(', ')}`);
    }
    const avoidText = [custom,...(useNo ? [] : exclude)].filter(Boolean).join(', ');
    const body = [...lines,...positive,avoidText && `Avoid the following appearance: ${avoidText}`].filter(Boolean);
    if (params.length) body.push(params.join(' '));
    return {prompt:body.join('\n'),warnings};
  }
  const exclusions = rules.map(([,rule]) => {
    if (!en) return rule[0];
    return rule[2] ? `exclude ${rule[1]}` : `use ${rule[1]}`;
  });
  if (detailedArt) exclusions.push(pair('実写写真の質感・カメラで撮影したような描写','avoid photographic rendering'));
  if (custom) exclusions.push(en ? `avoid ${custom}` : custom);
  if (exclusions.length) lines.push(describe(pair('避けたい表現','Constraints'),join(exclusions)));
  if (s.platform === 'muse') {
    return {prompt:lines.map(line => /[.!?。]$/.test(line) ? line : line + (en ? '.' : '。')).join(en ? ' ' : ''),warnings};
  }
  if (s.platform === 'hf') {
    warnings.push('Higgsfieldでは縦横比を生成画面でも同じ値に設定してください');
    return {prompt:lines.map(line => /[.!?]$/.test(line) ? line : line + '.').join(' '),warnings};
  }
  return {prompt:lines.join('\n'),warnings};
}

function promptConflicts(prompt) {
  const lines = prompt.split(/\r?\n/);
  const description = lines.filter(line => !/^\s*(?:避けたい表現|Constraints|Avoid the following appearance)\s*[:：]/i.test(line))
    .map(line => line.split(/(?:^|\s)--no\s/i)[0]).join('\n');
  const ratios = [...prompt.matchAll(/(?:--ar\s+|(?:縦横比|aspect ratio)\s*[:：]\s*)(\d+\s*[:：]\s*\d+)/gi)]
    .map(([,ratio]) => ratio.replace(/\s/g,'').replace('：',':'));
  const warnings = [];
  if (new Set(ratios).size > 1) warnings.push('複数の縦横比が指定されています');
  if (/目を閉じる|\beyes closed\b/i.test(description) &&
      /カメラ・鑑賞者を見る|カメラ目線|looking directly at the viewer|direct eye contact/i.test(description)) {
    warnings.push('目を閉じる指示とカメラ目線が同時に指定されています');
  }
  if (/完全に左右対称|perfect facial symmetry/i.test(description) &&
      /左右で少し異なる|natural facial asymmetry/i.test(description)) {
    warnings.push('顔の左右対称と左右差が同時に指定されています');
  }
  for (const [label, positive, negative] of [
    ['眼鏡', /眼鏡をかけ[るた]|メガネをかけ[るた]|wear(?:s|ing)? (?:eyeglasses|glasses)/i, /(?:眼鏡|メガネ)(?:は|を)?(?:なし|禁止)|\b(?:no|without) (?:eye)?glasses\b/i],
    ['ぼかし', /背景ぼけ|ぼかしを入れる|blurred background/i, /(?:ぼかし)(?:は|を)?(?:なし|禁止)|\b(?:no blur|without blur)\b/i],
  ]) {
    if (positive.test(description) && negative.test(prompt)) warnings.push(`${label}を入れる指示と除外する指示があります`);
  }
  return warnings;
}

function showWarnings(settingsWarnings = []) {
  const warnings = [...new Set([...settingsWarnings,...promptConflicts($('result').value)])];
  $('warning').textContent = warnings.length ? `要確認 — ${warnings.join(' ／ ')}` : '主な矛盾は検出されませんでした。';
  $('warning').dataset.conflict = String(Boolean(warnings.length));
}

function update() {
  for (const box of $('negative').querySelectorAll('input[data-rule]')) {
    const key = box.dataset.rule;
    box.checked = state.overrides[`${state.mode}:${key}`] ?? !conflicts(state,key);
  }
  const {prompt,warnings} = build(state);
  if (!isEdited) { $('result').value = prompt; editBase = prompt; }
  // 手で編集した後に設定が変わったら、未反映であることを知らせる
  const stale = isEdited && prompt !== editBase;
  $('edit-stale').hidden = !stale;
  $('regenerate').dataset.stale = String(stale);
  showWarnings(warnings);
  showTurnaround();
}
function showTurnaround() {
  const on = turnOn(state);
  $('turn-box').hidden = !on;
  $('result-title').textContent = on ? '画像用プロンプト（キャラクター設定シート）' : 'プロンプト';
  $('result-use').hidden = !on;
  if (!on) return;
  const {label,mute} = turnModels[turnModelOf(state)];
  $('turn-spec').textContent = `${label} ／ ${turnSizeOf(state).toUpperCase()} ／ 10秒 ／ 3:4 ／ 音なし`;
  $('turn-note').textContent = `人物・衣装・画風・背景は設定シートの画像から読み取らせるため、このプロンプトには書いていません。Higgsfieldの動画生成で上の値を設定し、できあがった設定シートの画像を「参照画像」として必ず添付してください（開始フレームに使うと、シートの絵がそのまま動き出します）。${mute
    ? '音声の生成はオフにしてください。'
    : `${label}には音声をオフにする設定が見つかっていません。プロンプトで無音を指示しますが、音が付いた場合は動画の音声を消してください。`}`;
  $('turn-result').value = buildTurnaround();
}
function loadSettings(value) {
  state = normalize(value);
  isEdited = false;
  render();
  update();
}

$('settings').addEventListener('submit',event => event.preventDefault());
for (const radio of document.querySelectorAll('input[name=mode]')) {
  radio.onchange = () => { state.mode = radio.value; isEdited = false; render(); update(); };
}
for (const radio of document.querySelectorAll('input[name=deform]')) {
  radio.onchange = () => { state.deform = radio.value; update(); };
}
for (const [button,key] of [['add-item','items']]) {
  $(button).onclick = () => {
    state[key].push({});
    renderRows();
    update();
    $(key).lastElementChild.querySelector('select').focus();
  };
}
$('result').oninput = () => {
  isEdited = true;
  showWarnings(build(state).warnings);
  $('copy-status').textContent = '編集中のプレビューを保持しています。設定を反映するには再生成してください。';
};
$('regenerate').onclick = () => {
  isEdited = false;
  $('copy-status').textContent = '設定から再生成しました。';
  update();
};
async function copyField(id,label,statusId) {
  try { await navigator.clipboard.writeText($(id).value); }
  catch {
    $(id).select();
    if (!document.execCommand('copy')) {
      $(statusId).textContent = '選択したプロンプトを Ctrl / ⌘ + C でコピーしてください。';
      return;
    }
  }
  $(statusId).textContent = `${label}をコピーしました。`;
}
$('copy').onclick = () => copyField('result',turnOn(state) ? '画像用プロンプト' : 'プロンプト','copy-status');
$('turn-copy').onclick = () => copyField('turn-result','動画用プロンプト','turn-status');

// ---------- 設定ガチャ ----------
// 人物・衣装・背景などをランダムに決めてプロンプトを出す。出力まわりの設定（描画タイプ・デフォルメ度・用途・カラー表現・
// 縦横比・解像度・出力先・言語・MJパラメーター・国籍・避けたい表現）は引き継ぐ。
const gachaKeep = ['mode','deform','purpose','idScene','turnaround','turnModel','turnSize','colorTone','platform','language','nationality','includeNationality','ratio','resolution','negativeText','overrides',
  'midEnabled','midAspect','midNo','midRaw','midVersion',...midNumbers.flatMap(([flag]) => [`mid-${flag}`,`value-${flag}`])];
const gachaLevels = {
  light: ['age','gender','build','hairstyle','hairColor','wardrobe','expression','scene'],
  normal: ['height','body','bangs','season','gaze','gesture','timeOfDay','mood','framing','style'],
  rich: ['weather','sceneSeason','skin','hairState','dye','irisColor','lashes','makeup','cameraDirection','cameraAngle','finishEffect'],
};
let gachaLevel = 'normal';
let gachaBefore = null;
const pick = list => list[Math.floor(Math.random() * list.length)];
function drawGacha() {
  const next = defaults();
  for (const key of gachaKeep) if (state[key] !== undefined) next[key] = JSON.parse(JSON.stringify(state[key]));
  const photo = next.mode === 'photo';
  const keepSemiReal = state.artStyle === '半写実|semi-realistic illustration';
  if (keepSemiReal) next.artStyle = state.artStyle;
  const keys = gachaLevel === 'light' ? gachaLevels.light
    : gachaLevel === 'normal' ? [...gachaLevels.light,...gachaLevels.normal]
    : [...gachaLevels.light,...gachaLevels.normal,...gachaLevels.rich];
  const rule = purposeRule(next);
  const idphoto = purposeKey(next) === 'idphoto';
  const usable = key => choices[key].filter(item => !ruleBlocks(rule,key,item));
  const result = [];
  const set = (key,value) => {
    next[key] = value;
    result.push(String(value).split('|')[0]);
  };
  for (const key of keys) {
    // 設定シートの背景は専用の選択肢から選び、用途と矛盾する項目は使わない。証明写真は標準（肩上・素の表情・すっぴん・背景色）を変えない
    if (idphoto && ['scene','body','style','lashes'].includes(key)) continue;
    else if (rule && key === 'scene') set(rule.scene,pick(choices[rule.scene]));
    else if (rule?.locked.has(key) || (idphoto && rule.standard[key])) continue;
    else if (key === 'wardrobe') {
      const young = !isAdult(next);
      const pool = usable('wardrobe').filter(item => item !== '自由入力|custom attire' && !(young && item === swimwear) && (young || ![choices.wardrobe[0],choices.wardrobe[9]].includes(item)));
      set('wardrobe',pick(pool));
      if (next.wardrobe === choices.wardrobe[0]) set('uniform',pick(choices.uniform));
      else if (styleList(next.wardrobe).length) set('wardrobeStyle',pick(styleList(next.wardrobe)));
      else if (wardrobeParts[next.wardrobe]) {
        set('wardrobeTop',pick(partList(next.wardrobe,'top')));
        if (!rule?.locked.has('wardrobeBottom')) set('wardrobeBottom',pick(partList(next.wardrobe,'bottom')));
      }
      if (next.wardrobe === swimwear) {
        set('swimColor',pick(choices.swimColor));
        set('swimPattern',pick(choices.swimPattern));
      }
    } else if (key === 'age') {
      const [low,high] = pick([[6,12],[13,19],[20,29],[30,39],[40,49],[50,59],[60,80]]);
      next.age = String(low + Math.floor(Math.random() * (high - low + 1)));
      result.push(ageText(next.age,false));
    } else if (key === 'hairState' && isShaved(next)) continue;
    else if (key === 'height') {
      const age = ageOf(next);
      const [low,high] = age < 13 ? [72 + age * 6,88 + age * 6] : age < 18 ? [145,180] : [148,188];
      next.height = String(low + Math.floor(Math.random() * (high - low + 1)));
      result.push(heightText(next.height,false));
    } else if (key === 'body') set(photo ? 'photoBody' : 'artBody',pick(choices[photo ? 'photoBody' : 'artBody']));
    // 「半写実」は避けたい表現が自動で1行増えるため、ガチャでは選ばず、今「半写実」ならそのまま残す
    else if (key === 'style' && keepSemiReal) continue;
    else if (key === 'style') set(photo ? 'photoStyle' : 'artStyle',pick(usable(photo ? 'photoStyle' : 'artStyle').filter(item => item !== '半写実|semi-realistic illustration')));
    else if (key === 'hairColor') set(key,pick(choices.color));
    else if (key === 'cameraAngle') {
      const index = Math.floor(Math.random() * choices.cameraAngle.length);
      next.cameraAngle = String(index + 1);
      result.push(choices.cameraAngle[index][0]);
    } else set(key,pick(usable(key)));
  }
  // 仕上げ効果のうちインク色が必要なものは外す（色が空のまま出ないように）
  if (next.finishEffect && [2,5,6,7,8,9,10].includes(choices.finishEffect.indexOf(next.finishEffect))) {
    result.splice(result.indexOf(next.finishEffect.split('|')[0]),1);
    next.finishEffect = '';
  }
  // 避けたい表現はガチャで変わらないように、自動でオン・オフが切り替わる項目を今の状態に固定する
  for (const key of Object.keys(activeRules(state))) {
    const option = `${state.mode}:${key}`;
    if (state.overrides[option] !== undefined) continue;
    const checked = !conflicts(state,key);
    if (checked !== !conflicts(next,key)) next.overrides[option] = checked;
  }
  applySettings(next);
  $('gacha-result').textContent = `今回の設定：${result.join('・')}`;
  $('status').textContent = '設定ガチャの結果をプレビューに出しました。下の各欄で自由に変更できます。';
}
// 設定を差し替える（直前の設定は「1つ前の設定に戻す」用に残す）
function applySettings(next) {
  gachaBefore = JSON.parse(JSON.stringify(state));
  state = next;
  isEdited = false;
  render();
  update();
  $('gacha-undo').hidden = $('undo-top').hidden = false;
}
for (const radio of document.querySelectorAll('input[name=gacha-level]')) {
  radio.onchange = () => { gachaLevel = radio.value; };
}
$('gacha').onclick = drawGacha;
$('reset-all').onclick = $('reset-top').onclick = () => {
  applySettings(defaults());
  $('gacha-result').textContent = '';
  $('status').textContent = 'すべての設定を初期状態に戻しました。';
};
$('gacha-undo').onclick = $('undo-top').onclick = () => {
  if (!gachaBefore) return;
  state = normalize(gachaBefore);
  gachaBefore = null;
  isEdited = false;
  render();
  update();
  $('gacha-result').textContent = '';
  $('gacha-undo').hidden = $('undo-top').hidden = true;
  $('status').textContent = '1つ前の設定に戻しました。';
};

// ---------- プロンプト履歴（画像サンプル付き） ----------
// Artifact上ではクラウド（db＋assets）、それ以外（GitHub版など）ではこのブラウザのIndexedDBに保存する。
const MAX_IMAGES = 4;
const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
const saved = {store:null, list:[], saving:false, armed:null, pending:[]};
const platformLabel = {gpt:'GPT', mid:'Midjourney', hf:'Higgsfield', muse:'Muse'};
const newId = prefix => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const plain = value => JSON.parse(JSON.stringify(value));
function errorText(e) {
  if (e?.code === 'unsupported_type' && e.message) return e.message;
  if (e?.code === 'quota_exceeded' || e?.name === 'QuotaExceededError') return '保存容量がいっぱいです。不要な履歴を削除してください。';
  if (e?.code === 'invalid_argument' || e?.code === 'permission_denied') return 'このページでは履歴を書き換える権限がありません。';
  return '保存できませんでした。少し待ってからもう一度お試しください。';
}
async function cloudStore() {
  if (!(window.claude && window.claude.use)) return null;
  const db = await window.claude.use('db');
  if (!db) return null;
  const assets = await window.claude.use('assets');
  const docs = db.collection('history');
  return {
    kind:'cloud', images:Boolean(assets),
    subscribe(onList,onError) {
      docs.onSnapshot(snap => onList(snap.docs.map(d => ({...d.data(), id:d.id})), !snap.metadata.fromCache), onError);
    },
    imageUrl: img => typeof img.url === 'string' && (img.url.startsWith('/_blob/') || img.url.startsWith('https://')) ? img.url : `/_blob/${img.id}`,
    async upload(files) {
      const out = [];
      for (const file of files) {
        const asset = await assets.upload(file);
        out.push({id:asset.id, url:asset.url, name:file.name || ''});
      }
      return out;
    },
    async dropImages(images) { for (const img of images) { try { await assets.delete(img.id); } catch {} } },
    async put(entry) { const {id,...body} = entry; await docs.doc(id).set(body); },
    async remove(entry) { await docs.doc(entry.id).delete(); await this.dropImages(entry.images || []); },
  };
}
function localStore() {
  if (!window.indexedDB) return null;
  let listener = null;
  const urls = new Map();
  const open = new Promise((resolve,reject) => {
    const request = indexedDB.open('character-studio',1);
    request.onupgradeneeded = () => request.result.createObjectStore('history',{keyPath:'id'});
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const run = async (mode,work) => {
    const db = await open;
    return new Promise((resolve,reject) => {
      const tx = db.transaction('history',mode);
      const request = work(tx.objectStore('history'));
      tx.oncomplete = () => resolve(request.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  };
  const refresh = async () => { if (listener) listener(await run('readonly',store => store.getAll()), true); };
  return {
    kind:'local', images:true, ready:open,
    subscribe(onList,onError) { listener = onList; refresh().catch(onError); },
    imageUrl(img) {
      if (!urls.has(img.id)) urls.set(img.id, URL.createObjectURL(img.blob));
      return urls.get(img.id);
    },
    async upload(files) { return files.map(file => ({id:newId('i'), blob:new Blob([file],{type:file.type}), name:file.name || ''})); },
    async dropImages(images) { for (const img of images) { if (urls.has(img.id)) URL.revokeObjectURL(urls.get(img.id)); urls.delete(img.id); } },
    async put(entry) { await run('readwrite',store => store.put(entry)); await refresh(); },
    async remove(entry) { await run('readwrite',store => store.delete(entry.id)); await this.dropImages(entry.images || []); await refresh(); },
  };
}
function acceptImages(files, room) {
  const ok = [...files].filter(file => file.type.startsWith('image/') && file.size <= MAX_IMAGE_BYTES);
  const notes = [];
  if (ok.length < files.length) notes.push('画像以外か20MBを超えるファイルは除きました');
  if (ok.length > room) notes.push(`画像は1件につき${MAX_IMAGES}枚までです`);
  return {files:ok.slice(0,Math.max(room,0)), note:notes.join('。')};
}
function renderPending() {
  const box = $('history-preview');
  for (const img of box.querySelectorAll('img')) URL.revokeObjectURL(img.src);
  box.replaceChildren();
  saved.pending.forEach((file,index) => {
    const wrap = node('div','','thumb');
    const img = node('img');
    img.src = URL.createObjectURL(file);
    img.alt = file.name || `画像${index + 1}`;
    const remove = node('button','×','thumb-remove');
    remove.type = 'button';
    remove.setAttribute('aria-label',`${img.alt}を外す`);
    remove.onclick = () => { saved.pending.splice(index,1); renderPending(); };
    wrap.append(img,remove);
    box.append(wrap);
  });
}
$('history-images').onchange = () => {
  const input = $('history-images');
  const {files,note} = acceptImages(input.files, MAX_IMAGES - saved.pending.length);
  saved.pending.push(...files);
  input.value = '';
  renderPending();
  $('status').textContent = note;
};
async function saveHistory() {
  if (!saved.store) { $('status').textContent = 'この環境では履歴を保存できません。'; return; }
  if (saved.saving) return;
  const prompt = $('result').value.trim();
  if (!prompt) { $('status').textContent = 'プロンプトが空です。'; return; }
  saved.saving = true;
  $('history-save').disabled = true;
  $('status').textContent = saved.pending.length ? '画像をアップロードして保存しています…' : '保存しています…';
  try {
    const images = saved.pending.length ? await saved.store.upload(saved.pending) : [];
    await saved.store.put({id:newId('h'), title:$('history-title').value.trim(), prompt, platform:state.platform,
      settings:plain(state), images, fav:false, createdAt:new Date().toISOString()});
    saved.pending = [];
    $('history-title').value = '';
    renderPending();
    $('history-panel').open = true;
    $('status').textContent = '履歴に保存しました。';
  } catch (e) {
    $('status').textContent = errorText(e);
  } finally {
    saved.saving = false;
    $('history-save').disabled = false;
  }
}
$('history-save').onclick = saveHistory;
async function updateEntry(entry, change, message) {
  try {
    await saved.store.put({...entry, ...change});
    if (message) $('status').textContent = message;
  } catch (e) { $('status').textContent = errorText(e); }
}
async function addImages(entry, fileList) {
  const {files,note} = acceptImages(fileList, MAX_IMAGES - (entry.images || []).length);
  if (!files.length) { $('status').textContent = note || '追加できる画像がありません。'; return; }
  $('status').textContent = '画像をアップロードしています…';
  try {
    const images = await saved.store.upload(files);
    await updateEntry(entry, {images:[...(entry.images || []), ...images]}, note || '画像を追加しました。');
  } catch (e) { $('status').textContent = errorText(e); }
}
async function removeImage(entry, index) {
  const images = [...(entry.images || [])];
  const [gone] = images.splice(index,1);
  await updateEntry(entry, {images}, '画像を外しました。');
  if (gone) await saved.store.dropImages([gone]);
}
function openEntry(entry) {
  loadSettings(entry.settings);
  $('result').value = entry.prompt || '';
  isEdited = $('result').value !== build(state).prompt;
  showWarnings(build(state).warnings);
  $('status').textContent = `「${entry.title || '無題'}」を開きました。${isEdited ? '保存時のプロンプトを表示しています。「設定から再生成」で設定から作り直せます。' : ''}`;
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); $('status').textContent = 'プロンプトをコピーしました。'; }
  catch { $('status').textContent = '「開く」でプレビューに表示してからコピーしてください。'; }
}
async function deleteEntry(entry) {
  if (saved.armed !== entry.id) { saved.armed = entry.id; renderHistory(); return; }
  saved.armed = null;
  try { await saved.store.remove(entry); $('status').textContent = `「${entry.title || '無題'}」を削除しました。`; }
  catch { $('status').textContent = '削除できませんでした。'; renderHistory(); }
}
function button(text, onclick, className) {
  const el = node('button',text,className);
  el.type = 'button';
  el.onclick = onclick;
  return el;
}
function renderHistory() {
  const list = $('history');
  list.replaceChildren();
  const q = $('history-search').value.trim().toLowerCase();
  const platform = $('history-platform').value;
  const favOnly = $('history-fav').checked;
  const rows = saved.list
    .filter(entry => (!platform || entry.platform === platform) && (!favOnly || entry.fav) &&
      (!q || `${entry.title || ''} ${entry.prompt || ''}`.toLowerCase().includes(q)))
    .sort((a,b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  if (!rows.length) list.append(node('li', saved.list.length ? '条件に合う履歴がありません。' : 'まだ履歴がありません。気に入ったプロンプトを「履歴に保存」で残せます。','history-empty'));
  for (const entry of rows) {
    const li = node('li','','history-item');
    const head = node('div','','history-head');
    const star = button(entry.fav ? '★' : '☆', () => updateEntry(entry,{fav:!entry.fav}), 'star');
    star.setAttribute('aria-label', entry.fav ? 'お気に入りを外す' : 'お気に入りにする');
    star.setAttribute('aria-pressed', String(Boolean(entry.fav)));
    const date = entry.createdAt ? new Date(entry.createdAt).toLocaleString('ja-JP',{dateStyle:'short',timeStyle:'short'}) : '';
    head.append(star, node('strong', entry.title || '無題'), node('small', [platformLabel[entry.platform], date].filter(Boolean).join(' · ')));
    li.append(head);
    if (entry.images?.length) {
      const thumbs = node('div','','thumbs');
      entry.images.forEach((img,index) => {
        const wrap = node('div','','thumb');
        const pic = node('img');
        pic.src = saved.store.imageUrl(img);
        pic.alt = img.name || `画像サンプル${index + 1}`;
        pic.loading = 'lazy';
        pic.tabIndex = 0;
        pic.title = 'クリックで拡大／縮小';
        const toggle = () => wrap.classList.toggle('large');
        pic.onclick = toggle;
        pic.onkeydown = event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); } };
        const remove = button('×', () => removeImage(entry,index), 'thumb-remove');
        remove.setAttribute('aria-label', `${pic.alt}を外す`);
        wrap.append(pic, remove);
        thumbs.append(wrap);
      });
      li.append(thumbs);
    }
    li.append(node('p', entry.prompt || '', 'history-text'));
    const actions = node('div','','actions');
    actions.append(button('開く', () => openEntry(entry)), button('コピー', () => copyText(entry.prompt || '')));
    if (saved.store.images && (entry.images || []).length < MAX_IMAGES) {
      const add = node('label','画像を追加','file-button');
      const file = node('input');
      file.type = 'file';
      file.accept = 'image/*';
      file.multiple = true;
      file.onchange = () => addImages(entry, file.files);
      add.append(file);
      actions.append(add);
    }
    const del = button(saved.armed === entry.id ? 'もう一度押すと削除' : '削除', () => deleteEntry(entry), 'danger');
    del.dataset.armed = String(saved.armed === entry.id);
    actions.append(del);
    li.append(actions);
    list.append(li);
  }
}
for (const id of ['history-search','history-platform','history-fav']) $(id).addEventListener(id === 'history-search' ? 'input' : 'change', renderHistory);

(async () => {
  let store = await cloudStore().catch(() => null);
  if (!store) {
    store = localStore();
    try { await store?.ready; } catch { store = null; }
  }
  saved.store = store;
  if (!store) {
    $('history-state').textContent = '保存できない環境です';
    $('history-save').disabled = true;
    renderHistory();
    return;
  }
  $('history-where').textContent = store.kind === 'cloud'
    ? 'Claudeのアカウントに保存されます。画像は1枚20MBまで、1件につき4枚まで。'
    : 'このブラウザ内（IndexedDB）に保存されます。別の端末やブラウザとは共有されず、閲覧データを消すと消えます。画像は1件につき4枚まで。';
  if (!store.images) {
    $('history-images').closest('label').hidden = true;
    $('history-where').textContent += ' このページでは画像を添付できません。';
  }
  const timer = setTimeout(() => { $('history-state').textContent = 'まだ読み込めていません…'; }, 10000);
  store.subscribe((list,final) => {
    if (final) clearTimeout(timer);
    saved.list = list;
    $('history-state').textContent = `${list.length}件`;
    renderHistory();
  }, () => {
    clearTimeout(timer);
    $('history-state').textContent = '履歴を読み込めませんでした';
  });
})();

// ---------- Claudeで仕上げ ----------
let sample = null, polishCtrl = null;
const platformNames = {gpt:'ChatGPT image generation (GPT Image)', mid:'Midjourney', hf:'Higgsfield (image and video models such as Soul and Seedance)', muse:'Meta Muse Image (Meta AI)'};
(async () => {
  if (!(window.claude && window.claude.use)) return;
  sample = await window.claude.use('sample');
  if (sample) $('polish-box').hidden = false;
})();
$('polish').onclick = async () => {
  if (!sample) return;
  const draft = $('result').value.trim();
  if (!draft) { $('status').textContent = 'プロンプトが空です。'; return; }
  const p = state.platform;
  const lang = (p === 'gpt' || p === 'muse') && state.language === 'ja' ? 'Japanese' : 'English';
  const extra = $('polish-note').value.trim();
  const instructions = [
    `You refine image-generation prompts for ${platformNames[p] || platformNames.gpt}.`,
    `Rewrite the draft below into one polished, natural prompt written in ${lang}.`,
    'Keep every specified detail: the person, face, skin, hair, clothes, items, framing, camera, lighting, finish and constraints. Do not invent new attributes for the person. Remove repetition and the "label:" style, and order it from subject to composition to finish.',
    swimLimited(state) ? 'The person may be a minor: keep the swimwear modest and fully covering, and never add body-shape, revealing or suggestive details, even if the extra request asks for them.' : '',
    chaosOn(purposeSafe(state)) ? 'The unusual body proportions are intentional: keep them as exaggerated as described and never normalize them.' : '',
    purposeKey(state) === 'sheet' ? 'Keep the quoted profile-box text exactly as written, inside quotation marks, including its labels.' : '',
    purposeKey(state) === 'idphoto' ? 'This is a printed ID photo sheet: keep the grid of six identical photos, the graph-paper backing, the plain backdrop color and the white strip on the right, and keep the quoted Japanese strip text exactly as written, inside quotation marks.' : '',
    p === 'mid' ? 'Keep the final Midjourney parameter line (--ar, --no, --stylize and so on) exactly as given, as the last line.' : '',
    p === 'hf' ? 'Write it as one flowing paragraph and end with the aspect ratio, for example "Aspect ratio: 9:16."' : '',
    p === 'gpt' ? 'Put the things to avoid in a short final sentence.' : '',
    p === 'muse' ? 'Write it as plain, conversational sentences in one paragraph, be specific about where things are placed in the frame, mention the aspect ratio, and put the things to avoid in a short final sentence.' : '',
    extra ? `Extra request from the user (apply it unless it contradicts the details): ${extra}` : '',
    'Output only the finished prompt, with no explanation, heading or quotation marks.',
    '', 'Draft:', draft,
  ].filter(line => line !== null).join('\n');
  polishCtrl = new AbortController();
  $('polish').disabled = true;
  $('polish-stop').hidden = false;
  $('status').textContent = 'Claudeが仕上げています…';
  const before = $('result').value;
  try {
    const result = await sample(instructions, {signal: polishCtrl.signal, cache:false, onText: ({text}) => { $('result').value = text; }});
    $('result').value = (result.text || '').trim() || before;
    isEdited = true;
    showWarnings(build(state).warnings);
    $('status').textContent = '仕上げました。「設定から再生成」で元のプロンプトに戻せます。';
  } catch (e) {
    if (e?.code === 'not_granted') { $('polish-box').hidden = true; $('result').value = before; }
    else if (polishCtrl.signal.aborted) { isEdited = true; $('status').textContent = '途中で止めました。'; }
    else { $('result').value = before; $('status').textContent = e?.code === 'rate_limited' ? '少し時間をおいてからもう一度お試しください。' : '仕上げに失敗しました。'; }
  } finally {
    $('polish').disabled = false;
    $('polish-stop').hidden = true;
    polishCtrl = null;
  }
};
$('polish-stop').onclick = () => polishCtrl && polishCtrl.abort();

render();
update();

