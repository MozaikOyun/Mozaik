// Tezgâh mekaniği: müşteri kuyruğu, kahve pişirme, servis
function genAmb(loc,forceRumor){let pool=AMB.slice();if(forceRumor)pool=pool.filter(x=>x.r===forceRumor);let a=pick(pool);let ord=pick(a.o);let mod=null,mr=Math.random();if(state.day>=3&&mr<.16)mod='dinlendir';else if(mr<(state.day==1?.14:.28))mod='iki';let c=C(a.n,a.i,ord,a.b,pick(a.b),null,mod);c.amb=true;c.rumor=a.r||null;let tr=Math.random();c.temper=tr<.25?'aceleci':tr<.45?'sohbetci':null;if(c.temper=='sohbetci'&&c.mod&&!(state.day>=5&&Math.random()<.25))c.mod=null;c._id='amb'+(state.ambSeed++);return c}
function openCart(loc,forced=null,challenge=false){clearInterval(trickleInt);
 let story=forced||((DAYS[state.day].story||{})[loc]||[]).map((c,i)=>Object.assign({_id:state.day+'|'+loc+'|'+i},c)).filter(c=>!state.done[c._id]);
 let q=story.slice();
 if(!challenge&&!state._noAmb){if(state.day==1&&loc=='carsi'&&!state.flags.seed1){state.flags.seed1=true;['liman','hortlak','firar'].forEach(r=>q.splice(Math.floor(Math.random()*(q.length+1)),0,genAmb(loc,r)))}let ambN=(state.day<=2?3:2)+Math.floor(Math.random()*2);for(let i=0;i<ambN;i++)q.splice(Math.floor(Math.random()*(q.length+1)),0,genAmb(loc))}
 cart={loc,queue:q,idx:0,cust:null,brew:null,challenge};
 view('#cartView');
 if(!state.tut.cart){state.tut.cart=1;save();pop('📘 Tezgâh','Malzemeleri cezveye sürükle, cezveyi kuma koy. Çubukları altın banda getir, fincan parlayınca dök. (❔ tuşu: tüm rehber)',3400)}
 if(!challenge&&!state._noAmb)trickleInt=setInterval(()=>{if(!cart||cart.challenge)return;if(state.day==7&&cart.loc=='kahvehane')return;let waiting=cart.queue.length-cart.idx;if(waiting<3&&state.time<DAY_END-1&&Math.random()<.6){cart.queue.push(genAmb(loc));renderQueue();bubble('👋','Sıraya biri katıldı.')}},14000);
 next()}
function renderQueue(){if(!cart)return;queue.innerHTML=cart.queue.slice(cart.idx+1).map(x=>'<span class="q">'+x.icon+'</span>').join('')||'<small>Kimse yok</small>'}
function next(){clearInterval(barkInt);if(!cart)return;
 if(cart.idx>=cart.queue.length){setD('','Sıra boş. Biri gelene dek bekle ya da tezgâhı topla.');face.textContent='🌫';nameEl.textContent='—';hearts.innerHTML='';sub.textContent='';ord.textContent='—';note.textContent='—';queue.innerHTML='';if(state.day==7&&cart.loc=='kahvehane'&&!cart.challenge)setTimeout(finalOpen,700);
  let wi=setInterval(()=>{if(!cart){clearInterval(wi);return}if(cart.idx<cart.queue.length){clearInterval(wi);next()}},600);return}
 if(state.stock<=0&&!cart.challenge){setD('','Stok bitti. Kahvehaneye dönüp doldur.');return}
 cart.cust=cart.queue[cart.idx];cart.brew=nb();renderCust();resetBench();startBrew();barkInt=setInterval(bark,3400)}
