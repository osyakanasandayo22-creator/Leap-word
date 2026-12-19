import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';

const read = path => fs.readFileSync(path,'utf8').replace(/^\uFEFF/,'');
const source = read('script.js');
const end = source.lastIndexOf('};', source.indexOf('// ====== 状態 ======')) + 2;
const questions = Object.values(vm.runInNewContext(source.slice(0,end)+';units')).flat();
const etymologyImages = vm.runInNewContext(read('etymology-details.js')+';etymologyImages');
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
  "argument":pexels("Women arguing while pointing finger in face at home","Liza Summer","women-arguing-while-pointing-finger-in-face-at-home",6383206),
  "stress":pexels("Exhausted Man Resting Head on Laptop at Office Desk","Esra Afşar","exhausted-man-resting-head-on-laptop-at-office-desk",30470955),
  "overworked":pexels("Overworked Employee lying in front of Laptop","Nataliya Vaitkevich","overworked-employee-lying-in-front-of-laptop",6837643),
  "decline":pexels("Woman Expressing Refusal","Picas Joe","woman-expressing-refusal",11352518),
  'new-agree':commons('Shake hand.jpg','Lucas','Public domain','https://creativecommons.org/publicdomain/mark/1.0/'),
  'new-frustrated':commons('Frustrated man at a desk.jpg','LaurMG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'),
  'new-elephants':commons('Elephant Herd Of Elephants African Bush Elephant.jpg','cocoparisienne','CC0','https://creativecommons.org/publicdomain/zero/1.0/'),
  'new-glacier':commons('Aialik glacier pano 2.jpg','Ianaré Sévi','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'),
  'new-phone':commons('Black smartphone in hand (Unsplash).jpg','Dennis Cortés','CC0','https://creativecommons.org/publicdomain/zero/1.0/'),
  'new-hachiko':commons('The Hachiko statue at Shibuya, Tokyo, Japan.jpg','Joli Rumi','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'),
  'new-ornaments':commons('Christmas ornaments on tree (Unsplash).jpg','Alisa Anton','CC0','https://creativecommons.org/publicdomain/zero/1.0/'),
  'new-branch':commons('Pear tree branch.jpg','Rosendahl','Public domain','https://creativecommons.org/publicdomain/mark/1.0/'),
  'movie-empathy':pexels('Two Women Crying over Movie','Ron Lach','two-women-crying-over-movie',9999344),
  'comforting-friend':pexels('Woman Comforting Friend','Polina Zimmerman','woman-comforting-friend',3958463),
  'building-blocks':pexels('Child Playing with Toy Blocks on Floor','Kaboompics','child-playing-with-toy-blocks-on-floor',7269709),
  'acoustic-guitar':pexels('Photo of Person Playing Acoustic Guitar','Brent Keane','photo-of-person-playing-acoustic-guitar',1751731),
  'sand':pexels('Close Up of Sand on Beach','Mathilde Langevin','close-up-of-sand-on-beach',13878094),
  'resting-eyes':pexels('A Woman Sleeping Soundly','KATRIN BOLOVTSOVA','a-woman-sleeping-soundly',7445209),
  'snake-skin':commons('Skin shed by snake.jpg','Kiran Vati K','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),
  'yawning':pexels('Young woman awakening in bed in morning','Miriam Alonso','young-woman-awakening-in-bed-in-morning',7622506),
  'dissolving-sugar':pexels('Pouring of White Sugar from Spoon in a Clear Drinking Glass with Water','Towfiqu barbhuiya','pouring-of-white-sugar-from-spoon-in-a-clear-drinking-glass-with-water',13466248),
  'happy-at-work':pexels('Photography of Woman Using Laptop','Christina Morillo','photography-of-woman-using-laptop',1181742),
  'work-stress':pexels('Woman Working Alone in the Office','Pavel Danilyuk','woman-working-alone-in-the-office',7654495),
  'happy-colleagues':pexels('A Man and Woman Talking Together','Felicity Tai','a-man-and-woman-talking-together',7964518),
  'refusal':pexels('A Woman Saying No with Hand Gesture','Polina Tankilevitch','a-woman-saying-no-with-hand-gesture',4830652),
  'weighing':pexels('Woman checking weight on scales in studio','SHVETS production','woman-checking-weight-on-scales-in-studio',6975468),
  'glass-bottle':pexels('Clear Glass Bottle on the Table','Jen G','clear-glass-bottle-on-the-table',6865771),
  'patent':commons('Edison-patent-light-bulb-l.jpg','The National Archives','Public domain','https://creativecommons.org/publicdomain/mark/1.0/'),
  'wiping-table':pexels('A Person Wiping a Table','Kampus Production','a-person-wiping-a-table',6684752),
  "yawn-noun":pexels("Tired lady yawning while preparing for exams at home","George Milton","tired-lady-yawning-while-preparing-for-exams-at-home",7034619),
  "bag-contents":pexels("Brown Leather Crossbody Bag With White Framed Sunglasses","Lum3n","brown-leather-crossbody-bag-with-white-framed-sunglasses",167703),
  "private-property":pexels("Private Property Sign on Chain-Link Fence","Renee B","private-property-sign-on-chain-link-fence",29527617),
  "resist-temptation":pexels("A woman choosing between a donut and an apple","Andres Ayrton","a-woman-choosing-between-a-donut-and-an-apple",6550811),
  "spoiled-child":pexels("Girl Sitting on the Floor Beside Gifts and Stuffed Toys","Pavel Danilyuk","girl-sitting-on-the-floor-beside-gifts-and-stuffed-toys",7180790),
  "stainless-steel":pexels("Stainless Steel Spoon and Fork Beside a White Ceramic Plate","Ummu","stainless-steel-spoon-and-fork-beside-a-white-ceramic-plate",12106425),
  "money-happiness":pexels("Woman Holding Cash","kaboompics","woman-holding-cash",5900256),
};

// Each row records a reviewed image for one exact question. No word or sentence
// matching is used to select pictures for other questions.
const selections = Object.fromEntries(questions.map(q => [q.wordNo+'|'+q.sentence, null]));
const usedPages = new Set();
const usedUrls = new Set();
const usedAssets = {};
for (const line of read('scripts/example-image-assignments.tsv').trim().split(/\r?\n/)) {
  if (line.startsWith('#')) continue;
  const [wordNo, sentence, image, caption] = line.split('\t');
  const key = wordNo+'|'+sentence;
  if (!Object.hasOwn(selections,key)) throw new Error('Unknown question: '+key);
  if (selections[key]) throw new Error('Duplicate assignment: '+key);
  const picture = assets[image] || etymologyImages[image];
  if (!picture?.url || !picture?.page || !picture?.license || !caption) {
    throw new Error('Incomplete image assignment: '+key);
  }
  if (usedPages.has(picture.page) || usedUrls.has(picture.url)) {
    throw new Error('Image reused: '+picture.page);
  }
  usedPages.add(picture.page);
  usedUrls.add(picture.url);
  if (assets[image]) usedAssets[image] = picture;
  selections[key] = {image,caption};
}
fs.writeFileSync('example-images.js','// Individually reviewed photos by question.\nconst exampleImageAssets = '+JSON.stringify(usedAssets,null,2)+';\nconst exampleImages = '+JSON.stringify(selections,null,2)+';\n');
console.log(usedUrls.size+' individually assigned images / '+questions.length+' questions');
