/* يبدّل الإيموجي والرموز في الصفحة بستيكرات الدرس */
(function(){
const B='assets/stk/',B2='assets/stk2/';
const MAP2={'🏆':'trophy','🥇':'medal','🏅':'medal','🎓':'trophy','👑':'trophy','♛':'trophy','⏱':'stopwatch','⏰':'stopwatch','⏳':'stopwatch','⌛':'stopwatch','🔑':'key','🎁':'chest','💰':'chest','🗺':'chest','🔒':'vault','🔐':'vault','🔓':'vault','🔬':'magnifier','🔎':'magnifier','🔍':'magnifier','🎉':'girl_celebrate','🥳':'girl_celebrate','🤔':'girl_think','💡':'bulb','✅':'ok','✔':'ok','✓':'ok','❌':'no','✗':'no','✘':'no','🌟':'sparkles','✨':'sparkles','⭐':'star','★':'star','⚡':'bolt','🔋':'battery','🔌':'plug','⚛':'atom','🧪':'flasks','⚗':'flasks','🧲':'atom','📊':'chart','📈':'chart','📚':'books','📖':'book_atom','📋':'checklist','📝':'clip_pencil','✎':'clip_pencil','✏':'clip_pencil','❓':'question','❔':'question','⚠':'exclaim','❗':'exclaim','🏀':'basketball','⚽':'football','🚗':'car','🏎':'car','🪨':'cliff','🏹':'bow','🎯':'bow','🌍':'earth','🌎':'earth','⚖':'scale','⚙':'gears','🔄':'cycle','♻':'recycle','💪':'girl_celebrate','👍':'ok','🎮':'chest','🧩':'sparkles','🧠':'girl_think'};
const MAP={
 '⭐':'star','🌟':'star','★':'star','✨':'star',
 '🏆':'Salt_Trophy','🥇':'Salt_Trophy','🥈':'Salt_Trophy','🏅':'Salt_Trophy','👑':'Salt_Trophy','♛':'Salt_Trophy','🎁':'Salt_Trophy',
 '💡':'Lightbulb','🔦':'Lightbulb',
 '✔':'Checkmark','✓':'Checkmark','✅':'Checkmark','☑':'Checkmark',
 '✗':'x','✘':'x','❌':'x','✖':'x',
 '❓':'Question_Bubble','❔':'Question_Bubble','🤔':'Thinking','🧠':'Thinking',
 '⏱':'Stopwatch','⏰':'Stopwatch','⏳':'Stopwatch','⌛':'Stopwatch',
 '⚠':'Warning','🚨':'Warning','❗':'Warning',
 '📖':'Book','📚':'Book','📋':'Book','📄':'Book','📝':'Book','🧩':'Book','✎':'Book','✏':'Book','📜':'Book',
 '🔬':'Lab_Shield','🧪':'Lab_Shield','⚗':'Lab_Shield','🔐':'Lab_Shield','🔒':'Lab_Shield','🔓':'Lab_Shield','🧲':'Lab_Shield','⚛':'Lab_Shield',
 '🎉':'Celebration','🥳':'Celebration','🎊':'Celebration','🎮':'Celebration','🏁':'Celebration',
 '👍':'Thumbs_Up','💪':'Thumbs_Up','👏':'Thumbs_Up',
 '🎈':'Helium_Badge','🎡':'Question_Bubble','🕌':'Book','📊':'Book','🗺':'Book','🔑':'Checkmark','📱':'Lab_Shield','🔎':'Thinking','🔍':'Thinking','🎓':'Star_Medal'.replace('Star_Medal','Salt_Trophy'),
 '📌':'Pointing_Lightbulb','👉':'Pointing_Lightbulb','👆':'Pointing_Lightbulb','👇':'Pointing_Lightbulb','🎯':'Pointing_Lightbulb'
};
const TXT={'▶':'›','◀':'‹','⟵':'«','←':'«','→':'»','⌂':'','↺':'↻'};
const RE=/(?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:\p{Extended_Pictographic}(?:️)?(?:‍\p{Extended_Pictographic}(?:️)?)*)|[★✓✗✘✔✎✏♛⌛⏳⏱⏰▶◀⟵←→⌂↺☑✖]/gu;
const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CANVAS:1,SVG:1};
const NOIMG={TITLE:1,OPTION:1};
function fix(node){
  if(node.nodeType!==3||!node.parentNode)return;
  const p=node.parentNode; if(SKIP[p.nodeName]||p.closest&&p.closest('svg,canvas'))return;
  const t=node.nodeValue; RE.lastIndex=0; if(!RE.test(t))return; RE.lastIndex=0;
  const frag=document.createDocumentFragment(); let last=0,m;
  while((m=RE.exec(t))){
    frag.appendChild(document.createTextNode(t.slice(last,m.index)));
    const ch=m[0].replace(/️/g,'');
    if(TXT[ch]!==undefined) frag.appendChild(document.createTextNode(TXT[ch]));
    else if((MAP2[ch]||MAP[ch])&&!NOIMG[p.nodeName]){const im=document.createElement('img');im.src=MAP2[ch]?B2+MAP2[ch]+'.webp':B+MAP[ch]+'.png';if(MAP2[ch])im.classList.add('big');im.alt='';im.classList.add('afn-stk');frag.appendChild(im);}
    last=m.index+m[0].length;
  }
  frag.appendChild(document.createTextNode(t.slice(last)));
  p.replaceChild(frag,node);
}
function walk(root){
  if(root.nodeType===3){fix(root);return}
  if(root.nodeType!==1||SKIP[root.nodeName])return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(fix);
}
const st=document.createElement('style');
st.textContent='.afn-stk{height:1.3em;width:auto;vertical-align:-.3em;margin:0 .12em;display:inline-block;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}.afn-stk.big{height:1.75em;vertical-align:-.5em}';
function start(){document.head.appendChild(st);walk(document.body);
  new MutationObserver(ms=>ms.forEach(m=>{m.addedNodes.forEach(walk);if(m.type==='characterData')fix(m.target)})).observe(document.body,{childList:true,subtree:true,characterData:true});
  document.title=document.title.replace(RE,'').trim();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