function trustOf(c){return c.npcId?(state.trust[c.npcId]||0):0}
function renderCust(){let c=cart.cust,o=ORD[c.order];if(c.mod=='iki'&&!state.tut.iki){state.tut.iki=1;save();pop('📘 İki kaynatma','① Kabart (kırmızı çizgi üstü) → ② kumdan çek, insin → ③ banda getir, dök.',3600)}if(c.mod=='dinlendir'&&!state.tut.dinl){state.tut.dinl=1;save();pop('📘 Dinlendirilmiş','Pişme bandındayken cezveyi kumdan al, 3 sn dinlendir, sonra dök.',3400)}if(c.temper=='sohbetci'&&!state.tut.sohbet){state.tut.sohbet=1;save();showTutOv('🍃 Sohbetçi Müşteri','Bu müşteri <b>susmaz</b>. Konuşma balonları ekranı kaplayacak — her açık balon <b>pişmeyi yavaşlatır (−%18)</b> ve <b>köpüğü azdırır (+%12)</b>.<br><br>👉 Balonlara <b>tıklayıp patlat</b>, ocağa odaklan.<br>👉 <b>5+ balon</b> temizleyip iyi kahve verirsen <b>+1 bahşiş</b>: “sohbeti idare ettin”.<br><br>İyi yanı: sohbetçinin sabrı geniştir, acele etmez.')}fortune.style.display='none';storyBox.style.display='none';let cardEl=face.closest('.card')||face.parentElement;if(cardEl){cardEl.classList.remove('custin');void cardEl.offsetWidth;cardEl.classList.add('custin')}
 face.textContent=c.icon;nameEl.textContent=c.name;sub.textContent=c.sub||'';
 hearts.innerHTML=c.kind=='m'&&c.npcId!='stavros'?'Bağ: '+[1,2,3].map(i=>'<span class="'+(trustOf(c)>=i?'':'off')+'">♥</span>').join(''):'';
 let modTxt=(c.mod?' <span class="tag">'+MODS[c.mod].label+'</span>':'')+(c.temper=='aceleci'?' <span class="tag" style="color:#ff9d8a;border-color:#ff9d8a66">⚡ aceleci (+1 akçe)</span>':c.temper=='sohbetci'?' <span class="tag" style="color:#a8d59a;border-color:#a8d59a66">🍃 sohbetçi</span>':'');
 ord.innerHTML=o.label+modTxt;note.textContent=(c.mod?MODS[c.mod].note+' ':'')+o.note;
 renderQueue();
 foamBand.style.left=(o.foam?72:55)+'%';foamBand.style.width='22%';
 let tc=o.hot?92:82;cookBand.style.left=(tc-9)+'%';cookBand.style.width='18%';
 let tf0=o.foam?83:66;riseLine.style.display=c.mod=='iki'?'block':'none';riseLine.style.left=(tf0+13)+'%';
 cart.pat=100;patUpd();
 setD(c.name,c.greet||'Bir kahve lütfen.');
 if(c.rumor&&!state.flags['r_'+c.rumor])setTimeout(()=>hearRumor(c.rumor),1200)}
