import fs from 'node:fs';
import vm from 'node:vm';
import { serializeUnits } from './question-data.mjs';
const file='script.js',B='(   )';let code=fs.readFileSync(file,'utf8');
const end=code.lastIndexOf('};',code.indexOf('// ====== 状態 ======'))+2;
const units=vm.runInNewContext(code.slice(0,end)+'\n units;');
for(const key of Object.keys(units))units[key]=units[key].filter((e,i,arr)=>arr.findIndex(x=>x.wordNo===e.wordNo&&x.sentence===e.sentence)===i);
// Rebuild from the saved originals so refinement of the matching rules is repeatable.
if(fs.existsSync('scripts/legacy-repair-log.json'))for(const old of JSON.parse(fs.readFileSync('scripts/legacy-repair-log.json','utf8'))){
 const e=Object.values(units).flat().find(e=>e.wordNo===old.wordNo&&e.sentence===old.sentence);
 if(e){Object.assign(e,old.before);if(e.jp.includes(e.jpAnswer))e.jpBlank=e.jp.replace(e.jpAnswer,B)}
}
const changes=[];
const manual=fs.existsSync('scripts/legacy-corrections.tsv')?fs.readFileSync('scripts/legacy-corrections.tsv','utf8').split(/\r?\n/).filter(l=>l&&!l.startsWith('#')).map(l=>l.split('|')):[];
const escaped=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function candidates(e){
 const result=[];
 for(let meaning of e.meaning.replace(/（[^）]*）|\([^)]*\)/g,'').split(/[，,、]/)){
  meaning=meaning.trim().replace(/^[〜～~]+(?:から|まで|より|を|に|が|と|で|へ|の)?/,'').replace(/^[〜～~]+/,'');
  if(!meaning||/[〜～~]/.test(meaning)||['する','なる','ある','いる','こと','もの','人','的'].includes(meaning))continue;
  let variants=[meaning];
  if(meaning.endsWith('する')){let stem=meaning.slice(0,-2);variants.push(stem,stem+'した',stem+'している',stem+'していた',stem+'し',stem+'される',stem+'された',stem+'されている',stem+'させる')}
  const endings={う:['う','った','っている','っていた','わない','います'],く:['く','いた','いている','いていた','かない'],ぐ:['ぐ','いだ','いでいる'],す:['す','した','している','していた','さない'],つ:['つ','った','っている','っていた'],ぬ:['ぬ','んだ','んでいる'],ぶ:['ぶ','んだ','んでいる'],む:['む','んだ','んでいる','んでいた'],る:['る','た','ている','ていた','られる','られた','ない','った','っている','っていた','らない']};
  if(endings[meaning.at(-1)])variants.push(...endings[meaning.at(-1)].map(t=>meaning.slice(0,-1)+t));
  if(meaning.endsWith('い'))variants.push(...['い','く','かった','くない','くなかった','くなっている'].map(t=>meaning.slice(0,-1)+t));
  if(meaning.endsWith('な'))variants.push(meaning.slice(0,-1),meaning.slice(0,-1)+'に',meaning.slice(0,-1)+'だ');
  for(const answer of variants){if(!answer)continue;const pos=e.jp.indexOf(answer);if(pos>=0){if(/[ぁ-ゖ]$/.test(answer)&&/^[ぁ-ゖ]/.test(e.jp.slice(pos+answer.length)))continue;const inParen=e.jp.slice(0,pos).lastIndexOf('（')>e.jp.slice(0,pos).lastIndexOf('）');result.push({answer,meaning,score:answer.length+(inParen?-100:0)})}}
 }
 return result.sort((a,b)=>b.score-a.score);
}
for(const e of Object.values(units).flat().filter(e=>e.wordNo<=1400)){
 const before={...e};
 if(e.wordNo===860&&e.sentence==='decades of research')e.word='decades';
 const fix=manual.find(([n,selector])=>+n===e.wordNo&&e.sentence.includes(selector));
 if(fix){const [,selector,value,meaning,en]=fix;const marked=value.includes('{')?value:e.jp.replace(value,'{'+value+'}');if(en)e.sentence=en;const match=marked.match(/\{([^{}]+)\}/);if(!match)throw Error(`Bad correction ${fix}`);e.jpAnswer=match[1];e.jp=marked.replace(/\{([^{}]+)\}/,'$1');e.jpBlank=marked.replace(/\{([^{}]+)\}/,B);if(meaning)e.meaning=meaning}
 else{
  const options=candidates(e),best=options[0];
  if(best&&best.score>0){e.jpAnswer=best.answer;e.meaning=best.meaning}
  if(e.jp.includes(e.jpAnswer))e.jpBlank=e.jp.replace(e.jpAnswer,B);
 }
 if(JSON.stringify(before)!==JSON.stringify(e))changes.push({wordNo:e.wordNo,sentence:e.sentence,before:{jp:before.jp,jpAnswer:before.jpAnswer,meaning:before.meaning},after:{jp:e.jp,jpAnswer:e.jpAnswer,meaning:e.meaning}});
}
const oweUnit=Object.values(units).find(arr=>arr.some(e=>e.wordNo===978));
if(oweUnit&&!oweUnit.some(e=>e.wordNo===978&&e.sentence==='I (   ) him 2,000 yen.')){
 const e=oweUnit.find(e=>e.wordNo===978&&e.sentence==='I (   ) 2,000 yen to him.');
 if(e)oweUnit.splice(oweUnit.indexOf(e)+1,0,{...e,sentence:'I (   ) him 2,000 yen.'});
}
fs.writeFileSync(file,serializeUnits(units)+code.slice(end));
// Keep the reusable Japanese-blank generator from reinstating the former bad answers.
const overrides=JSON.parse(fs.readFileSync('scripts/jp-blank-overrides.json','utf8'));
for(const e of Object.values(units).flat().filter(e=>e.wordNo<=1400))overrides[e.wordNo+'|'+e.sentence]={jpAnswer:e.jpAnswer,jpBlank:e.jpBlank};
fs.writeFileSync('scripts/jp-blank-overrides.json',JSON.stringify(overrides,null,2)+'\n');
const old=fs.existsSync('scripts/legacy-repair-log.json')?JSON.parse(fs.readFileSync('scripts/legacy-repair-log.json','utf8')):[];
const unique=new Map(old.map(c=>[c.wordNo+'|'+c.sentence,c]));for(const c of changes){const key=c.wordNo+'|'+c.sentence;unique.set(key,{...c,before:unique.get(key)?.before??c.before})}
for(const [key,record] of unique){const e=Object.values(units).flat().find(e=>e.wordNo===record.wordNo&&e.sentence===record.sentence);if(!e){unique.delete(key);continue}record.after={jp:e.jp,jpAnswer:e.jpAnswer,meaning:e.meaning};if(JSON.stringify(record.before)===JSON.stringify(record.after))unique.delete(key)}
fs.writeFileSync('scripts/legacy-repair-log.json',JSON.stringify([...unique.values()],null,2)+'\n');
console.log(`Updated ${changes.length} legacy entries.`);
