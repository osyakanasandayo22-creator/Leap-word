import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';

const read = path => fs.readFileSync(path,'utf8').replace(/^\uFEFF/,'');
const source = read('script.js');
const end = source.lastIndexOf('};', source.indexOf('// ====== 状態 ======')) + 2;
const questions = Object.values(vm.runInNewContext(source.slice(0,end)+';units')).flat();
const {etymologyImages,etymologyDetails} = vm.runInNewContext(read('etymology-details.js')+';({etymologyImages,etymologyDetails})');
const commons = (title,artist,license,licenseUrl) => {
  const name = title.replace(/ /g,'_');
  const encoded = encodeURIComponent(name);
  const hash = crypto.createHash('md5').update(name).digest('hex');
  return {title,artist,license,licenseUrl,page:'https://commons.wikimedia.org/wiki/File:'+encoded,
    url:'https://upload.wikimedia.org/wikipedia/commons/thumb/'+hash[0]+'/'+hash.slice(0,2)+'/'+encoded+'/330px-'+encoded};
};
const assets = {
  'new-agree':commons('Shake hand.jpg','Lucas','Public domain','https://creativecommons.org/publicdomain/mark/1.0/'),
  'new-frustrated':commons('Frustrated man at a desk.jpg','LaurMG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'),
  'new-shoes':{
    title:'Woman At Shoe Store',
    artist:'Alexandra Maria / Pexels',
    license:'Pexels License',
    licenseUrl:'https://www.pexels.com/license/',
    page:'https://www.pexels.com/photo/woman-at-shoe-store-318236/',
    url:'https://images.pexels.com/photos/318236/pexels-photo-318236.jpeg?auto=compress&dpr=1&h=750&w=1260'
  },
  'new-gift':commons("Japanese woman gives a toy to a child on another lady's back Wellcome V0046783.jpg",'Wellcome Collection','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),
  'new-elephants':commons('Elephant Herd Of Elephants African Bush Elephant.jpg','cocoparisienne','CC0','https://creativecommons.org/publicdomain/zero/1.0/'),
  'new-glacier':commons('Aialik glacier pano 2.jpg','Ianaré Sévi','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'),
  'new-phone':commons('Black smartphone in hand (Unsplash).jpg','Dennis Cortés','CC0','https://creativecommons.org/publicdomain/zero/1.0/'),
  'new-hachiko':commons('The Hachiko statue at Shibuya, Tokyo, Japan.jpg','Joli Rumi','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'),
  'new-dinosaur':commons('Dinosaur skeleton museum (Unsplash).jpg','Anthony DELANOIX','CC0','https://creativecommons.org/publicdomain/zero/1.0/'),
  'new-ornaments':commons('Christmas ornaments on tree (Unsplash).jpg','Alisa Anton','CC0','https://creativecommons.org/publicdomain/zero/1.0/'),
  'new-branch':commons('Pear tree branch.jpg','Rosendahl','Public domain','https://creativecommons.org/publicdomain/mark/1.0/'),
  'new-tennis':commons('Tennis player in action on a tennis court (6897282440).jpg','State Library of Queensland','No known copyright restrictions','https://www.flickr.com/commons/usage/'),
};
const rows = read('scripts/example-image-scenes.tsv').trim().split(/\r?\n/).filter(line=>!line.startsWith('#')).map(line=>{
  const [image,caption,...cues] = line.trim().split('|');
  if(!assets[image]&&!etymologyImages[image]) throw new Error('Unknown picture '+image);
  return {image,caption,cues};
});
const scenes = new Map();
for(const row of rows) {
  if (!scenes.has(row.image)) scenes.set(row.image, row);
}
// The selected sense is weighted more heavily than incidental objects in the example.
// Exact overrides are keyed by the headword number and the meaning, which distinguishes polysemy.
const overrides = new Map([
  ['1|賛成する',['new-agree','意見に賛成して握手する二人']],
  ['1|意見が一致する',['new-agree','意見が一致して握手する二人']],
  ['1|合う',['629695cad51040fc','体に合う食べ物を選ぶ']],
  ['572|台無しにする',['new-frustrated','計画が台無しになって頭を抱える']],
  ['572|甘やかす',['new-gift','子どもにおもちゃを与える場面']],
  ['615|我慢する',['new-shoes','靴を見ながら、買いたい気持ちをこらえる場面']],
  ['615|抵抗する',['49071199f3d102a2','鉄に生じたさび（ステンレスはさびに強い）']],
  ['537|枝',['new-branch','木から伸びる枝']],
  ['2090|（大）流行',['6e7e82406bf271b6','流行病を防ぐための予防接種']],
  ['2026|（関係など）を築く',['new-agree','握手を通じて関係を築く']],
  ['1902|（小さな）飾り，置物',['new-ornaments','クリスマスツリーにつるされた飾り']],
  ['1334|像',['new-hachiko','渋谷駅前のハチ公像']],
  ['1547|（in［at］〜）（〜において）優れている',['new-tennis','テニスの試合でラケットを振る選手']],
]);
const selections = {};
const counts = {override:0,matched:0,reused:0,uncurated:0};
for(const q of questions) {
  const key = q.wordNo+'|'+q.sentence;
  const override = overrides.get(q.wordNo+'|'+q.meaning);
  if(override) {
    selections[key] = {image:override[0],caption:override[1]}; counts.override++; continue;
  }
  const old = etymologyDetails[q.wordNo];
  const meaning = q.meaning.replace(/[（(][^）)]*[）)]/g,'');
  const existing = scenes.get(old?.image);
  let best = null, top = 0;
  for(const row of rows) {
    let senseScore = 0, exampleScore = 0;
    for(const cue of row.cues) {
      const strength = Math.min(cue.length,6);
      if(meaning === cue) senseScore = Math.max(senseScore, 18 + strength);
      else if(cue.length >= 2 && meaning.includes(cue)) senseScore = Math.max(senseScore, strength*4);
      if(cue.length >= 2 && q.jp.includes(cue)) exampleScore = Math.max(exampleScore, strength*3);
    }
    let score = senseScore + exampleScore;
    if(score && existing?.image===row.image) score += 2;
    if(score > top) {top=score;best=row;}
  }
  if(best) {selections[key]={image:best.image,caption:best.caption};counts.matched++;}
  else if(existing) {selections[key]={image:existing.image,caption:existing.caption};counts.reused++;}
  else {
    // Some single-character concrete nouns (e.g. 犬 or 木) are legitimate
    // cues, but should never match a fragment of an unrelated compound first.
    const contextual = rows.find(row=>row.cues.some(cue=>cue.length===1 && q.jp.includes(cue)));
    if(contextual) {selections[key]={image:contextual.image,caption:contextual.caption};counts.matched++;}
    else {counts.uncurated++;}
  }
}
fs.writeFileSync('example-images.js','// Photo choices by individual example, with source and license metadata.\nconst exampleImageAssets = '+JSON.stringify(assets,null,2)+';\nconst exampleImages = '+JSON.stringify(selections,null,2)+';\n');
console.log(counts, 'of', questions.length);
const missing = questions.filter(q=>!selections[q.wordNo+'|'+q.sentence]);
if(missing.length) {
  console.error(missing.map(q=>[q.wordNo,q.meaning,q.jp].join('|')).join('\n'));
  process.exitCode = 1;
}
