import fs from 'node:fs';
import vm from 'node:vm';

// Input datasets: EtymologyTaggerDataset (Wiktionary/Kaikki) and EtymoLink.
// Keep only short factual origin terms and glosses, not full dictionary articles.
const source = fs.readFileSync('script.js', 'utf8');
const end = source.lastIndexOf('};', source.indexOf('// ====== 状態 ======')) + 2;
const questions = Object.values(vm.runInNewContext(source.slice(0, end) + ';units')).flat();
const groups = new Map();
for (const q of questions) {
  if (!groups.has(q.wordNo)) groups.set(q.wordNo, []);
  groups.get(q.wordNo).push(q.word.toLowerCase());
}
const headwords = new Map();
for (const line of fs.readFileSync('scripts/photo-word-index.txt', 'utf8').trim().split(/\r?\n/)) {
  const [n, ...words] = line.split(' ');
  words.forEach((word, i) => headwords.set(+n + i, word.toLowerCase()));
}
const overrides = new Map(fs.readFileSync('scripts/etymology-overrides.txt', 'utf8').trim().split(/\r?\n/).map(line => [+line.slice(0, line.indexOf(' ')), line.slice(line.indexOf(' ') + 1)]));
const wiki = new Map(fs.readFileSync('scripts/.wiktionary-source.jsonl', 'utf8').trim().split(/\r?\n/).map(line => {
  const record = JSON.parse(line);
  return [record.word, record];
}));
const links = new Map();
for (const record of JSON.parse(fs.readFileSync('scripts/.etymology-source.json', 'utf8')).words) {
  if (record.etymology_chain.length) links.set(record.word_root.toLowerCase(), record);
}
const language = {
  enm:'中英語', ang:'古英語', en:'英語', fro:'古仏語', frm:'中仏語', fr:'仏語',
  xno:'アングロノルマン語', la:'ラテン語', 'la-lat':'後期ラテン語',
  'la-med':'中世ラテン語', 'la-new':'新ラテン語', grc:'古ギリシャ語',
  el:'ギリシャ語', 'gem-pro':'ゲルマン祖語', 'gmw-pro':'西ゲルマン祖語',
  'ine-pro':'印欧祖語', non:'古ノルド語', it:'伊語', es:'西語', de:'独語', nl:'蘭語',
  E:'英語', L:'ラテン語', G:'ギリシャ語', OF:'古仏語', F:'仏語', OE:'古英語',
  PIE:'印欧祖語', PGer:'ゲルマン祖語', LateL:'後期ラテン語', MediL:'中世ラテン語',
  AF:'アングロノルマン語', ONor:'古ノルド語', I:'伊語', Ger:'独語', Dut:'蘭語'
};
const glosses = {
  'to carry':'運ぶ','to bring':'持ってくる','to say':'言う','to speak':'話す','to write':'書く',
  'to see':'見る','to look':'見る','to hear':'聞く','to hold':'保つ','to take':'取る',
  'to make':'作る','to do':'行う','to put':'置く','to place':'置く','to stand':'立つ',
  'to sit':'座る','to run':'走る','to go':'行く','to come':'来る','to turn':'回す',
  'to move':'動く','to send':'送る','to lead':'導く','to draw':'引く','to pull':'引く',
  'to cut':'切る','to break':'壊す','to join':'結ぶ','to bind':'縛る','to throw':'投げる',
  'to fall':'落ちる','to flow':'流れる','to touch':'触れる','to believe':'信じる',
  'to know':'知る','to think':'考える','to feel':'感じる','to love':'愛する',
  'to live':'生きる','to die':'死ぬ','to eat':'食べる','to drink':'飲む','to sleep':'眠る',
  'to wave':'振る','to shake':'振る','to strike':'打つ','to push':'押す','to press':'押す',
  'to grow':'成長する','to rise':'上がる','to turn back':'引き返す','to give':'与える',
  'to call':'呼ぶ','to cry':'叫ぶ','to ask':'尋ねる','to seek':'探す','to find':'見つける',
  'to open':'開く','to close':'閉じる','to protect':'守る','to fear':'恐れる',
  'to rule':'支配する','to measure':'測る','to shine':'輝く','to bend':'曲げる',
  'to look at':'見る','to listen':'聞く','to show':'示す','to explain':'説明する',
  'to announce':'告げる','to welcome':'歓迎する','to work':'働く','to walk':'歩く',
  'not':'否定','without':'なし','again':'再び','back':'戻る','before':'前','after':'後',
  'out':'外','away':'離れて','apart':'分離','across':'横切って','through':'通して',
  'together':'共に','with':'共に','against':'反対に','under':'下','over':'上',
  'between':'間','to':'〜へ','in':'中に','into':'中へ','from':'〜から','around':'周囲',
  'one':'一つ','two':'二つ','three':'三つ','many':'多く','all':'全て','same':'同じ',
  'life':'生命','death':'死','water':'水','earth':'地','fire':'火','light':'光','air':'空気',
  'heart':'心臓','head':'頭','hand':'手','foot':'足','body':'体','mind':'心','soul':'魂',
  'man':'人','woman':'女性','child':'子','mother':'母','father':'父','people':'人々',
  'word':'言葉','speech':'話','voice':'声','sound':'音','name':'名前','place':'場所',
  'time':'時間','day':'日','year':'年','way':'道','work':'仕事','power':'力','law':'法律',
  'good':'良い','bad':'悪い','great':'大きい','small':'小さい','long':'長い','new':'新しい',
  'old':'古い','free':'自由','true':'真実','equal':'等しい','whole':'全体','star':'星',
  'love':'愛','fear':'恐れ','pain':'痛み','health':'健康','knowledge':'知識',
  'a state of':'状態','act of':'行為','condition':'状態','form':'形','part':'部分',
  'strong':'強い','weak':'弱い','big':'大きい','little':'小さい','hard':'硬い','soft':'柔らかい',
  'beautiful':'美しい','pleasing':'喜ばしい','agreeable':'心地よい','grateful':'感謝する',
  'forward':'前へ','forth':'前へ','down':'下へ','off':'離れて','on':'上に','up':'上へ',
  'out of':'外へ','towards':'〜へ','beyond':'越えて','beneath':'下に','inside':'内側',
  'outside':'外側','opposite':'反対','close':'近い','near':'近い','far':'遠い','empty':'空の',
  'full':'満ちた','faithful':'忠実な','wild':'野生の','raw':'生の','weight':'重さ',
  'heaviness':'重さ','surface':'表面','top':'上部','space':'空間','shape':'形',
  'figure':'形','wood':'木','material':'材料','breath':'息','strength':'強さ','profit':'利益',
  'write':'書く','speak':'話す','come':'来る','go':'行く','flow':'流れる','rule':'支配する',
  'separate':'分ける','divide':'分ける','commit':'委ねる','bring':'持ってくる','wonder at':'驚く',
  'to save':'救う','to divide':'分ける','to follow':'従う','to dwell':'住む',
  'to produce':'生み出す','to wander':'さまよう','to empty out':'空にする','to rub':'こする',
  'to flatten':'平らにする','make level':'平らにする','to understand':'理解する',
  'treatment':'扱い','medicine':'薬','countryside':'田舎','narrow':'狭い','broad':'広い',
  'swift':'速い','quick':'速い','slow':'遅い','sense':'感覚','reason':'理由','fortune':'運',
  'luck':'運','peace':'平和','ready':'準備ができた','prepared':'準備された','cattle':'牛',
  'livestock':'家畜','blood':'血','bloody':'血の','cold':'冷たい','heat':'熱','sun':'太陽',
  'moon':'月','stone':'石','sea':'海','river':'川','tree':'木','flower':'花','food':'食物'
};
function shortGloss(gloss) {
  if (!gloss) return '';
  const parts = gloss.replace(/^a[n]? /, '').split(/[,;]/).slice(0, 2).map(s => s.trim());
  return [...new Set(parts.map(s => glosses[s.toLowerCase()] || s))].join('・').slice(0, 55);
}
const affixes = {'re-':'再び・戻る','un-':'否定・逆転','dis-':'分離・否定','pre-':'前に',
  'post-':'後に','trans-':'越えて','inter-':'間に','sub-':'下に','super-':'上に','anti-':'反対',
  'de-':'除去・下へ','mis-':'誤って','non-':'否定','over-':'過度・上に','under-':'下に',
  'co-':'共に','-able':'〜できる','-ible':'〜できる','-ness':'状態','-less':'〜なし',
  '-ly':'副詞・〜らしい','-ful':'〜に満ちた','-ment':'結果・状態','-tion':'行為・状態',
  '-ion':'行為・状態','-ity':'性質','-ize':'〜化する','-ise':'〜化する','-er':'〜する人',
  '-ism':'主義・状態','-ist':'専門家','-ology':'学問','-al':'〜の','-ous':'〜の',
  '-ive':'〜する性質','-ing':'〜すること・形容詞','-ed':'過去分詞'};
