import fs from 'node:fs';
import crypto from 'node:crypto';

const read=path=>JSON.parse(fs.readFileSync(path,'utf8').replace(/^\uFEFF/,''));
const details=read('scripts/.etymology-details.json');
const selections=read('scripts/.etymology-image-selections.json');
const credits=read('scripts/.etymology-image-credits.json');
const replacements={
  'Wood_from_victoria_mountain_ash.jpg':'Forest',
  'VillaSavoye.jpg':'Architecture',
  'United_Airlines_Boeing_777-200_Meulemans.jpg':'Public transport',
  'Bridge_Alcantara.JPG':'Construction',
  'Hot_metalwork.jpg':'Wildfire',
  'Bbp.jpg':'Roman currency'
};
const selectedByTopic=new Map(Object.values(selections).map(x=>[x.topic,x]));
const storedImages={};
const result={};
function stripHtml(html) {
  return (html||'').replace(/<br\s*\/?\s*>/gi,' · ').replace(/<[^>]*>/g,'')
    .replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
    .replace(/&#0*39;|&apos;/g,"'").replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim().slice(0,160);
}
for(const [n,d] of Object.entries(details)) {
  let image=selections[n];
  if(replacements[image.name])image=selectedByTopic.get(replacements[image.name]);
  const credit=credits[image?.name];
  if(!credit?.url||!credit.page||!(/^(?:CC BY|CC0|Public domain|No restrictions|PD)/i.test(credit.license))) {
    throw Error(`Missing freely licensed image for ${n}: ${image?.name}`);
  }
  const fileId=crypto.createHash('sha256').update(image.name).digest('hex').slice(0,16);
  storedImages[fileId]={url:credit.url.split('?')[0],page:credit.page,artist:stripHtml(credit.artist),license:credit.license,licenseUrl:credit.licenseUrl||'',
    title:image.name.replace(/_/g,' ')};
  result[n]={word:d.word,story:d.story,source:d.source,image:fileId,caption:selections[n].caption};
}
fs.writeFileSync('etymology-details.js','// Short study explanations and images from Wikimedia Commons. Image credits are stored alongside each thumbnail.\nconst etymologyImages = '+JSON.stringify(storedImages,null,2)+';\nconst etymologyDetails = '+JSON.stringify(result,null,2)+';\n');
console.log(`Published ${Object.keys(result).length} entries with ${Object.keys(storedImages).length} credited files.`);
