// Müşteri fabrika fonksiyonları ve ambiyans müşteri havuzu
function C(n,i,o,b,g,cl,mod){return{kind:'c',name:n,icon:i,sub:'Müşteri',order:o,mod:mod||null,barks:b||[],greet:g||'',clue:cl}}
function M(id,o,g,d,cl,mod){let n=NPC[id];return{kind:'m',npcId:id,name:n.name,icon:n.icon,sub:n.sub,order:o,mod:mod||null,greet:g,dialog:d||[],clue:cl}}
/* Ambiyans müşterileri: sonsuz kuyruk + tarih dokusu */
const AMB=[
 {n:'Muhacir Hanım',i:'🧕',o:['sade','az','orta'],r:'hortlak',b:['Rumeli’den geldik; geri dönüş yok artık.','Bizim köyü de böyle bir söylenti boşalttı: hortlak dediler, kimse kalmadı.','Çocuklarım bu kasabanın suyuna alıştı, ben hâlâ Vardar’ı sayıklarım.']},
 {n:'Gazi Remzi',i:'🧔',o:['sert','sade'],r:'firar',b:['Sakarya’dan beri uyku tutmaz beni.','“Cepheye kaçtı” diyorlar. Cephe yolu buradan geçmez; geçse ben bilirdim.','Madalya verdiler, çizme vermediler. Kahven çizmeden kıymetli.']},
 {n:'Tüccar Bogos',i:'🎩',o:['sekerli'],r:'liman',b:['Liman kapanırsa hepimiz açız.','Diyorlar ki çocuğu gece bir tekneye bindirmişler. Kim, hangi tekne — onu diyen yok.','Senet mi, altın mı? Bu devirde söz en ucuz mal.']},
 {n:'Kayıkçı Pandeli',i:'🚣',o:['kopuklu','orta'],r:'liman',b:['Mübadele lafı çıktı çıkalı kimse tekne almıyor.','O gece rıhtımdaydım; zincir sesi duymadım ben.','Deniz yalan söylemez; söyleyen, karadakiler.']},
 {n:'Ebe Nazife',i:'👵',o:['orta'],r:'hortlak',b:['Hortlak değil o; açlıktan sayıklayan birini gören korkmuş işte.','Kaç doğum aldım bu kasabada; İlyas’ı da ben tuttum ilk.','Korku bulaşıcıdır evlat, tifüsten beter.']},
 {n:'Yolcu Veli',i:'🚶',o:['az'],r:'firar',b:['Kimseye adımı sorma, kahveci.','Batıya yürüyen çocuk cepheye varmaz; denize varır. Yol bilene sor.','Ben yolları ezberledim; adları unuttum. Böylesi hafif.']},
 {n:'Sütçü Halime',i:'🧕',o:['orta','sekerli','kopuklu'],b:['Süt yok, şeker pahalı; sen bu kahveyi nasıl satıyorsun?','Kuyrukta üç dedikodu birden dinledim bugün.','Kızımı okutacağım; okul bir açılsa.']},
 {n:'Hamal Rıza',i:'🧔🏾',o:['orta','sert'],b:['Sandıklar ağır, sorular daha ağır.','İzmir yandı yanalı liman başka kokuyor.','Sırtım Yunan sandığı da taşıdı, bizimkini de. Sırt bilmez, mide bilir.']},
 {n:'Gazeteci Çocuk',i:'🗞',o:['az','sekerli'],b:['Gazete! Kayıp çocuk haberi!','Ankara’dan haber var: ordu toparlanıyormuş.','Manşeti ben atsam “Kalemhane uyumuyor” yazardım.']},
 {n:'Jandarma Eri',i:'👮',o:['sade','sert'],b:['Gözüm üstünde kahveci.','Devriye saatinde tezgâh kurmak cesaret ister.','Ben de bu kasabanın çocuğuyum; üniforma soğuk gösteriyor.']},
 {n:'Kalfa Tasos',i:'🧑',o:['orta'],b:['Usta “iki kaynat” der, ben hep taşırırım.','Okul açıkken İlyas’la aynı sırada otururduk.','İlyas sessizdi ama denizi çok severdi. Hep kıyıya bakardı.']},
 {n:'Un Kuyruğundan Ayşe',i:'🧕',o:['sade','az','kopuklu'],b:['Karne ekmeği yine küçüldü.','Herkes bir şey biliyor, kimse bir şey bilmiyor.','Kocam cephede. Fincanıma bakma, ağlarım sonra.']},
 {n:'Fenerci İsmail',i:'🕯',o:['sert','sade'],r:'liman',b:['Fener sönerse kayalıklar tekne yer; ben söndürmem.','O gece fenerin ışığında kimse geçmedi rıhtımdan. Yeminle.']},
 {n:'Manav Despina',i:'👩🏻‍🦳',o:['orta','az'],r:'hortlak',b:['Sebze az, lakırdı bol bu pazar.','Gölge dedikleri belki bir çocuktur; kimse yaklaşıp bakmamış ki.']}];
