import fs from 'node:fs';
import vm from 'node:vm';

// Convert CMUdict's American-English phonemes to approximate Japanese readings.
// Source: https://github.com/cmusphinx/cmudict (license: cmudict-LICENSE.txt).
const dictionary = new Map();
for (const line of fs.readFileSync('scripts/.cmudict.dict', 'utf8').split(/\r?\n/)) {
  const [word, ...phones] = line.split(' #')[0].trim().split(/\s+/);
  if (!word || !phones.length) continue;
  const base = word.replace(/\(\d+\)$/, '');
  if (!dictionary.has(base)) dictionary.set(base, []);
  dictionary.get(base).push(phones);
}
const vowel = {
  AA:'ア', AE:'ア', AH:'ア', AO:'オー', AW:'アウ', AY:'アイ', EH:'エ', ER:'アー',
  EY:'エイ', IH:'イ', IY:'イー', OW:'オウ', OY:'オイ', UH:'ウ', UW:'ウー'
};
const rows = {
  B:['バ','ビ','ブ','ベ','ボ'], CH:['チャ','チ','チュ','チェ','チョ'],
  D:['ダ','ディ','ドゥ','デ','ド'], DH:['ザ','ズィ','ズ','ゼ','ゾ'],
  F:['ファ','フィ','フ','フェ','フォ'], G:['ガ','ギ','グ','ゲ','ゴ'],
  HH:['ハ','ヒ','フ','ヘ','ホ'], JH:['ジャ','ジ','ジュ','ジェ','ジョ'],
  K:['カ','キ','ク','ケ','コ'], L:['ラ','リ','ル','レ','ロ'],
  M:['マ','ミ','ム','メ','モ'], N:['ナ','ニ','ヌ','ネ','ノ'],
  P:['パ','ピ','プ','ペ','ポ'], R:['ラ','リ','ル','レ','ロ'],
  S:['サ','スィ','ス','セ','ソ'], SH:['シャ','シ','シュ','シェ','ショ'],
  T:['タ','ティ','トゥ','テ','ト'], TH:['サ','スィ','ス','セ','ソ'],
  V:['ヴァ','ヴィ','ヴ','ヴェ','ヴォ'], W:['ワ','ウィ','ウ','ウェ','ウォ'],
  Y:['ヤ','イ','ユ','イェ','ヨ'], Z:['ザ','ズィ','ズ','ゼ','ゾ'], ZH:['ジャ','ジ','ジュ','ジェ','ジョ'],
  NG:['ンガ','ンギ','ング','ンゲ','ンゴ']
};
const tail = {B:'ブ',CH:'チ',D:'ド',DH:'ズ',F:'フ',G:'グ',HH:'ハ',JH:'ジ',K:'ク',L:'ル',
  M:'ム',N:'ン',NG:'ング',P:'プ',R:'',S:'ス',SH:'シュ',T:'ト',TH:'ス',V:'ヴ',W:'ウ',Y:'イ',Z:'ズ',ZH:'ジュ'};
const vowelColumn = {ア:0,イ:1,ウ:2,エ:3,オ:4};
const bare = phone => phone?.replace(/\d/g,'');
const isVowel = phone => Object.hasOwn(vowel, bare(phone));
function vowelReading(phone, next) {
  const base = bare(phone);
  if (base === 'AH' && phone.endsWith('0')) return 'ア';
  if (base === 'IY' && phone.endsWith('0')) return 'イ';
  if (base === 'UW' && phone.endsWith('0')) return 'ウ';
  if (base === 'AO' && bare(next) === 'R') return 'オー';
  return vowel[base];
}
function toKana(phones) {
  let result = '';
  for (let i = 0; i < phones.length; i++) {
    const phone = phones[i], current = bare(phone), next = phones[i+1];
    if (isVowel(phone)) {
      result += vowelReading(phone, next);
    } else if (current === 'R' && !isVowel(next) && i > 0 && isVowel(phones[i-1])) {
      const before = bare(phones[i-1]);
      if (['AY','EH','IH','IY','UW','UH'].includes(before)) result += 'ア';
      else if (!result.endsWith('ー')) result += 'ー';
    } else if (isVowel(next)) {
      const sound = vowelReading(next, phones[i+2]);
      result += rows[current][vowelColumn[sound[0]]] + sound.slice(1);
      i++;
    } else if (bare(next) === 'Y' && isVowel(phones[i+2]) && ['B','K','G','M','P','R','L','N','HH','F','V','T','D','S','Z'].includes(current)) {
      const sound = vowelReading(phones[i+2], phones[i+3]);
      result += rows[current][1] + ({ア:'ャ',ウ:'ュ',オ:'ョ',エ:'ェ',イ:''})[sound[0]] + sound.slice(1);
      i += 2;
    } else {
      // Final stops after short stressed vowels are often represented with small ッ.
      const previous = phones[i-1];
      if (['P','T','K','CH'].includes(current) && !next && /^(AE|EH|IH|AH|UH)1$/.test(previous || '')) result += 'ッ';
      result += tail[current];
    }
  }
  return result.replace(/ーー+/g, 'ー');
}

