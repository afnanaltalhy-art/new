/* حيوية الصفحات بستيكرات د. أفنان الطلحي: البنت المرافقة، ستيكرات العناصر، احتفالات */
(function(){
const P='assets/stk2/';
const ELS=['Li','Na','K','Mg','Ca','Al','Si','C','N','P','O','S','Cl','I','He','Ne'];
window.STK2=P;
window.elStk=function(sym,cls){return ELS.includes(sym)?`<img class="el-stk ${cls||''}" src="${P}${sym}.webp" alt="">`:''};
const css=`
.live-decor{position:fixed;z-index:0;pointer-events:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.22));animation:lvFloat 6s ease-in-out infinite}
.wrap,.card,header,.hdr{position:relative;z-index:1}
@keyframes lvFloat{0%,100%{transform:translateY(0) rotate(var(--r,0deg))}50%{transform:translateY(-14px) rotate(calc(var(--r,0deg) * -1))}}
.girlpop{animation:lvBob 3.2s ease-in-out infinite;transform-origin:bottom center}
@keyframes lvBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.girlpop.jump{animation:lvJump .7s ease}
@keyframes lvJump{0%{transform:scale(1)}30%{transform:translateY(-26px) scale(1.08)}60%{transform:translateY(0) scale(.96)}100%{transform:scale(1)}}
.lv-pop{position:fixed;left:50%;top:42%;width:170px;margin-left:-85px;z-index:60;pointer-events:none;filter:drop-shadow(0 10px 18px rgba(0,0,0,.35));animation:lvPop 1.3s cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes lvPop{0%{transform:scale(0) rotate(-25deg);opacity:0}25%{transform:scale(1.15) rotate(6deg);opacity:1}45%{transform:scale(1) rotate(0)}80%{opacity:1}100%{transform:scale(.9) translateY(-40px);opacity:0}}
.lv-rain{position:fixed;top:-80px;z-index:59;pointer-events:none;width:54px;animation:lvRain linear forwards}
@keyframes lvRain{to{transform:translateY(115vh) rotate(380deg)}}
.el-stk{height:96px;width:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35));animation:lvIn .6s cubic-bezier(.2,1.6,.4,1) both}
.el-stk.sm{height:34px;vertical-align:middle;margin-inline-end:4px;animation:none}
@keyframes lvIn{from{transform:scale(0) rotate(-20deg)}to{transform:scale(1)}}
.lv-head{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin:6px 0}
.lv-head img{height:58px;animation:lvFloat 5s ease-in-out infinite}
.lv-head img:nth-child(2n){animation-delay:-2.5s}
@media(max-width:700px){.live-decor{width:46px!important;opacity:.9}.lv-pop{width:120px;margin-left:-60px}.el-stk{height:74px}.lv-head img{height:44px}}

/* ===== عرضي وطولي ===== */
html,body{max-width:100%;overflow-x:hidden}
img,canvas,video{max-width:100%}
.tabs{flex-wrap:wrap;overflow-x:visible!important;justify-content:center}
table{max-width:100%}
.tblwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
@media(max-width:600px){
  .tabs button{font-size:14px!important;padding:7px 11px!important}
  table.data{font-size:12px!important}table.data td,table.data th{padding:4px 3px!important}
  .live-decor:nth-of-type(n+4){display:none}
  .live-decor{width:38px!important;opacity:.75}
}
@media(orientation:landscape) and (max-height:520px){
  .top{padding:4px 10px!important}.top img{max-height:34px}
  .top h1,.top b{font-size:16px!important}.top small,.top p{font-size:11px!important;margin:0!important}
  header{padding:5px 12px!important}header h1{font-size:20px!important}header small{font-size:12px!important}
  .girlpop{width:58px!important}
  .live-decor{display:none}
  .lv-head img{height:36px}.lv-pop{width:110px;margin-left:-55px}
  .el-stk{height:60px}
  .tabs{padding:4px!important;gap:5px!important}.tabs button{font-size:14px!important;padding:5px 10px!important}
  .pg-wheel .wrap{width:min(calc(100vh - 110px),46vw)!important}
  .pg-wheel main{flex-wrap:nowrap!important;align-items:center!important}
  .pg-wheel .side{width:min(330px,44vw)!important;gap:8px!important}.pg-wheel .spin{padding:9px!important;font-size:22px!important}.pg-wheel .res{min-height:70px!important;padding:8px!important}
}
@media(prefers-reduced-motion:reduce){.live-decor,.girlpop,.lv-head img{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function decor(list){
  const spots=[[2,14,'-6deg'],[2,46,'5deg'],[2,76,'-4deg'],[90,20,'6deg'],[90,52,'-5deg'],[90,82,'4deg']];
  list.slice(0,6).forEach((n,i)=>{const im=document.createElement('img');im.className='live-decor';im.src=P+n+'.webp';im.alt='';
    const [x,y,r]=spots[i];im.style.cssText=`left:${x}%;top:${y}%;width:84px;--r:${r};animation-delay:${-i*1.1}s`;
    if(x>50){im.style.left='auto';im.style.right='2%'}
    document.body.appendChild(im)});
}
let idle='girl_idea',h;
function pose(n,ms){const g=document.querySelector('.girlpop');if(!g)return;g.src=P+n+'.webp';g.classList.remove('jump');void g.offsetWidth;g.classList.add('jump');
  clearTimeout(h);if(ms)h=setTimeout(()=>{g.src=P+idle+'.webp'},ms)}
function pop(n){const im=document.createElement('img');im.className='lv-pop';im.src=P+n+'.webp';im.alt='';document.body.appendChild(im);setTimeout(()=>im.remove(),1400)}
function rain(names,k){for(let i=0;i<(k||14);i++){const im=document.createElement('img');im.className='lv-rain';im.src=P+names[i%names.length]+'.webp';im.alt='';
  im.style.left=(Math.random()*94)+'vw';im.style.animationDuration=(2.2+Math.random()*1.8)+'s';im.style.animationDelay=(Math.random()*.9)+'s';document.body.appendChild(im);setTimeout(()=>im.remove(),5000)}}
window.LIVE={pose,pop,rain,decor};
function hook(){
  const g=document.querySelector('.girlpop');if(g){g.src=P+idle+'.webp';g.style.width=g.style.width||''}
  if(typeof SFX==='undefined')return;
  const wrap=(k,f)=>{const o=SFX[k];if(typeof o!=='function')return;SFX[k]=function(){try{f()}catch(e){}return o.apply(this,arguments)}};
  wrap('ok',()=>{pose('girl_cheer',2200);pop('na_ok')});
  wrap('no',()=>{pose('girl_think',2400);pop('salt_x')});
  let started=!document.body.dataset.winstart;
  wrap('win',()=>{if(!started){started=true;pose('girl_cheer',1800);return}pose('girl_trophy',4000);pop('stars');rain(['stars','plus','minus','bolt_y','field_plus','dipole'],16)});
  wrap('coin',()=>pose('girl_cheer',1500));
}
function start(){const d=document.body.dataset.decor;if(d)decor(d.split(','));hook()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
