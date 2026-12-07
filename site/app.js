(()=>{
'use strict';
const WORDS='the be to of and a in that have it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us'.split(' ');
const $=s=>document.querySelector(s);
const E={text:$('#text'),input:$('#input'),wpm:$('#wpm'),acc:$('#acc'),time:$('#time'),ring:$('#ring'),res:$('#result'),hist:$('#hist'),hint:$('#hint')};
const C=138.23;
let dur=60,t0=0,timer=0,done=false,typed=0,errs=0,spans=[],target='',prev=0;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

function gen(){
  const a=[];for(let i=0;i<260;i++){let w;do{w=WORDS[Math.floor(Math.random()*WORDS.length)]}while(w===a[i-1]);a.push(w)}
  target=a.join(' ');
  const f=document.createDocumentFragment();spans=[];
  for(const ch of target){const s=document.createElement('span');s.textContent=ch;spans.push(s);f.appendChild(s)}
  E.text.replaceChildren(f);
}
function reset(newText){
  clearInterval(timer);timer=0;t0=0;done=false;typed=0;errs=0;prev=0;
  if(newText||!target)gen();else spans.forEach(s=>s.className='');
  spans[0].className='cur';E.text.scrollTop=0;
  E.input.value='';E.input.disabled=false;E.res.hidden=true;
  E.wpm.textContent='0';E.acc.textContent='100%';E.time.textContent=dur;E.ring.style.strokeDashoffset=0;
  E.hint.hidden=false;E.input.focus({preventScroll:true});
}
function correct(v){let c=0;for(let i=0;i<v.length;i++)if(v[i]===target[i])c++;return c}
function paint(v){
  const n=v.length,lo=Math.max(0,Math.min(prev,n)-1),hi=Math.min(spans.length-1,Math.max(prev,n));
  for(let i=lo;i<=hi;i++)spans[i].className=i<n?(v[i]===target[i]?'ok':'bad'):(i===n?'cur':'');
  prev=n;
  const c=spans[Math.min(n,spans.length-1)];
  E.text.scrollTop=Math.max(0,c.offsetTop-E.text.clientHeight/3);
}
function tick(){
  const el=(performance.now()-t0)/1000;
  E.time.textContent=Math.max(0,Math.ceil(dur-el));
  E.ring.style.strokeDashoffset=C*Math.min(1,el/dur);
  if(el>2)E.wpm.textContent=Math.round(correct(E.input.value)/5/(el/60));
  if(el>=dur)finish(dur);
}
function finish(el){
  if(done)return;done=true;clearInterval(timer);E.input.disabled=true;
  const v=E.input.value,c=correct(v),w=Math.round(c/5/(el/60)),a=typed?Math.round((typed-errs)/typed*100):100;
  E.wpm.textContent=w;E.acc.textContent=a+'%';E.time.textContent=Math.max(0,Math.ceil(dur-el));
  $('#rWpm').textContent=w;
  $('#rDetail').textContent=`${a}% accuracy · ${c} correct characters · ${errs} mistyped keys · ${dur>=60?dur/60+' min':dur+'s'} test`;
  const key='ts.best.'+dur,best=store.get(key,0);
  $('#rBest').textContent=w>best?(best?'New personal best for this length!':'First score saved. Beat it next time.'):`Your best for this length is ${best} WPM.`;
  if(w>best)store.set(key,w);
  const h=store.get('ts.hist',[]);h.unshift({w,a,d:dur,t:Date.now()});store.set('ts.hist',h.slice(0,5));
  renderHist();E.res.hidden=false;E.res.scrollIntoView({block:'nearest'});
}
function renderHist(){
  const h=store.get('ts.hist',[]);if(!h.length)return;
  E.hist.replaceChildren(...h.map(x=>{const li=document.createElement('li');
    const a=document.createElement('span'),b=document.createElement('span');
    a.textContent=`${x.w} WPM · ${x.a}%`;b.textContent=`${x.d>=60?x.d/60+' min':x.d+'s'} · ${new Date(x.t).toLocaleDateString()}`;
    li.append(a,b);return li}));
}
E.input.addEventListener('input',e=>{
  if(done)return;const v=E.input.value;
  if(!t0){t0=performance.now();timer=setInterval(tick,200);E.hint.hidden=true}
  if(e.inputType==='insertText'&&v.length>0&&v.length>=prev){typed++;if(v[v.length-1]!==target[v.length-1])errs++}
  paint(v);
  if(v.length>=target.length)finish((performance.now()-t0)/1000);
});
['paste','drop','cut'].forEach(t=>E.input.addEventListener(t,e=>e.preventDefault()));
$('#box').addEventListener('click',()=>E.input.focus());
$('#restart').addEventListener('click',()=>reset(false));
$('#fresh').addEventListener('click',()=>reset(true));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){reset(true)}});
const modes=[...document.querySelectorAll('.modes button')];
function setDur(d){dur=d;modes.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.d===d)));store.set('ts.dur',d);reset(true)}
modes.forEach(b=>b.addEventListener('click',()=>setDur(+b.dataset.d)));
const q=+new URLSearchParams(location.search).get('d');
dur=[15,30,60,120].includes(q)?q:store.get('ts.dur',60);
modes.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.d===dur)));
renderHist();reset(true);

let dp;
const ib=$('#install');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;ib.hidden=false});
ib.addEventListener('click',async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;ib.hidden=true});
addEventListener('appinstalled',()=>{ib.hidden=true});
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!standalone)$('#ios').hidden=false;
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
