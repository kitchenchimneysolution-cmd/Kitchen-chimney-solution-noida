(function(){
'use strict';
const brands=[{name:'Häfele',key:'hafele',terms:['hafele','haefele','häfele']},{name:'Siemens',key:'siemens',terms:['siemens']},{name:'KAFF',key:'kaff',terms:['kaff']},{name:'Faber',key:'faber',terms:['faber']},{name:'Elica',key:'elica',terms:['elica']},{name:'CATA',key:'cata',terms:['cata']}];
const params=new URLSearchParams(window.location.search);
const brandParam=(params.get('brand')||'').toLowerCase().trim();
const keyword=(params.get('keyword')||'').toLowerCase().replace(/[+_-]+/g,' ');
const selected=brands.find(item=>item.key===brandParam||item.terms.some(term=>keyword.includes(term)));
if(!selected)return;
document.title=selected.name+' Chimney Cleaning & Repair Service in Noida | Kitchen Chimney Solution';
const meta=document.querySelector('meta[name="description"]');
if(meta)meta.content=selected.name+' chimney cleaning, repair and gas stove or hob service enquiries in Noida. Share the model and issue to discuss availability with Kitchen Chimney Solution.';
const homeHeading=document.querySelector('.billboard-message h1');
if(homeHeading)homeHeading.textContent=selected.name.toUpperCase()+' CHIMNEY SERVICE';
const areaHeading=document.querySelector('main .hero h1');
if(areaHeading){const area=areaHeading.textContent.replace(/^.*?Chimney Cleaning & Repair Service in /i,'');areaHeading.textContent=selected.name+' Chimney Cleaning & Repair Service in '+area;}
const brandLinks=document.querySelectorAll('.brand-pill');
brandLinks.forEach(el=>{if(el.textContent.toLowerCase().includes(selected.key)){el.style.borderColor='#ff8a32';el.style.background='#fff5ec';el.setAttribute('aria-current','true');}});
const host=document.querySelector('.billboard-screen')||document.querySelector('.hero .tag');
if(host&&!document.querySelector('.dynamic-brand-chip')){const chip=document.createElement('span');chip.className='dynamic-brand-chip';chip.textContent=selected.name;chip.setAttribute('aria-label',selected.name+' selected brand');chip.style.cssText='display:inline-flex;position:relative;z-index:5;margin:5px auto;padding:5px 13px;border:1px solid #ffbf91;border-radius:7px;background:#fff;color:#101c35;font:800 14px Arial,sans-serif';host.appendChild(chip);}
const field=document.querySelector('[name="brand"]');if(field)field.value=selected.name;
document.querySelectorAll('[data-book]').forEach(button=>{button.dataset.brand=selected.name;});
try{sessionStorage.setItem('kcs_selected_brand',selected.name);sessionStorage.setItem('kcs_matched_keyword',params.get('keyword')||'');}catch(error){}
})();