import {readFile,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {academy,images} from '../src/content.mjs';

const root=resolve('public');
const paths=['/','/about/','/programmes/','/impact/','/events/','/gallery/','/news/','/support/','/contact/','/404.html'];
const htmls=new Map();
function diskPath(path){return resolve(root,'.'+path+(path.endsWith('/')?'index.html':''))}
for(const p of paths){
 const html=await readFile(diskPath(p),'utf8');htmls.set(p,html);
 assert.equal((html.match(/<h1>/g)||[]).length,1,p+' must have one main heading');
 assert.match(html,/<html lang="en">/);
 assert.match(html,/<meta name="viewport"/);
 assert.match(html,/<meta name="description" content="[^"]+"/);
 assert.match(html,/<main id="main">/);
 if(p!='/404.html')assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
 for(const match of html.matchAll(/<img\b[^>]*src="[^"]+"[^>]*>/g))assert.match(match[0],/alt="[^"]+"/);
}
let checked=0;
for(const [path,html] of htmls){
 for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  const raw=match[1].replaceAll('&amp;','&');
  if(/^(mailto|tel|https):/.test(raw))continue;
  const url=new URL(raw,'http://site.test'+path);
  const f=diskPath(url.pathname);
  assert.ok((await stat(f)).isFile(),'Missing local file '+raw+' from '+path);
  if(url.hash){
   const h=htmls.get(url.pathname)||await readFile(f,'utf8');
   assert.ok(h.includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),'Missing anchor '+raw);
  }checked++;
 }
}
for(const i of Object.values(images)){
 const f=resolve(root,'assets/images',i.file),buf=await readFile(f);
 assert.equal(buf.toString('ascii',0,4),'RIFF');
 assert.equal(buf.toString('ascii',8,12),'WEBP');
 assert.ok(buf.length>10000&&buf.length<700000);
}
const css=await readFile(resolve(root,'assets/site.css'),'utf8');
for(const match of css.matchAll(/url\("([^"]+)"\)/g))assert.ok((await stat(resolve(root,'assets',match[1]))).isFile());
assert.match(css,/@media\(max-width:800px\)/);
assert.match(css,/@media\(max-width:520px\)/);
assert.match(css,/prefers-reduced-motion/);
assert.equal(academy.programmes.length,7);
assert.equal(academy.impact.length,5);
assert.equal(academy.support.length,6);
for(const programme of academy.programmes){
 assert.ok(htmls.get('/programmes/').includes('id="'+programme.id+'"'));
 assert.ok(htmls.get('/programmes/').includes(programme.title.replaceAll('&','&amp;')));
}
for(const s of academy.support)assert.ok(htmls.get('/support/').includes('id="'+s.id+'"'));
const contact=htmls.get('/contact/');
assert.match(contact,/id="registration"/);assert.match(contact,/id="enquiry"/);
const endpoints=[academy.forms.enquiryEndpoint,academy.forms.registrationEndpoint];
if(!endpoints.some(Boolean)){
 assert.equal((contact.match(/data-disabled-form/g)||[]).length,2);
 assert.equal((contact.match(/<fieldset disabled>/g)||[]).length,2);
 assert.doesNotMatch(contact,/<form[^>]+action=/);
}
assert.match(htmls.get('/gallery/'),/illustrative AI-generated images/);
assert.equal((htmls.get('/gallery/').match(/data-gallery-item/g)||[]).length,academy.gallery.length);
const config=JSON.parse(await readFile('vercel.json','utf8'));
assert.equal(config.framework,null);
assert.equal(config.outputDirectory,'public');
assert.equal(config.buildCommand,'npm run build');
assert.ok(config.headers[0].headers.some(h=>h.key==='Content-Security-Policy'));

// Exercise interactive behavior in a mock DOM (not a real browser).
let expanded='false',open=false,focused=false,jsReady=false,prevented=false;
const bEvents={},dEvents={},mediaEvents={},linkEvents=[];
const button={getAttribute:()=>expanded,setAttribute:(k,v)=>expanded=v,addEventListener:(k,v)=>bEvents[k]=v,focus:()=>focused=true};
const nav={classList:{toggle:(k,v)=>open=v,remove:()=>open=false},querySelectorAll:()=>[{addEventListener:(k,v)=>linkEvents.push(v)}]};
const mkFilter=filter=>({dataset:{filter},pressed:null,events:{},setAttribute(k,v){this.pressed=v},addEventListener(k,v){this.events[k]=v}});
const filters=[mkFilter('All'),mkFilter('Community')];
const items=[{dataset:{category:'Community'},hidden:false},{dataset:{category:'Learning'},hidden:false}];
const disabledForm={events:{},addEventListener(k,v){this.events[k]=v}};
const select={options:[{value:'Academic & intellectual development'}],value:''};
const document={
 querySelector:s=>({'[data-menu-toggle]':button,'[data-nav]':nav,'[data-registration-topic]':select}[s]||null),
 querySelectorAll:s=>({'[data-filter]':filters,'[data-gallery-item]':items,'[data-disabled-form]':[disabledForm]}[s]||[]),
 addEventListener:(k,v)=>dEvents[k]=v,
 documentElement:{classList:{add:()=>jsReady=true}}
};
const window={matchMedia:()=>({addEventListener:(k,v)=>mediaEvents[k]=v})};
vm.runInNewContext(await readFile(resolve(root,'assets/site.js'),'utf8'),{document,window,URLSearchParams,location:{search:'?programme=Academic%20%26%20intellectual%20development'}});
assert.equal(jsReady,true);
bEvents.click();assert.equal(expanded,'true');assert.equal(open,true);
dEvents.keydown({key:'Escape'});assert.equal(open,false);assert.equal(focused,true);
bEvents.click();linkEvents[0]();assert.equal(open,false);
bEvents.click();mediaEvents.change({matches:true});assert.equal(open,false);
filters[1].events.click();assert.equal(items[0].hidden,false);assert.equal(items[1].hidden,true);assert.equal(filters[1].pressed,'true');
filters[0].events.click();assert.equal(items[1].hidden,false);
assert.equal(select.value,'Academic & intellectual development');
disabledForm.events.submit({preventDefault:()=>prevented=true});assert.equal(prevented,true);
console.log(JSON.stringify({status:'PASS',pageFiles:paths.length,localReferences:checked,images:Object.keys(images).length,programmes:academy.programmes.length,impactAreas:academy.impact.length,supportPaths:academy.support.length,mobileNavigation:'mock-DOM passed',galleryFiltering:'mock-DOM passed',programmePrefill:'mock-DOM passed',unconfiguredFormSubmission:'blocked',securityHeaders:'present'},null,2));
