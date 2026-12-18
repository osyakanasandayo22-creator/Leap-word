import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync('script.js','utf8');
const end = source.lastIndexOf('};',source.indexOf('// ====== 状態 ======'))+2;
const questions = Object.values(vm.runInNewContext(source.slice(0,end)+';units')).flat();
const old = vm.runInNewContext(fs.readFileSync('etymology.js','utf8')+';etymologies');
const groups = new Map();
for (const q of questions) {
  if (!groups.has(q.wordNo)) groups.set(q.wordNo, []);
  groups.get(q.wordNo).push(q);
}
const headwords = new Map();
for (const line of fs.readFileSync('scripts/photo-word-index.txt','utf8').trim().split(/\r?\n/)) {
  const [n,...words] = line.split(' ');
  words.forEach((word,i) => headwords.set(+n+i,word));
}
const dictionary = new Map();
const dictionaryPath = 'scripts/.ejdict-src/EJDict-master/src';
for (const file of fs.readdirSync(dictionaryPath).filter(f=>f.endsWith('.txt'))) {
  for (const line of fs.readFileSync(dictionaryPath+'/'+file,'utf8').split(/\r?\n/)) {
    const [word,meaning] = line.split('\t');
    if (meaning) for (const spelling of word.split(/,\s*/)) dictionary.set(spelling.toLowerCase(), meaning);
  }
}
const wiki = new Map(fs.readFileSync('scripts/.wiktionary-source.jsonl','utf8').trim().split(/\r?\n/).map(line=>{
  const r=JSON.parse(line); return [r.word,r];
}));
const links = new Map();
for (const r of JSON.parse(fs.readFileSync('scripts/.etymology-source.json','utf8')).words) {
  if (r.etymology_chain.length) links.set(r.word_root.toLowerCase(),r);
}
const manual = new Map();
for (const line of fs.readFileSync('scripts/etymology-stories.tsv','utf8').trim().split(/\r?\n/)) {
  const [number,story,topic] = line.split('|'); manual.set(+number,{story,topic});
}
const imageOverrides = new Map();
for (const line of fs.readFileSync('scripts/etymology-image-overrides.tsv','utf8').trim().split(/\r?\n/)) {
  if (line.startsWith('#')) continue;
  const [topic,numbers]=line.split('|');
  for (const number of numbers.split(/\s+/)) imageOverrides.set(+number,topic);
}
const topics = fs.readFileSync('scripts/etymology-image-topics.tsv','utf8').trim().split(/\r?\n/)
  .filter(line=>!line.startsWith('#')).map(line=>line.split('|'));
const language = {enm:'中英語',ang:'古英語',en:'英語',fro:'古フランス語',frm:'中フランス語',fr:'フランス語',
  xno:'アングロノルマン語',la:'ラテン語','la-lat':'後期ラテン語','la-med':'中世ラテン語','la-new':'新ラテン語',
  grc:'古ギリシャ語',el:'ギリシャ語','gem-pro':'ゲルマン祖語','gmw-pro':'西ゲルマン祖語','ine-pro':'インド・ヨーロッパ祖語',
  non:'古ノルド語',it:'イタリア語',es:'スペイン語',de:'ドイツ語',nl:'オランダ語',sa:'サンスクリット語'};
