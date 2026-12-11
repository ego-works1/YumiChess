/* Sound (WebAudio-Synth) + Cutscenes */
const sfx=(()=>{let A,on=true;try{on=localStorage.getItem('yumiMute')!=='1'}catch(e){}
 const tone=(f,d,o={})=>{if(!on)return;try{A=A||new(window.AudioContext||window.webkitAudioContext)();const t=A.currentTime+(o.at||0),os=A.createOscillator(),g=A.createGain();
  os.type=o.ty||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);
  g.gain.setValueAtTime(o.v||.15,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g).connect(A.destination);os.start(t);os.stop(t+d)}catch(e){}};
 const S={move:()=>tone(320,.07,{ty:'triangle',to:180}),cap:()=>tone(200,.15,{ty:'square',to:60,v:.2}),zap:()=>tone(2000,.55,{ty:'sawtooth',to:80,v:.16}),
  hit:()=>tone(90,.5,{ty:'sawtooth',to:30,v:.3}),whoosh:()=>tone(200,.45,{ty:'sawtooth',to:1400,v:.07}),
  win:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.28,{at:i*.13,ty:'triangle'})),
  lose:()=>[392,330,262,196,130].forEach((f,i)=>tone(f,.45,{at:i*.22,ty:'sawtooth',v:.1})),draw:()=>[392,392,330].forEach((f,i)=>tone(f,.3,{at:i*.2,ty:'triangle'}))};
 const f=n=>S[n]&&S[n]();f.toggle=()=>{on=!on;try{localStorage.setItem('yumiMute',on?'0':'1')}catch(e){}return on};f.on=()=>on;return f})();

const cut=(()=>{
 let el=null,tm=[],res=null;
 const at=(ms,fn)=>tm.push(setTimeout(fn,ms));
 function skip(){tm.forEach(clearTimeout);tm=[];if(el){const e=el;el=null;e.classList.add('out');setTimeout(()=>e.remove(),300)}if(res){const r=res;res=null;r()}}
 document.addEventListener('keydown',e=>{if(el&&(e.key==='Escape'||e.key===' '||e.key==='Enter'))skip()});
 const run=(cls,build)=>{skip();return new Promise(r=>{res=r;el=document.createElement('div');el.className='cs '+cls;el.onclick=skip;document.body.appendChild(el);build(el)})};
 const FACE='assets/face.jpg';
 return{skip,
 intro:()=>run('intro',e=>{
  e.innerHTML='<div class="gate">▶ KLICKEN ZUM STARTEN</div>';
  e.onclick=()=>{e.onclick=skip;play()};
  function play(){
   e.innerHTML=`<div class="bar t"></div><div class="bar b"></div><div class="typ"></div><div class="face"><img src="${FACE}"></div><div class="bm l"></div><div class="bm r"></div><div class="title">YUMI<b>CHESS</b></div><div class="subt">Eine Katze. Acht Persönlichkeiten. Unendlich viel Aura.</div><div class="flash"></div>`;
   const q=s=>e.querySelector(s),typ=(s,d)=>{const t=q('.typ');at(d,()=>t.textContent='');[...s].forEach((c,i)=>at(d+10+i*42,()=>t.textContent+=c))};
   typ('Irgendwo in einem Wohnzimmer…',200);typ('…erwacht etwas mit roten Augen.',2000);
   at(3600,()=>{q('.face').classList.add('show');sfx('whoosh')});
   at(4900,()=>{q('.bm.l').classList.add('fire');q('.bm.r').classList.add('fire');sfx('zap');q('.flash').classList.add('boom')});
   at(5200,()=>{q('.typ').remove();q('.title').classList.add('show');q('.subt').classList.add('show');q('.face').classList.add('dim');e.classList.add('shake');sfx('hit')});
   at(8200,skip)}}),
 vs:(b,rating)=>run('vs',e=>{
  e.style.setProperty('--c',b.c);
  e.innerHTML=`<div class="side l"><div class="pl">🙂</div><div class="nm">DU</div><div class="el">Elo ${rating}</div></div><div class="side r"><img src="${FACE}" style="filter:${b.f}"><div class="nm">${b.n}</div><div class="el">Elo ${b.el||b.e}</div><div class="tg">${b.t}</div></div><div class="vsb">VS</div><div class="ln">${b.i}</div><div class="flash"></div>`;
  sfx('whoosh');at(600,()=>{sfx('hit');e.classList.add('shake')});at(3000,skip)}),
 end:(kind,b)=>run('end '+kind+(b.joke?' evil':''),e=>{
  e.style.setProperty('--c',b.c);
  const H={win:'SIEG!',lose:b.joke?'ZERSTÖRT.':'NIEDERLAGE',draw:'REMIS'},Q={win:'„NEIN! Meine Aura…“',lose:b.joke?'„Ich habe dich gewarnt.“':'„Knie nieder vor der Pfote.“',draw:'„Ein würdiges Unentschieden.“'};
  e.innerHTML=`<img class="bigface" src="${FACE}" style="filter:${kind==='win'?'grayscale(1) ':''}${b.f}"><div class="h">${H[kind]}</div><div class="s"><b>${b.n}:</b> ${Q[kind]}</div><div class="flash"></div>`;
  if(kind==='win'){sfx('win');const em=['🎉','⭐','🐟','🏆','✨','🐾'];for(let i=0;i<45;i++){const s=document.createElement('span');s.className='cf';s.textContent=em[i%6];s.style.cssText=`left:${Math.random()*100}%;animation-duration:${2+Math.random()*2.5}s;animation-delay:${Math.random()*1.8}s;font-size:${18+Math.random()*26}px`;e.appendChild(s)}}
  else if(kind==='lose'){sfx('lose');e.classList.add('shake');for(const r of[-35,20]){const l=document.createElement('div');l.className='lz';l.style.setProperty('--r',r+'deg');e.appendChild(l)}at(500,()=>sfx('zap'));at(1500,()=>sfx('hit'))}
  else sfx('draw');
  at(4200,skip)})}
})();
