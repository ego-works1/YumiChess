
const PIECES=new Proxy({},{get:(_,k)=>'assets/pieces/'+k+'.svg'});const FACE='assets/face.jpg';
const $=i=>document.getElementById(i);

let animUntil=0,hist=[],gid=0,burnt=new Set(),ang=0,bot=BOTS[1],g=new Chess(),sel=null,leg=[],last=null,flip=false,aura=0,busy=false,over=false;
let myElo=800;try{myElo=+localStorage.getItem('yumiElo')||800}catch(e){}
const img=(b,c='')=>`<img class="av" src="${FACE}" style="filter:${b.f}" ${c}>`;
const lvl=()=>Math.min(5,Math.floor(ang));
function updInfo(){const l=lvl(),a=$('tAv');
 $('info').innerHTML=`<b>${bot.n}</b> · Elo ${bot.el||bot.e}<br>${bot.d2}`+(bot.joke?`<br><b>Wut:</b> ${l?'🔥'.repeat(l):'😼 ruhig'}`:'')+(bot.sf?`<br><span class="chip">⚙ Stockfish 19 · lokal${SF.ok?' ✓':' (lädt…)'}</span>`:'');
 a.style.filter=bot.joke?`${bot.f} saturate(${1+l*.4}) brightness(${1+l*.07})`:bot.f;
 a.style.animation=bot.joke&&l>=2?`shk ${(1.3-l*.2).toFixed(2)}s infinite`:'none'}
const ANG=['„Hoppla. Mein Laserauge hat gezuckt.“','„Das war dein Fehler. Nicht meiner.“','„NOCH EIN FEHLER?! Ich werde ungemütlich.“','„WARUM MACHST DU DAS?! Meine Geduld ist WEG!“','„ICH WARNE DICH NICHT NOCH EINMAL!!!“','„🔥 MAXIMALE WUT 🔥 ALLES WIRD BRENNEN!!!“'];
function zap(sq,cb){const bw=$('board').parentNode,f='abcdefgh'.indexOf(sq[0]),rk=+sq[1],i=flip?rk-1:8-rk,j=flip?7-f:f;
 sfx('zap');document.body.classList.add('fr');setTimeout(()=>document.body.classList.remove('fr'),500);$('board').classList.add('shk');setTimeout(()=>$('board').classList.remove('shk'),600);const b=document.createElement('div');b.className='beam';b.style.left=(j+.5)*12.5+'%';b.style.top='0';b.style.height=(i+.5)*12.5+'%';bw.appendChild(b);
 $('board').querySelector(`[data-s="${sq}"] .pc`)?.classList.add('burn');
 const id=gid;setTimeout(()=>{b.remove();if(id!==gid)return;sfx('hit');g.remove(sq);if(g.get(sq))g.remove(sq);burnt.add(sq);cb()},700)}
function zapAll(ts,done){if(!ts.length)return done();zap(ts[0],()=>{render();zapAll(ts.slice(1),done)})}
function say(t){$('bub').textContent=t}
async function pickBot(b,cs=true){bot=b;ang=0;$('tAv').src=FACE;$('tAv').style.filter=b.f;$('tName').innerHTML=`${b.n} <i style="font-style:normal;color:var(--m);font-weight:400">(${b.el||b.e})</i>`;
 $('sElo').textContent='Elo '+(b.el||b.e);
 document.querySelectorAll('.b').forEach((x,i)=>x.classList.toggle('a',BOTS[i]===b));updInfo();reset();if(cs){busy=true;await cut.vs(b,myElo);busy=false;render()}}
$('bots').innerHTML=BOTS.map((b,i)=>`<button class="b" data-i="${i}"><img src="${FACE}" style="filter:${b.f}"><div>${b.n.replace(' Yumi','')}</div><small>${b.el||b.e}</small></button>`).join('');
document.querySelectorAll('.b').forEach(x=>x.onclick=()=>pickBot(BOTS[+x.dataset.i]));
const dpos=sq=>{const f='abcdefgh'.indexOf(sq[0]),r=+sq[1];return flip?[7-f,r-1]:[f,8-r]};
function pcHtml(p,sq){let s=`background-image:url(${PIECES[p.color+p.type.toUpperCase()]})`,c='pc';
 if(Date.now()<animUntil&&last&&last.to===sq){const a=dpos(last.from),b=dpos(sq);s+=`;--dx:${(a[0]-b[0])*100}%;--dy:${(a[1]-b[1])*100}%`;c+=' slide'}
 return `<div class="${c}" style="${s}"></div>`}
