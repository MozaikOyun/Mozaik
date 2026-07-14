// Kulak misafiri: gerçek tarih kırıntıları (altın baloncuk verileri)
const LORE=[
 /* 1-3. günler: gündelik hayat, iaşe, kayıp çocuğun gölgesi */
 {d:[1,3],t:'Karaborsada şekerin okkası bir haftada iki misline çıktı.',h:'Savaş yıllarında iaşe krizi ve karaborsa gündelik hayatın parçasıydı.'},
 {d:[1,3],t:'Karne ekmeği yine küçüldü; fırıncı “un yok” diyor, çuvalları gece taşınıyor ama.',h:'Ekmek karnesi ve un vurgunculuğu, işgal kasabalarının kronik derdiydi.'},
 {d:[1,3],t:'Devriye düğünde davulu susturmuş: “üçten fazla kişi toplanamaz” demiş.',h:'İşgal bölgelerinde toplantı, eğlence ve ışık çoğu yerde izne tabiydi.'},
 {d:[1,4],t:'Kaymenin değeri düştü; herkes gümüş mecidiye arıyor, bakkal kâğıt parayı almıyor.',h:'Kâğıt para (evrak-ı nakdiye) güven kaybedince halk madenî paraya döndü.'},
 {d:[1,4],t:'Yunan karakolu dün iki katırcının yükünü “vergi” diye almış.',h:'İşgal bölgelerinde keyfî el koyma ve angarya en yaygın şikâyetti.'},
 {d:[1,5],t:'İstanbul’dan gelen gazete üç günlük; sansür damgasından okunmuyor zaten.',h:'İşgal İstanbul’unda basın, İtilaf sansür heyetinin denetimindeydi.'},
 {d:[1,7],t:'Kahvehaneye gramofon gelmiş; akşamları Tamburi Cemil çalıyormuş.',h:'1920’lerde gramofon, kasaba kahvehanelerinin yeni gözdesiydi.'},
 {d:[1,4],t:'Geçen yıl İnönü’de durdurduk ya, “bu yaz başka olacak” diyor gazi dedem.',h:'İnönü muharebeleri (1921) işgale karşı ilk büyük moral kırılmasıydı.'},
 /* 3-5. günler: işgal idaresi, korku, salgın, esaret */
 {d:[3,5],t:'Tifüsten iki mahalle karantinadaymış; bit pazarına gitme diyorlar.',h:'Tifüs ve sıtma, savaş dönemi Anadolu’sunda en ölümcül salgınlardı.'},
 {d:[3,5],t:'Amerikan mektebinin doktoru bedava kinin dağıtıyormuş; kuyruk sokağı dönüyor.',h:'Misyoner hastaneleri ve yardım heyetleri sıtmaya karşı kinin dağıtıyordu.'},
 {d:[2,5],t:'Muhtar, asker kaçağı saklayan evin damını yıktırmış.',h:'Firar her iki ordu için de büyük sorundu; cezalar sert ve alenîydi.'},
 {d:[2,6],t:'Yunanistan’daki esirlerden mektup gelmiş; Kızılay eliyle ulaşıyormuş.',h:'Hilal-i Ahmer (Kızılay), esir yazışmalarını ve yardımını taşıyan köprüydü.'},
 {d:[3,6],t:'Postane telgraf kabul etmiyor; hat yine “arızalı”.',h:'Telgraf hatları taraflarca sürekli kesiliyor, haber kasabalara geç düşüyordu.'},
 {d:[2,6],t:'İzmir rıhtımında incir fiyatını artık drahmiyle konuşuyorlarmış.',h:'İşgal İzmir’inde ticaret fiilen drahmi ve sterline kaymıştı.'},
 {d:[3,6],t:'Ankara’da Meclis, Başkumandanlık yetkisini yine uzatmış.',h:'Başkumandanlık Kanunu (1921-22), M. Kemal Paşa’ya ordu üzerinde olağanüstü yetki veriyordu.'},
 /* 5-7. günler: taarruz fısıltıları, mübadele önsezisi */
 {d:[4,7],t:'Rum komşular “mübadele olacakmış” diye eşyalarını satmıyor, sandığa istifliyor.',h:'Nüfus mübadelesi 1923 Lozan’ında imzalandı; söylentisi aylar önce dolaşıyordu.'},
 {d:[5,7],t:'Vasiliki, komşusuna bahçe anahtarını bırakmış: “dönersek sularsın” demiş.',h:'Mübadele arifesinde emanet anahtar, iki toplumun ortak hüzün ritüeli oldu.'},
 {d:[4,7],t:'Ordu Afyon tarafında bir şeye hazırlanıyormuş; “ağustosta belli olur” diyorlar.',h:'Büyük Taarruz, 26 Ağustos 1922 sabahı Afyon cephesinden başladı.'},
 {d:[5,7],t:'İstanbul’dan subaylar balıkçı kayığıyla Anadolu’ya geçiyormuş, sivil giyinip.',h:'İstanbul’dan Anadolu’ya subay ve mühimmat kaçıran gizli gruplar (Mim Mim vb.) çalışıyordu.'},
 {d:[5,7],t:'Ordu namına celepler sığır topluyor; parasını senetle ödüyorlar.',h:'Tekâlif-i Milliye emirleri (1921), ordunun ihtiyacını halktan senet karşılığı topladı.'},
 {d:[2,6],t:'Kuvayı Milliye’ye deve yükü fişek taşıyan kadınlar geçmiş buradan, geçen kış.',h:'Cephe lojistiği büyük oranda kağnı, deve ve kadın emeğiyle taşındı.'},
 {d:[3,7],t:'Yörük obası yayladan erken indi; “bu yaz kılıç yazı” demişler.',h:'1922 yazında cephe hareketliliği, köylü tarafından da sezilen bir gerilimdi.'},
 {d:[6,7],t:'Poyraz esince uzaktan top sesi geliyor diyorlar; ben duymadım, duyan çok.',h:'Taarruz öncesi topçu atışları, rüzgâra göre onlarca km öteden duyulabiliyordu.'},
 {d:[6,7],t:'Bir çoban “paşayı tepede dürbünle gördüm” diyor; kimse inanmıyor.',h:'26 Ağustos sabahı M. Kemal Paşa taarruzu Kocatepe’den yönetti.'},
 {d:[6,7],t:'Eskişehir hattında trenler askere kapatılmış; sivil bilet kesilmiyormuş.',h:'Demiryolları, taarruz hazırlığında tümüyle askerî sevkiyata ayrılmıştı.'},
 {d:[6,7],t:'Manav Despina dükkânı devretmiş; “deniz tarafına gidiyoruz” demiş, başka bir şey dememiş.',h:'1922 yazında Rum nüfusta kıyılara ve adalara doğru sessiz bir hareketlilik başlamıştı.'}];