function patUpd(){if(!cart)return;if(cart.cust&&cart.cust.kind=='m'){fPat.style.width='100%';tPat.textContent='sabırlı';return}fPat.style.width=cl(cart.pat,0,100)+'%';tPat.textContent=Math.round(cart.pat)}
function nb(){return{telve:0,su:0,seker:0,heat:0,cook:0,foam:0,stir:0,shake:0,burn:0,burned:false,overflow:false,inSand:false,served:false,risen:false,ikiStage:0,restT:0,cezve:{x:58,y:238},lastX:null,lastY:null,lastT:null}}
function clearChats(){document.querySelectorAll('.chat').forEach(x=>x.remove())}
function resetBench(){clearChats();place(telve,28,62);place(su,122,61);place(seker,220,66);moveC(58,238);cupFill.style.width='0';cupFill.style.height='0';cup.classList.remove('ready');feed.textContent='Siparişi oku. Malzemeleri ekle, cezveyi kumda gezdir, altın banda gelince dök.';updC()}
function place(e,x,y){e.style.left=x+'px';e.style.top=y+'px';e.dataset.hx=x;e.dataset.hy=y}
function moveC(x,y){cezve.style.left=x+'px';cezve.style.top=y+'px';if(cart&&cart.brew)cart.brew.cezve={x,y}}
function weatherId(){let w=DAYS[state.day].weather;return w?w.id:null}
function startBrew(){clearInterval(brInt);brInt=setInterval(()=>{if(!cart||!cart.brew||!cart.cust)return;let b=cart.brew,wz=weatherId();
 let chatN=document.querySelectorAll('.chat:not(.out)').length;
 if(cart.cust.temper=='sohbetci'&&!b.served&&b.telve&&b.su&&Math.random()<.06)spawnChat();
 if(b.telve&&b.su&&b.inSand&&!b.served){let tr=sand.getBoundingClientRect(),wb=bench.getBoundingClientRect(),cx=wb.left+b.cezve.x+40,xf=cl((cx-tr.left)/tr.width,0,1);
  let cm=1/(1+.18*chatN),fm=1+.12*chatN;
  let hgain=(.3+xf*1.2)*2.2*(wz=='sicak'?1.18:1);b.heat=cl(b.heat+hgain,0,100);
  b.cook=cl(b.cook+(b.heat>28?b.heat/180:0)*cm,0,100);
  if(b.cook>25)b.foam=cl(b.foam+(b.heat/145)*(ORD[cart.cust.order].foam?1.25:1)*fm,0,108);
  let tf=ORD[cart.cust.order].foam?83:66;if(cart.cust.mod=='iki'){let rl=tf+13;if(b.ikiStage==0&&b.foam>rl){b.ikiStage=1;fxC('🌊');sfx.ding();feed.textContent='① Kabardı! Şimdi cezveyi KUMDAN ÇEK, köpük kırmızı çizginin altına insin.'}}
  if(b.heat>(wz=='sicak'?84:88)){b.burn+=.1;if(b.burn>1.4&&!b.burned){b.burned=true;fxC('💨');bubble(cart.cust.icon,'Yanık koktu sanki?')}}
  if(b.foam>100&&!b.overflow){b.overflow=true;fxC('☁️');bubble(cart.cust.icon,'Taştı!')}
  if(Math.random()<.05&&b.foam>35)sfx.blip();if(!document.getElementById('spark')&&Math.random()<(state._sparkBoost?.06:.011)&&b.cook>10&&b.cook<92){let sp=document.createElement('div');sp.id='spark';sp.textContent='🔥';sp.style.left=(20+Math.random()*70)+'%';sp.style.top=(18+Math.random()*55)+'%';sp.onclick=ev=>{ev.stopPropagation();b.emberN=(b.emberN||0)+1;b.heat=cl(b.heat-9,0,100);sfx.ding();fx({x:sand.offsetLeft+sp.offsetLeft,y:sand.offsetTop+sp.offsetTop},'✨');sp.remove();feed.textContent='Közü karıştırdın: ısı yatıştı, tat derinleşti (+puan).';if(!state.tut.spark){state.tut.spark=1;pop('📘 Köz kıvılcımı','Kumda beliren 🔥 közleri yakala: ısıyı düşürür, kaliteye + verir.',2800);save()}};sand.appendChild(sp);setTimeout(()=>{if(sp.parentNode)sp.remove()},2300)}state.time+=.0009;if(state.time>=DAY_END&&state.day<7){clearInterval(brInt);endday(true);return}
 }else{b.heat=cl(b.heat-(weatherId()=='ruzgar'?2.1:1.2),0,100);if(!b.served)b.foam=cl(b.foam-.6,0,108);let tc=ORD[cart.cust.order].hot?92:82;if(!b.inSand&&b.cook>=tc-9&&!b.served)b.restT+=.1;if(cart.cust.mod=='iki'&&b.ikiStage==1&&!b.inSand){let tf2=ORD[cart.cust.order].foam?83:66;if(b.foam<tf2-4){b.ikiStage=2;sfx.ding();feed.textContent='② İndi. Tekrar kuma koy, köpüğü altın banda getir ve dök. ✓'}}}
 b.stir=cl((b.stir||0)-.08,0,100);b.shake=cl((b.shake||0)-.05,0,100);
 if(cart.cust.kind=='c'&&!b.served&&!cart.challenge){let dr=weatherId()=='kalabalik'?.2:.15;if(cart.cust.temper=='aceleci')dr*=1.6;else if(cart.cust.temper=='sohbetci')dr*=.6;cart.pat=cl((cart.pat??100)-dr,0,100);patUpd();if(cart.pat<=0){custLeaves();return}}
 sizzle(b.inSand&&b.telve&&b.su&&!b.served,b.heat/100*.05);updC()},100)}
