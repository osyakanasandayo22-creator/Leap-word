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
vm.runInContext(fs.readFileSync('etymology.js','utf8'),context);
vm.runInContext(fs.readFileSync('etymology-details.js','utf8'),context);
vm.runInContext(fs.readFileSync('example-images.js','utf8'),context);
vm.runInContext(fs.readFileSync('pronunciations.js','utf8'),context);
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
assert.equal(vm.runInContext('normalizeAnswer(" ＡＧＲＥＥ ", "jaToEn")',context),'agree');
for (const [input, correct, expected] of [
 ['agree', 'agree', 100], ['agreex', 'agree', 83], ['agxree', 'agree', 83],
 ['gree', 'agree', 80], ['argee', 'agree', 80], ['zzzzz', 'agree', 0],
 ['', 'agree', 0], ['ＡＧＲＥＥ', 'agree', 100], ['one  day', 'one day', 100],
 ['😀a', '😀b', 50]
]) {
 context.matchInput=input;context.matchCorrect=correct;
 assert.equal(vm.runInContext('calcMatchRate(matchInput, matchCorrect, "jaToEn")',context),expected);
}
const etymologies=vm.runInContext('etymologies',context);
for (const n of new Set(all.map(q=>q.wordNo))) assert(etymologies[n]?.trim(), `Missing etymology ${n}`);
const details=vm.runInContext('etymologyDetails',context);
const images=vm.runInContext('etymologyImages',context);
const exampleImages=vm.runInContext('exampleImages',context);
const exampleAssets=vm.runInContext('exampleImageAssets',context);
assert.equal(Object.keys(exampleImages).length,all.length);
const usedExamplePages=new Set(), usedExampleUrls=new Set();
for(const q of all){
 const selection=exampleImages[q.wordNo+'|'+q.sentence];
 assert(selection,`Unregistered question ${q.wordNo}`);
 assert(selection?.caption && !selection.caption.includes('意味を思い出すため'),`Missing caption ${q.wordNo}`);
 const picture=exampleAssets[selection.image]||images[selection.image];
 assert(picture?.url && picture.page && picture.license && picture.artist,`Missing example image ${q.wordNo}`);
 assert(!usedExamplePages.has(picture.page) && !usedExampleUrls.has(picture.url),`Reused image: ${q.wordNo}`);
 usedExamplePages.add(picture.page); usedExampleUrls.add(picture.url);
}
for(const n of [572,615,634,872,1095,1214]){
 const selections=all.filter(q=>q.wordNo===n).map(q=>exampleImages[q.wordNo+'|'+q.sentence].image);
 assert.equal(new Set(selections).size,selections.length,`Distinct pictures for senses of ${n}`);
}
for(const [n,meaning,image] of [[634,'あくびをする','yawning'],[634,'あくび','yawn-noun'],[872,'（〜に）満足して','happy-at-work'],[872,'中身','bag-contents'],[1095,'特性','dissolving-sugar'],[1095,'所有地','private-property'],[1095,'財産','patent']]){
 const q=all.find(q=>q.wordNo===n && q.meaning===meaning);
 assert.equal(exampleImages[q.wordNo+'|'+q.sentence].image,image);
}
const identifyImages=all.filter(q=>q.wordNo===1214).map(q=>exampleImages[q.wordNo+'|'+q.sentence]);
assert.equal(identifyImages.find(s=>s.caption.includes('指紋')).image,'35d66d723e0a4e3a');
assert.equal(exampleImages['1214|(   ) with that character'].image,'movie-empathy');
assert.match(exampleImages['1214|(   ) with that character'].caption,/感情移入/);
for(const q of all){
 const selection=exampleImages[q.wordNo+'|'+q.sentence];
 if(selection?.image==='35d66d723e0a4e3a'){
  assert.match(q.jp,/指紋|鑑識|身元/,`Fingerprint image used for unrelated example ${q.wordNo}`);
 }
}
for (const n of new Set(all.map(q=>q.wordNo))) {
 const detail=details[n];
 assert(detail?.story?.length>20,`Missing explanation ${n}`);
 assert.match(detail.source,/^https:\/\//,`Missing origin source ${n}`);
 const picture=images[detail.image];
 assert(picture?.license&&picture?.page&&picture?.url,`Missing credited image ${n}`);
 assert.match(picture.url,/^https:\/\/(?:upload|thumb)\.wikimedia\.org\//);
}
for (const q of all) {
 context.question=q;
 const reading=vm.runInContext('getPronunciation(question)',context);
 assert.match(reading,/^[\p{Script=Katakana}ー・／]+$/u,`Invalid reading: ${q.word}: ${reading}`);
}
const meanings = new Map(fs.readFileSync('scripts/headword-meanings.txt','utf8').trim().split(/\r?\n/).map(line => [+line.slice(0,4),line.slice(5).split('|')]));
for (const [n,senses] of meanings) {
 const group=all.filter(q=>q.wordNo===n);
 assert.deepEqual(Array.from(group,q=>q.meaning),senses.length===1?Array.from(group,()=>senses[0]):senses);
}
// Exercise post-judgment behavior without external audio or animation timing.
vm.runInContext('triggerScene = () => {}; runWordAnimation = () => 0; primeAudio = () => {}; playJudgeSound = () => {}; speakWord = () => {}; speakJapanese = () => {};',context);
const pending=[];
context.setTimeout=(callback, delay)=>{pending.push({callback,delay});return pending.length};
for (const mode of ['jaToEn','enToJa']) {
 for (const enabled of [false,true]) {
  direction=mode;
  el('etymologyToggle').checked=enabled;
  el('etymologyToggle').listeners.change();
  assert.equal(saved.get('quizEtymology'),enabled?'1':'0');
  vm.runInContext('startQuizWithWords(getAllWords().filter(e=>e.wordNo===1))',context);
  assert(el('etymology').classList.contains('hidden'));
  el('answerInput').value=vm.runInContext('getCorrectAnswer(currentUnit[0])',context);
  el('judgeBtn').onclick();
  const visible=enabled&&mode==='jaToEn';
  assert.equal(!el('etymology').classList.contains('hidden'),visible);
  assert.equal(el('meaning').textContent,'意味：賛成する');
  for (const {callback} of pending.splice(0).sort((a,b)=>a.delay-b.delay)) callback();
  assert.equal(vm.runInContext('currentIndex',context),visible?0:1);
  if (visible) {
   assert.match(el('etymologyStory').textContent,/gré/);
   assert(el('exampleImagePanel').classList.contains('hidden'));
   assert.equal(el('nextBtn').disabled,false);
   el('nextBtn').onclick();
   assert(el('etymology').classList.contains('hidden'));
  }
 }
}
for (const mode of ['jaToEn','enToJa']) {
 for (const enabled of [false,true]) {
  direction=mode;
  el('etymologyToggle').checked=false;
  el('pronunciationToggle').checked=enabled;
  el('pronunciationToggle').listeners.change();
  assert.equal(saved.get('quizPronunciation'),enabled?'1':'0');
  vm.runInContext('startQuizWithWords(getAllWords().filter(e=>e.wordNo===1))',context);
  assert.equal(!el('pronunciation').classList.contains('hidden'),enabled&&mode==='enToJa');
  el('answerInput').value=vm.runInContext('getCorrectAnswer(currentUnit[0])',context);
  el('judgeBtn').onclick();
  assert.equal(!el('pronunciation').classList.contains('hidden'),enabled);
  if (enabled) assert.equal(el('pronunciation').textContent,'読み方：アグリー');
  for (const {callback} of pending.splice(0).sort((a,b)=>a.delay-b.delay)) callback();
  assert.equal(vm.runInContext('currentIndex',context),enabled&&mode==='jaToEn'?0:1);
 }
}
for(const mode of ['jaToEn','enToJa']){
 direction=mode;
 el('pronunciationToggle').checked=false;
 el('etymologyToggle').checked=false;
 el('imageToggle').checked=true;
 el('imageToggle').listeners.change();
 assert.equal(saved.get('quizImage'),'1');
 vm.runInContext('startQuizWithWords(getAllWords().filter(e=>e.wordNo===615))',context);
 assert(el('exampleImagePanel').classList.contains('hidden'));
 el('answerInput').value=vm.runInContext('getCorrectAnswer(currentUnit[0])',context);
 el('judgeBtn').onclick();
 assert(!el('exampleImagePanel').classList.contains('hidden'));
 assert(el('quiz').classList.contains('with-example-image'));
 assert(el('etymology').classList.contains('hidden'));
 assert.match(el('exampleImageCaption').textContent,/誘惑.*我慢/);
 assert.match(el('exampleImage').src,/^https:\/\/images\.pexels\.com\//);
 assert.match(el('exampleImageSource').href,/^https:\/\/www\.pexels\.com\//);
 el('exampleImage').onerror();
 assert(el('exampleImage').classList.contains('hidden'));
 assert.match(el('exampleImageCaption').textContent,/出典リンク/);
 for(const {callback} of pending.splice(0).sort((a,b)=>a.delay-b.delay)) callback();
 assert.equal(vm.runInContext('currentIndex',context),0);
 el('nextBtn').onclick();
 assert(el('exampleImagePanel').classList.contains('hidden'));
 assert(!el('quiz').classList.contains('with-example-image'));
}
direction='jaToEn';
el('imageToggle').checked=true;
el('imageToggle').listeners.change();
context.unassignedQuestion=all[0];
const unassignedKey=context.unassignedQuestion.wordNo+'|'+context.unassignedQuestion.sentence;
const originalSelection=exampleImages[unassignedKey];
exampleImages[unassignedKey]=null;
vm.runInContext('startQuizWithWords([unassignedQuestion])',context);
el('answerInput').value=vm.runInContext('getCorrectAnswer(currentUnit[0])',context);
el('judgeBtn').onclick();
assert(el('exampleImagePanel').classList.contains('hidden'));
assert(!el('quiz').classList.contains('with-example-image'));
for(const {callback} of pending.splice(0).sort((a,b)=>a.delay-b.delay)) callback();
exampleImages[unassignedKey]=originalSelection;
el('settingsPanel').classList.add('hidden');
el('settingsToggle').listeners.click();
assert(!el('settingsPanel').classList.contains('hidden'));
el('settingsToggle').listeners.click();
assert(el('settingsPanel').classList.contains('hidden'));
for (const [n,meaning,expected] of [[581,'鉛','レッド'],[581,'生活を送る','リード'],[292,'小さな','マイニュート']]) {
 context.question=all.find(q=>q.wordNo===n&&q.meaning===meaning);
 assert.equal(vm.runInContext('getPronunciation(question)',context),expected);
}
// Cache paths must resolve beneath a nested deployment directory and exist locally.
const sw=fs.readFileSync('serviceworker.js','utf8'),swContext={self:{addEventListener(){}}};
vm.runInNewContext(sw+';self.paths=urlsToCache;',swContext);
for(const path of swContext.self.paths){assert(path.startsWith('./'));if(path!=='./')assert(fs.existsSync(path),`Missing cached file ${path}`)}
assert(fs.readFileSync('index.html','utf8').includes("register('./serviceworker.js')"));
console.log(`PASS: ${all.length} questions; 900 consecutive new headwords; ${all.filter(e=>e.wordNo>=1401).length} new questions; bidirectional cards/range start; service worker asset paths.`);