const roots = {
  'a-':'〜へ・〜に','ab-':'離れる','ad-':'〜へ','ad':'〜へ','ac-':'〜へ','af-':'〜へ','ag-':'〜へ',
  'al-':'〜へ','ap-':'〜へ','as-':'〜へ','at-':'〜へ','ante-':'前に','anti-':'反対に','auto-':'自分で',
  'bi-':'二つ','bene-':'良い','circum-':'周りに','co-':'共に','com-':'共に・強調','con-':'共に・強調',
  'contra-':'反対に','counter-':'反対に','de-':'下へ・取り除く','des-':'取り除く','dis-':'離れて・否定',
  'di-':'二つ・離れる','ex-':'外へ','ex':'外へ','e-':'外へ','en-':'中へ・〜にする','em-':'中へ・〜にする',
  'fore-':'前もって','hyper-':'過剰な','hypo-':'下に','in-':'中へ・否定','im-':'中へ・否定','il-':'中へ・否定',
  'inter-':'間に','intra-':'内に','intro-':'内へ','mal-':'悪い','micro-':'小さい','macro-':'大きい','mis-':'誤って',
  'mono-':'一つ','multi-':'多く','non-':'否定','ob-':'向かって・反対に','ob':'向かって','off-':'離れて',
  'over-':'上・過度','para-':'そばに','per-':'通して・完全に','post-':'後に','pre-':'前に','prae-':'前に',
  'pro-':'前へ・賛成','pro':'前へ','re-':'再び・戻る・強調','retro-':'後ろへ','semi-':'半分',
  'sub-':'下に','super-':'上に','sur-':'上に','syn-':'共に','sym-':'共に','tele-':'遠く','trans-':'越えて',
  'tri-':'三つ','un-':'否定・逆転','under-':'下に','vice-':'代わりに',
  '-able':'〜できる','-ible':'〜できる','-abilis':'〜できる','-ibilis':'〜できる','-al':'〜の','-alis':'〜の',
  '-ance':'状態・行為','-ence':'状態・行為','-ant':'〜する人・もの','-ent':'〜する性質','-ary':'〜に関する',
  '-ate':'〜にする','-ed':'過去・形容詞','-en':'〜にする','-er':'〜する人','-or':'〜する人','-or-':'〜する人',
  '-ful':'〜に満ちた','-hood':'状態','-ic':'〜に関する','-icus':'〜に関する','-ical':'〜に関する',
  '-ify':'〜にする','-ing':'行為・状態','-ion':'行為・状態','-ism':'主義・状態','-ist':'〜する人',
  '-ity':'性質','-ize':'〜化する','-ise':'〜化する','-less':'〜なし','-logy':'学問','-ly':'〜のように',
  '-ment':'行為・結果','-ness':'性質・状態','-ous':'〜の性質','-ship':'関係・状態','-tion':'行為・結果',
  '-tude':'状態','-ure':'行為・結果','-ive':'〜する性質','-y':'性質・状態',
  'facere':'作る・行う','ferre':'運ぶ・耐える','ducere':'導く','mittere':'送る','ponere':'置く','tenere':'保つ',
  'venire':'来る','vadere':'行く','cedere':'進む・譲る','capere':'取る','prehendere':'つかむ','pendere':'つるす・量る',
  'specere':'見る','spectare':'見る','videre':'見る','audire':'聞く','dicere':'言う','scribere':'書く',
  'loqui':'話す','clamare':'叫ぶ','vocare':'呼ぶ','sentire':'感じる','credere':'信じる','scire':'知る',
  'cognoscere':'知る','gnoscere':'知る','nosse':'知る','cogitare':'考える','putare':'考える・整える',
  'jacere':'投げる','iacere':'投げる','trahere':'引く','tractare':'扱う','premere':'押す','pellere':'押す・追う',
  'placere':'喜ばせる','pati':'耐える・苦しむ','patior':'耐える・苦しむ','pater':'父','mater':'母',
  'movere':'動かす','currere':'走る','crescere':'成長する','nasci':'生まれる','vivere':'生きる',
  'vita':'生命','mortis':'死','mori':'死ぬ','manus':'手','cor':'心臓・心','cordis':'心臓・心',
  'corpus':'体','caput':'頭','pedis':'足','pes':'足','oculus':'目','aqua':'水','terra':'地',
  'sol':'太陽','luna':'月','stella':'星','lux':'光','lumen':'光','ignis':'火','flamma':'炎',
  'forma':'形','figura':'形','finis':'終わり・境界','via':'道','porta':'門','domus':'家','civis':'市民',
  'populus':'人々','gens':'民族・種族','natio':'民族・出生','legere':'読む・選ぶ','lex':'法律',
  'regere':'導く・支配する','rex':'王','dormire':'眠る','salvus':'無傷・安全','sanus':'健康',
  'gratus':'喜ばしい・感謝する','bonus':'良い','malus':'悪い','magnus':'大きい','parvus':'小さい',
  'novus':'新しい','vetus':'古い','longus':'長い','brevis':'短い','fortis':'強い','firmus':'堅い',
  'aequus':'等しい','verus':'真実','certus':'確かな','liber':'自由','plenus':'満ちた','vacuum':'空の',
  'tangere':'触れる','tangō':'触れる','rumpere':'壊す','frangere':'折る','solvere':'ほどく・解く',
  'stringere':'縛る・締めつける','ligare':'結ぶ','nectere':'結ぶ','jungere':'結ぶ','jungō':'結ぶ',
  'claudere':'閉じる','cludere':'閉じる','aperire':'開く','portare':'運ぶ','portō':'運ぶ',
  'currō':'走る','currere':'走る','cautus':'用心深い','cavere':'用心する','cavus':'空洞',
  'scribō':'書く','dīcō':'言う','veniō':'来る','dūcō':'導く','ferō':'運ぶ','faciō':'作る',
  'monos':'一つ','logos':'言葉・学問','bios':'生命','phobos':'恐れ','chronos':'時間','khronos':'時間',
  'psyche':'心・魂','psykhe':'心・魂','soma':'体','pathos':'苦痛・感情','physis':'自然','ge':'地球',
  'genos':'種族・出生','graph':'書く','graphein':'書く','metron':'測る','technē':'技術',
  'polis':'都市','demos':'民衆','kratos':'力・支配','therme':'熱','hydor':'水','helios':'太陽',
  'aster':'星','astron':'星','theos':'神','anthropos':'人間','philos':'愛する','sophia':'知恵',
  'phone':'音・声','phōnē':'音・声','tropos':'向き・変化','nomos':'法・規則','oikos':'家',
  'kardia':'心臓','demos':'民衆','morphē':'形','morphe':'形','topos':'場所','arkhein':'支配する',
  'archē':'始まり・支配','homo':'同じ','hetero':'異なる','eu':'良い','dys':'悪い',
  'candidus':'白い','robur':'オーク・強さ','materia':'木材・材料','votum':'誓い・願い','vōtum':'誓い・願い',
  'bulga':'革袋','bulla':'印章・球','regula':'物差し・まっすぐな棒','genus':'種類・種族',
  'kind':'種類・性質','sentence':'文・判決','amber':'琥珀','skill':'技術・技能','govern':'治める',
  'gubernare':'舵を取る・統治する','societas':'仲間の集まり','socius':'仲間',
  'populus':'人々','census':'評価・人口調査','cēnsus':'評価・人口調査',
  'status':'状態・立ち位置','stare':'立つ','valere':'価値がある・強い','valeō':'価値がある・強い',
  'habere':'持つ','habitus':'状態・身につけたもの','dare':'与える','tradere':'手渡す',
  'facio':'作る・行う','factio':'作ること','facies':'顔・表面','factum':'行為',
  'spatium':'空間・広がり','rigidus':'硬い','stabilis':'安定している','stabilio':'安定させる',
  'celebrare':'盛んに祝う','celebratus':'祝われた','ars':'技術・技芸','artificium':'技術・技芸',
  'medicus':'医師','mederi':'治療する','condicio':'条件・取り決め','conditio':'条件',
  'condere':'建てる・蓄える','cēdere':'進む・譲る','partiri':'分ける','partis':'部分',
  'sistere':'立たせる','sistō':'立つ・立たせる','statuō':'定める・設立する',
  'tractus':'引かれたもの','trahō':'引く','traicere':'投げ渡す','iacere':'投げる',
  'jacio':'投げる','jectus':'投げられた','iacit':'投げる','iacit':'投げる',
  'scandere':'登る','salire':'跳ぶ','saltare':'跳ぶ・踊る','ambulare':'歩く',
  'flectere':'曲げる','flectō':'曲げる','reflectere':'曲げ返す','volvere':'回す・巻く',
  'vertere':'向きを変える','versare':'向きを変える','vertō':'向きを変える',
  'volare':'飛ぶ','volo':'望む','velle':'望む','voluntas':'意志','voluntarius':'自発的な',
  'placare':'なだめる','placitus':'好ましい','levare':'軽くする・持ち上げる','levis':'軽い',
  'levatus':'持ち上げられた','alleviatus':'軽くされた','gravis':'重い','gravitas':'重さ',
  'gravitas':'重さ','tristis':'悲しい','laetus':'喜ばしい','felix':'幸運な',
  'gaudere':'喜ぶ','dolere':'痛む','dolor':'苦痛','ira':'怒り','timere':'恐れる',
  'terreo':'怖がらせる','terrere':'怖がらせる','horrere':'身震いする',
  'anxius':'心配している','angere':'締めつける・苦しめる','miser':'悲惨な',
  'compati':'共に苦しむ','passio':'苦しみ・感情','pax':'平和','hostis':'敵',
  'amicus':'友人','amare':'愛する','afficere':'作用する・感情を動かす',
  'sensum':'感じられたこと','sensus':'感覚・意味','sentio':'感じる',
  'memor':'覚えている','memoria':'記憶','monere':'注意する・警告する',
  'mentis':'心','mens':'心','anima':'息・魂','animus':'心・精神','soul':'魂・心',
  'intellectus':'理解','intellegere':'理解する','legere':'読む・選ぶ','legō':'読む・選ぶ',
  'discere':'学ぶ','docere':'教える','doctrina':'教え','doctus':'学んだ',
  'cultura':'耕すこと・育てること','colere':'耕す・住む','cultus':'手入れ・崇拝',
  'artis':'技術・芸術','literatura':'文字・文学','littera':'文字','gramma':'文字',
  'scientia':'知識','sapere':'知る・味わう','sapiens':'賢い','sophos':'賢い','philosophia':'知恵を愛すること',
  'notus':'知られた','nota':'印・目印','signum':'印・合図','signare':'印をつける',
  'probare':'試す・証明する','probatio':'試験・証明','testis':'証人',
  'certare':'競う','judex':'裁判官','iudex':'裁判官','judicare':'判断する','iudicare':'判断する',
  'jus':'法・権利','ius':'法・権利','juris':'法・権利','iuris':'法・権利',
  'lex':'法','legis':'法','legalis':'法に関する','crimen':'告発・罪','culpa':'過失・罪',
  'damnum':'損害','damnare':'非難する・有罪にする','poena':'罰','pena':'罰',
  'libertas':'自由','liberare':'解放する','servus':'奴隷・召使い','servare':'守る・保つ','servire':'仕える',
  'officium':'務め・職務','opus':'仕事・作品','operari':'働く','opera':'働き・仕事',
  'labor':'労働・苦労','laborare':'働く','negotium':'仕事・商売','mercari':'売買する',
  'mercatus':'市場','merx':'商品','pretium':'価格・報酬','pecunia':'金銭','pecus':'家畜',
  'moneta':'貨幣・造幣所','capitalis':'頭・主要な','capitis':'頭','civitas':'市民の共同体',
  'urbs':'都市','urbanus':'都市の','rusticus':'田舎の','ager':'畑・土地','agricola':'農夫',
  'natura':'自然・生まれつきの性質','naturalis':'自然の','natus':'生まれた','natiō':'民族・出生',
  'genere':'生み出す','gignere':'生み出す','generare':'生み出す','generosus':'高貴な',
  'familia':'家族・家の者','puer':'子ども','juvenis':'若い','senex':'年老いた','senior':'年長の',
  'senatus':'元老院','primus':'最初の','princeps':'第一人者','principium':'始まり',
  'ultimus':'最後の','medius':'中間の','centralis':'中心の','centrum':'中心',
  'locus':'場所','localis':'場所に関する','regio':'地域・方向','regnum':'王国',
  'terminus':'境界・終点','limen':'敷居・入口','limes':'境界','margo':'縁・端',
  'via':'道','iter':'旅・道','itineris':'旅・道','peregrinus':'外国の・旅人',
  'migrāre':'移住する','migrare':'移住する','migratio':'移住',
  'extraneus':'外部の','externus':'外の','internus':'内の','interior':'内部の',
  'distinctus':'区別された','differre':'離れて異なる','dividere':'分ける','divisus':'分けられた',
  'comparare':'比べる・組み合わせる','par':'等しい','similis':'似た','simulare':'真似る',
  'equus':'馬','aequus':'等しい','aequalis':'等しい','justus':'正しい・公正な','rectus':'まっすぐな・正しい',
  'perfectus':'完成した','perficere':'完成させる','completus':'満たされた','complere':'満たす',
  'plenus':'満ちた','impleo':'満たす','vacuus':'空の','inanis':'空の・むなしい',
  'sufficere':'十分に与える','abundare':'あふれる','abundantia':'豊富さ','deficere':'欠ける・不足する',
  'debilis':'弱い','validus':'強い・有効な','fortis':'強い','solus':'一人・唯一','solitarius':'一人の',
  'communis':'共通の','publicus':'人々の','privatus':'個人の','proprius':'固有の','specialis':'特別な',
  'universus':'全体の','universalis':'全体に関する','generalis':'一般の','singularis':'一つの・特別な',
  'magnitudo':'大きさ','grande':'大きい','grandis':'大きい','enormis':'規格を外れた',
  'minutus':'小さくされた','minor':'小さい','minimus':'最小の',' tenuis':'薄い','tenuis':'薄い',
  'crassus':'厚い・粗い','durus':'硬い・厳しい','mollis':'柔らかい','asper':'粗い・厳しい',
  'crudus':'生の・加工していない','acer':'鋭い','acutus':'鋭い','dull':'鈍い',
  'clarus':'明るい・明白な','lucere':'光る','lūcēre':'光る','obscurus':'暗い・不明瞭な',
  'manifestus':'明らかな','evidentia':'明白さ','vidēre':'見る','visus':'見られたもの・視覚',
  'visibilis':'見える','invisibilis':'見えない','imago':'像・姿','simulacrum':'像',
  'figura':'形','fingere':'形作る','fictus':'作り上げられた','deformis':'形が崩れた',
  'articulus':'関節・小さな部分','articulatus':'関節でつながった・明瞭な',
  'dens':'歯','dentis':'歯','lingua':'舌・言葉','vox':'声','vocis':'声','auris':'耳',
  'nasus':'鼻','os':'口・骨','oris':'口','sanguis':'血','sanguinis':'血',
  'vena':'血管','nervus':'神経・腱','musculus':'筋肉','pulmo':'肺','renes':'腎臓',
  'caro':'肉','carnis':'肉','vorare':'むさぼり食う','edere':'食べる','bibere':'飲む',
  'potio':'飲み物','nutrire':'養う','nutritio':'栄養','alere':'育てる・養う',
  'digerere':'分ける・消化する','digestus':'整理された','absorbere':'吸い込む',
  'sorbēre':'吸い込む','sorbere':'吸い込む','sucus':'汁','liquere':'液体である',
  'fluidus':'流れる','fluere':'流れる','fluō':'流れる','fluctus':'波','flumen':'川',
  'rivus':'小川','mare':'海','marinus':'海の','aer':'空気','ventus':'風','nebulā':'霧','nebula':'霧',
  'nix':'雪','gelu':'霜・氷','glacies':'氷','calor':'熱','calidus':'熱い','frigus':'寒さ',
  'frigidus':'冷たい','siccāre':'乾かす','siccus':'乾いた','humidus':'湿った',
  'humus':'土','insula':'島','peninsula':'半島','mons':'山','montis':'山','silva':'森',
  'arbor':'木','folium':'葉','flos':'花','floris':'花','radix':'根','radicis':'根',
  'semen':'種','germen':'芽','fructus':'果実・成果','granum':'穀粒・粒',
  'bestia':'獣','animalis':'生きている','avis':'鳥','piscis':'魚','insectum':'節のある動物',
  'stella':'星','sidus':'星・星座','astrum':'星','orbis':'円・世界','globus':'球',
  'sphaera':'球','circulus':'円','circum':'周り','radius':'棒・光線','diameter':'直径',
  'linea':'線','angulus':'角','triangulum':'三角形','numerus':'数','numerare':'数える',
  'digitus':'指・桁','decimalis':'十の','centum':'百','mille':'千','milli':'千分の一',
  'tempus':'時間','temporis':'時間','tempestas':'時期・嵐','hora':'時','annus':'年','diēs':'日',
  'dies':'日','noctis':'夜','nox':'夜','matutinus':'朝の','vesper':'夕方',
  'aeternus':'永遠の','perpetuus':'連続する','durare':'持ちこたえる','mora':'遅れ',
  'celer':'速い','celerare':'速める','rapidus':'速い','tardus':'遅い','lentus':'ゆっくりした',
  'subitus':'突然の','recens':'新しい・最近の','novus':'新しい','antiquus':'古い',
  'vetus':'古い','obsolescere':'古くなる・使われなくなる','obsoletus':'廃れた',
  'continuus':'途切れない','continuare':'続ける','finire':'終える','finitus':'限られた',
  'infinītus':'限りない','intervallum':'間隔','spatium':'空間・間隔',
  'trivialis':'ありふれた','trivium':'三つの道が交わる場所',
  'proficere':'前へ進む・成果を上げる','proficientem':'前へ進んでいる',
  'plausus':'拍手','plaudere':'拍手する','spectaculum':'見世物','scena':'舞台',
  'theatrum':'劇場','actor':'行う人・俳優','actio':'行為','agere':'行う・動かす','actus':'行為',
  'effectus':'結果・達成','affectus':'感情・影響','causa':'原因・訴え','casus':'落下・出来事',
  'cadere':'落ちる','accidere':'起こる・降りかかる','occidere':'倒れる・死ぬ',
  'fortuna':'運命・運','fors':'偶然','fatum':'語られた運命','fari':'語る',
  'periculum':'試み・危険','periculosus':'危険な','securus':'心配のない・安全な','cura':'心配・世話',
  'cautio':'用心','custodia':'保護・監視','protegere':'前を覆う・守る','tegere':'覆う',
  'tegō':'覆う','tegumentum':'覆い','coperire':'覆う','cooperire':'覆う','velare':'覆う',
  'occultus':'隠された','celare':'隠す','secretus':'分けられた・秘密の',
  'exponere':'外へ置く・示す','expositus':'外へ置かれた','proponere':'前に置く・提案する',
  'positus':'置かれた','depositum':'置いて預けたもの','positio':'位置・置くこと',
  'subicere':'下へ投げる・従わせる','subjectus':'下に置かれた','objectus':'前に投げられたもの',
  'projicere':'前へ投げる','rejectus':'投げ返された','dejectus':'下に投げられた',
  'connectere':'つなぐ','nexus':'結びつき','vinculum':'縛るもの・絆','vincere':'勝つ・克服する',
  'conjungere':'結びつける','unire':'一つにする','unitas':'一つであること',
  'ligare':'結ぶ','religare':'結びつける','religio':'信仰・宗教的義務',
  'sacer':'神聖な','sanctus':'神聖な','ritus':'儀式','ritualis':'儀式の',
  'orare':'祈る・話す','oratio':'話・祈り','orator':'話す人',
  'vocatio':'呼びかけ・召命','invocare':'呼び求める','evocare':'呼び出す',
  'appellare':'呼ぶ','nominare':'名づける','nomen':'名前','nomine':'名前',
  'communicare':'共有する','communis':'共通の','mandare':'命じる・委ねる','mandatum':'命令・委任',
  'delegare':'委ねる・派遣する','legatus':'使節・代理人','mittere':'送る',
  'missus':'送られた','emittere':'外へ送る','remittere':'送り返す・緩める',
  'permittere':'通して送る・許す','transmittere':'越えて送る','committere':'共に委ねる',
  'admittere':'受け入れる','omittere':'省く','dimittere':'送り出す','submittere':'下へ送る・服従させる',
  'reportare':'持ち帰る','referre':'持ち帰る・言及する','conferre':'共に運ぶ・比較する',
  'offerre':'差し出す','inferre':'中へ運ぶ・推論する','transferre':'向こうへ運ぶ',
  'praeferre':'前に置く・好む','differre':'異なる・延期する','sufferre':'下から支える・耐える',
  'conducere':'共に導く・雇う','educere':'外へ導く','introducere':'中へ導く','reducere':'連れ戻す・減らす',
  'producere':'前に導く・作り出す','inducere':'中に導く・引き起こす','deducere':'導き出す',
  'abducere':'連れ去る','se-':'離れて','sedere':'座る','sessus':'座った','sedens':'座っている',
  'considere':'共に座る・熟考する','assidere':'そばに座る','residere':'残って座る・住む',
  'praesidere':'前に座る・監督する','subsistere':'下にとどまる','existō':'外に現れる',
  'instituere':'定める・設立する','constituere':'組み立てる・定める','destituere':'見捨てる',
  'substituere':'代わりに置く','restituere':'元に戻す','statutus':'定められた',
  'construere':'積み上げて作る','destruere':'築いたものを壊す','structus':'組み立てられた',
  'structura':'組み立て・構造','instruere':'用意する・教える','obstruere':'ふさいで妨げる',
  'distrahere':'引き離す','abstrahere':'引き離す','contrahere':'引き寄せる・契約する',
  'attrahere':'引きつける','extrahere':'引き出す','retrahere':'引き戻す',
  'prehensio':'つかむこと','comprehendere':'まとめてつかむ・理解する','apprehendere':'つかむ・理解する',
  'reprehendere':'つかんで非難する','deprehendere':'捕らえる','capio':'取る','captus':'取られた',
  'accipere':'受け取る','recipere':'受け取る','percipere':'完全に取る・知覚する',
  'concipere':'取り込む・思いつく','suscipere':'引き受ける','incipere':'始める',
  'excipere':'取り出す・除外する','participare':'一部を取る・参加する',
  'consumere':'使い尽くす','sumere':'取る','assumere':'引き受ける','resumere':'再び取る',
  'praesumere':'先に取る・推定する','absumere':'使い切る','retinere':'保ち続ける',
  'continere':'一緒に保つ・含む','sustinere':'下から支える','obtinere':'手に入れる・保つ',
  'detinere':'引き止める','pertinere':'届く・関係する','teneo':'保つ',
  'progredi':'前へ進む','regredi':'後ろへ戻る','ingredi':'中へ入る','egredi':'外へ出る',
  'gradus':'歩み・段階','gredi':'歩く','gressus':'歩み・進むこと',
  'procedere':'前へ進む','recedere':'後ろへ退く','succedere':'後に続く・成功する',
  'accedere':'近づく','concedere':'譲る・認める','excedere':'越える','praecedere':'先に進む',
  'descendere':'下へ降りる','ascendere':'上へ登る','transcendere':'越えて登る',
  'concurrere':'一緒に走る','occurrere':'出会う・起きる','recurrere':'走って戻る','decurrere':'流れ下る',
  'confluere':'合流する','influere':'流れ込む','effluere':'流れ出る',
  'venire':'来る','convenire':'共に来る・集まる','advenire':'やって来る','intervenire':'間に入る',
  'invenire':'見つけ出す','evenire':'起こる・結果として生じる','provenire':'前へ出る・由来する',
  'emergere':'水などから出る','mergere':'沈める','immergere':'中に沈める',
  'submergere':'水中に沈める','surgere':'立ち上がる','insurgere':'立ち上がる・反抗する',
  'resurgere':'再び立ち上がる','urgere':'押す・急がせる','urgentia':'急ぐこと',
  'propellere':'前へ押す','repellere':'押し返す','compellere':'追い立てる','expellere':'追い出す',
  'impellere':'押し進める','appellere':'近づける','depellere':'追い払う',
  'comprimere':'共に押す','deprimere':'下へ押す','opprimere':'押しつける・抑圧する',
  'imprimere':'押し込む・印をつける','exprimere':'外へ押し出す','supprimere':'下から抑える',
  'reprimere':'押し戻す','premō':'押す','pressus':'押された',
  'confringere':'壊す・砕く','infringere':'破る','effringere':'壊して開く','abruptus':'急に断ち切られた',
  'interruptus':'途中で切られた','corruptus':'壊された・堕落した','ruptura':'破裂',
  'dirigere':'まっすぐ導く','corrigere':'正す','erigere':'起こす・立てる','regula':'物差し・規則',
  'rectificare':'まっすぐにする・正す','correctus':'正された','directus':'まっすぐな・直接の',
  'ducere':'導く','ductus':'導かれた・流れの道','conductus':'導かれた','productus':'作り出された'
};