// Familiar or irregular readings, including forms absent from CMUdict.
const overrides = {
  agree:'アグリー', agreed:'アグリード', agrees:'アグリーズ', agreeing:'アグリーイング',
  argue:'アーギュー', argued:'アーギュード', admire:'アドマイア', admired:'アドマイアード',
  career:'カリアー', careers:'カリアーズ', care:'ケア', cares:'ケアズ', careful:'ケアフル',
  fear:'フィア', fears:'フィアズ', wear:'ウェア', wears:'ウェアズ', wore:'ウォー',
  share:'シェア', shares:'シェアズ', rare:'レア', compare:'カンペア', prepare:'プリペア',
  opposite:'アパズィット', oppose:'アポウズ', tips:'ティップス', recommend:'レカメンド',
  excuse:'イクスキューズ', excuses:'イクスキューズィズ', congratulations:'コングラチュレイションズ',
  congratulate:'コングラチュレイト', congratulated:'コングラチュレイティッド',
  minute:'ミニット', lead:'リード', wound:'ウーンド', present:'プレゼント', object:'オブジェクト',
  produce:'プロデュース', attribute:'アトリビュート', digest:'ダイジェスト', rebel:'レベル',
  advocate:'アドヴォケイト', duplicate:'デュープリケイト', elaborate:'イラボレイト',
  articulate:'アーティキュレイト', pronunciation:'プラナンシエイション',
  sews:'ソウズ', 'fig.':'フィギュア', stomachache:'スタマクエイク', vomited:'ヴァミティッド',
  comfortable:'カムファタブル', vegetable:'ヴェジタブル', vegetables:'ヴェジタブルズ',
  business:'ビズネス', busy:'ビズィー', women:'ウィミン', woman:'ウーマン',
  clothes:'クロウズ', knowledge:'ナリッジ', muscle:'マッスル', muscles:'マッスルズ',
  island:'アイランド', islands:'アイランズ', colonel:'カーネル', recipe:'レサピー',
  queue:'キュー', choir:'クワイア', foreign:'フォーリン', height:'ハイト',
  psychology:'サイカロジー', psychiatrist:'サイカイアトリスト', subtle:'サトル',
  debt:'デット', doubt:'ダウト', yacht:'ヤット', genre:'ジャンラ',
  sword:'ソード', honest:'アニスト', hour:'アワー', hours:'アワーズ',
  thorough:'サロウ', though:'ゾウ', through:'スルー', enough:'イナフ',
  viable:'ヴァイアブル', feasible:'フィーズブル', schedule:'スケジュール',
  tongue:'タング', athlete:'アスリート', athletic:'アスレティック', strength:'ストレングス',
  sixth:'シックスス', asthma:'アズマ', technique:'テクニーク', antique:'アンティーク',
  opportunity:'アパテュニティ', entrepreneur:'アントラプレナー', pronunciation:'プラナンシエイション',
  vocabulary:'ヴォキャビュラリー', language:'ラングウィッジ', languages:'ラングウィッジズ'
};
// Homographs with substantially different pronunciations, selected by the sentence.
const contextual = [
  [43, /農産物/, 'プロウデュース'],
  [16, /祝う/, 'セレブレイト'],
  [60, /引き裂/, 'テアー'],
  [292, /小さな/, 'マイニュート'],
  [314, /贈る/, 'プリゼント'],
  [405, /反対する/, 'アブジェクト'],
  [581, /鉛/, 'レッド'],
  [631, /おじぎ/, 'バウ'],
  [655, /code of/, 'コンダクト'],
  [682, /見積もり/, 'エスティメット'],
  [1410, /提唱者|支持者/, 'アドヴァカット'],
  [1410, /主張する/, 'アドヴァケイト'],
  [1408, /考えを明確に表現できる/, 'アーティキュラット'],
  [1428, /複製する/, 'デュープリケイト'],
  [1428, /複製品|複製の/, 'デュープリカット'],
  [1472, /反逆する|反抗する/, 'リベル'],
  [1686, /履歴書|概要/, 'レズメイ'],
  [1686, /再開/, 'リズーム'],
  [1808, /手の込んだ/, 'イラバラット'],
  [1808, /作り上げる|詳しく話す/, 'イラバレイト'],
  [1947, /せいだとする/, 'アトリビュート'],
  [1967, /親密|深い/, 'インティマット'],
  [1986, /究極/, 'アルティマット']
];
const source = fs.readFileSync('script.js','utf8');
const end = source.lastIndexOf('};', source.indexOf('// ====== 状態 ======')) + 2;
const questions = Object.values(vm.runInNewContext(source.slice(0,end)+';units')).flat();
function readWord(word) {
  const normalized = word.toLowerCase();
  if (overrides[normalized]) return overrides[normalized];
  if (normalized.endsWith('(s)')) {
    const base = normalized.slice(0,-3);
    return readWord(base) + '／' + readWord(base+'s');
  }
  const phones = dictionary.get(normalized)?.[0];
  if (phones) return toKana(phones);
  if (/[ -]/.test(normalized)) return normalized.split(/[ -]/).map(readWord).join('・');
  throw new Error(`No pronunciation: ${word}`);
}
const readings = {};
const questionReadings = {};
for (const question of questions) {
  const key = question.word.toLowerCase();
  readings[key] ??= readWord(key);
  const specific = contextual.find(([number,patt]) => number === question.wordNo && patt.test(question.meaning+' '+question.sentence));
  if (specific) questionReadings[question.wordNo+'|'+question.sentence] = specific[2];
}
const license = fs.readFileSync('scripts/cmudict-LICENSE.txt','utf8').trim();
fs.writeFileSync('pronunciations.js', '/*\n'+license+'\n*/\nconst pronunciations = '+JSON.stringify(readings,null,2)+';\nconst contextualPronunciations = '+JSON.stringify(questionReadings,null,2)+';\n');
console.log(`Generated ${Object.keys(readings).length} readings for ${questions.length} questions (${Object.keys(questionReadings).length} contextual entries).`);
