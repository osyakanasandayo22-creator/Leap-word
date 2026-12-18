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
const pexels = (title, artist, slug, id) => ({
  title, artist: artist + ' / Pexels', license:'Pexels License',
  licenseUrl:'https://www.pexels.com/license/',
  page:`https://www.pexels.com/photo/${slug}-${id}/`,
  url:`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&dpr=1&h=750&w=1260`
});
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
  'movie-audience':pexels('People Watching a Movie at the Cinema','Pavel Danilyuk','people-watching-a-movie-at-the-cinema',7234236),
  'movie-empathy':pexels('Two Women Crying over Movie','Ron Lach','two-women-crying-over-movie',9999344),
  'comforting-friend':pexels('Woman Comforting Friend','Polina Zimmerman','woman-comforting-friend',3958463),
  'choosing-pillows':pexels('Man and Woman in Furniture Shop Choosing Pillows','Antoni Shkraba','man-and-woman-in-furniture-shop-choosing-pillows',5486158),
  'young-adults':pexels('Group of People','Athena Sandrini','group-of-people',2962245),
  'building-blocks':pexels('Child Playing with Toy Blocks on Floor','Kaboompics','child-playing-with-toy-blocks-on-floor',7269709),
  'acoustic-guitar':pexels('Photo of Person Playing Acoustic Guitar','Brent Keane','photo-of-person-playing-acoustic-guitar',1751731),
  'sand':pexels('Close Up of Sand on Beach','Mathilde Langevin','close-up-of-sand-on-beach',13878094),
  'resting-eyes':pexels('A Woman Sleeping Soundly','KATRIN BOLOVTSOVA','a-woman-sleeping-soundly',7445209),
  'oil-well':commons('Oil pumpjack in the Permian Basin.jpg','Quintin Soloviev','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),
  'snake-skin':commons('Skin shed by snake.jpg','Kiran Vati K','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),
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
  ['1214|特定する',['35d66d723e0a4e3a','指紋から人物を特定する']],
  ['1214|同一視する',['9a5d2a217f3934b9','お金と幸福を同じものとして考える']],
  ['1214|共感する',['movie-empathy','映画の登場人物に感情移入して涙を流す二人']],
  ['264|特定の',['young-adults','ある年齢層の若者たち']],
  ['827|こだわりがある',['choosing-pillows','好みの枕を慎重に選ぶ二人']],
  ['553|共感する',['91290391efdc42db','話し相手の考えを理解しようとする二人']],
  ['969|共感',['91290391efdc42db','相手の意見を聞いて理解を示す二人']],
  ['2207|共感（能力），感情移入',['comforting-friend','相手の気持ちに寄り添い、肩に手を置く']],
  ['4|チップ',['9a5d2a217f3934b9','サービスへのお礼に渡すお金']],
  ['4|先',['1e890db0b2fba54b','足の先にある足指']],
  ['9|（病気など）を訴える',['2a41fec5887e519a','体の不調を相談する患者']],
  ['61|好み',['198d84a0288656cd','服の好みやセンスを表すファッション']],
  ['76|〜を大事にする',['0a445658e9e7dbae','大切な人と抱き合う二人']],
  ['83|死に値する',['80dc84991f580791','罪に対する刑罰を決める裁判']],
  ['87|要約する',['5c49c1f495e3c9ff','重要な内容を書き留める手元']],
  ['98|得る',['dd28b012855c789d','評価を得た人に向けられる拍手']],
  ['115|向かう',['31f21895fc651f9f','目的地へ向かって進む小舟']],
  ['119|渡す',['bc3faa8b5484eb78','食べ物を相手に分け渡す']],
  ['121|生まれながらの',['2c95147b1ef607de','才能を生かして獲得した賞']],
  ['141|引っ張る',['2c0ae22c09fc5f37','物を引っ張るためのロープ']],
  ['259|演出する',['movie-audience','演出された作品を鑑賞する観客']],
  ['294|生み出すこと',['9a5d2a217f3934b9','事業などで生み出される富']],
  ['294|発電',['beffbdc4b6ea57a8','発電にも利用されるタービン']],
  ['325|をつけている',['7e256983d7ae3a01','コンタクトレンズを装着する目']],
  ['340|一般教養',['60808957fea59c71','幅広い教養を学ぶ授業']],
  ['365|（〜を）切望して',['9a54b9be37bb4894','会いたいと思う親しい友人']],
  ['408|〜行きで',['a5899d9eb41895e1','目的地へ向かって走る列車']],
  ['453|かに座',['349c89d63ac832ed','夜空に見える星']],
  ['461|使い果たす',['9a5d2a217f3934b9','貯金として蓄える現金']],
  ['461|排気ガス',['94a9149e1599cdc8','排気ガスを出す自動車が行き交う道路']],
  ['501|自発的に申し出る',['1a45a948d8995a21','水を使って洗う作業']],
  ['509|ポリシー',['b2b5686e6943e50e','自分の考えや行動方針を考える人の像']],
  ['523|与える',['new-agree','握手を通じて成立する取り決め']],
  ['555|突き出す',['b8290550f5c4a248','光が差し込む窓']],
  ['555|主義などを守る',['b39c9d59c4877ccd','自分たちの主張を掲げる人々']],
  ['611|ネクタイを直す',['198d84a0288656cd','服装や身だしなみを整える場面']],
  ['611|きずな',['0a445658e9e7dbae','抱き合う人々のきずな']],
  ['639|免れる',['19c83ccb20846132','けがや事故を避けるための危険標識']],
  ['641|たたむ',['c99bc2a0346ea266','整理して並べられた衣類']],
  ['641|腕組みをして',['4d11ff821e545681','さまざまな姿勢をとる人々']],
  ['683|取りまとめる',['3d65bf3258323619','会議で予定や意見を取りまとめる人々']],
  ['715|生じる',['new-frustrated','突然の問題に頭を抱える人']],
  ['721|状況',['8e335789fe5ae2c7','経済状況に関わる証券取引所']],
  ['802|要旨',['5c49c1f495e3c9ff','重要な内容を書き留める手元']],
  ['843|〜を惜しむ',['9a5d2a217f3934b9','出費として支払う現金']],
  ['845|〜を適応させる',['019599b51580f8e1','客に合わせて用意する食事']],
  ['909|最盛期',['19146ee9a28c1cd3','多くの人が集まる街']],
  ['1024|発売',['a185dff1d276cb1a','店頭で販売される商品']],
  ['1045|大きな箱',['3927249657d60e16','積み重なった箱型の収納容器']],
  ['1048|オルガン',['8d67cc8932580c25','楽器を演奏する人']],
  ['1097|在庫品',['64ba244e92db5f9d','保管されている大量のコンテナ']],
  ['1147|返送する',['63807f70dd94a885','宛先を書いて送る封筒']],
  ['1157|住所',['63807f70dd94a885','封筒に書かれた宛先住所']],
  ['1160|定住する',['fe67e92cda9e7ed4','生活の拠点となる家']],
  ['1177|出会い',['new-agree','出会った相手と握手する二人']],
  ['1188|確保する',['b7c1885104bb4072','座るために確保する席']],
  ['1245|品種',['2e821db09131a4fd','犬の品種を思い浮かべるための犬の写真']],
  ['1279|国内の',['93f814d48b80284c','それぞれの国を表す国旗']],
  ['1582|民間（起源）の',['8839318ff4d82f1f','治療に使われる薬']],
  ['1624|（何かがしたい）衝動',['629695cad51040fc','食べたい気持ちを引き起こす食品']],
  ['1699|〜を理解する',['b2b5686e6943e50e','意味を理解しようと考え込む人物の像']],
  ['1731|（at one\'s 〜）〜を自由にする',['9a5d2a217f3934b9','自由に使える現金']],
  ['1823|（スポーツなどでの）違反，ファウル',['39a017b6c4df08ba','反則が判定されるサッカーの試合']],
  ['1870|（on 〜）（〜に）わかり始める',['c15c5376a21afd2f','電球がつくように理解が生まれる']],
  ['1934|〜を徴兵する',['98cc6c8ecb0b3571','軍に所属する兵士の制服']],
  ['2009|（株，土地などに）投機をする',['8e335789fe5ae2c7','株取引が行われる証券取引所']],
  ['8|自分のものだと申し出る',['91290391efdc42db','相手に自分の事情を伝える二人']],
  ['15|〜を許す',['70b802b8a19e72a8','駅の場所を尋ねる場面を連想']],
  ['61|味',['5a5246625e720344','舌の味蕾で味を感じる']],
  ['118|進む',['b8290550f5c4a248','空間を伝わって進む光']],
  ['155|起こる',['b02773b2bc131fe4','何かが起きて驚く人']],
  ['165|分け前',['9a5d2a217f3934b9','利益として分けられるお金']],
  ['202|光景',['a676683b38aee0ff','雪のある冬の風景']],
  ['203|みなす',['12db26012a07b62d','スポーツや運動をする人々']],
  ['205|性質',['73c80e603568f35f','物事の性質を観察する研究者']],
  ['291|2倍の',['4b312fc6ebd9ec3c','同じ数を二つ分に増やす掛け算の図']],
  ['313|指摘する',['3d65bf3258323619','会議で問題点を指摘する場面']],
  ['317|弦',['acoustic-guitar','ギターの弦を指で弾く']],
  ['381|引き起こす',['new-frustrated','問題が生じて頭を抱える人']],
  ['399|おまけに',['a676683b38aee0ff','出かける際にさらに雪が降る場面を連想']],
  ['448|休ませる',['resting-eyes','目を閉じて休む女性']],
  ['517|堆積物',['oil-well','地下に埋蔵された石油をくみ上げる装置']],
  ['575|逸脱',['9bcfd08e54a61ec9','決まった道から別の道へ進む図']],
  ['674|（for B）（Bを）求めて（A（場所））を捜す',['10b9d4b7c2c1d55b','小さな物を捜すときに使う虫眼鏡']],
  ['835|分裂させる',['3d65bf3258323619','意見が分かれる会議の場面']],
  ['835|分裂',['e5328e9a29df7c3e','政治的な組織が分かれることを連想']],
  ['883|（食事の）1盛り',['019599b51580f8e1','皿に盛られた食事']],
  ['1157|取り組む',['7157c6a06514347d','活動に取り組むボランティア']],
  ['1177|(問題，反対など)に遭う',['new-frustrated','思いがけない問題にぶつかって頭を抱える人']],
  ['1180|印鑑，ハンコ',['720a65245fb214d9','文書に押す印章']],
  ['1320|積み木',['building-blocks','積み木を組み合わせて遊ぶ子ども']],
  ['1378|重要性',['8c3bfe8521f9ee7c','重要な目標や課題を整理する図']],
  ['1505|〜を強制する',['3d65bf3258323619','会議で相手に考えを押しつける場面を連想']],
  ['1661|〜を貫通する',['ab6a933a97dc20c6','細長い剣で相手を突く動きを連想']],
  ['1711|（oneself to 〜）（〜を）仕方なく受け入れる',['new-frustrated','困った現実を前に頭を抱える人']],
  ['1733|粒，少量',['sand','小さな砂粒が集まった砂浜']],
  ['1907|（アンプを用いない）アコースティックの',['acoustic-guitar','アコースティックギターを演奏する手']],
  ['1918|（神社などに）お参りする',['379c96243f97e4a1','お参りに訪れる京都の寺院の門']],
  ['1957|（不要なもの）を取り除く',['73d047a6297677c0','不要なものを捨てるごみ箱']],
  ['1957|（ヘビなどが）（皮）を脱ぐ，（木が葉っぱ）を落とす',['snake-skin','ヘビが脱皮して残した抜け殻']],
  ['2214|瀬戸際，寸前',['9ac1f12e6ca66811','涙がこぼれるほど感情が高まった場面']],
  ['16|執り行う',['d2d882ced62de581','宗教の儀式が行われる神殿']],
  ['76|宝',['f87c1058a3eb1c73','大切に保管された古代の宝物']],
  ['143|投てき',['e54e930bebc2109b','物を遠くへ投げる動作']],
  ['214|水浸しにする',['2b9bd402e8a27f61','洪水で道路が水浸しになった街']],
  ['227|〜だけ',['e9f1c48ff1b4c5cd','一人だけでいる人物の絵']],
  ['284|スーツ',['c99bc2a0346ea266','さまざまな服が並んだ写真']],
  ['290|回',['c2554a2cfa4abb05','時間や回数を思い浮かべる時計']],
  ['290|次',['c2554a2cfa4abb05','次の時刻を示す時計']],
  ['291|時々',['c2554a2cfa4abb05','時々起きることを連想する時計']],
  ['291|ずっと',['9dfc7940c12d4733','時間の経過を表す砂時計']],
  ['291|やがて',['9dfc7940c12d4733','時間が経過する砂時計']],
  ['291|ゆっくりやる',['a59d468a66ecc863','ベンチでゆっくり休む人']],
  ['291|1回に1個',['0c2e0c1e2ce389ef','一度に一つずつ選べるドーナツ']],
  ['304|遅れることなく',['c2554a2cfa4abb05','時刻を確認するための時計']],
  ['319|ダイエット',['629695cad51040fc','さまざまな食品を組み合わせた食事']],
  ['423|ささやく',['91290391efdc42db','相手の近くで話す二人']],
  ['431|化学の',['73c80e603568f35f','化学の実験を行う研究者たち']],
  ['458|咳',['d05a1511051cc084','咳をする人']],
  ['468|汗',['df0439e7fdb8e7f3','運動で汗をかくランナー']],
  ['489|標準の',['6f270e3903cfc743','寸法や形を比較する図']],
  ['560|合法の',['80dc84991f580791','法律に基づく判断を表す木づち']],
  ['668|この前の，最後の',['c6d0adb8564726d5','過去の日付を確認するカレンダー']],
  ['843|（時間やお金，労力）を割く',['c2554a2cfa4abb05','時間を確認するための時計']],
  ['911|（be 〜d）〜に位置している',['cab31a38bd394dc9','土地の位置を確認する世界地図']],
  ['1012|わずかな',['b8290550f5c4a248','窓から差し込む細い光']],
  ['1132|激突する',['80b54b8fc0b344a1','衝突事故で損傷した車']],
  ['1166|飛躍的に',['81963e91e56a4a78','大きく跳ねるボールの軌跡']],
  ['1509|暴虐（な行為）',['7e5f320662f09569','自由を奪うことを連想する鎖']],
  ['1859|蓄積する',['3927249657d60e16','物が積み重なって増えていく様子']],
  ['1870|夜が明ける',['003bae529e66fcc2','砂漠の地平線が明るくなる夜明け']],
  ['1872|思春期の',['9035674e6aa0639d','一緒に音楽を聴く若者たち']],
  ['2011|〜を吐く',['2a41fec5887e519a','体調不良を診察する医師']],
  ['2013|（卵から）〜をかえす',['b3ea710842e4d07e','卵からかえる鳥のひな']],
]);
const sentenceOverrides = new Map([
  ['827|a (   ) situation',['91290391efdc42db','人と人が向き合って会話する場面']],
]);
const selections = {};
const counts = {override:0,matched:0,reused:0,uncurated:0};
const questionsByNumber = new Map();
for(const q of questions) {
  if(!questionsByNumber.has(q.wordNo)) questionsByNumber.set(q.wordNo, []);
  questionsByNumber.get(q.wordNo).push(q);
}
const matchesContext = (question, image) => rows.some(row =>
  row.image===image && row.cues.some(cue=>cue.length>=2 &&
    (question.jp.includes(cue) || question.meaning.replace(/[（(][^）)]*[）)]/g,'').includes(cue))));
for(const q of questions) {
  const key = q.wordNo+'|'+q.sentence;
  const override = sentenceOverrides.get(key) || overrides.get(q.wordNo+'|'+q.meaning);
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
  else if(existing) {
    // An image that matches a different sense must never silently stand in for this one.
    const matchesOtherSense = questionsByNumber.get(q.wordNo).some(other =>
      other.meaning !== q.meaning && matchesContext(other, existing.image));
    if(matchesOtherSense) {
      console.error('Image needs an example-specific choice:', key, q.meaning);
      counts.uncurated++;
      continue;
    }
    selections[key]={image:existing.image,caption:existing.caption};counts.reused++;
  }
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