function custLeaves(){clearInterval(barkInt);sizzle(false,0);clearChats();let _s=document.getElementById('spark');if(_s)_s.remove();if(cart.brew)cart.brew.served=true;let c=cart.cust;bubble(c.icon,'Bu ne bekleyiş! Ben gidiyorum.');sfx.grumble();pop('😤 Müşteri gitti','Sabrı tükendi — satış yok.');state.done[c._id]=true;cart.idx++;save();setTimeout(next,900)}
function updC(){if(!cart||!cart.brew||!cart.cust)return;let b=cart.brew;
 ing.innerHTML='Telve: <b>'+(b.telve?'✓':'✗')+'</b><br>Su: <b>'+(b.su?'✓':'✗')+'</b><br>Şeker: <b>'+b.seker+'</b><br>Denge: <b>'+Math.round(b.stir||0)+'</b> / Sarsıntı: <b>'+Math.round(b.shake||0)+'</b>'+(cart.cust.mod=='iki'?'<br>İki kaynatma: <b>'+(b.ikiStage>=2?'✓ tamam':b.ikiStage==1?'① kabardı → kumdan çek':'—  köpüğü kırmızı çizgiye kabart')+'</b>':'')+(cart.cust.mod=='dinlendir'?'<br>Dinlenme: <b>'+b.restT.toFixed(1)+'s/3s</b>':'');
 fHeat.style.width=cl(b.heat,0,100)+'%';tHeat.textContent=Math.round(b.heat);fCook.style.width=cl(b.cook,0,100)+'%';tCook.textContent=Math.round(b.cook)+'%';fFoam.style.width=cl(b.foam,0,100)+'%';tFoam.textContent=Math.round(b.foam);fStir.style.width=cl(b.stir,0,100)+'%';tStir.textContent=Math.round(b.stir);
 foam.style.height=Math.min(24,b.foam/4)+'px';foam.style.top=(31-Math.min(15,b.foam/7))+'px';coffeeV.style.opacity=cl(b.cook/100,.08,1);steam.style.opacity=b.heat>45?.9:0;hTime.textContent=ft(state.time);dayFill.style.width=cl((state.time-8.5)/(DAY_END-8.5)*100,0,100)+'%';
 let o=ORD[cart.cust.order],tc=o.hot?92:82,tf=o.foam?83:66;
 let modOk=(cart.cust.mod!='iki'||b.ikiStage>=2)&&(cart.cust.mod!='dinlendir'||b.restT>=3);
 let ideal=b.telve&&b.su&&!b.served&&Math.abs(b.cook-tc)<9&&Math.abs(b.foam-tf)<11&&!b.burned&&!b.overflow&&modOk;
 cup.classList.toggle('ready',ideal);
 if(ideal&&!b.cued){b.cued=true;sfx.ding();feed.textContent='✨ Şimdi dök! Cezveyi fincana götür (veya Servis).'}
 if(!ideal)b.cued=false;
 bodyC.style.filter='brightness('+(1+b.heat/260)+') saturate('+(1+b.heat/130)+')';cezve.classList.toggle('hot',b.heat>88&&!b.served)}
