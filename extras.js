/* Lolo extras: new characters, exercise types, combos, sounds, voices, lesson intro and rewards */
const CAST=[{id:'lolo',name:'Lolo',pitch:1.3,rate:1},{id:'pip',name:'Pip',pitch:1.8,rate:1.1},{id:'zuri',name:'Zuri',pitch:1,rate:1},{id:'bo',name:'Bo',pitch:.5,rate:.8}];
const LN={lolo:{ok:['Perfecto!','You’re amazing!','Splashing success!'],no:['Oops! You’ll get it!','Mistakes help us grow!'],hi:['Let’s splash into it!','Ready to dive in?'],chat:['Axolotls can regrow limbs. Mistakes are easy!','I love a good streak.']},
pip:{ok:['Cheep cheep, yes!','Wow, so smart!','Hooray!'],no:['Aww, try again!','Almost there, friend!'],hi:['Cheep! Let’s learn!','I’m so excited!'],chat:['Tweet tweet, keep going!','I wish I could fly higher!']},
zuri:{ok:['Obviously. Nice.','Not bad at all.','Okay, impressive.'],no:['Hmm. Really?','Even I slip sometimes.'],hi:['Try to keep up.','Let’s see what you’ve got.'],chat:['I only nap after lessons.','Practice makes purr-fect.']},
bo:{ok:['Nice… zzz… I mean great!','Cozy work.','That was smooth.'],no:['Sigh. It’s okay.','We’ll nap after.'],hi:['Okay… let’s do this. Slowly.','Yawn. Ready when you are.'],chat:['Naps help memory. Science.','Keep going, I’ll watch from here.']}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];

function crit(id,m='happy',cls='idle'){
if(id==='lolo')return mascot(m,cls);
const mo=m==='sad'?'<path d="M50 80 Q60 71 70 80" fill="none" stroke="#26214A" stroke-width="3" stroke-linecap="round"/>':m==='cheer'?'<path d="M50 73 Q60 91 70 73 Z" fill="#26214A"/>':'<path d="M52 73 Q60 80 68 73" fill="none" stroke="#26214A" stroke-width="3" stroke-linecap="round"/>';
const eyes='<circle cx="44" cy="56" r="6" fill="#26214A"/><circle cx="76" cy="56" r="6" fill="#26214A"/><circle cx="46" cy="54" r="2" fill="#fff"/><circle cx="78" cy="54" r="2" fill="#fff"/>';
const brow=m==='sad'?'<path d="M37 47 L51 51 M83 47 L69 51" stroke="#26214A" stroke-width="3" stroke-linecap="round"/>':'';
const ch='<circle cx="33" cy="70" r="6" fill="#FF5C5C" opacity=".3"/><circle cx="87" cy="70" r="6" fill="#FF5C5C" opacity=".3"/>';
let b='';
if(id==='pip')b=`<ellipse cx="22" cy="66" rx="9" ry="16" fill="#F5B800" transform="rotate(${m==='cheer'?-35:-10} 22 66)"/><ellipse cx="98" cy="66" rx="9" ry="16" fill="#F5B800" transform="rotate(${m==='cheer'?35:10} 98 66)"/><ellipse cx="46" cy="102" rx="10" ry="5" fill="#FF9A3C"/><ellipse cx="74" cy="102" rx="10" ry="5" fill="#FF9A3C"/><ellipse cx="60" cy="62" rx="40" ry="38" fill="#FFD54A"/><path d="M54 26 Q56 10 60 22 Q64 8 68 26" fill="#F5B800"/><ellipse cx="60" cy="80" rx="24" ry="16" fill="#FFE98A"/>${eyes}${brow}${ch}<path d="M52 66 L68 66 L60 78 Z" fill="#FF9A3C"/>`;
else if(id==='zuri')b=`<path d="M24 40 L30 6 L54 28 Z" fill="#8B6BFF"/><path d="M96 40 L90 6 L66 28 Z" fill="#8B6BFF"/><path d="M31 32 L33 16 L45 28 Z" fill="#FFB3D1"/><path d="M89 32 L87 16 L75 28 Z" fill="#FFB3D1"/><ellipse cx="40" cy="100" rx="12" ry="7" fill="#A78BFA"/><ellipse cx="80" cy="100" rx="12" ry="7" fill="#A78BFA"/><ellipse cx="60" cy="62" rx="42" ry="38" fill="#A78BFA"/><ellipse cx="60" cy="78" rx="24" ry="16" fill="#DCCFFF"/>${eyes}${brow}${ch}<path d="M56 65 L64 65 L60 70 Z" fill="#FF7FA8"/><path d="M12 66 L34 70 M12 76 L34 74 M108 66 L86 70 M108 76 L86 74" stroke="#26214A" stroke-width="2" stroke-linecap="round"/>${mo}`;
else b=`<circle cx="30" cy="30" r="13" fill="#6BB6FF"/><circle cx="90" cy="30" r="13" fill="#6BB6FF"/><circle cx="30" cy="30" r="7" fill="#4A97E0"/><circle cx="90" cy="30" r="7" fill="#4A97E0"/><ellipse cx="40" cy="100" rx="12" ry="7" fill="#5AA7F0"/><ellipse cx="80" cy="100" rx="12" ry="7" fill="#5AA7F0"/><ellipse cx="60" cy="62" rx="42" ry="38" fill="#6BB6FF"/><ellipse cx="60" cy="78" rx="24" ry="16" fill="#DCEEFF"/>${m==='happy'?'<path d="M38 57 Q44 63 50 57 M70 57 Q76 63 82 57" fill="none" stroke="#26214A" stroke-width="3" stroke-linecap="round"/>':eyes}${brow}${ch}<ellipse cx="60" cy="68" rx="6" ry="4.5" fill="#26214A"/>${mo}`;
return `<div class="mascot ${cls}"><svg viewBox="0 0 120 112" role="img" aria-label="${id}">${b}</svg></div>`}

