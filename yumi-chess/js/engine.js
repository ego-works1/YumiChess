/* Stockfish 19 (lite, single-threaded) – komplett lokal, keine Netzwerkzugriffe.
   Engine + Netz stecken base64-kodiert in sf-data.js und laufen in einem Blob-Worker. */
const SF={w:null,p:null,ok:false,cb:null,
 init(){return this.p||(this.p=new Promise((res,rej)=>{try{
  const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const pre=`self.fetch=(f=>(u,o)=>String(u)==='sfwasm'?Promise.resolve(new Response(Uint8Array.from(atob("${window.SF_WASM}"),c=>c.charCodeAt(0)),{headers:{'Content-Type':'application/wasm'}})):f(u,o))(self.fetch);\n`;
  const js=URL.createObjectURL(new Blob([pre,new TextDecoder().decode(u8(window.SF_JS))],{type:'text/javascript'}));
  const w=this.w=new Worker(js+'#sfwasm');
  w.onerror=e=>rej(e);
  w.onmessage=e=>{const l=String(e.data);if(this.cb)this.cb(l);
   if(l==='uciok')w.postMessage('isready');else if(l==='readyok'&&!this.ok){this.ok=true;res()}};
  w.postMessage('uci');setTimeout(()=>rej('timeout'),20000)}catch(e){rej(e)}}))},
 go(fen,c){return new Promise((res,rej)=>{const w=this.w,to=setTimeout(()=>rej('timeout'),20000);
  this.cb=l=>{if(l.startsWith('bestmove')){clearTimeout(to);this.cb=null;res(l.split(' ')[1])}};
  w.postMessage('setoption name UCI_LimitStrength value '+(c.elo?'true':'false'));
  if(c.elo)w.postMessage('setoption name UCI_Elo value '+c.elo);
  w.postMessage('position fen '+fen);w.postMessage('go movetime '+(c.ms||500))})},
 async move(g,c){await this.init();const u=await this.go(g.fen(),c);
  return g.moves({verbose:true}).find(m=>m.from+m.to+(m.promotion||'')===u)||null}
};
