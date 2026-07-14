// Fal okuma mekaniği: openFal, startDial, resFal
function openFal(c,q){sf={npc:c,q,sym:null,mean:null,tone:null};let f=NPC[c.npcId].fal,t=state.trust[c.npcId]||0;
 falLine.textContent=c.name+' fincanı ters çevirip sana uzatır.';
 falHint.textContent=t>=1?('Sezgin ('+c.name+'’i tanıyorsun): '+f.hint):'Onu pek tanımıyorsun. (Bağ ♥ kazandıkça fincan daha çok konuşur.)';
 falRes.style.display='none';falRes.textContent='';falClose.style.display='none';
 let tutHtml=!state.tut.fal?'<div id="falTut">📘 <b>Fal nasıl bakılır?</b> Fincanı sola-sağa <b>sürükleyerek çevir</b>. Doğru açıya yaklaştıkça dipteki şekil <b>netleşir</b> ve uğultu <b>incelir</b>; uzaktayken fincan titrer. Emin olduğunda <b>ODAKLAN</b>’a basılı tut: doğru açıdaysan şekil görünür, yanlışsa telve <b>çatlar</b>. Üç çatlakta fincan susar. Bağ (♥) ve 🧿 hedefi genişletir; ♥♥ ipucu yayı gösterir.</div>':'';
 if(!state.tut.fal){state.tut.fal=1;save()}
 fal_cur=f;falCup.querySelectorAll('.crackL').forEach(x=>x.remove());startDial(f,t);falStep.innerHTML=tutHtml+'<b>1/3</b> · Fincanı çevir, şekli netleştir, ODAKLAN ile yakala.';falOpts.innerHTML='';
 ov('#falOv',1);sfx.fal()}
let falInt=null,falHum=null,falHumO=null,fs2=null;
function humStart(){let c=audio();if(!c||falHum)return;falHumO=c.createOscillator();falHum=c.createGain();falHum.gain.value=0;falHumO.type='sine';falHumO.connect(falHum);falHum.connect(c.destination);falHumO.start()}
function humSet(on,fr){if(!falHum)return;let c=audio();falHum.gain.linearRampToValueAtTime(on&&state&&!state.muted?.028:0,c.currentTime+.08);if(on)falHumO.frequency.linearRampToValueAtTime(fr,c.currentTime+.08)}
function humStop(){if(!falHum)return;humSet(false,200);setTimeout(()=>{try{falHumO.stop()}catch(e){}falHum=null;falHumO=null},220)}
function angD(a,b){let d=Math.abs(((a-b)%360+540)%360-180);return d}
function startDial(f,trust){
 fs2={ang:Math.random()*360,tgt:Math.random()*360,tol:14+(trust>=1?4:0)+(trust>=2?8:0)+(state.upg.boncuk?6:0),tries:3,hold:0,holding:false,done:false,glyph:FSg[f.sym]};
 if(angD(fs2.ang,fs2.tgt)<40)fs2.tgt=(fs2.tgt+120)%360;
 falGlyph.textContent=fs2.glyph;falMeter.style.width='0';triesUpd();humStart();
 /* trust>=2: yardımcı yay hedef civarını gösterir */
 let old=document.getElementById('falHelpArc');if(old)old.remove();
 if(trust>=2){let arc=document.createElement('div');arc.id='falHelpArc';arc.style.transform='rotate('+(fs2.tgt-20)+'deg)';falCup.appendChild(arc)}
 let dragX=null;
 falCup.onpointerdown=ev=>{dragX=ev.clientX;falCup.setPointerCapture(ev.pointerId)};
 falCup.onpointermove=ev=>{if(dragX==null||fs2.done)return;fs2.ang=(fs2.ang+(ev.clientX-dragX)*.55)%360;dragX=ev.clientX};
 falCup.onpointerup=()=>dragX=null;
 falFocus.onpointerdown=ev=>{ev.preventDefault();if(!fs2.done)fs2.holding=true};
 falFocus.onpointerup=()=>fs2.holding=false;falFocus.onpointerleave=()=>fs2.holding=false;
 clearInterval(falInt);falInt=setInterval(()=>{if(!falOv.classList.contains('on')){clearInterval(falInt);humStop();return}
  if(fs2.done)return;let p=angD(fs2.ang,fs2.tgt),inz=p<=fs2.tol;
  falSwirl.style.transform='rotate('+fs2.ang+'deg)';
  let clar=Math.max(0,1-p/90);falGlyph.style.opacity=(.06+clar*.85);falGlyph.style.filter='blur('+(9-clar*9)+'px)';
  falCup.classList.toggle('inzone',inz);falCup.classList.toggle('shake',p>120);
  humSet(true,170+Math.max(0,(90-p))*7);
  if(fs2.holding){fs2.hold=cl(fs2.hold+3.2,0,100);falMeter.style.width=fs2.hold+'%';
   if(fs2.hold>=100){fs2.hold=0;falMeter.style.width='0';fs2.holding=false;
    if(inz){fs2.done=true;falCup.classList.remove('shake');falGlyph.style.opacity=1;falGlyph.style.filter='none';sf.sym=fal_cur.sym;sfx.ding();humStop();falStep.innerHTML='Telve durdu: <b>“'+fal_cur.sym+'”</b> göründü. <b>2/3</b> · Bu ne ANLAMA geliyor?';falMean()}
    else{fs2.tries--;triesUpd();crack();sfx.bad();if(fs2.tries<=0){fs2.done=true;humStop();sf.sym='—';falGlyph.style.opacity=.08;falStep.innerHTML='Telve üç kez çatladı; <b>fincan sustu.</b> Yine de bir şey söylemek zorundasın. <b>2/3</b> · Ne diyeceksin?';falMean()}}}}
  else{fs2.hold=cl(fs2.hold-6,0,100);falMeter.style.width=fs2.hold+'%'}},40)}
function triesUpd(){falTries.textContent='Telve hakkı: '+'●'.repeat(fs2.tries)+'○'.repeat(3-fs2.tries)}
function crack(){let d=document.createElement('div');d.className='crackL';d.style.transform='rotate('+Math.floor(Math.random()*360)+'deg)';falCup.appendChild(d)}
let fal_cur=null;
function falMean(){falOpts.innerHTML='';ME.forEach(s=>fb(s,()=>{sf.mean=s;falStep.innerHTML='<b>3/3</b> · Peki bunu ona NASIL söyleyeceksin?';falTone()}))}
function falTone(){falOpts.innerHTML='';TO.forEach(s=>fb(s,()=>{sf.tone=s;resFal()}))}
function fb(t,fn){let b=document.createElement('button');b.className='btn';b.textContent=t;b.onclick=fn;falOpts.appendChild(b)}
function resFal(){let c=sf.npc,f=NPC[c.npcId].fal,t=state.trust[c.npcId]||0,scF=0;
 if(sf.sym==f.sym)scF+=2;if(sf.mean==f.mean)scF++;if(sf.tone==f.tone)scF++;if(sf.q>=85)scF++;if(t>=2)scF++;if(state.upg.boncuk)scF++;
 let ok=scF>=4;falOpts.innerHTML='';falStep.textContent='';falRes.style.display='block';falRes.textContent=ok?f.ok:f.fail;
 state.falUsed=true;state.flags.fal_done=true;
 if(ok){clue(f.clue);sfx.ding()}else{addSusp(1);sfx.bad()}
 falClose.style.display='inline-block';save();hud()}
falClose.onclick=()=>{clearInterval(falInt);humStop();ov('#falOv',0);fortune.style.display='none';cart.idx++;next()};
/* ---------- GÜN SONU & FİNAL ---------- */
