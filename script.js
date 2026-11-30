document.querySelectorAll('[data-copy]').forEach(b=>{const t=b.textContent;b.addEventListener('click',()=>{
const pick=()=>{getSelection().selectAllChildren(b.previousElementSibling);b.textContent='Selected, now copy'};
try{navigator.clipboard.writeText(b.dataset.copy).then(()=>b.textContent='Copied',pick)}catch(x){pick()}
setTimeout(()=>b.textContent=t,2200)})});
document.querySelectorAll('.glass').forEach(g=>g.addEventListener('pointermove',v=>{const r=g.getBoundingClientRect();g.style.setProperty('--mx',v.clientX-r.left+'px');g.style.setProperty('--my',v.clientY-r.top+'px')}));
if(window.chrome&&!matchMedia('(prefers-reduced-transparency:reduce)').matches){
const NS='http://www.w3.org/2000/svg',host=document.createElementNS(NS,'svg');host.setAttribute('width','0');host.setAttribute('height','0');host.style.position='absolute';document.body.appendChild(host);document.documentElement.classList.add('refract');
const ro=new ResizeObserver(es=>es.forEach(({target:g})=>{
const w=g.offsetWidth,h=g.offsetHeight;if(!w||!h)return;const r=Math.min(parseFloat(getComputedStyle(g).borderRadius)||0,h/2),b=Math.min(26,h/4);
const map=`<svg xmlns="${NS}" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient></defs><rect width="100%" height="100%" fill="#000"/><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${b}" y="${b}" width="${w-2*b}" height="${h-2*b}" rx="${r}" fill="#800080" style="filter:blur(${b*.55}px)"/></svg>`;
host.querySelector('#'+g.dataset.lg)?.remove();
const f=document.createElementNS(NS,'filter');f.id=g.dataset.lg;for(const[k,v]of Object.entries({x:0,y:0,width:w,height:h,filterUnits:'userSpaceOnUse','color-interpolation-filters':'sRGB'}))f.setAttribute(k,v);
f.innerHTML=`<feImage x="0" y="0" width="${w}" height="${h}" result="m" href="data:image/svg+xml,${encodeURIComponent(map)}"/><feDisplacementMap in="SourceGraphic" in2="m" scale="-70" xChannelSelector="R" yChannelSelector="B"/>`;
host.appendChild(f);g.style.backdropFilter=`url(#${f.id}) blur(${g.tagName==='NAV'?8:.6}px) saturate(130%) brightness(1.04)`}));
document.querySelectorAll('.glass').forEach((g,i)=>{g.dataset.lg='lg'+i;ro.observe(g,{box:'border-box'})})}
