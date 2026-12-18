import fs from 'node:fs';
const read=path=>JSON.parse(fs.readFileSync(path,'utf8').replace(/^\uFEFF/,''));
const details=read('scripts/.etymology-details.json');
const selections=read('scripts/.etymology-image-selections.json');
const credits=read('scripts/.etymology-image-credits.json');
const candidates=read('scripts/.etymology-photo-candidates.json');
const wiki=read('scripts/.wiki-images.json');
const commons=read('scripts/.commons-images.json');
const selected = new Map();
for(const row of fs.readFileSync('scripts/etymology-photo-picks.tsv','utf8').trim().split(/\r?\n/)) {
  if(!row||row.startsWith('#'))continue;
  const [topic,name]=row.split('|');
  const photos=candidates[topic]||[];
  const choice=photos.find(x=>x.name===name);
  if(!choice) throw Error(`Unknown selected photo: ${topic}: ${name}`);
  selected.set(topic,choice);
}
const safeOriginal = new Set(['Ariadne','Vulcan (mythology)','Hygieia','Fortuna','Mentor (Odyssey)','Amber','Toga','Milky Way','Oak','Astrology','Chaos (cosmogony)','Four temperaments','Roman currency','Road junction']);
const originalByTopic = new Map(Object.values(selections).map(x=>[x.topic,x]));
const exactWords=new Set(['throw','judge','guess','wept','retail','vehicle','hug','soil','volume','mass','envelope','questionnaire','vending machine','alarm','frustrate','ankle','forehead','lung','committee','negotiate','prison','debris','applause','cattle','craft','mold','stroke','headquarters','astronomy','dormitory','grasp','wilderness','owl','mammal','textile','fabric','optimistic','fraction','tomb','masterpiece','prose','neuron','conspiracy','asteroid','peninsula','extrovert','autograph','friction','dye','coast','reef','tomb','recipe','spouse','pilgrim','prophet']);
const aliases = new Map(fs.readFileSync('scripts/etymology-image-aliases.tsv','utf8').trim().split(/\r?\n/).filter(l=>!l.startsWith('#')).map(l=>l.split('|')));
for(const line of fs.readFileSync('scripts/etymology-photo-fallbacks.tsv','utf8').trim().split(/\r?\n/)){
 if(!line||line.startsWith('#'))continue;
 const [a,b]=line.split('|');aliases.set(a,b);
}
function photo(topic,visited=new Set()){
 if(visited.has(topic))return null;visited.add(topic);
 const picked=selected.get(topic);
 if(picked) {
  credits[picked.name]={url:picked.url,page:picked.page,artist:picked.artist,license:picked.license,licenseUrl:picked.licenseUrl};
  return {name:picked.name,topic,url:picked.url,page:picked.page};
 }
 const preferred=aliases.has(topic)?photo(aliases.get(topic),visited):null;
 if(preferred)return preferred;
 const existing=originalByTopic.get(topic);
 if(existing && credits[existing.name])return existing;
 const page=wiki[topic]||wiki[topic.toLowerCase()];
 const file=page?.pageimage;
 if(file&&credits[file])return {name:file,topic,url:credits[file].url,page:credits[file].page};
 const entry=commons[topic];
 const name=entry?.title?.replace(/^File:/,'');
 if(name&&credits[name])return {name,topic,url:credits[name].url,page:credits[name].page};
 return null;
}
let changed=0;
let unavailable=0;
for(const [n,d] of Object.entries(details)){
 const old=selections[n];
 if(d.originImage&&safeOriginal.has(d.topic))continue;
 const article=wiki[d.word];
 const exactName=article?.pageimage;
 const exactCredit=credits[exactName];
 const exact=exactWords.has(d.word)&&exactCredit&&/^(CC BY|CC0|Public domain|No restrictions)/i.test(exactCredit.license)
   ? {name:exactName,topic:d.word,url:exactCredit.url,page:exactCredit.page}:null;
 const replacement=exact||photo(d.topic);
 if(replacement&&replacement.name!==old.name){
  selections[n]={...replacement,caption:d.originImage?old.caption:'意味を思い出すためのイメージ',historical:old.historical,generic:false};
  changed++;
 }else if(!replacement){unavailable++;}
}
fs.writeFileSync('scripts/.etymology-image-selections.json',JSON.stringify(selections,null,2));
fs.writeFileSync('scripts/.etymology-image-credits.json',JSON.stringify(credits));
console.log(`Changed ${changed} visual assignments; ${unavailable} kept existing image; ${selected.size} selected photo themes.`);