function initTools(){$$('.tool').forEach(e=>{e.onpointerdown=ev=>{if(!cart||!cart.brew)return;e.setPointerCapture(ev.pointerId);e.classList.add('drag');let r=e.getBoundingClientRect(),wb=bench.getBoundingClientRect();act={el:e,id:ev.pointerId,tool:e.dataset.tool,dx:ev.clientX-r.left,dy:ev.clientY-r.top,wb}};e.onpointermove=ev=>{if(!act||act.id!==ev.pointerId)return;let x=ev.clientX-act.wb.left-act.dx,y=ev.clientY-act.wb.top-act.dy;if(act.tool=='cezve'){moveC(x,y);trackC(x,y)}else{act.el.style.left=x+'px';act.el.style.top=y+'px'}};e.onpointerup=ev=>{if(!act||act.id!==ev.pointerId)return;act.el.classList.remove('drag');act.tool=='cezve'?dropC():dropIng(act.el,act.tool);act=null}})}
function cen(e){let r=e.getBoundingClientRect(),wb=bench.getBoundingClientRect();return{x:r.left+r.width/2-wb.left,y:r.top+r.height/2-wb.top}}
function near(a,b,r){return Math.hypot(a.x-b.x,a.y-b.y)<r}
function dropIng(e,t){let b=cart.brew,p=cen(e),c=cen(cezve);if(near(p,c,76)){if(t=='telve'&&!b.telve){b.telve=1;sfx.scoop();fx(p,'☕')}else if(t=='su'&&!b.su){b.su=1;sfx.pour();fx(p,'💧')}else if(t=='seker'){b.seker=cl(b.seker+1,0,4);sfx.scoop();fx(p,'✦')}}place(e,+e.dataset.hx,+e.dataset.hy);updC()}
function dropC(){let b=cart.brew,c=cen(cezve),tr=sand.getBoundingClientRect(),cu=cup.getBoundingClientRect(),wb=bench.getBoundingClientRect(),cc={x:cu.left+cu.width/2-wb.left,y:cu.top+cu.height/2-wb.top};if(near(c,cc,95)&&b.telve&&b.su){serve('drag');return}if(c.x>tr.left-wb.left&&c.x<tr.right-wb.left&&c.y>tr.top-wb.top&&c.y<tr.bottom-wb.top){b.inSand=true;feed.textContent='Cezveyi kumda gezdir. Sağ taraf hızlı ama yakar.'}else b.inSand=false}
function trackC(x,y){let b=cart.brew,tr=sand.getBoundingClientRect(),wb=bench.getBoundingClientRect(),inside=x+40>tr.left-wb.left&&x+40<tr.right-wb.left&&y+45>tr.top-wb.top&&y+45<tr.bottom-wb.top;b.inSand=inside;let now=performance.now();if(inside&&b.lastX!=null){let mv=Math.hypot(x-b.lastX,y-b.lastY),dt=Math.max(16,now-(b.lastT||now))/1000,sp=mv/dt;if(mv>2&&b.heat>25){if(sp>40&&sp<620)b.stir=cl((b.stir||0)+Math.min(1.05,sp/650),0,100);else if(sp>=620){b.shake=cl((b.shake||0)+Math.min(2,sp/760),0,100);if(Math.random()<.08)feed.textContent='Çok hızlı salladın; denge değil sarsıntı artıyor.'}}}b.lastX=x;b.lastY=y;b.lastT=now}
function fx(p,t){let e=document.createElement('div');e.className='eff';e.textContent=t;e.style.left=p.x+'px';e.style.top=p.y+'px';bench.appendChild(e);setTimeout(()=>e.remove(),1000)}
function fxC(t){fx(cen(cezve),t)}
const CHAT=['...ve sonra ne dedi biliyor musun?','Bak şimdi, ben tam oradaydım...','Yok canım? Vallahi mi?','Kaynanam da aynen böyle der...','Bu kahve dedim, senin elinden dedim...','Dur dur, daha bitmedi, asıl kısmı şimdi...','E sonra? Sonra ne olmuş?','Bizim oğlan da tıpkı böyleydi...','Sen beni dinliyor musun kahveci?','Neyse uzatmayayım — ama şunu da diyeyim...'];
function spawnChat(){if(!cart||!cart.brew||cart.brew.served)return;let b=cart.brew;
 if(document.querySelectorAll('.chat').length>=7)return;
 let d=document.createElement('div');d.className='chat';d.textContent=pick(CHAT);d.style.setProperty('--tilt',(Math.random()*4-2)+'deg');
 /* çakışmasız yerleşim: mevcut balonlardan uzak bir nokta ara */
 let W2=innerWidth,H2=innerHeight,x=0,y=0,ok=false,ex=[...document.querySelectorAll('.chat')].map(e=>{let r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}});
 for(let t2=0;t2<16&&!ok;t2++){x=20+Math.random()*(W2-230);y=95+Math.random()*(H2-220);ok=ex.every(p=>Math.hypot(p.x-x,p.y-y)>150)}
 d.style.left=x+'px';d.style.top=y+'px';
 d.onpointerdown=ev=>{ev.stopPropagation();d.classList.add('out');sfx.click();b.chatPopped=(b.chatPopped||0)+1;setTimeout(()=>d.remove(),330)};
 document.body.appendChild(d);setTimeout(()=>{if(d.parentNode){d.classList.add('out');setTimeout(()=>d.remove(),360)}},9800)}
