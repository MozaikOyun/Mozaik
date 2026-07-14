// Ana karakterler: NPC nesnesi (fal ve hikaye verileri dahil)
const NPC={
 imam:{name:'İmam Hüseyin',icon:'🧕',sub:'Topluluğun vicdanı',
  story:{t:'İmam’ın Minberi',lines:[['İmam Hüseyin','İşgal yılında minberden ne söylesem fitne sayıldı. Sustum; susmak da bir vaazmış, sonradan anladım.'],['İmam Hüseyin','Şimdi bir çocuk kayıp, herkes birbirini işaret ediyor. Söylenti dediğin ateş değil evlat: dumanı çok, ısısı az.']],flag:null}},
 serkis:{name:'Serkis Usta',icon:'🧔🏻',sub:'Demirci',
  fal:{sym:'Kırık Dal',mean:'Korku',tone:'Teselli et',clue:'gece',hint:'Çekiç sesi kırılan şeylerden ve korkudan söz eder; yumuşak bir söz bekler.',ok:'Serkis çekici bırakır: “Bir gece gördüm onu. Demircinin önünden kıyıya doğru geçti. Kimseye demedim; korktum.”',fail:'Serkis güler: “Kırık dal mı? O benim belim zaten.”'},
  story:{t:'Serkis’in Örsü',lines:[['Serkis Usta','Bin dokuz yüz on beşte bu çarşıda yedi Ermeni dükkânı vardı. Şimdi bir örs kaldı, o da benim.'],['Serkis Usta','Oğlumun çekicini saklıyorum. Bir gün biri gelir de “ustam” derse diye. Kalemhane beni tuttu; ben de Kalemhane’yi.'],['Serkis Usta','Onun için kayıp çocuk lafı bende başka öter. Kaybolmak ne demek, ben bilirim.']],flag:null}},
 yorgi:{name:'Yorgi Papas',icon:'🎣',sub:'Liman hattı',
  story:{t:'Yorgi’nin İki Yakası',lines:[['Yorgi Papas','Mübadele lafı dolaşıyor; “Rumlar gidecek” diyorlar. Ben bu denizin iki yakasını da tuttum, hangisi gurbet bilemem.'],['Yorgi Papas','Teknem elimden giderse adım da gider. Onun için liman söylentisine kızıyorum: tekne bizim ekmeğimiz, günah keçimiz değil.']],flag:'firar'}},
 anastasia:{name:'Anastasia',icon:'👩🏻',sub:'Eski okulun öğretmeni',
  fal:{sym:'Kapı',mean:'Geçmiş',tone:'Teselli et',clue:'ikiad',hint:'Eski okulun kapıları geçmişe açılır; teselli ister.',ok:'Anastasia: “O çocuk iki kapıdan çağrılırdı. Evde bir adla, sokakta başka adla. Defterde ikisi de yazar.”',fail:'Anastasia: “Bugün değil, kahveci.”'},
  story:{t:'Kapanan Sınıf',lines:[['Anastasia','Okul kapanmadan önce çocuklar iki dilde okurdu. Aynı şiiri, iki alfabeyle.'],['Anastasia','Savaş sınıfı yarıya indirdi: kimi cepheye ağabey verdi, kimi göçe kapı. Yoklama defteri, bu kasabanın en dürüst tarihi.']],flag:'ikiad_hint'}},
 muruvvet:{name:'Kocakarı Mürüvvet',icon:'👵',sub:'Fal ve folklor',
  fal:{sym:'Ay',mean:'Sır',tone:'İma et',clue:'hortlak',hint:'Geceyi ve saklı şeyleri sever; açık söz değil ima ister.',ok:'Mürüvvet: “Hortlak dediğim, kıyıda yürüyen küçücük bir gölgeydi. Korktum, büyüttüm. Sen küçült şimdi.”',fail:'Mürüvvet: “Bu fincanda ancak yarınki yağmur var.”'},
  story:{t:'Mürüvvet’in Oğlu',lines:[['Mürüvvet','Oğlan Sakarya’ya gitti, mektup Ankara’dan geldi: “anam, kahveni közde pişir, döndüğümde içeriz.”'],['Mürüvvet','Dönmedi. O günden beri fal bakarım: milletin fincanında hep bir yol ararım, belki oğlanınkine çıkar.']],flag:null}},
 stavros:{name:'Komutan Stavros',icon:'🎖',sub:'Devriye'}};
