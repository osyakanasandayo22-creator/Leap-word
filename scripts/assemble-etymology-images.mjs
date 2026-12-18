import fs from 'node:fs';

const read = path => JSON.parse(fs.readFileSync(path,'utf8').replace(/^\uFEFF/,''));
const details=read('scripts/.etymology-details.json');
const wiki=read('scripts/.wiki-images.json');
const commons=read('scripts/.commons-images.json');
const aliases=new Map(fs.readFileSync('scripts/etymology-image-aliases.tsv','utf8').trim().split(/\r?\n/).filter(l=>!l.startsWith('#')).map(l=>l.split('|')));
const special={
  594:'アリアドネがテセウスに糸玉を渡す場面（アンゲリカ・カウフマンの絵画）',
  1232:'火と鍛冶の神ウルカヌス（ルーベンスの絵画）',
  2072:'テレマコスを導くメンター',
  1487:'健康の女神ヒュギエイア',
  1094:'運の女神フォルトゥーナ',
  31:'静電気の観察に使われた琥珀',
  1511:'古代ローマのトガ',
  1745:'白い帯のように見える天の川',
  2293:'強さの連想につながるオークの木'
};
const badCommons=new Set(['Target','Open book','Question mark','Planning','Market','Craft','Medicine','Enemy','Envelope','Curse','Ankle','Competence','Habit','Hug','Honor','Acquisition','Employment','Absenteeism','Abandonment','Demand','Incentive','Fragment','Grasp','Quantity','Person']);
function acceptable(file,topic) {
  if(!file||!/^https:\/\/(?:upload|thumb)\.wikimedia\.org\//.test(file.url))return false;
  const name=file.name;
  if(/(?:porn|nude|naked|genital|breast|gunshot|gore|corpse|autopsy|suicide|murder|massacre|torture|rape|sexual|wound|bloodied)/i.test(name))return false;
  if(/12_years_boy|child portrait|schoolgirl/i.test(name))return false;
  if(/(?:album cover|film poster|movie poster|video game|logo|coat of arms)/i.test(name))return false;
  if(/(?:\bband\b|wacken|gaza envelope|airport terminal|ship, \d{4}|\bbuilding\b)/i.test(name)&&!/(?:Architecture|House|Government|Construction|Office|City|Factory|Earthquake|Hospital|Prison|School|Bank|Museum|Library)/i.test(topic))return false;
  return true;
}
function wikiFile(topic) {
  const p=wiki[topic]||wiki[topic.toLowerCase()];
  if(!p?.thumbnail?.source||!p.pageimage)return null;
  const file={name:p.pageimage,url:p.thumbnail.source.split('?')[0],page:p.fullurl,topic};
  return acceptable(file,topic)?file:null;
}
function commonsFile(topic) {
  if(badCommons.has(topic))return null;
  const p=commons[topic],i=p?.imageinfo?.[0];
  if(!i?.thumburl)return null;
  const file={name:p.title.replace(/^File:/,''),url:i.thumburl,page:i.descriptionurl,topic};
  return acceptable(file,topic)?file:null;
}
function getTopic(topic,visited=new Set()) {
  if(visited.has(topic))return null;
  visited.add(topic);
  if(['Ariadne','Vulcan (mythology)'].includes(topic))return commonsFile(topic)||wikiFile(topic);
  if(topic==='Person')return getTopic('Crowd',visited);
  const exact=wikiFile(topic)||commonsFile(topic);
  return exact|| (aliases.has(topic)?getTopic(aliases.get(topic),visited):null);
}
const selections={};
let noImage=0;
for(const [n,d] of Object.entries(details)) {
  let selected=getTopic(d.topic);
  // Prefer exact article artwork over a broad stand-in, except for hand-picked stories.
  if(!d.originImage && selected?.topic!==d.topic && d.word.length>3) {
    const p=wikiFile(d.word);
    const description=wiki[d.word]?.terms?.description?.[0]||'';
    if(p&&description&&!/(?:film|album|song|band|television|video game|disambiguation|surname|given name)/i.test(description))selected=p;
  }
  if(!selected && d.word.length>3) {
    const p=wikiFile(d.word);
    if(p&&!(wiki[d.word]?.terms?.description?.[0]||'').match(/(?:film|album|song|band|television|video game|disambiguation|surname|given name)/i)) selected=p;
  }
  if(!selected) {
    noImage++;
    // A neutral study photograph remains only as a clear visual prompt, never evidence for origins.
    selected=getTopic('Book');
  }
  if(!selected)throw Error('Book fallback missing');
  if(!selected.name)throw Error('Image filename missing');
  const page='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(selected.name.replace(/ /g,'_'));
  selections[n]={...selected,page,caption:special[n]||'意味を思い出すためのイメージ',historical:Boolean(special[n]),generic:selected.topic==='Book'&&d.topic!=='Book'};
}
fs.writeFileSync('scripts/.etymology-image-selections.json',JSON.stringify(selections,null,2));
const unique=[...new Set(Object.values(selections).map(x=>x.name))];
fs.writeFileSync('scripts/.etymology-image-files.json',JSON.stringify(unique));
console.log(`Selected ${Object.keys(selections).length} images using ${unique.length} unique files; generic fallback ${noImage}.`);