function bubble(ic,t){let b=document.createElement('div');b.className='bub';b.textContent=ic+' '+t;b.style.left=30+Math.random()*260+'px';b.style.top=110+Math.random()*190+'px';document.body.appendChild(b);setTimeout(()=>b.remove(),4300)}
function loreBubble(){if(!cart)return;let avail=LORE.map((x,i)=>i).filter(i=>!state.lore.includes(i)&&state.day>=LORE[i].d[0]&&state.day<=LORE[i].d[1]);if(!avail.length)return;let i=pick(avail),L=LORE[i];let b=document.createElement('div');b.className='bub lore';b.innerHTML=L.t+'<small>tıkla → deftere iğnele</small>';b.style.left=30+Math.random()*260+'px';b.style.top=110+Math.random()*190+'px';b.onclick=()=>{if(state.lore.includes(i))return;state.lore.push(i);sfx.ding();pop('📌 Kulak misafiri','Deftere iğnelendi ('+state.lore.length+'/'+LORE.length+')',2000);if(state.lore.length%5==0){earn(2);pop('🗞 Kasabanın nabzını tutuyorsun','+2 akçe',2200)}b.remove();book();save()};document.body.appendChild(b);setTimeout(()=>b.remove(),6500)}
function bark(){if(!cart||!cart.cust||dq.length)return;let r=Math.random();if(r<(state._loreBoost?.8:.38)){loreBubble();return}if(r<.62&&LOCBARK[cart.loc]){bubble('🗣',pick(LOCBARK[cart.loc]));return}let pool=[];cart.queue.slice(cart.idx).forEach(c=>(c.barks||[]).forEach(t=>pool.push([c.icon,t,c.rumor])));if(pool.length){let x=pick(pool);bubble(x[0],x[1]);if(x[2])hearRumor(x[2])}else loreBubble()}
function score(){let b=cart.brew,o=ORD[cart.cust.order];if(!b.telve||!b.su)return 0;let sc=100,tc=o.hot?92:82,tf=o.foam?83:66;sc-=Math.abs(b.seker-o.sugar)*15;sc-=Math.abs(b.cook-tc)*.62;sc-=Math.abs(b.foam-tf)*.45;if(o.hot)sc+=b.heat>62?7:-8;sc+=Math.min(12,(b.stir||0)/8);sc-=Math.min(28,(b.shake||0)*.38);if(b.burned)sc-=25;if(b.overflow)sc-=20;if(cart.cust.mod=='iki'&&b.ikiStage<2)sc-=14;if(cart.cust.mod=='dinlendir'&&b.restT<3)sc-=14;if(state.upg.cezve)sc+=5;sc+=Math.min(6,(b.emberN||0)*2);return Math.round(cl(sc,0,100))}
function serve(src){let b=cart.brew;if(!b.telve||!b.su){pop('Eksik kahve','Telve ve su olmadan servis olmaz.');return}if(src=='fb'&&b.cook<40){pop('Biraz daha pişsin','Kahve henüz su gibi.');return}
 b.served=true;sizzle(false,0);sfx.pour();clearChats();let _s=document.getElementById('spark');if(_s)_s.remove();let q=score(),o=ORD[cart.cust.order],c=cart.cust;
 cupFill.style.width='58px';cupFill.style.height='58px';
 let pay=2+(q>=45?1:0)+(q>=72?1:0)+(q>=90?1:0),tip=0;
 if(c.kind=='c'){if(q>=72&&(cart.pat||0)>55)tip++;if(q>=90&&(cart.pat||0)>35)tip++;if(c.temper=='aceleci'&&q>=45)tip++;if(c.temper=='sohbetci'&&(b.chatPopped||0)>=5&&q>=45){tip++;b._chatWhy=1}}
 if(c.mod&&q>=72)tip++; if(state.upg.fener&&state.time>=16.5)tip++;
 if(!cart.challenge){state.stock=Math.max(0,state.stock-1);earn(pay+tip);state.sold[cart.loc]=(state.sold[cart.loc]||0)+1;state.soldToday=(state.soldToday||0)+1;
  state.streak=q>=72?(state.streak||0)+1:0;if(state.streak>0&&state.streak%3==0){earn(3);pop('🔥 Nam salıyorsun!','3 iyi kahve üst üste · +3 akçe',2200)}
  spendTime(.12)}else spendTime(.1);
 let why=[];if(b._chatWhy)why.push('sohbeti idare ettin (+1)');why.push(b.seker==o.sugar?'şeker ✓':('şeker '+(b.seker>o.sugar?'fazla':'eksik')));let tc=o.hot?92:82;why.push(Math.abs(b.cook-tc)<9?'pişme ✓':(b.cook<tc?'az pişmiş':'fazla pişmiş'));let tf=o.foam?83:66;why.push(Math.abs(b.foam-tf)<11?'köpük ✓':(b.foam<tf?'köpük az':'köpük fazla'));
 if(c.mod=='iki')why.push(b.ikiStage>=2?'iki kaynatma ✓':'iki kaynatma eksik');if(c.mod=='dinlendir')why.push(b.restT>=3?'dinlendi ✓':'dinlenmedi');
 if(b.burned)why.push('YANIK');if(b.overflow)why.push('TAŞTI');if(b.shake>25)why.push('sarsılmış');
 feed.textContent='Değerlendirme: '+why.join(' · ');
 pop((q>=90?'Mükemmel':q>=72?'Güzel':q>=45?'İçilir':'Kötü')+(cart.challenge?'':' · +'+(pay+tip)+' akçe'+(tip?' (bahşiş)':'')),'Kalite '+q+'/100',2000);
 finishCust(q)}
