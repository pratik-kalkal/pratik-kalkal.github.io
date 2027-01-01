/* color themes: the choice stays in this browser */
{
const H=document.documentElement,N=[["","Blue and maize","#00274c","#ffcb05"],["green","Circuit green","#0b3b2a","#f5b82e"],["copper","Copper","#4d1821","#f0a259"],["violet","Violet","#35205f","#ffc94d"],["night","Night","#15181d","#5fe3cb"]],HUE={green:[155,.8],copper:[352,.75],violet:[259,.9],night:[215,.25]},D={'#ffcb05':'sig','#5fe3cb':'dtrace','#ff9d8a':'err','#ff8a73':'err','#00274c':'on','#00162c':'d1'},L={'#00274c':'ink','#46586a':'soft','#0a6a7a':'trace','#ffcb05':'sig','#c6d3df':'line','#d3dde7':'line','#b9cad9':'edge','#9db2c6':'edge','#c2410c':'bad','#a33a0c':'bad'};
/* canvas drawings: known colors come from the theme, the blue-grays around them turn to its hue */
let memo={},cs;const place=new WeakMap(),dark=c=>{let d=place.get(c);if(d===undefined){d=!c.isConnected||!!c.closest('.dark,.ph,.panel,footer,dialog');if(c.isConnected)place.set(c,d)}return d};
const turn=(x,t)=>{const[r,g,b]=[1,3,5].map(i=>parseInt(x.substr(i,2),16)/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;if(!d||mx!==b||x==='#2f6f9f'||x==='#0f4a86')return x;const s=d/(1-Math.abs(2*l-1)),h=60*(4+(r-g)/d);if(h<190||h>230||(s>.55&&l>.42))return x;const[u,k]=HUE[t];return `hsl(${u} ${s*k*100}% ${l*100}%)`};
const map=(v,cv)=>{const t=H.dataset.th;if(!t||typeof v!=='string')return v;const k=dark(cv),id=(k?'d':'l')+v;if(id in memo)return memo[id];let x=v.toLowerCase(),a=1,o=v,m=x.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);if(m){x='#'+m.slice(1,4).map(q=>(+q).toString(16).padStart(2,'0')).join('');a=+m[4]}if(/^#[0-9a-f]{6}$/.test(x)){const n=(k?D:L)[x];cs=cs||getComputedStyle(H);o=n?cs.getPropertyValue('--'+n).trim():k?turn(x,t):x;if(a<1)o=o===x?v:`color-mix(in srgb,${o} ${a*100}%,transparent)`}return memo[id]=o};
for(const p of['fillStyle','strokeStyle']){const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,p);Object.defineProperty(CanvasRenderingContext2D.prototype,p,{configurable:true,get(){return d.get.call(this)},set(v){d.set.call(this,map(v,this.canvas))}})}
const bar=()=>{document.querySelector('meta[name=theme-color]')?.setAttribute('content',getComputedStyle(H).getPropertyValue('--bg').trim())};
const set=t=>{if(t)H.dataset.th=t;else delete H.dataset.th;memo={};cs=0;bar();H.classList.add('rz');setTimeout(()=>H.classList.remove('rz'),90)};
const b=document.getElementById('thm');if(b){
const m=document.createElement('div');m.className='thb';m.id='thb';m.hidden=true;m.setAttribute('role','radiogroup');m.setAttribute('aria-labelledby','thl');
m.innerHTML='<p id="thl">Color theme</p>'+N.map(([k,n,p,q])=>`<label><i style="--p:${p};--q:${q}"></i>${n}<input type="radio" name="th" value="${k}"></label>`).join('');b.parentNode.append(m);
const show=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o);if(o){const r=m.querySelector(`[value="${H.dataset.th||''}"]`)||m.querySelector('input');r.checked=true;r.focus({preventScroll:true})}};
b.addEventListener('click',()=>show(m.hidden));document.addEventListener('click',e=>{if(!m.hidden&&!m.contains(e.target)&&!b.contains(e.target))show(false)});m.addEventListener('keydown',e=>{if(e.key==='Escape'){show(false);b.focus()}});
m.addEventListener('change',e=>{const t=e.target.value;set(t);try{t?localStorage.setItem('th',t):localStorage.removeItem('th')}catch{}window.track?.('theme-'+(t||'blue'),'Chose a color theme')})}
if(H.dataset.th)bar();
addEventListener('pageshow',e=>{if(e.persisted)try{const t=localStorage.getItem('th')||'';if(t!==(H.dataset.th||''))set(t)}catch{}});
}
{
const $=i=>document.getElementById(i);
$('menu').addEventListener('click',()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open')));
$('copy').addEventListener('click',async()=>{const b=$('copy');try{await navigator.clipboard.writeText('pratikkalkal@ieee.org');b.textContent='Copied'}catch{b.textContent='Select the address to copy it'}setTimeout(()=>b.textContent='Copy email address',2200)});
const dl=document.createElement('dialog');dl.innerHTML='<img alt=""><div><span></span><button class="btn" type="button">Close</button></div>';document.body.append(dl);
dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('button'))dl.close()});
document.querySelectorAll('figure button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');dl.querySelector('img').src=i.src;dl.querySelector('img').alt=i.alt;dl.querySelector('span').textContent=i.alt;dl.showModal()}));
/* canvas helper: redraws at the size it is shown */
window.plot=(id,h,fn)=>{const cv=$(id),go=()=>{const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth;if(!W)return;cv.style.height=h+'px';cv.width=W*d;cv.height=h*d;const c=cv.getContext('2d');c.scale(d,d);c.lineJoin='round';fn(c,W,h)};const o=new ResizeObserver(go);o.observe(cv);document.fonts?.ready.then(go);return go};
window.grid=(c,W,h)=>{c.strokeStyle='#14293d';c.lineWidth=1;c.beginPath();for(let k=0;k<=10;k++){c.moveTo(k*W/10,0);c.lineTo(k*W/10,h)}for(let k=0;k<=6;k++){c.moveTo(0,k*h/6);c.lineTo(W,k*h/6)}c.stroke()};
/* glides bars from the shown values to the new ones */
window.morph=redraw=>{let shown,from,t0=0;const f=v=>{let o=v;if(t0){const p=Math.min(1,(performance.now()-t0)/500),e=1-(1-p)**3;o=v.map((x,i)=>from[i]+(x-from[i])*e);if(p<1)requestAnimationFrame(redraw);else t0=0}shown=o;return o};f.go=()=>{if(shown&&!matchMedia('(prefers-reduced-motion:reduce)').matches){from=shown;t0=performance.now()}redraw()};return f};
/* counts what is used, without cookies and without names */
const ev=(p,t)=>{try{window.goatcounter?.count?.({path:p,title:t||p,event:true})}catch{}},pg=(location.pathname.split('/').pop()||'index.html').replace('.html','');window.track=ev;
document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;const h=a.getAttribute('href')||'';if(a.hasAttribute('download')&&h)ev('download-'+h.split('/').pop(),'Download '+h.split('/').pop());else if(/doi\.org\//.test(h))ev('paper-'+h.split('doi.org/')[1],'Read the paper '+h.split('doi.org/')[1]);else if(a.dataset.c)ev('cite-'+(a.dataset.c==='b'?'bibtex':'ieee'),'Copy '+(a.dataset.c==='b'?'BibTeX':'IEEE reference'));else if(a.id==='copy')ev('copy-email','Copy email address');else if(a.id==='dv'||a.id==='db')ev('download-generated-verilog','Download generated Verilog')});
if(pg.startsWith('calc-')){const m=document.querySelector('.cg'),u=()=>{ev('use-'+pg,'Used '+document.querySelector('h1').textContent);m.removeEventListener('input',u)};m?.addEventListener('input',u)}
document.querySelectorAll('.fb').forEach(b=>{const t0=Date.now(),f=b.querySelector('form'),s=b.querySelector('[role=status]'),post=d=>fetch(b.dataset.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({type:'feedback',page:b.dataset.page,ms:Math.max(3000,Date.now()-t0),...d})}).then(r=>r.json()).then(j=>{if(!j.ok)throw 0});let v='';
b.querySelectorAll('[data-v]').forEach(x=>x.addEventListener('click',()=>{v=x.dataset.v;b.querySelectorAll('[data-v]').forEach(y=>{y.disabled=true;y.setAttribute('aria-pressed',y===x)});f.hidden=false;s.textContent='Thank you.';post({vote:v}).catch(()=>{})}));
f.addEventListener('submit',async e=>{e.preventDefault();const t=f.querySelector('textarea'),k=f.querySelector('button');if(!t.value.trim()){t.focus();return}k.disabled=true;s.textContent='Sending…';try{await post({vote:v,text:t.value});f.remove();s.textContent='Thank you. I read every comment.'}catch{k.disabled=false;s.textContent='It could not be sent. Your text is still here. Try again, or write to pratikkalkal@ieee.org.'}})});
}