function component(term, gloss) {
  const translation = shortGloss(gloss) || affixes[term.toLowerCase()];
  return translation ? `${term}（${translation}）` : term;
}
function wikiNote(record) {
  // Explicit component analyses from the source, including historical roots.
  const prose = record.etymology_texts?.[0] || '';
  const pattern = /([\p{L}\p{M}\d*_-]+)(?: \(“([^”]{1,90})”\))?\s*\+\s*([\p{L}\p{M}\d*_-]+)(?: \(“([^”]{1,90})”\))?/gu;
  const invalidTerm = /^(?:the|from|of|a|an|Latin|Medieval|Old|Middle|English|Proto-Germanic|French|Greek)$/i;
  const split = [...prose.matchAll(pattern)].find(m =>
    !invalidTerm.test(m[1]) && !invalidTerm.test(m[3]) && (m[2] || m[4] || affixes[m[1]] || affixes[m[3]]));
  if (split) return component(split[1], split[2]) + ' ＋ ' + component(split[3], split[4]);
  const pairs = (record.pairs || []).filter(p => p.source_term && p.source_term !== '-' && p.source_term.length < 50 && !p.source_term.includes(' ') && !p.source_code.endsWith('-pro'));
  const informative = pairs.filter(p => /“[^”]+”/.test(p.detail) && p.source_code !== 'other' && p.source_term !== record.word);
  const chosen = informative.at(-1) || pairs.find(p => p.source_code !== 'enm' && p.source_code !== 'other') || pairs[0];
  if (!chosen) return null;
  const gloss = chosen.detail.match(/“([^”]+)”/)?.[1];
  const lang = language[chosen.source_code] || ({Latin:'ラテン語',French:'仏語',English:'英語',Greek:'ギリシャ語',Other:'語源'})[chosen.source_language] || chosen.source_language;
  return `${lang} ${component(chosen.source_term, gloss)}`;
}
function linkNote(record) {
  const path = record.etymology_chain.map(p => p.target.split('/')[0]).map(target => {
    const i = target.lastIndexOf('_');
    const term = target.slice(0, i).replace(/ \(\d+\)$/, '');
    const lang = language[target.slice(i + 1)];
    return lang && term.length < 45 && !/[<>]/.test(term) ? `${lang} ${component(term)}` : null;
  }).filter(Boolean);
  return [...new Set(path)].slice(0, 3).join(' ← ') || null;
}
function variants(word) {
  const w = word.replace(/\(s\)$/, '');
  return [w, w.replace(/ies$|ied$/, 'y'), w.replace(/s$/, ''), w.replace(/es$/, ''),
    w.replace(/(?:ed|ing)$/, ''), w.replace(/(?:ed|ing)$/, 'e'),
    w.replace(/(.)\1(?:ed|ing)$/, '$1')];
}
const result = {};
const missing = [];
for (const [number, words] of groups) {
  if (overrides.has(number)) {
    result[number] = overrides.get(number);
    continue;
  }
  const candidates = headwords.has(number) ? [headwords.get(number)] :
    [...new Set([...words].sort((a,b) => a.length-b.length).flatMap(variants))];
  let note;
  for (const candidate of candidates) {
    const entry = wiki.get(candidate);
    if (entry) note = wikiNote(entry);
    if (note) break;
    const link = links.get(candidate);
    if (link) note = linkNote(link);
    if (note) break;
  }
  if (note) result[number] = note;
  else missing.push([number, candidates[0]]);
}
if (missing.length) console.log('Missing:', JSON.stringify(missing));
fs.writeFileSync('etymology.js', '// 語源資料: Wiktionary (Kaikki / EtymologyTaggerDataset), EtymoLink. See scripts/PHOTO-IMPORT-NOTES.md.\nconst etymologies = ' + JSON.stringify(result, null, 2) + ';\n');
console.log(`Generated ${Object.keys(result).length} / ${groups.size} etymologies`);