function gainTrust(c,q){if(c.kind!='m'||c.npcId=='stavros')return null;let id=c.npcId,t=state.trust[id]||0;
 if(q>=72&&t<3){state.trust[id]=t+1;sfx.heart();pop('♥ Bağ güçlendi','' + c.name+' sana ısınıyor ('+(t+1)+'/3)',2200);return t+1}return null}
function finishCust(q){clearInterval(barkInt);let c=cart.cust;state.done[c._id]=true;if(c.npcId&&c.npcId!='stavros'&&!state.met[c.npcId]){state.met[c.npcId]=true;pop('🤝 Tanıştın: '+c.name,NPC[c.npcId].sub+' — dükkânında yeni imkânlar açılmış olabilir.',2400)}
 if(cart.challenge){if(q>=70){state.flags['cmd'+state.day]=true;addSusp(-1);runD([[c.name,'Stavros fincanı koklar, bir yudum alır. “Geç. Ama bu kasabada çok soru sorma.”']],()=>openCart(c.challengeLoc))}else{addSusp(2);runD([[c.name,'Stavros yüzünü buruşturur. “Buna kahve mi diyorsun? Haraç: 6 akçe.”']],()=>{spend(6);state.flags['cmd'+state.day]=true;openCart(c.challengeLoc)});}return}
 let lines=[[c.name,q>=72?'Eline sağlık kahveci. Dilim çözülecek gibi.':(q>=45?'İçilir. Kalemhane’de daha kötüsünü de gördük.':'Bunu içen dert anlatmaz, dert olur.')]];
 (c.dialog||[]).forEach(x=>lines.push(x));
 let newTrust=gainTrust(c,q);
 runD(lines,()=>{if(c.clue)clue(c.clue);
  if(c.npcId&&NPC[c.npcId].story&&(state.trust[c.npcId]||0)>=2&&!state.storySeen[c.npcId]){offerStory(c);return}
  maybeFal(c,q);cart.idx++;save();hud();if(fortune.style.display=='none')setTimeout(next,350)})}