/* Visits to the whole site, from GoatCounter. Shown from 500 visits. */
fetch('https://pratikkalkal.goatcounter.com/counter/TOTAL.json').then(r=>r.ok?r.json():0).then(d=>{const n=d&&d.count?+d.count.replace(/[^0-9]/g,''):0;if(n>=500){document.getElementById('visn').textContent=n.toLocaleString('en-US');document.getElementById('vis').hidden=false}}).catch(()=>{});

/* a nature quote for each day, at the end of every page */
{const Q=[["Trees are the earth’s endless effort to speak to the listening heaven.", "Rabindranath Tagore", "Fireflies, 1928"], ["In every walk with Nature one receives far more than he seeks.", "John Muir", "Steep Trails, 1918"], ["When we try to pick out anything by itself, we find it hitched to everything else in the universe.", "John Muir", "My First Summer in the Sierra, 1911"], ["The creation of a thousand forests is in one acorn.", "Ralph Waldo Emerson", "History, 1841"], ["The Earth is my mother, and I am her child.", "Atharva Veda", "Hymn to the Earth, 12.1.12"]],n=new Date(),q=Q[Math.floor((n-n.getTimezoneOffset()*6e4)/864e5)%Q.length],a=document.getElementById('ntq');if(a){a.textContent=q[0];document.getElementById('ntc').textContent=q[1]+', '+q[2]}}

