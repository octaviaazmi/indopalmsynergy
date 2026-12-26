document.querySelector('.menu-btn').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('nav').classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.1});
document.querySelectorAll('.fade').forEach(el=>io.observe(el));
function kirim(e){
  e.preventDefault();
  const v=id=>(document.getElementById(id).value||'').trim().replace(/[<>]/g,'');
  const n=v('f-nama'),p=v('f-hp'),k=v('f-minat');
  if(!n||!p||!k){alert('Mohon lengkapi nama, nomor WhatsApp, dan keperluan.');return;}
  const m=`Halo PT Indo Palm Synergy, saya ingin berkonsultasi.\n\nNama: ${n}\nPerusahaan: ${v('f-pt')||'-'}\nNo. WA: ${p}\nKeperluan: ${k}\nVolume & lokasi: ${v('f-vol')||'-'}`;
  window.open('https://wa.me/6287886677810?text='+encodeURIComponent(m),'_blank');
}

// header shrink + scrollspy
const hd=document.querySelector('header'),links=[...document.querySelectorAll('nav a')];
const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
addEventListener('scroll',()=>{
  hd.classList.toggle('sm',scrollY>40);
  const y=scrollY+140;let cur=-1;secs.forEach((s,i)=>{if(s&&s.offsetTop<=y)cur=i;});
  links.forEach((a,i)=>a.classList.toggle('act',i===cur));
},{passive:true});
// stagger
document.querySelectorAll('.sector-list li').forEach(li=>li.classList.add('fade'));
document.querySelectorAll('.grid4,.steps,.ben,.sector-list,.mosaic,.vids').forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=(i*90)+'ms'));
document.querySelectorAll('.fade:not(.in),.step').forEach(el=>io.observe(el));
// lightbox galeri (foto, panah kiri/kanan, caption)
const lb=document.getElementById('lb'),lbi=lb.querySelector('img'),lbc=lb.querySelector('.lb-c');
const mz=[...document.querySelectorAll('.mz')];let ix=0;
function show(i){ix=(i+mz.length)%mz.length;lbi.src=mz[ix].querySelector('img').src;lbc.textContent=mz[ix].querySelector('figcaption').textContent;lb.classList.add('on');}
function hide(){lb.classList.remove('on');}
mz.forEach((f,i)=>f.addEventListener('click',()=>show(i)));
lb.addEventListener('click',e=>{if(e.target===lb||e.target===lbi)hide();});
lb.querySelector('.lb-x').addEventListener('click',hide);
lb.querySelector('.lb-p').addEventListener('click',()=>show(ix-1));
lb.querySelector('.lb-n').addEventListener('click',()=>show(ix+1));
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(ix-1);if(e.key==='ArrowRight')show(ix+1);});