/* Kişisel hikâye sahneleri (bağ >= 2) */
function offerStory(c){let st=NPC[c.npcId].story;storyBox.style.display='block';storyT.textContent='📜 '+st.t;storyX.textContent=c.name+' fincanı elinde tutuyor; anlatacak gibi.';storyOpts.innerHTML='';
 let b1=document.createElement('button');b1.className='btn gold';b1.textContent='Dinle (½ saat)';b1.onclick=()=>{storyBox.style.display='none';spendTime(.5);state.storySeen[c.npcId]=true;runD(st.lines,()=>{if(st.flag==='ikiad_hint'){state.flags.ikiad_hint=true;pop('✍️ Not','Okul defteri bir şey saklıyor. Anastasia’ya fal ile açıl.',2600)}else if(st.flag)clue(st.flag);pop('♥ '+c.name,'Sana bir parçasını verdi.',2200);state.trust[c.npcId]=Math.min(3,(state.trust[c.npcId]||0)+1);maybeFal(c,80);cart.idx++;save();hud();if(fortune.style.display=='none')setTimeout(next,350)})};
 let b2=document.createElement('button');b2.className='btn alt';b2.textContent='Sonra';b2.onclick=()=>{storyBox.style.display='none';maybeFal(c,72);cart.idx++;save();hud();if(fortune.style.display=='none')setTimeout(next,350)};
 storyOpts.appendChild(b1);storyOpts.appendChild(b2)}
function maybeFal(c,q){if(state.day<4||state.falUsed||q<70||!c.npcId||!NPC[c.npcId].fal)return;fortune.style.display='inline-block';fortune.onclick=()=>openFal(c,q)}
fbT.onclick=()=>{if(cart&&cart.brew&&!cart.brew.telve){cart.brew.telve=1;updC()}};
fbS.onclick=()=>{if(cart&&cart.brew&&!cart.brew.su){cart.brew.su=1;updC()}};
fbK.onclick=()=>{if(cart&&cart.brew){cart.brew.seker=cl(cart.brew.seker+1,0,4);updC()}};
fbServe.onclick=()=>serve('fb');
pack.onclick=()=>{clearInterval(brInt);clearInterval(barkInt);clearInterval(trickleInt);sizzle(false,0);cart=null;view('#mapView')};
