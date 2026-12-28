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
