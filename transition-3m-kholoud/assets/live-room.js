/* غرفة الحصة الحية: تبادل الرسائل بين لوحة المعلمة وآيبادات المجموعات (بدون تسجيل) */
const ROOM={
  prefix:'afnan-trx-',
  topic(code){return this.prefix+String(code).trim()},
  async send(code,msg){try{await fetch('https://ntfy.sh/'+this.topic(code),{method:'POST',body:JSON.stringify(msg)});return true}catch(e){return false}},
  async history(code,since='3h'){try{const r=await fetch(`https://ntfy.sh/${this.topic(code)}/json?poll=1&since=${since}`);const t=await r.text();
      return t.split('\n').filter(Boolean).map(l=>{try{const o=JSON.parse(l);return o.event==='message'?Object.assign(JSON.parse(o.message),{_time:o.time}):null}catch(e){return null}}).filter(Boolean)}catch(e){return []}},
  listen(code,onMsg,onState){let es;const open=()=>{es=new EventSource(`https://ntfy.sh/${this.topic(code)}/sse`);
      es.onopen=()=>onState&&onState(true);es.onerror=()=>{onState&&onState(false)};
      es.onmessage=e=>{try{const o=JSON.parse(e.data);if(o.event==='message')onMsg(JSON.parse(o.message))}catch(err){}}};open();return ()=>es&&es.close()}
};
const GROUPS=[{id:'Fe',n:'مجموعة الحديد',c:'#8D99A6'},{id:'Cu',n:'مجموعة النحاس',c:'#C8743A'},{id:'Au',n:'مجموعة الذهب',c:'#D4A72C'},{id:'Ag',n:'مجموعة الفضة',c:'#A9B4BE'},{id:'Ni',n:'مجموعة النيكل',c:'#5FA87A'},{id:'Co',n:'مجموعة الكوبالت',c:'#3F6FD0'}];
const QS=[
 {m:'bulb',q:'الفتيل المتوهّج أمامكِ مصنوع من فلز له أعلى درجة انصهار (3410°س). ما هو؟',o:['التنجستن','الزئبق','النحاس','الخارصين'],a:0,why:'التنجستن لا ينصهر عند مرور التيار فيه.'},
 {m:'thermo',q:'السائل الفضي داخل المقياس فلز سائل في درجة حرارة الغرفة. ما هو؟',o:['الحديد','الزئبق','الكروم','النيكل'],a:1,why:'الزئبق درجة انصهاره −39°س.'},
 {m:'magnet',q:'المغناطيس يجذب ثلاثة فلزات من الدورة الرابعة. ماذا تُسمّى؟',o:['ثلاثية الحديد','مجموعة البلاتين','الهالوجينات','الغازات النبيلة'],a:0,why:'الحديد والكوبالت والنيكل لها خصائص مغناطيسية.'},
 {m:'tower',q:'البرج الشاهق مبنيّ من مزيج الحديد مع الكربون وفلزات أخرى. ماذا يُسمّى؟',o:['الخام','الزئبق','الفولاذ','الكروم'],a:2,why:'الفولاذ قوي ومتين وقابل للطرق.'},
 {m:'crystals',q:'هذه البلورات الملوّنة تحوي فلزًا اشتُق اسمه من كلمة تعني «اللون». ما هو؟',o:['الكوبالت','الكروم','البلاديوم','التنجستن'],a:1,why:'chroma تعني اللون.'},
 {m:'beaker',q:'أضفنا مسحوقًا فتسارعت الفقاعات، وبقيت كتلته كما هي. ماذا يُسمّى؟',o:['عاملًا محفّزًا','خامًا','فولاذًا','هيموجلوبين'],a:0,why:'العامل المحفّز يزيد سرعة التفاعل دون أن يتغيّر.'}];
function scoreOf(ok,sec){return ok?10+Math.max(0,5-Math.floor(sec/6)):0}
