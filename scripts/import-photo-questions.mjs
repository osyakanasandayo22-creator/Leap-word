import fs from 'node:fs';
import vm from 'node:vm';
import { serializeUnits } from './question-data.mjs';
const BLANK='(   )';
const headwords=new Map();
for(const line of fs.readFileSync('scripts/photo-word-index.txt','utf8').trim().split(/\r?\n/)){
 const [first,...words]=line.split(' ');
 words.forEach((w,i)=>{if(headwords.has(+first+i))throw Error(`Duplicate number ${+first+i}`);headwords.set(+first+i,w)});
}
function unbrace(text){
 const matches=[...text.matchAll(/\{([^{}]+)\}/g)];
 if(matches.length!==1)throw Error(`Expected one answer: ${text}`);
 return {text:text.replace(/\{([^{}]+)\}/,'$1'),blank:text.replace(/\{([^{}]+)\}/,BLANK),answer:matches[0][1]};
}
const files=['questions-1401-1600.tsv','questions-1601-1808.tsv','questions-1809-2000.tsv','questions-supplement.tsv'];
const entries=[];
for(const file of files)for(const [i,line] of fs.readFileSync('scripts/'+file,'utf8').split(/\r?\n/).entries()){
 if(!line||line.startsWith('#'))continue;
 const fields=line.split('|');if(fields.length!==3)throw Error(`${file}:${i+1}: invalid field count`);
 const [n,en,jp]=fields,eng=unbrace(en),ja=unbrace(jp);
 if(!headwords.has(+n))throw Error(`Unknown word number ${n}`);
 entries.push({wordNo:+n,word:eng.answer,meaning:ja.answer,sentence:eng.blank,jp:ja.text,jpBlank:ja.blank,jpAnswer:ja.answer});
}
const missing=[...headwords.keys()].filter(n=>!entries.some(e=>e.wordNo===n));
if(missing.length)throw Error(`Missing: ${missing}`);
entries.sort((a,b)=>a.wordNo-b.wordNo);
const meanings = new Map();
for (const line of fs.readFileSync('scripts/headword-meanings.txt','utf8').trim().split(/\r?\n/)) {
 const [number, ...parts] = line.split(' ');
 const senses = parts.join(' ').split('|');
 if (meanings.has(+number) || senses.some(s => !s.trim())) throw Error(`Invalid meanings for ${number}`);
 meanings.set(+number, senses);
}
for (const number of headwords.keys()) {
 const questions = entries.filter(e => e.wordNo === number);
 const senses = meanings.get(number);
 if (!senses || (senses.length !== 1 && senses.length !== questions.length)) {
  throw Error(`Meaning count mismatch: ${number}: ${senses?.length} vs ${questions.length}`);
 }
 questions.forEach((question, i) => { question.meaning = senses.length === 1 ? senses[0] : senses[i]; });
}
const seen=new Set();for(const e of entries){const key=e.wordNo+'|'+e.sentence;if(seen.has(key))throw Error(`Duplicate question: ${key}`);seen.add(key)}
const file='script.js';let code=fs.readFileSync(file,'utf8');
const start=code.indexOf('const units = '),state=code.indexOf('// ====== 状態 ======'),end=code.lastIndexOf('};',state)+2;
if(start<0||end<5)throw Error('Could not find units block');
const units=vm.runInNewContext(code.slice(start,end)+'\n units;');
for(const key of Object.keys(units)){units[key]=units[key].filter(e=>e.wordNo<1401);if(!units[key].length)delete units[key]}
for(const e of entries){const key=1401+Math.floor((e.wordNo-1401)/100)*100;(units[key]??=[]).push(e)}
code=code.slice(0,start)+serializeUnits(units)+code.slice(end);
fs.writeFileSync(file,code);
for(let min=1401;min<=2300;min+=100)fs.writeFileSync(`scripts/words-${min}-${Math.min(min+99,2300)}.json`,JSON.stringify(entries.filter(e=>e.wordNo>=min&&e.wordNo<min+100),null,2)+'\n');
console.log(`Imported ${entries.length} questions for ${headwords.size} headwords (1401–2300).`);