function simplifyMeaning(s) {
  return s.replace(/【[^】]*】|《[^》]*》|〈[^〉]*〉|\([^)]*\)|（[^）]*）|[『』「」\[\]…]/g,'')
    .replace(/^\s*=\s*/,'').replace(/^〜/,'').trim().split(/[;,，/；]/)[0].trim();
}
function translate(gloss) {
  if (!gloss) return '';
  const cleaned=gloss.trim().replace(/^to\s+/i,'').replace(/^an?\s+/i,'').replace(/^the\s+/i,'');
  const direct=roots[cleaned.toLowerCase()];
  if(direct) return direct;
  const entries=cleaned.split(/[,;]|\s+or\s+/).slice(0,3).map(x=>x.trim().replace(/^to\s+/i,'').replace(/^an?\s+/i,''));
  const translations=[];
  for(const text of entries) {
    if(!text) continue;
    const key=text.toLowerCase();
    const jp=roots[key] || (dictionary.has(key)?simplifyMeaning(dictionary.get(key)):'');
    if(jp && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(jp) && jp.length<=30) translations.push(jp);
  }
  return [...new Set(translations)].slice(0,2).join('・');
}
const plainTerm = term => term.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
function rootMeaning(term,gloss) {
  return roots[term.toLowerCase()] || roots[plainTerm(term)] || translate(gloss);
}
function variants(word) {
  const w=word.toLowerCase().replace(/\(s\)$/,'');
  return [w,w.replace(/ies$|ied$/,'y'),w.replace(/s$/,''),w.replace(/es$/,''),
    w.replace(/(?:ed|ing)$/,''),w.replace(/(?:ed|ing)$/,'e'),w.replace(/(.)\1(?:ed|ing)$/,'$1')];
}
function lemma(number,group) {
  if(headwords.has(number)) return headwords.get(number).toLowerCase();
  const candidates=[...new Set(group.map(q=>q.word).sort((a,b)=>a.length-b.length).flatMap(variants))];
  return candidates.find(w=>dictionary.has(w)) || candidates.find(w=>wiki.has(w)) || candidates[0];
}
function chooseTopic(q, origin) {
  if(q.wordNo===292)return 'Clock';
  if(q.wordNo===1561)return 'Prison';
  const meaning=q.meaning;
  let best='',score=0;
  for(const [topic,...words] of topics) {
    const hits=words.filter(w=>meaning.includes(w));
    const rank=hits.reduce((sum,w)=>sum+w.length*w.length,0);
    if(rank>score){score=rank;best=topic;}
  }
  if(best) return best;
  for(const [topic,...words] of topics) if(words.some(w=>w.length>1&&origin.includes(w))) return topic;
  const jp=q.jp;
  for(const [topic,...words] of topics) {
    const hits=words.filter(w=>w.length>1&&jp.includes(w));
    const rank=hits.reduce((sum,w)=>sum+w.length*w.length,0);
    if(rank>score){score=rank;best=topic;}
  }
  return best || 'Everyday life';
}
function extract(record, word) {
  const text=record.etymology_texts?.[0]||'';
  const options=[];
  // The parser records historical roots; some templates omit their gloss in pairs.
  // Also read the explicit quoted gloss next to a historical word in the source text.
  const termPattern=/([\p{L}\p{M}*_-]+)(?: \([\p{L}\p{M}\s*_-]+,)?\s*\(?(?:“([^”]{1,100})”)\)?/gu;
  const quoted=[...text.matchAll(termPattern)].map(m=>[m[1],m[2]]);
  const pairs=(record.pairs||[]).filter(p=>p.source_term&&p.source_term!=='-'&&p.source_term.length<45);
  for(const p of pairs) {
    if(p.source_code.endsWith('-pro')||p.source_code==='other')continue;
    const gloss=p.detail?.match(/“([^”]+)”/)?.[1] || quoted.find(([term])=>plainTerm(term)===plainTerm(p.source_term))?.[1];
    const jp=rootMeaning(p.source_term,gloss);
    if(jp&&!/^[-*]|-$/.test(p.source_term)) options.push({term:p.source_term,jp,lang:language[p.source_code]||p.source_language,score:5+(p.source_code==='la'||p.source_code==='grc'?4:0)});
  }
  const parts=/([\p{L}\p{M}*_-]+)(?: \(“([^”]{1,90})”\))?\s*\+\s*([\p{L}\p{M}*_-]+)(?: \(“([^”]{1,90})”\))?/gu;
  for(const m of text.matchAll(parts)) {
    const a=rootMeaning(m[1],m[2]) || (m[1].toLowerCase()!==word&&dictionary.has(m[1].toLowerCase())?simplifyMeaning(dictionary.get(m[1].toLowerCase())):'');
    const b=rootMeaning(m[3],m[4]) || (m[3].toLowerCase()!==word&&dictionary.has(m[3].toLowerCase())?simplifyMeaning(dictionary.get(m[3].toLowerCase())):'');
    if(a&&b&&a.length<30&&b.length<30&&m[1].length<35&&m[3].length<35&&!/^(?:the|from|of|Latin|French|English|Medieval|Old|Middle)$/i.test(m[1])&&!/^(?:the|from|of|Latin|French|English|Medieval|Old|Middle)$/i.test(m[3])) {
      return {origin:`${m[1]}（${a}）＋ ${m[3]}（${b}）`,literal:`${a} ＋ ${b}`};
    }
  }
  options.sort((a,b)=>b.score-a.score);
  const choice=options[0];
  if(choice) return {origin:`${choice.lang} ${choice.term}（${choice.jp}）`,literal:choice.jp};
  // Quoted glosses are also available on roots not represented as a template.
  for(const [term,gloss] of quoted) {
    const jp=rootMeaning(term,gloss);
    if(jp&&term.toLowerCase()!==word&&term.length>2) return {origin:`${term}（${jp}）`,literal:jp};
  }
  return null;
}
function enrichOld(note,word) {
  // Preserve confirmed older forms and translate their short definitions when possible.
  const cleaned=note.replace(/（([^（）]+)）/g,(all,gloss)=>{
    if(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(gloss)) return all;
    const jp=translate(gloss); return jp?`（${jp}）`:'';
  });
  const literal=[...cleaned.matchAll(/（([^（）]+)）/g)].map(m=>m[1]).filter(s=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s));
  if(literal.length)return {origin:cleaned,literal:[...new Set(literal)].slice(0,3).join(' ＋ ')};
  const chain=links.get(word)?.etymology_chain||[];
  for(const p of chain) {
    const term=p.target.split('/')[0].split('_')[0].replace(/\s+\(\d+\)$/,'');
    const jp=rootMeaning(term);
    if(jp)return {origin:`${cleaned}。語の構成に ${term}（${jp}）が関係する。`,literal:jp};
  }
  return {origin:cleaned,literal:''};
}
function englishFormation(word) {
  // Only present a visible modern decomposition when its remainder is a real word.
  const prefixes=['counter-','under-','over-','inter-','trans-','super-','anti-','pre-','post-','sub-','mis-','non-','un-','re-','dis-'];
  const suffixes=['-lessness','-fulness','-ization','-ment','-ness','-less','-ful','-able','-ible','-tion','-ity','-ist','-ism','-ly','-ing','-ed','-er','-al'];
  for(const affix of [...prefixes,...suffixes]) {
    if(!roots[affix])continue;
    const letters=affix.replace('-','');
    const prefix=affix.endsWith('-');
    if(prefix?!word.startsWith(letters):!word.endsWith(letters))continue;
    let base=prefix?word.slice(letters.length):word.slice(0,-letters.length);
    if(base.length<3)continue;
    if(!dictionary.has(base)&&!prefix&&dictionary.has(base+'e'))base+='e';
    if(!dictionary.has(base))continue;
    const jp=simplifyMeaning(dictionary.get(base));
    if(!jp||jp.length>25||!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(jp))continue;
    return prefix?`${affix}（${roots[affix]}）＋ ${base}（${jp}）`:`${base}（${jp}）＋ ${affix}（${roots[affix]}）`;
  }
  return '';
}
const details={};
let withLiteral=0,withManual=0;
for(const [number,group] of groups) {
  const word=lemma(number,group);
  const q=group[0];
  const story=manual.get(number);
  const record=wiki.get(word);
  const origin=record?extract(record,word):null;
  const original=enrichOld(old[number],word);
  const derived=original.literal.includes(' ＋ ') && original.origin.includes('＋') ? original : origin||original;
  const formation=englishFormation(word);
  const historicalImage = [31,594,709,1063,1094,1232,1487,1511,1530,1745,1990,2072,2205,2293].includes(number);
  const topic=(historicalImage && story?.topic) || imageOverrides.get(number) || story?.topic || chooseTopic(q,derived.literal||derived.origin);
  let text;
  if(story) {text=story.story;withManual++;}
  else {
    const sense=simplifyMeaning(q.meaning)||q.meaning;
    if(derived.literal) {
      withLiteral++;
      text=`${derived.origin.replace(/。$/,'')}。元の語の意味は「${derived.literal}」。`;
      if (derived.literal.includes(' ＋ ')) text+=`この要素の組み合わせを、現在の「${sense}」という場面と結びつけて覚えよう。`;
      else text+=`現在の「${sense}」を覚えるとき、この元の意味を手がかりにしよう。`;
    } else {
      text=`${derived.origin}。`;
      if(formation) text+=`現在のつづりを分けて覚えるなら、${formation}。`;
      else text+=`古い形から現在の ${word} へ受け継がれた語。`;
      text+=`元の意味の細かな変化は資料だけでは確定できない。現在は「${sense}」の意味で使う。`;
    }
  }
  details[number]={word,story:text,topic,originImage:historicalImage,source:wiki.has(word)?'https://en.wiktionary.org/wiki/'+encodeURIComponent(word)+'#Etymology':'https://www.etymonline.com/word/'+encodeURIComponent(word)};
}
fs.writeFileSync('scripts/.etymology-details.json',JSON.stringify(details,null,2)+'\n');
console.log(`Prepared ${Object.keys(details).length} entries: ${withManual} individually explained, ${withLiteral} with historical glosses, ${Object.keys(details).length-withManual-withLiteral} with documented origin / learning cues.`);
