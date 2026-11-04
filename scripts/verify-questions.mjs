import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('script.js','utf8');
class Element {
 constructor(){this.value='';this.checked=false;this.style={setProperty(){}};this.dataset={};this.children=[];this.textContent='';this.listeners={};const values=new Set();this.classList={add:(...s)=>s.forEach(x=>values.add(x)),remove:(...s)=>s.forEach(x=>values.delete(x)),contains:s=>values.has(s),toggle:(s,on)=>{on??=!values.has(s);on?values.add(s):values.delete(s);return on}}}
 addEventListener(name,fn){this.listeners[name]=fn}
 appendChild(el){this.children.push(el);return el}
 remove(){} focus(){} setAttribute(){} removeAttribute(){}
 querySelector(){return null} querySelectorAll(){return []}
 getBoundingClientRect(){return {width:400,height:200,left:0,top:0}}
}
const elements=new Map(),el=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id)};
let direction='jaToEn';const saved=new Map();
const context=vm.createContext({console,performance:{now:()=>1000},setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:()=>0,cancelAnimationFrame(){},
 document:{getElementById:el,querySelector:s=>s.includes('quizDirection')?{value:direction}:s.includes('rangeMode')?{value:'normal'}:el(s),querySelectorAll:()=>[],addEventListener(){},createElement:()=>new Element(),body:new Element()},
 localStorage:{getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,String(v))},
 window:{innerWidth:1000,innerHeight:800,speechSynthesis:{getVoices:()=>[],cancel(){},speak(){},addEventListener(){},removeEventListener(){}},matchMedia:()=>({matches:false}),addEventListener(){}},
 Audio:function(){this.play=()=>Promise.resolve();this.pause=()=>{}},SpeechSynthesisUtterance:function(){},getComputedStyle:()=>({getPropertyValue:()=>''})});
vm.runInContext(source,context);
const all=vm.runInContext('getAllWords()',context);
assert.equal(new Set(all.filter(e=>e.wordNo>=1401).map(e=>e.wordNo)).size,900);
for(let n=1401;n<=2300;n++)assert(all.some(e=>e.wordNo===n),`Missing new word ${n}`);
const keys=new Set();
for(const e of all){
 assert.equal(e.sentence.split('(   )').length,2,`English blank ${e.wordNo}`);
 assert.equal(e.jpBlank.split('(   )').length,2,`Japanese blank ${e.wordNo}`);
 assert.equal(e.jpBlank.replace('(   )',e.jpAnswer),e.jp,`Translation reconstruction ${e.wordNo}`);
 const key=e.wordNo+'|'+e.sentence;assert(!keys.has(key),`Duplicate ${key}`);keys.add(key);
 context.question=e;
 assert.equal(vm.runInContext('formatJpBlankForDisplay(question.jpBlank, question.jp, question.jpAnswer)',context),e.jpBlank);
 assert.equal(vm.runInContext('sentenceForDisplay(question)',context),e.sentence.replace('(   )',e.word));
}
// Exercise the actual range-start handler and the actual card renderer in both directions.
el('rangeStart').value='1401';el('rangeEnd').value='2300';
for(const mode of ['jaToEn','enToJa']){
 direction=mode;
 await el('rangeTestBtn').listeners.click();
 assert.equal(vm.runInContext('currentUnit.length',context),1276);
 assert.equal(el('sentence').textContent,mode==='enToJa'?'assert that French cuisine is the world\'s best':'(   ) that French cuisine is the world\'s best');
 assert.equal(el('jp').textContent,mode==='enToJa'?'フランス料理は世界で一番だと(   )':'フランス料理は世界で一番だと主張する');
 assert.equal(vm.runInContext('getCorrectAnswer(currentUnit[0])',context),mode==='enToJa'?'主張する':'assert');
}
for(const n of [1401,1600,1808,2000,2001,2300]){
 context.wordNumber=n;
 vm.runInContext('startQuizWithWords(getAllWords().filter(e=>e.wordNo===wordNumber))',context);
 assert.match(el('progress').textContent,new RegExp('No\\.'+n));
}
assert.equal(vm.runInContext('normalizeAnswer(" ＶＩＡＢＬＥ ", "enToJa")',context),'VIABLE');
assert.equal(vm.runInContext('normalizeAnswer(" Viable ", "jaToEn")',context),'viable');
// Cache paths must resolve beneath a nested deployment directory and exist locally.
const sw=fs.readFileSync('serviceworker.js','utf8'),swContext={self:{addEventListener(){}}};
vm.runInNewContext(sw+';self.paths=urlsToCache;',swContext);
for(const path of swContext.self.paths){assert(path.startsWith('./'));if(path!=='./')assert(fs.existsSync(path),`Missing cached file ${path}`)}
assert(fs.readFileSync('index.html','utf8').includes("register('./serviceworker.js')"));
console.log(`PASS: ${all.length} questions; 900 consecutive new headwords; ${all.filter(e=>e.wordNo>=1401).length} new questions; bidirectional cards/range start; service worker asset paths.`);