/* a tick while a copy button says Copied, without changing its width */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ok'))return;const w=b.offsetWidth;let n=0;const k=setInterval(()=>{const c=b.textContent==='Copied';if(c&&!b.classList.contains('ok')){b.style.minWidth=w+'px';b.classList.add('ok')}else if(!c&&b.classList.contains('ok')){b.classList.remove('ok');b.style.minWidth='';clearInterval(k)}if(++n>60&&!c)clearInterval(k);if(n===12&&!c)clearInterval(k)},60)});
/* year in the footer, and a soft edge on tables that scroll sideways */
document.querySelectorAll('.cy').forEach(x=>{x.textContent=Math.max(2027,new Date().getFullYear())});
document.querySelectorAll('.tb,.eq').forEach(x=>{const f=()=>x.classList.toggle('more',x.scrollLeft+x.clientWidth<x.scrollWidth-4);x.addEventListener('scroll',f,{passive:true});const o=new ResizeObserver(f);o.observe(x);if(x.firstElementChild)o.observe(x.firstElementChild)});

/* the last strip goes from night to morning while the page is scrolled */
{const n=document.querySelector('.nat');if(n&&matchMedia('(prefers-reduced-motion:no-preference)').matches){let on=0,q=0;const f=()=>{q=0;const r=n.getBoundingClientRect(),v=innerHeight,left=document.documentElement.scrollHeight-scrollY-v,end=Math.max(v*.1,Math.min(v*.72,v-(document.documentElement.scrollHeight-scrollY-r.bottom)))-r.height,top=v*.9,last=r.top-left,stop=Math.max(end,last),d=Math.min(1,Math.max(0,(top-r.top)/Math.max(1,top-stop)));n.style.setProperty('--d',d.toFixed(3));n.classList.toggle('night',d<.45)},go=()=>{if(on&&!q)q=requestAnimationFrame(f)};new IntersectionObserver(e=>{on=e[0].isIntersecting;n.classList.toggle('off',!on);go()},{rootMargin:'80px'}).observe(n);addEventListener('scroll',go,{passive:true});addEventListener('resize',go);f()}}