function render(){
 let h='';
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  const rk=flip?i+1:8-i,fl=flip?7-j:j,sq='abcdefgh'[fl]+rk,p=g.get(sq);
  let c='sq '+((fl+rk)%2?'l':'d');if(sel===sq)c+=' sel';if(burnt.has(sq))c+=' scr';if(last&&(last.from===sq||last.to===sq))c+=' last';
  if(p&&p.type==='k'&&p.color===g.turn()&&g.isCheck())c+=' chk';
  if(leg.some(m=>m.to===sq))c+=p?' cp':' mv';
  h+=`<div class="${c}" data-s="${sq}">${j===0?`<span class="r">${rk}</span>`:''}${i===7?`<span class="f">${'abcdefgh'[fl]}</span>`:''}${burnt.has(sq)?'<span class="sc">✖</span>':''}${p?pcHtml(p,sq):''}</div>`}
 $('board').innerHTML=h;
 $('board').querySelectorAll('.sq').forEach(e=>e.onclick=()=>click(e.dataset.s));
 const hv=hist;let m='';
 for(let i=0;i<hv.length;i+=2)m+=`<div class="row"><span>${i/2+1}.</span><span>${hv[i].san}</span><span>${hv[i+1]?.san||''}</span></div>`;
 $('moves').innerHTML=m||'<div style="padding:10px;color:var(--m)">Noch keine Züge.</div>';$('moves').scrollTop=1e5;
 caps();{const pb=document.querySelectorAll('.pbar');pb[0].classList.toggle('turn',g.turn()==='b'&&!over);pb[1].classList.toggle('turn',g.turn()==='w'&&!over)}
 $('undo').disabled=!hv.length||busy||!!bot.joke;
 $('status').innerHTML=over?'Partie beendet.':busy?bot.n+' denkt nach<span class="dots"></span>':g.isCheck()?'Du stehst im Schach!':'Du bist am Zug (Weiß).';
}
function caps(){
 const start={p:8,n:2,b:2,r:2,q:1},val={p:1,n:3,b:3,r:5,q:9},cnt={w:{p:0,n:0,b:0,r:0,q:0},b:{p:0,n:0,b:0,r:0,q:0}};
 for(const r of g.board())for(const p of r)if(p&&p.type!=='k')cnt[p.color][p.type]++;
 const lost=c=>Object.keys(start).map(t=>[t,Math.max(0,start[t]-cnt[c][t])]);
 const mat=c=>Object.keys(val).reduce((a,t)=>a+cnt[c][t]*val[t],0),diff=mat('w')-mat('b');
 const row=(c,o)=>lost(o).map(([t,n])=>`<img src="${PIECES[o+t.toUpperCase()]}">`.repeat(n)).join('')+((c==='w'?diff:-diff)>0?`<span>+${Math.abs(diff)}</span>`:'');
 $('bCap').innerHTML=row('w','b');$('tCap').innerHTML=row('b','w');
}
function click(sq){
 if(busy||over||g.turn()!=='w')return;const p=g.get(sq);
 const m=sel&&leg.find(x=>x.to===sq);
 if(m){if(m.flags.includes('p'))return promo(m);return play({from:sel,to:sq})}
 if(p&&p.color==='w'){sel=sq;leg=g.moves({square:sq,verbose:true})}else{sel=null;leg=[]}render()}
function promo(m){const b=$('prBox');b.innerHTML='';for(const t of 'qrbn'){const x=document.createElement('button');x.style.backgroundImage=`url(${PIECES['w'+t.toUpperCase()]})`;x.onclick=()=>{$('promo').classList.remove('s');play({from:m.from,to:m.to,promotion:t})};b.appendChild(x)}$('promo').classList.add('s')}
function addAura(n){aura=Math.min(1000,aura+n);$('auT').textContent=aura+' / 1000';$('auF').style.width=aura/10+'%'}
function play(m){
 let bad=false;
 if(bot.joke){let best=-Infinity,mine=0;for(const x of g.moves({verbose:true})){g.move(x);const s=ab(1,-Infinity,Infinity);g.undo();best=Math.max(best,s);if(x.from===m.from&&x.to===m.to&&(x.promotion||'')===(m.promotion||''))mine=s}
  ang+=.12;bad=best-mine>=Math.max(40,150-lvl()*28)}
 const r=g.move(m);hist.push(r);last=r;animUntil=Date.now()+300;sfx(r.captured?'cap':'move');sel=null;leg=[];addAura(r.captured?35:15);render();
 if(g.isGameOver())return end();busy=true;
 if(bad&&r.piece!=='k'){ang+=1;const l=lvl();updInfo();say(ANG[l]);render();
  const ts=[r.to];if(l>=4){const o=[];for(const row of g.board())for(const p of row)if(p&&p.color==='w'&&p.type!=='k'&&p.square!==r.to)o.push(p.square);if(o.length)ts.push(o[Math.random()*o.length|0])}
  const id=gid;return setTimeout(()=>{if(id!==gid)return;zapAll(ts,()=>{if(g.isGameOver())return end();setTimeout(()=>{if(id===gid)botMove()},500)})},450)}
 render();setTimeout(botMove,80)}
