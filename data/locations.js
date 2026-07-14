// Harita konumları, yollar, gün hedefleri, ambiyans diyalogları
const LOCS={
 kahvehane:{name:'Kahvehane',icon:'🏠',x:110,y:415,desc:'Üs. Stok, tamir, hazırlık.'},
 carsi:{name:'Çarşı',icon:'🧺',x:300,y:306,desc:'Tenteler, kuyruklar, kalabalık. Para ve söylenti burada.'},
 cami:{name:'Cami',icon:'🕌',x:360,y:91,desc:'Avlu, gölge, ağır söz.'},
 demirci:{name:'Demirci',icon:'⚒',x:535,y:272,desc:'Serkis Usta, teker ve is kokusu.'},
 liman:{name:'Liman',icon:'⚓',x:720,y:409,desc:'Tekneler, sandıklar, devriye ve Yorgi.'},
 okul:{name:'Eski Okul',icon:'⛪',x:742,y:105,needs:'teker',desc:'Kilise arkası, servi ağaçları. Yol bozuk: sağlam teker ister.'},
 kiyi:{name:'Kıyı Yolu',icon:'🌊',x:880,y:280,needs:'esek',desc:'Kayalık patika. Eşeksiz araba çıkmaz.'}};
const ROADS=[['kahvehane','carsi'],['carsi','cami'],['carsi','demirci'],['demirci','liman'],['carsi','liman'],['cami','okul'],['demirci','okul'],['liman','kiyi'],['demirci','kiyi']];
const TAR={1:'carsi',2:'demirci',3:'liman',4:'carsi',5:'okul',6:'kiyi',7:'kahvehane'};
const LOCBARK={
 kahvehane:['Tavla şakırtısı: “Hep sen mi atacaksın düşeşi?”','Ocakçı: “Közü ben verdim, hüneri senden.”'],
 carsi:['Tellal: “Basmacıda yeni top geldiii!”','“Okkası kaçtan?” — “Sorma, kalp kırar.”','Bir kadın: “İlyas’ın anası pazara çıkmıyor artık.”'],
 cami:['Avludan: “Vakit ezanı okundu mu?”','Yaşlı bir ses: “Sabır, evlat. Sabır da ibadettir.”'],
 demirci:['ÇANK! ÇANK! Örsün sesi konuşmayı bölüyor.','Bir çırak: “Usta, körük mü çekeyim?”'],
 liman:['Martı çığlığı; halat gıcırtısı.','Bir tayfa: “Yük yarın, bugün rakı.”','“Şu sandıklar sayılmadan kimse gitmiyor!”'],
 okul:['Rüzgâr kırık camda ıslık çalıyor.','Bir yerlerde tebeşir tozu hâlâ havada sanki.'],
 kiyi:['Dalga taşları sayıyor: bir, iki, üç...','Uzakta bir yelken; kimse el sallamıyor.']};