/* ---------- sound, haptics, voices ---------- */
function jingle(fs,d=.11,type='triangle'){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();const t=AC.currentTime;
fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),s=t+i*d;o.type=type;o.frequency.value=f;o.connect(g);g.connect(AC.destination);
g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.2,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d+.12);o.start(s);o.stop(s+d+.14)})}catch(e){}}
sfx=function(ok){ok?jingle([523,659,784],.09):jingle([233,185],.15,'sawtooth')};
function buzz(p){try{if(navigator.vibrate){navigator.vibrate(p);return}}catch(e){}
try{let l=document.getElementById('hpl');if(!l){l=document.createElement('label');l.id='hpl';l.style.cssText='position:fixed;left:-99px;top:0;opacity:0';l.innerHTML='<input type="checkbox" switch>';document.body.appendChild(l)}l.click()}catch(e){}}
document.addEventListener('click',e=>{if(e.target.closest('.opt,.tile,.node,.btn,.chest,.chr'))buzz(8)},true);
function talk(t,ch,delay=700){if(S.talk===false||!TTS)return;setTimeout(()=>{try{const u=new SpeechSynthesisUtterance(t.replace(/[^\w\s’'!?.,-]/g,''));u.lang='en-US';u.pitch=ch.pitch;u.rate=ch.rate;speechSynthesis.speak(u)}catch(e){}},delay)}
function react(ok){const ch=L.ch||CAST[0];
sfx(ok);buzz(ok?[15]:[40,60,40]);
L.combo=ok?(L.combo||0)+1:0;
let line=rnd(LN[ch.id][ok?'ok':'no']);
if(ok&&[3,5,8,12].includes(L.combo)){toast(`🔥 ${L.combo} in a row!`);setTimeout(()=>jingle([523,659,784,1047],.09),250);buzz([20,30,20])}
talk(line,ch);return{ch,line}}

/* ---------- exercises ---------- */
const mark=(b,ok,right)=>{app.querySelectorAll('.opts .opt').forEach(x=>{x.disabled=true;if(x.dataset.v===right)x.classList.add('ok')});if(!ok)b.classList.add('no')};
const wireOpts=(right,q,ans)=>app.querySelectorAll('.opts .opt').forEach(b=>b.onclick=()=>{const ok=b.dataset.v===right;mark(b,ok,right);grade(ok,ans,q)});
const EX={
listen(q){const w=q.w,o=shuf(L.w);
app.innerHTML=head()+`<div class="q">Tap what you hear</div><div class="spks"><button class="spk big" data-say="${esc(w.t)}" aria-label="Play">🔊</button><button class="spk" data-say="${esc(w.t)}" data-r=".5">🐢 Slow</button></div><div class="opts">${o.map(x=>`<button class="opt" data-v="${esc(x.t)}">${esc(x.t)}${x.rom?`<small class="rom">${esc(x.rom)}</small>`:''}</button>`).join('')}</div><div id="fb"></div>`;
wire();speak(w.t,L.code);wireOpts(w.t,q,w.t)},
pic(q){const w=q.w,o=shuf(L.w);
app.innerHTML=head()+`<div class="q">Which one is “${esc(w.t)}”?</div>${w.rom?`<div class="rom">${esc(w.rom)}</div>`:''}${spk(w.t,1)}<div class="opts pg">${o.map(x=>`<button class="opt" data-v="${esc(x.t)}"><span style="font-size:54px">${esc(x.emoji)}</span></button>`).join('')}</div><div id="fb"></div>`;
wire();speak(w.t,L.code);wireOpts(w.t,q,w.emoji+' '+w.en)},
fill(q){const s=q.s,ws=s.en.split(' ');
if(q.bi==null){const c=ws.map((x,i)=>[x,i]).filter(a=>a[0].replace(/\W/g,'').length>2);q.bi=(c.length?rnd(c):[ws[0],0])[1]}
const ans=ws[q.bi].replace(/[.,!?]/g,''),sent=ws.map((x,i)=>i===q.bi?'<u class="bl"></u>':esc(x)).join(' '),o=shuf([...new Set([ans,...s.distractors.slice(0,2)])]);
app.innerHTML=head()+`<div class="q">Fill in the missing word</div><div class="stage" style="margin:0"><div class="bubble" style="font-size:22px;font-weight:600">${esc(s.t)}</div></div>${s.rom?`<div class="rom">${esc(s.rom)}</div>`:''}${spk(s.t,1)}<div class="q" style="font-weight:600">${sent}</div><div class="opts">${o.map(x=>`<button class="opt" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="fb"></div>`;
wire();speak(s.t,L.code);wireOpts(ans,q,s.en)},
match(q){const ws=L.w;let sel=null,left=ws.length;
app.innerHTML=head()+`<div class="q">Tap the matching pairs</div><div class="mt"><div>${shuf(ws).map(w=>`<button class="opt mi" data-k="${esc(w.t)}" data-s="l">${esc(w.t)}</button>`).join('')}</div><div>${shuf(ws).map(w=>`<button class="opt mi" data-k="${esc(w.t)}" data-s="r">${esc(w.en)}</button>`).join('')}</div></div><div id="fb"></div>`;
wire();
app.querySelectorAll('.mi').forEach(b=>b.onclick=()=>{if(b.disabled)return;if(b.dataset.s==='l')speak(b.dataset.k,L.code);
if(!sel||sel.dataset.s===b.dataset.s){if(sel)sel.classList.remove('sel');sel=b;b.classList.add('sel');return}
const a=sel;sel=null;a.classList.remove('sel');
if(a.dataset.k===b.dataset.k){[a,b].forEach(x=>{x.disabled=true;x.classList.add('ok')});sfx(true);buzz(12);
if(--left===0){L.done++;L.xp+=10;L.i++;const r=react(true);toast(`${r.ch.name}: ${r.line}`);setTimeout(show,700)}}
else{[a,b].forEach(x=>x.classList.add('no'));sfx(false);buzz([40,60,40]);L.hearts--;L.miss++;L.combo=0;
document.querySelector('.top .pill').textContent='❤️'.repeat(L.hearts)||'💔';
setTimeout(()=>{[a,b].forEach(x=>x.classList.remove('no'));if(L.hearts<=0)show()},500)}})}};
const _show=show;
show=function(){if(L.hearts<=0)return fail();if(L.i>=L.qs.length)return finish();
const q=L.qs[L.i],ch=L.ch||CAST[0];
if(L.i===Math.floor(L.total/2)&&!L.half){L.half=1;toast(`${ch.name}: Halfway there! 💪`);talk('Halfway there!',ch,300)}
if(EX[q.t])return EX[q.t](q);return _show()};

grade=function(ok,ans,q){
const first=!L.redo.has(q);
if(ok){if(first)L.xp+=10;L.done++;L.i++}else{L.hearts--;L.miss++;L.redo.add(q);L.qs.push(q);L.i++}
const r=react(ok);
$('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><div class="fbr">${crit(r.ch.id,ok?'cheer':'sad','sm')}<div><b>${ok?rnd(['Perfecto!','Great job!','Yes!']):'Not quite'}</b><div class="say">${esc(r.line)}</div></div></div>${ok?'':`<div>Answer: ${esc(ans)}</div>`}<button class="btn ${ok?'':'alt'}" id="next" style="margin-top:10px">Continue</button></div>`;
$('#next').onclick=show;$('#next').focus();$('#fb').scrollIntoView({behavior:'smooth',block:'end'})};

/* ---------- intro, lesson plan, rewards ---------- */
function intro(){const ch=L.ch,u=Math.min(7,Math.floor(L.n/4)),k=L.n%4,line=rnd(LN[ch.id].hi);
app.innerHTML=`<div class="result"><div class="stage"><div class="bubble">${esc(line)}</div>${crit(ch.id,'cheer','bounce')}</div><div class="h1">${UN[u]}</div><p class="rom">Lesson ${k+1} of 4 · ${L.total} exercises<br>${ch.name} will cheer you on</p><button class="btn" id="go2">Let’s go!</button><button class="link" id="qt">Not now</button></div>`;
$('#go2').onclick=()=>{unlock();show()};$('#qt').onclick=home;talk(line,ch,200)}
go=async function(n){unlock();loading();try{let d=nextP&&nextP.n===n&&nextP.l===S.lang?await nextP.p:null;if(!d)d=await gen(n);nextP=null;
const w=d.words.slice(0,4),s=d.sentences.slice(0,3);
const qs2=[{t:'mc',w:w[0]},{t:'pic',w:w[1]},{t:'listen',w:w[2]},{t:'match'},{t:'fill',s:s[0]},{t:'build',s:s[1]},{t:'mc',w:w[3]}];
if(SR&&!micBad){qs2.splice(4,0,{t:'say',x:w[1]});qs2.push({t:'say',x:s[2]})}
L={n,d,w,code:d.code||'en-US',qs:qs2,total:qs2.length,i:0,hearts:3,done:0,xp:0,miss:0,combo:0,redo:new Set(),ch:CAST[Math.floor(n/4)%4]};
const nn=Math.min(31,n+1);nextP={n:nn,l:S.lang,p:gen(nn).catch(()=>null)};intro()}catch(e){err(e,n)}};
const _fin=finish;
finish=function(){_fin();const ch=L.ch||CAST[0],line=rnd(LN[ch.id].ok);
const x=document.querySelector('.res-xp');if(x){const t=parseInt(x.textContent.replace(/\D/g,''))||0,t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/1000);x.textContent='+'+Math.round(t*p)+' XP';if(p<1)requestAnimationFrame(f)})(t0)}
const st=document.querySelector('.res-st');if(st)st.innerHTML=Array.from(st.textContent).map((c,i)=>`<span class="pop" style="animation-delay:${.25*i}s">${c}</span>`).join('');
const sm=document.querySelector('.stage .mascot');if(sm)sm.outerHTML=crit(ch.id,'cheer','bounce');
const bb=document.querySelector('.stage .bubble');if(bb)bb.textContent=`${ch.name}: ${line}`;
setTimeout(()=>jingle([523,659,784,1047,1319],.12),200);buzz([20,40,20,40,60]);talk(line,ch,500)};

/* ---------- characters on the path and in the profile ---------- */
function chat(id,btn){unlock();const ch=CAST.find(c=>c.id===id),line=rnd(LN[id].chat);toast(`${ch.name}: ${line}`);talk(line,ch,100);if(btn){btn.classList.add('bounce');setTimeout(()=>btn.classList.remove('bounce'),700)}}
function decorate(){document.querySelectorAll('.unit').forEach((un,u)=>{const lead=CAST[u%4],oth=CAST[(u+1)%4];
const d=un.querySelector('.deco');if(d){const emo=d.textContent;d.innerHTML=`<button class="chr" data-c="${oth.id}" aria-label="${oth.name}">${crit(oth.id,'happy','idle')}</button><div class="prop">${emo}</div>`}
const pk=un.querySelector('.peek');if(pk)pk.innerHTML=`${crit(lead.id,'happy','idle')}<div class="pb">${esc(rnd(LN[lead.id].hi))}</div>`});
app.querySelectorAll('.chr').forEach(b=>b.onclick=()=>chat(b.dataset.c,b))}
const _home=home;home=function(){_home();if(TAB==='learn'&&app.querySelector('.unit'))decorate()};
const _me=me;
me=function(){_me();app.insertAdjacentHTML('beforeend',`<div class="h1">The gang</div><div class="card"><div class="gang">${CAST.map(c=>`<button class="chr" data-c="${c.id}">${crit(c.id,'happy','idle')}<small>${c.name}</small></button>`).join('')}</div></div><button class="btn alt" id="tk">${S.talk===false?'🔇 Character voices: off':'🗣️ Character voices: on'}</button>`);
app.querySelectorAll('.gang .chr').forEach(b=>b.onclick=()=>chat(b.dataset.c,b));
$('#tk').onclick=()=>{S.talk=S.talk===false;save();me()}};

document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
#ts{bottom:auto;top:calc(64px + env(safe-area-inset-top,0px));transform:translateX(-50%) translateY(-20px)}
.deco{font-size:34px;text-align:center;width:96px}
.deco .mascot,.peek .mascot,.gang .mascot{width:88px;margin:0}
.chr{display:block;text-align:center;margin:0 auto}
.gang{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}.gang small{font-weight:600}
.mt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}.mt>div{display:grid;gap:10px;align-content:start}
.mi.sel{border-color:var(--violet);background:var(--bg)}
.opts.pg{grid-template-columns:1fr 1fr}
.spk.big{font-size:40px;border-radius:50%;width:84px;height:84px;padding:0}
.bl{display:inline-block;min-width:70px;border-bottom:3px solid var(--violet);text-decoration:none}
.say{font-size:15px;font-weight:500;margin-top:2px}
.pop{display:inline-block;animation:popin .5s both}
@keyframes popin{from{transform:scale(0) rotate(-40deg)}60%{transform:scale(1.4)}to{transform:scale(1)}}`}));
if(!L)home();