/* --- Engine --- */
const V={p:100,n:320,b:335,r:500,q:900,k:0};
function ev(){let s=0;const B=g.board();
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=B[r][c];if(!p)continue;let v=V[p.type];const d=Math.max(Math.abs(r-3.5),Math.abs(c-3.5));
  if(p.type==='p')v+=(p.color==='w'?6-r:r-1)*8+(3-d)*3;else if(p.type==='n'||p.type==='b'||p.type==='q')v+=(3.5-d)*7;
  s+=p.color==='w'?v:-v}return s}
const ord=m=>(m.captured?V[m.captured]*10-V[m.piece]:0)+(m.promotion?800:0)+(m.san.includes('+')?50:0);
function ab(d,a,b){
 if(g.isCheckmate())return g.turn()==='w'?-1e5-d:1e5+d;if(g.isDraw())return 0;if(d===0)return ev();
 const ms=g.moves({verbose:true}).sort((x,y)=>ord(y)-ord(x));
 if(g.turn()==='w'){let v=-Infinity;for(const m of ms){g.move(m);v=Math.max(v,ab(d-1,a,b));g.undo();a=Math.max(a,v);if(a>=b)break}return v}
 let v=Infinity;for(const m of ms){g.move(m);v=Math.min(v,ab(d-1,a,b));g.undo();b=Math.min(b,v);if(a>=b)break}return v}
function choose(){
 const ms=g.moves({verbose:true});if(!ms.length)return null;
 if(bot.d===0)return ms[Math.random()*ms.length|0];
 const sc=ms.map(m=>{g.move(m);const s=ab(bot.d-1,-Infinity,Infinity)+Math.random()*6;g.undo();return{m,s}}).sort((a,b)=>a.s-b.s);
 const top=sc.slice(0,bot.k);return(Math.random()<bot.bl?top[Math.random()*top.length|0]:sc[0]).m}
async function botMove(){
 const id=gid;let m=null;
 if(bot.sf){try{m=await SF.move(g,bot.sf)}catch(e){console.warn('Stockfish nicht verfügbar, nutze Notfall-Engine',e)}}
 if(id!==gid)return;if(!m)m=choose();
 if(m){const r=g.move(m);hist.push(r);last=r;animUntil=Date.now()+300;sfx(r.captured?'cap':'move');addAura(r.san.includes('#')?500:r.captured?35:20)}
 busy=false;const L=bot.L;if(!(bot.joke&&ang>=1))say(g.isCheck()?'„Schach!“':L[Math.random()*L.length|0]);render();if(g.isGameOver())end()}
function end(){
 over=true;let res,t,p;
 if(g.isCheckmate()){const w=g.turn()==='b';res=w?1:0;t=w?'Du hast gewonnen!':bot.n+' gewinnt';p=w?'Schachmatt – stark gespielt.':'Schachmatt.'}
 else{res=.5;t='Remis';p=g.isStalemate()?'Patt.':'Unentschieden.'}fin(res,t,p)}
function fin(res,t,p){
 over=true;busy=false;const ex=1/(1+10**((bot.e-myElo)/400)),d=Math.round(32*(res-ex));myElo=Math.max(100,myElo+d);
 try{localStorage.setItem('yumiElo',myElo)}catch(e){}
 if(res===1)addAura(250);say(res===1?'„NEIN! Meine Aura…“':res===0?'„Knie nieder vor der Pfote.“':'„Ein würdiges Remis.“');
 $('oT').textContent=t;$('oP').textContent=p;$('oE').textContent=`Elo ${myElo} (${d>=0?'+':''}${d})`;cut.end(res===1?'win':res===0?'lose':'draw',bot).then(()=>$('over').classList.add('s'));$('myElo').textContent='('+myElo+')';render()}
function reset(){gid++;hist=[];burnt=new Set();g=new Chess();sel=null;leg=[];last=null;busy=false;over=false;aura=0;addAura(0);$('over').classList.remove('s');$('promo').classList.remove('s');$('myElo').textContent='('+myElo+')';ang=0;updInfo();say(bot.L[0]);render()}
$('restart').onclick=$('again').onclick=reset;
$('resign').onclick=()=>{if(!over&&hist.length)fin(0,'Aufgegeben',bot.n+' gewinnt.')};
$('undo').onclick=()=>{if(busy||over||bot.joke)return;g.undo();hist.pop();if(g.turn()==='b'){g.undo();hist.pop()}sel=null;leg=[];last=hist[hist.length-1]||null;render()};
$('flip').onclick=()=>{flip=!flip;render()};
$('fen').onclick=()=>navigator.clipboard?.writeText(g.fen());$('pgn').onclick=()=>navigator.clipboard?.writeText(bot.joke?hist.map((x,i)=>(i%2?'':(i/2+1)+'. ')+x.san).join(' '):g.pgn());
$('snd').textContent=sfx.on()?'🔊':'🔇';$('snd').onclick=()=>{$('snd').textContent=sfx.toggle()?'🔊':'🔇'};$('rep').onclick=()=>cut.intro();
pickBot(bot,false);SF.init().then(()=>updInfo()).catch(e=>console.warn('Stockfish:',e));
cut.intro().then(()=>cut.vs(bot,myElo));
