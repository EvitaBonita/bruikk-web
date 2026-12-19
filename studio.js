
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));document.querySelectorAll('header a').forEach(a=>a.onclick=()=>toggle(false));document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const info=[
['Před školením společně vybereme úkoly pro váš tým. Podle zkušeností účastníků upravíme náročnost cvičení.',['Na upravených podkladech si ukážete, které údaje do AI nepatří.','Z poznámek z porady připravíte seznam úkolů s termíny a odpovědnostmi.','Vytvoříte vlastní šablonu zadání a společný postup pro kontrolu výsledků.'],'Poptat firemní školení'],
['Základy AI pro každodenní práci. Na praktických cvičeních poznáte, kdy se hodí ChatGPT, Gemini, Claude nebo NotebookLM.',['Zkusíte si, jak se odpověď změní, když upřesníte cíl, publikum a formát.','Z delšího dokumentu vytvoříte shrnutí a ověříte ho v původním textu.','Připravíte si opakovaně použitelné zadání pro vlastní práci.'],'Zeptat se na termín kurzu'],
['Na konzultaci probereme konkrétní činnost, kterou chcete ve firmě zjednodušit. Společně si ujasníme tři věci.',['Kde může AI pomoci a která rozhodnutí zůstanou na lidech?','Jaký nástroj se hodí k vašim datům a stávajícím systémům?','Kdo postup vyzkouší a jak změříte úsporu času a kvalitu výsledků?'],'Domluvit konzultaci']];
const modal=document.querySelector('dialog');modal.querySelector('button').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal&& !modal.matches(':hover'))modal.close()};
document.querySelectorAll('article button').forEach((b,i)=>b.onclick=()=>{
const [intro,items,cta]=info[i],title=b.parentElement.querySelector('h3').textContent;
modal.querySelector('h2').textContent=title;modal.querySelector('p').textContent=intro;modal.querySelector('ul').innerHTML=items.map(x=>'<li>'+x+'</li>').join('');
const a=modal.querySelector('a');a.textContent=['Školení pro firmy','Kurzy pro jednotlivce',cta][i];
a.href=['pro-firmy.html','pro-jednotlivce.html','#kontakt'][i];
a.onclick=()=>modal.close();
modal.showModal()})
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const colors=getComputedStyle(document.body);
const palette=['--mint','--pop'].map(key=>colors.getPropertyValue(key).trim());
all('article').forEach(a=>a.onclick=e=>{if(!e.target.closest('button'))a.querySelector('button').click()});
const scene=$('.scene'), steps=all('.steps>div');
$('.pages').innerHTML=Array.from({length:10},(_,i)=>'<i style="--i:'+(i-4.5)+'">PDF</i>').join('');
function story(){let k=0;steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*(innerWidth<=700?.68:.54))k=i});if(+scene.dataset.step!==k)scene.dataset.step=k}
window.addEventListener('scroll',story,{passive:true});window.addEventListener('resize',story);story();
const canvas=$('canvas'),ctx=canvas.getContext('2d'),svgs=all('article svg');
canvas.width=1440;canvas.height=1260;
const {sin,cos,PI}=Math,tau=2*PI;
let time=0,last=0,px=0,py=0,dx=0,dy=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('.stage').onpointermove=e=>{dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5};$('.stage').onpointerleave=()=>dx=dy=0;
function draw(t){
 const [ice,fire]=palette;ctx.clearRect(0,0,1440,1260);
 px+=(dx-px)*.1;py+=(dy-py)*.1;
 ctx.save();ctx.translate(720+px*42,625+py*45);ctx.rotate(-.43+.19*sin(t*.4)+px*.2);ctx.globalCompositeOperation='lighter';
 const grad=ctx.createLinearGradient(-480,-240,480,250);grad.addColorStop(0,ice);grad.addColorStop(.37,ice);grad.addColorStop(.7,fire);grad.addColorStop(1,fire);ctx.fillStyle=grad;
 for(let j=0;j<116;j++){
 let v=tau*j/116,cv=cos(v),sv=sin(v);
 ctx.globalAlpha=.46+.25*cos(v+t*.33);
 for(let i=0;i<415;i++){
 let u=tau*i/415,r=185+48*cos(4*u+v+t*.45)+26*sin(2*v+3*u+t*.34),d=395+r*cv+52*sin(3*u+t*.43),x=d*cos(u),y=d*sin(u),z=r*sv+145*sin(2*u+.6+t*.51);
 let tilt=.75+py*.24+.09*sin(t*.6),Y=.94*(y*tilt-z*(1.45-tilt)),size=3.25+1.25*sv+.54*sin(u+t);
 ctx.fillRect(x,Y,size,size)
 }}
 ctx.restore()
}
const shapes=svgs.map((s,k)=>Array.from({length:28},(_,i)=>{
 const el=document.createElementNS('http://www.w3.org/2000/svg',k===1?'ellipse':'rect');
 const attr=[{x:-63,y:-62,width:126,height:124,rx:14},{rx:89,ry:32},{x:-72,y:-42,width:144,height:84,rx:42}][k];for(let a in attr)el.setAttribute(a,attr[a]);s.append(el);return el}));
function symbols(t){shapes.forEach((arr,k)=>arr.forEach((el,i)=>{
 const f=i/27;
 el.setAttribute('transform',[ 'translate('+(f-.5)*95+' 0) rotate('+(i*3.4+sin(t*.7+f*3)*24)+') scale(.9)', 'rotate('+(i*6.43+t*8)+') translate('+sin(t*.6)*12+' 0)', 'translate('+(f-.5)*110+' '+(sin(f*5+t*.7)*22)+') rotate('+(f*150-75+sin(t*.7)*22)+')'][k])
}))}
function update(){const b=$('#pause');b.textContent=paused?'▶':'Ⅱ';b.title=paused?'Spustit animace':'Pozastavit animace';b.setAttribute('aria-label',b.title)}
$('#pause').onclick=()=>{paused=!paused;update();if(!paused)requestAnimationFrame(frame)};
function frame(now){if(paused)return;if(now-last>=42){time+=Math.min(.1,(now-last)/1000);last=now;if(canvas.getBoundingClientRect().bottom>0)draw(time);let rect=$('.blocks').getBoundingClientRect();if(rect.top<innerHeight&&rect.bottom>0)symbols(time)}requestAnimationFrame(frame)}
draw(0);symbols(0);update();if(!paused)requestAnimationFrame(frame)
