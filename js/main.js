// Çekirdek: hata yönetimi, yardımcılar, durum, kaydetme/yükleme, HUD, dükkan, komutan, başlatma
'use strict';
window.onerror=(m,s,l,c)=>{err.style.display='block';err.textContent='MOZAİK JS HATASI: '+m+'\n'+s+':'+l+':'+c};
document.querySelectorAll('[id]').forEach(el=>{if(/^[A-Za-z_$][\w$]*$/.test(el.id)&&!(el.id in window))window[el.id]=el;});
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),di=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ft=t=>{let h=Math.floor(t),m=Math.round((t-h)*60);if(m===60){h++;m=0}return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')},pick=a=>a[Math.floor(Math.random()*a.length)];
let state,cart,act,barkInt,brInt,trickleInt,keys={},target,last=0,dq=[],dcb,endConfirm=false,AC=null;const popEl=$('#pop');
/* ---------- STATE ---------- */
const SAVE='mozaik_v7';
function ns(){return{day:1,time:8.5,money:12,stock:8,maxStock:10,susp:0,loc:'kahvehane',pos:{x:150,y:275},upg:{},flags:{},clues:[],done:{},sold:{},soldToday:0,restocked:false,falUsed:false,muted:false,stats:{earn:0,spend:0,clues:[]},profitStart:12,streak:0,trust:{},storySeen:{},rumorHeard:{},ambSeed:1,lore:[],met:{},tut:{},memLost:0,extraCmd:null}}
function save(){if(state&&state._demo)return;localStorage.setItem(SAVE,JSON.stringify(state))}
function load(){try{return JSON.parse(localStorage.getItem(SAVE))}catch(e){return null}}
function clear(){localStorage.removeItem(SAVE)}
function scr(id){$$('.screen').forEach(x=>x.classList.remove('on'));$(id).classList.add('on')}
function view(id){$$('.view').forEach(x=>x.classList.remove('on'));$(id).classList.add('on')}
function ov(id,on){$(id).classList.toggle('on',!!on)}
function pop(t,s='',ms=1600){popEl.innerHTML=t+(s?'<small>'+s+'</small>':'');popEl.classList.add('on');clearTimeout(pop.t);pop.t=setTimeout(()=>popEl.classList.remove('on'),ms)}
function clue(id){if(!id||state.flags[id])return;state.flags[id]=true;state.clues.push(id);state.stats.clues.push(id);sfx.fal();pop('📜 Deftere yeni bilgi düştü',CL[id].title,2400);book();hud();save()}
function hearRumor(r){if(!r||state.flags['r_'+r])return;state.flags['r_'+r]=true;let names={liman:'“Tekneyle kaçırdılar”',hortlak:'“Hortlak aldı”',firar:'“Cepheye kaçtı”'};pop('👂 Söylenti duyuldu',names[r]+' — deftere işlendi',2200);if(state.flags.r_liman&&state.flags.r_hortlak&&state.flags.r_firar)clue('ilk');book();save()}
function phase(){return state.time<12?'sabah':state.time<16.5?'öğle':'akşam'}
const DAY_END=20.5;
let wasDone=false;
function hud(){hDay.textContent=state.day;hTime.textContent=ft(state.time);hPhase.textContent=phase();hMoney.textContent=state.money;hStock.textContent=state.stock+'/'+state.maxStock;hSusp.textContent=state.susp;hUpg.textContent=Object.keys(state.upg).filter(k=>state.upg[k]).map(k=>UP[k].icon).join('')||'—';dayFill.style.width=cl((state.time-8.5)/(DAY_END-8.5)*100,0,100)+'%';let dn=done();obj.textContent='Hedef: '+DAYS[state.day].obj+(dn?' ✓':'');if(dn&&!wasDone){wasDone=true;pop('🎯 Günün hedefi tamamlandı!','Kalan zamanda para kazan, bağ kur ya da günü bitir.',2600);sfx.ding()}if(!dn)wasDone=false;mute.textContent=state.muted?'🔇':'🔊'}
function done(){switch(state.day){
 case 1:return(state.soldToday||0)>=4&&state.flags.ilk;
 case 2:return state.money-state.profitStart>=6&&state.restocked;
 case 3:return state.flags.liman;
 case 4:return state.flags.fal_done;
 case 5:return state.flags.ikiad||state.flags.ikiad_hint;
 case 6:return state.flags.kiyi;
 default:return true}}
function resetDay(){wasDone=false;state.restocked=false;state.falUsed=false;state.soldToday=0;state.stats={earn:0,spend:0,clues:[]};state.profitStart=state.money;endConfirm=false;$('#endDay').textContent='Günü Bitir'}
function addSusp(n){if(n>0&&state.upg.ortu)n=Math.ceil(n/2);state.susp=cl(state.susp+n,0,10);hud()}
function spend(n){if(state.money<n)return false;state.money-=n;state.stats.spend+=n;hud();save();return true}
function earn(n){state.money+=n;state.stats.earn+=n;sfx.coin();hud();save()}
function spendTime(h){state.time=Math.round((state.time+h)*100)/100;hud();if(state.time>=DAY_END&&state.day<7){setTimeout(()=>endday(true),500);return true}return false}
/* ---------- BAŞLANGIÇ / INTRO ---------- */
const INTRO=['1922 yazı. Ege’de, işgalin gölgesinde bir kasaba: Kalemhane Limanı. İki hafta önce geldin — bir araba, bir cezve, bir ad. Kimse fazlasını sormadı; kahven iyiydi, yetti.',
'Dört gün önce dokuz yaşında bir çocuk kayboldu. İLYAS. O geceden beri kasabanın üç dili var: “tekneyle kaçırdılar” diyor liman. “hortlak aldı” diyor kıyı. “cepheye kaçtı” diyor yol.',
'Adını ilk duyduğunda fincan elinden düştü. Telve, tezgâhın tahtasında bir harita çizdi. Neden titrediğini bilmiyorsun. Henüz.',
'Bu kasabada herkes bir şey saklıyor — ve saklanan söz, kahve başında dökülür. Kum ısınır, dil çözülür.',
'Tezgâhını kur. Fincan fincan güven, söylenti söylenti hakikat topla. Defterin (📖) pusulan olsun: üç anlatıyı da sorgula. Çürüyen anlatılar, geriye gerçeği bırakır.'];
let introI=0,twInt=null,twFull='';
function typew(t){clearInterval(twInt);twFull=t;introTxt.textContent='';let k=0;twInt=setInterval(()=>{k+=2;introTxt.textContent=twFull.slice(0,k);if(k>=twFull.length)clearInterval(twInt)},22)}
function showIntro(){introI=0;typew(INTRO[0]);ov('#introOv',1)}
function introStep(){if(introTxt.textContent.length<twFull.length){clearInterval(twInt);introTxt.textContent=twFull;return}introI++;if(introI>=INTRO.length){ov('#introOv',0);paper();return}typew(INTRO[introI]);sfx.paper()}
introNext.onclick=introStep;introTxt.onclick=introStep;
start.onclick=()=>{state=ns();begin(0);showIntro()};
cont.onclick=()=>{let s=load();if(s){s.trust=s.trust||{};s.storySeen=s.storySeen||{};s.rumorHeard=s.rumorHeard||{};s.lore=s.lore||[];s.met=s.met||{};s.tut=s.tut||{};s.memLost=s.memLost||0;s.extraCmd=s.extraCmd||null;state=s;begin(1)}};
del.onclick=()=>{clear();cont.disabled=true};
mute.onclick=()=>{state.muted=!state.muted;save();hud()};
restart.onclick=()=>{clear();location.reload()};
dbgMoney.onclick=()=>{state.money+=10;hud()};
dbgDay.onclick=()=>{state.day=Math.min(7,state.day+1);state.time=8.5;resetDay();paper()};
dbgReset.onclick=()=>{clear();location.reload()};
cont.disabled=!load();
function begin(showPaper){scr('#game');book();hud();sideText.textContent=state.day+'. Gün — '+DAYS[state.day].mech;view('#mapView');setTimeout(()=>{resize();draw()},30);requestAnimationFrame(loop);if(showPaper)paper()}
function shopRender(){restInfo.textContent='Eksik fincan: '+(state.maxStock-state.stock)+'. Maliyet: '+Math.ceil((state.maxStock-state.stock)/2)+' akçe.';restock.disabled=state.stock>=state.maxStock||state.money<Math.ceil((state.maxStock-state.stock)/2);upgrades.innerHTML='';for(let id in UP){let u=UP[id];let owned=state.upg[id],locked=u.req&&!state.met[u.req],el=document.createElement('div');el.className='item';el.innerHTML='<div class="ico">'+(locked?'🔒':u.icon)+'</div><div class="info"><b>'+u.name+'</b><br>'+(locked?'Bunu sana ancak <b>'+NPC[u.req].name+'</b> yapar. Önce onunla tanış ('+(u.req=='serkis'?'Demirci':'Çarşı')+').':u.desc)+'<br><small>'+u.cost+' akçe</small></div>'+(owned?'<span class="own">Alındı</span>':(locked?'<span class="own" style="opacity:.6">Kilitli</span>':'<button class="btn gold" '+(state.money<u.cost?'disabled':'')+'>Satın Al</button>'));if(!owned&&!locked)el.querySelector('button').onclick=()=>{if(spend(u.cost)){state.upg[id]=true;if(id=='kutu')state.maxStock=14;if(id=='esek')sfx.bray();else sfx.coin();pop('🧰 '+u.name,'Alındı — '+u.desc,2200);shopRender();save();hud()}};upgrades.appendChild(el)}}
$('#restock').onclick=()=>{let need=state.maxStock-state.stock,cost=Math.ceil(need/2);if(need<=0||state.money<cost)return;state.stock=state.maxStock;state.money-=cost;state.stats.spend+=cost;state.restocked=true;spendTime(.3);shopRender();save();hud()};
$('#shopBack').onclick=()=>{sideText.textContent=state.day+'. Gün — '+DAYS[state.day].mech;book();view('#mapView')};
/* ---------- KOMUTAN ---------- */
function openCmd(loc){if(!state.tut.cmd){state.tut.cmd=1;save();pop('📘 Komutan','Yolu tutan devriyeyi para, zaman, bilgi ya da 70+ sert kahveyle aşarsın. Bilgi en ucuzudur.',3200)}let d=DAYS[state.day],br=state.susp>=6?12:8,cc=d.commander;cmdText.textContent=(cc&&cc.loc==loc)?cc.text:'Devriye arabayı çeviriyor: “Dikkat çeken kahveci sen misin? Stavros seni arıyordu.”';cmdOpts.innerHTML='';function add(t,fn,dis){let b=document.createElement('button');b.className='btn';b.textContent=t;b.disabled=!!dis;b.onclick=fn;cmdOpts.appendChild(b)}
 add('💰 Haraç öde ('+br+' akçe)',()=>{if(spend(br)){addSusp(1);state.flags['cmd'+state.day]=true;ov('#cmdOv',0);enter(loc)}},state.money<br);
 add('⏳ Bekle (1 saat)',()=>{ov('#cmdOv',0);spendTime(1);state.flags['cmd'+state.day]=true;enter(loc)});
 if(state.flags.stavros)add('🧠 Devriye saatini bildiğini söyle (arka yol)',()=>{state.flags['cmd'+state.day]=true;addSusp(-1);ov('#cmdOv',0);pop('🧠 Bilgi kapıyı açtı','Stavros’un saatini biliyordun.',2000);enter(loc)});
 add('☕ Kahveyle oyala (70+ sert kahve)',()=>{ov('#cmdOv',0);let c=M('stavros','sert','Stavros: Sert olsun. Kötü kahve, kötü rapor demektir.',[],null);if(state.day>=4){if(Math.random()<.5){c.mod='iki';c.greet+=' Hem de iki kaynat — İstanbul usulü.'}if(Math.random()<.5){c.temper='sohbetci';c.greet+=' Beklerken konuşuruz; ben konuşurum, sen dinlersin.'}}c.challengeLoc=loc;openCart(state.loc,[c],true)});
 add('↩ Geri çekil',()=>ov('#cmdOv',0));ov('#cmdOv',1);sfx.whistle()}
initTools();resize();draw();
