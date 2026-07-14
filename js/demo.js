// Mekanik Vitrini: sunum modu, demo sahneleri
function dbase(f){state=ns();state._demo=1;f&&f(state);scr('#game');resetDay();book();hud();sideText.textContent='🎛 Vitrin — '+DEMO_CUR;view('#mapView');setTimeout(()=>{resize();draw()},30);demoBack.style.display='block'}
function dcust(c,setup){dbase(setup);state._noAmb=1;openCart('carsi',[Object.assign({_id:'demo'},c)])}
let DEMO_CUR='';
const DEMOS=[
 ['☕ Temel kahve','Sipariş oku, malzeme ekle, bantlara getir, dök.',()=>dcust(C('Deneme Efendi','🙂','orta',[],'Orta olsun ustam.'))],
 ['🌊 İki kaynatma','Kırmızı çizgi + 3 adımlı köpük oyunu.',()=>dcust(C('Simitçi Arif','🥨','az',[],'Az şekerli, iki kaynat!',null,'iki'))],
 ['⏳ Dinlendirilmiş','Pişir → kumdan al → 3 sn dinlendir → dök.',()=>dcust(C('Ağır Abi','🧔','sert',[],'Sert olsun; dinlendir, acelem yok.',null,'dinlendir'),s=>s.day=5)],
 ['⚡ Aceleci müşteri','Sabır 1.6× hızlı erir, +1 akçe öder.',()=>dcust(Object.assign(C('Telaşlı Tüccar','🎩','az',[],'Çabuk çabuk! Vapur kalkıyor!'),{temper:'aceleci'}))],
 ['🍃 Sohbetçi (balon temizleme)','Balonlar ekranı kaplar; tıkla-patlat.',()=>dcust(Object.assign(C('Komşu Hanım','🧕','sekerli',[],'Şekerli olsun... Bak şimdi ne oldu dinle...'),{temper:'sohbetci'}))],
 ['🍃🌊 Sohbetçi + İki kaynatma','5. gün sonrası nadir kombo.',()=>dcust(Object.assign(C('Berber Yani','💈','kopuklu',[],'Köpüklü, iki kaynat — bir de şu olayı anlatayım...'),{temper:'sohbetci',mod:'iki'}),s=>s.day=6)],
 ['🔥 Köz kıvılcımı','Kumda köz belirir; yakala: ısı düşer, +puan.',()=>dcust(C('Sabırlı Dede','🧓','sade',[],'Sade. Acele etme evlat.'),s=>s._sparkBoost=1)],
 ['🔮 Fal (kilit açma)','Fincanı çevir, netleştir, ODAKLAN.',()=>{dbase(s=>{s.day=4;s.trust.muruvvet=2});cart={loc:'carsi',queue:[],idx:0,cust:null,brew:null,challenge:false};view('#cartView');openFal(M('muruvvet','sekerli','',[],null),80)}],
 ['🎖 Komutan Stavros','Haraç / bekle / bilgi / kahve sınavı.',()=>{dbase(s=>{s.day=3;s.flags.stavros=true;s.money=20;s.pos={x:LOCS.liman.x-90,y:LOCS.liman.y}});openCmd('liman')}],
 ['🎖+ Stavros geç oyun','4. gün sonrası: iki kaynatma/sohbetçi isteyebilir.',()=>{dbase(s=>{s.day=6;s.money=20;s.pos={x:LOCS.kiyi.x-90,y:LOCS.kiyi.y};s.upg.esek=true});openCmd('kiyi')}],
 ['♥ Bağ + kişisel hikâye','70+ kahve yap → “Dinle” sahnesi açılır.',()=>dcust(M('serkis','sert','Sert yap bakalım kahveci.',[['Serkis Usta','(70+ kahve yaparsan hikâyemi dinlersin.)']],null),s=>{s.day=2;s.trust.serkis=2;s.met.serkis=true})],
 ['📖 Defter / söylenti panosu','İz kartları, adımlar, yüzdeler.',()=>{dbase(s=>{s.day=3;s.flags={r_liman:1,r_hortlak:1,r_firar:1,ilk:1,stavros:1};s.clues=['ilk','stavros']});book();ov('#bookOv',1)}],
 ['🗺 Harita & izler','NPC rozetleri, kilitler, devriye, gün tonu.',()=>dbase(s=>{s.day=3;s.flags.stavros=true;s.time=13})],
 ['🏪 Dükkân (kilitli)','Serkis ile tanışmadan teker alınamaz.',()=>{dbase(s=>s.money=40);shopRender();view('#shopView')}],
 ['🏪 Dükkân (tanışılmış)','Kilitler açık hâli.',()=>{dbase(s=>{s.money=40;s.met={serkis:true,muruvvet:true}});shopRender();view('#shopView')}],
 ['📜 Kulak misafiri (yoğun)','Altın tarih baloncukları; tıkla-iğnele.',()=>dcust(C('Deneme Efendi','🙂','orta',[],'Orta olsun.'),s=>{s._loreBoost=1;s.day=6})],
 ['🌙 Gün sonu (başarılı)','Özet + hatıra çatlağı.',()=>{dbase(s=>{s.day=3;s.flags.liman=1;s.stats={earn:22,spend:8,clues:['liman']};s.soldToday=6});endday(false)}],
 ['🕯 Gün sonu (başarısız)','Hafıza kaybı + dikkat cezası.',()=>{dbase(s=>{s.day=3;s.stats={earn:9,spend:4,clues:[]};s.soldToday=2;s.susp=7});endday(false)}],
 ['📰 Gazete & intro','Daktilolu açılış + günün gazetesi.',()=>{dbase(s=>s.day=1);showIntro()}],
 ['🏁 Final sorgusu','Tüm kanıtlarla 7. gün yüzleşmesi.',()=>{dbase(s=>{s.day=7;s.flags={liman:1,hortlak:1,firar:1,ikiad:1,gece:1,kiyi:1,r_liman:1,r_hortlak:1,r_firar:1}});finalOpen()}]];
demoGrid.innerHTML='';DEMOS.forEach(d=>{let b=document.createElement('button');b.className='btn';b.style.textAlign='left';b.innerHTML='<b>'+d[0]+'</b><br><small style="opacity:.75">'+d[1]+'</small>';b.onclick=()=>{DEMO_CUR=d[0];ov('#demoOv',0);d[2]()};demoGrid.appendChild(b)});
demoBtn.onclick=()=>ov('#demoOv',1);demoClose.onclick=()=>ov('#demoOv',0);
demoBack.onclick=()=>{clearInterval(brInt);clearInterval(barkInt);clearInterval(trickleInt);clearInterval(falInt);humStop();sizzle(false,0);clearChats();let sp=document.getElementById('spark');if(sp)sp.remove();cart=null;$$('.ov').forEach(x=>x.classList.remove('on'));demoBack.style.display='none';state=null;scr('#title');ov('#demoOv',1)};
