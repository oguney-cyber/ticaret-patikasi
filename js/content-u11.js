CONTENT.push(String.raw`
=== UNIT u11 | Bölüm 9 | Eksik Rekabette İthalat Tarifeleri ve Kotaları | 2. vizede bu bölümden yalnız ticaret çareleri notu var: ilk ders. Damping ve yurt içi tekelde kota nota bağlı; yabancı tekel ve bebek endüstri sınav dışı

--- LESSON u11e | REM | Üç ticaret çaresi (ders notu)
FX: Anti-damping vergisi (AD) :: tetik: ihraç fiyatı < normal değer; maddi zarar + nedensellik; vergi ≤ damping marjı
FX: Telafi edici vergi (CVD) :: tetik: ithal ürüne yarayan özgül sübvansiyon; maddi zarar + nedensellik; vergi ≤ birim sübvansiyon
FX: Küresel korunma önlemi (safeguard) :: tetik: ithalat artışı (mutlak ya da yurt içi üretime göre); ciddi zarar; bütün kaynaklara
FX: Damping marjı :: (normal değer − ihraç fiyatı) ÷ ihraç fiyatı; örnek (25 − 15) ÷ 15 ≈ %66.7
FX: Süre :: AD ve CVD 5 yıl (sunset, gözden geçirmeyle uzar); korunma ilk etapta en çok 4, toplam 8 yıl

## CARD Üç çare ve ne zaman uygulandıkları
• ==Ticaret çaresi (trade remedy)==: ithalatçı ülkenin bir **soruşturmadan sonra** belirli ithalatı kısıtlamasına izin veren araç. Üç tane var:
| Çare | Tetikleyen durum |
| Anti-damping vergisi (antidumping duty) | ihraç fiyatı normal değerin (normal value) altında |
| Telafi edici vergi (countervailing duty, CVD) | ithal ürüne yarayan özgül sübvansiyon (specific subsidy) |
| Küresel korunma önlemi (global safeguard) | ciddi zarar veren ya da zarar tehdidi oluşturan ithalat artışı |
• ==Korunma önlemi==, tedarikçiler **olağan ticari fiyatlarla** satsa bile uygulanabilir. Haksız bir davranış gerekmez; amaç yurt içi sektöre **uyum için zaman** kazandırmak.
• **Kapsam:** AD ve CVD normalde yalnız **soruşturulan kaynaklara** (belirli ihracatçılar ya da ülkeler) uygulanır. Küresel korunma önlemi ürünü **bütün kaynaklardan** kapsar (istisnalar olabilir).
• Üçünde de yetkili makam yurt içi sektördeki **zararı** incelemeli ve zararla ilgili ithalat arasındaki **nedensellik bağını** kurmalı.
:::ipucu Akılda tut
Fiyat normal değerin altında → **AD**. Devlet desteği → **CVD**. Haksızlık yok, yalnız ithalat patlaması → **korunma (safeguard)**.
:::

## CARD Damping bir fiyatlama kararı
• Piyasa gücü olan firma, pazarlar ayrıysa ve yeniden satış zorsa iki pazarda farklı fiyat koyabilir.
:::ornek Notun sayısal örneği (Feenstra–Taylor)
Yurt içinde 10 birim 25 dolardan, yurt dışında 10 birim 15 dolardan satılıyor. Marjinal maliyet 10 dolar, sabit maliyet 100 dolar.
:::
| Pazar | Birim | Fiyat | Hasılat | Değişken maliyet | Sabit maliyetten önceki katkı |
| Yurt içi | 10 | 25 | 250 | 100 | 150 |
| İhracat | 10 | 15 | 150 | 100 | 50 |
| Toplam | 20 | – | 400 | 200 | 200 |
• Sabit maliyet **bir kez** düşülür: ihracatla kâr 200 − 100 = **100**; ihracat olmadan 150 − 100 = **50**. İhracat kârı 50'den 100'e çıkarır.
• 25 dolar karşılaştırılabilir normal değerse damping tutarı birim başına **10 dolar**. Bu ihraç fiyatının yaklaşık **%66.7**'si: $$\text{marj} = \frac{25 - 15}{15} \approx 0.667$$
• Firma bu ihracattan, rakiplerini piyasadan atma **niyeti olmadan** da kâr eder. Damping yıkıcı (predatory) niyet gerektirmez.
:::dikkat Payda
Marj **ihraç fiyatına** (15) bölünür, normal değere (25) değil. 10 ÷ 25 = %40 yanlış cevaptır.
:::

## CARD Dampingten anti-damping vergisine
• **Normal değer:** yetkililer ihraç fiyatını, benzer ürünün ihracatçının **kendi pazarındaki** olağan ticaret fiyatıyla karşılaştırır.
• Bu fiyat uygun bir karşılaştırma vermiyorsa iki seçenek var: temsil edici bir **üçüncü ülke fiyatı** ya da üretim maliyeti + makul giderler + kârla ==oluşturulmuş normal değer (constructed normal value)==.
@fig remflow
• Soruşturma üç şeyi kanıtlamalı: **damping, zarar ve nedensellik**. Zarar şunlardan biri: ==maddi zarar (material injury)==, maddi zarar **tehdidi** ya da bir sektörün kurulmasının **maddi gecikmesi** (material retardation).
• Yetkililer **diğer nedenleri** (örneğin talebin düşmesi) incelemeli ve onların etkisini ayırmalı.
• ==Damping marjı (dumping margin)== verginin **üst sınırıdır**: vergi marjı aşamaz.

## CARD Sübvansiyon nedir?
• WTO kurallarında sübvansiyon: hükümet ya da bir kamu kuruluşu **mali katkı** yapar ve bu bir **fayda** sağlar. Gelir ya da fiyat desteği fayda sağlıyorsa o da sayılır.
• ==Özgüllük (specificity)==: sübvansiyona erişim yasada ya da uygulamada belirli **işletmelerle, sektörlerle ya da bölgelerle** sınırlı mı?
• Feenstra–Taylor'ın küçük ihracatçı ülke modeli (notta özetlenen kadarı):
| Etki | İhracat sübvansiyonu | Üretim sübvansiyonu |
| Ödeme neye yapılır | ihraç edilen her birime | üretilen her birime |
| Üreticinin aldığı | artar | artar |
| Yurt içi tüketicinin ödediği fiyat | artar | dünya fiyatında kalır |
| Üretim ve tüketim | üretim artar, tüketim düşer | üretim artar, tüketim değişmez |
• WTO genelde ==ihracat performansına bağlı== sübvansiyonları ve **yerli malı ithal mala tercih etme** şartına bağlı sübvansiyonları **yasaklar**.
:::dikkat Bölüm 10 sınavda yok
Bu tablo notta özetlendiği kadarıyla bilinmeli. Bölüm 10'un geri kalanı (büyük ülkede sübvansiyon, ihracat tarifesi ve kotası, Airbus–Boeing oyunu) kapsam dışı.
:::

## CARD Telafi edici vergi (CVD)
• ==Telafi edici vergi (countervailing duty, CVD)==: uygun bir sübvansiyonu dengelemek için ithalata konan vergi.
• Yurt içi soruşturma üç şeyi kanıtlamalı: **özgül sübvansiyon**, **maddi zarar** ve zararı sübvansiyonlu ithalatın **yaptığı** (nedensellik).
• İhracata bağlı olmayan bir **üretim sübvansiyonu** da CVD'ye konu olabilir.
• Birim başına sübvansiyon **6 dolar** bulunursa CVD birim başına **6 doları aşamaz**.
| Yol | Kim harekete geçer | Neyi ele alır |
| Yurt içi CVD soruşturması | ithalatçı ülkenin soruşturma makamı | sübvansiyonlu ithalatın verdiği zarar; vergi en çok birim sübvansiyon kadar |
| WTO uyuşmazlık çözümü | bir WTO üyesi öbürünün önlemine itiraz eder | sübvansiyonun kendisi ya da olumsuz etkileri; WTO izniyle karşı önlem gelebilir |
• Bölüm 10'daki **Airbus–Boeing** davaları (DS316) ikinci yolu ve WTO'nun izin verdiği karşı önlemleri gösterir.

## CARD Korunma önlemi ve ciddi zarar testi
• Küresel korunma önlemi ==ithalat artışına== yanıttır. Artış **mutlak** olabilir ya da **yurt içi üretime göre (göreli)**.
• Artış, benzer ya da doğrudan rakip ürün üreten yurt içi sektöre ==ciddi zarar (serious injury)== vermeli ya da tehdit etmeli. Ciddi zarar **önemli genel bozulma** demektir; **maddi zarardan daha yüksek bir eşik**.
• GATT **Madde XIX** ayrıca artışı ==öngörülemeyen gelişmelere (unforeseen developments)== ve GATT yükümlülüklerinin etkisine bağlar.
| Ölçü | Dönem 1 | Dönem 2 |
| İthalat (birim) | 100,000 | 100,000 |
| Yurt içi üretim (birim) | 500,000 | 400,000 |
| İthalat ÷ yurt içi üretim | %20 | %25 |
• İthalat miktarı **aynı kaldı**, ama yurt içi üretime oranı %20'den %25'e çıktı: bu bir **göreli artış**. Yetkililer yine nedenselliği incelemeli ve zararı diğer nedenlerden ayırmalı.

## CARD Korunma önleminin tasarımı ve AB çelik davası
• Biçim: **tarife, kota ya da** ==tarife kotası (tariff-rate quota)==.
• Önlem ciddi zararı gidermek ve uyumu kolaylaştırmak için **gerekli olanla sınırlı** olmalı. **Bir yıldan uzun** süren önlem ==aşamalı olarak serbestleştirilmeli== (progressively liberalized).
• Bölüm 9 bağlantısı: bağlayıcı bir **miktar sınırı (kota)** yurt içi tekele fiyatı yükseltmek için daha çok alan verir. Yurt içi tekel varken kota tarifeden pahalıdır.
@fig remtrq
• **Türkiye – AB çelik korunma önlemi (DS595):** AB tarife kotaları içinde **vergisiz** ithalata izin verdi, kota dışındaki ithalata **%25** vergi koydu. Panel, AB'nin **öngörülemeyen gelişmelerin** çelik ithalatını nasıl artırdığını **yeterince açıklamadığını** buldu.

## CARD ABD güneş paneli: aynı sektörde üç çare
@fig remsolar
• **2012:** ABD makamları Çin'den gelen kristal silikon güneş paneli ürünleri için ayrı ayrı **damping** ve **sübvansiyon** bulguları yaptı. ITC (Uluslararası Ticaret Komisyonu) **maddi zarar** buldu; Ticaret Bakanlığı hem **anti-damping** hem **telafi edici vergi** kararı çıkardı. Bunlar Çin'e özeldi.
• **2017:** ayrı bir soruşturmada ITC, artan güneş paneli ithalatının **ciddi zararın önemli bir nedeni** olduğunu buldu (ABD korunma yasası, **Bölüm 201**).
• **2018:** ABD daha geniş bir korunma önlemi koydu: bazı **hücrelere tarife kotası**, kapsanan **modüllere daha yüksek tarife**.
• Ders: aynı sektör, farklı yasal testleri ve kapsamları olan farklı soruşturmalarla karşılaşabilir.

## CARD Üç çare yan yana
| Özellik | Anti-damping | Telafi edici | Küresel korunma |
| Tetik | ihraç fiyatı < normal değer | ithalata yarayan özgül sübvansiyon | ithalat artışı |
| Zarar eşiği | maddi zarar | maddi zarar | ciddi zarar |
| Olağan kapsam | soruşturulan ihracatçılar ya da kaynaklar | soruşturulan sübvansiyonlu kaynaklar | bütün kaynaklar (istisnalarla) |
| Önlem ve sınırı | vergi ≤ damping marjı | vergi ≤ birim sübvansiyon | uyum ihtiyacıyla sınırlı tarife ya da kota |
| Standart süre | 5 yıl (sunset), gözden geçirmeyle yenilenebilir | 5 yıl (sunset), gözden geçirmeyle yenilenebilir | ilk etapta en çok 4, toplam 8 yıl |
• ==Sunset gözden geçirmesi (sunset review)==: önlem kalkarsa damping ya da sübvansiyon ile zararın **sürmesi ya da yeniden ortaya çıkması** olası mı?
• Korunma önlemi uygulayan **gelişmekte olan ülkeler** toplam süreyi **2 yıl** daha uzatabilir.

## CARD Sınıf alıştırması: ithal fayans
:::ornek Notun son sayfası
İthal fayans 80 dolar; ihracatçının kendi pazarında benzer fayans 100 dolar. Yabancı hükümet seçilmiş fayans üreticilerine birim başına 6 dolar veriyor olabilir. Birkaç kaynaktan fayans ithalatı hızla arttı; yurt içi inşaat sektörü küçülüyor.
:::
| Çare | İlk kanıt | Gereken ek bulgu |
| Anti-damping | 20 dolar fiyat farkı | adil karşılaştırma, damping, maddi zarar ve nedensellik |
| Telafi edici | birim başına 6 dolar olası hibe | fayda ve özgüllük, maddi zarar ve nedensellik |
| Korunma | ithalatta hızlı artış | uygun bir artış, ciddi zarar ve nedensellik |
• Fiyatlar karşılaştırılabilirse fiyat farkı ihraç fiyatının **%25**'i: 20 ÷ 80.
• Her soruşturmada **inşaat talebinin zayıflamasından** gelen zarar, ilgili ithalatın verdiği zarardan **ayrılmalı**.

## GEN remedyCalc

## Q
SRC: Not s. 1
EN: Which trade remedy can be applied even when foreign suppliers sell at ordinary commercial prices?
TR: Yabancı tedarikçiler olağan ticari fiyatlarla satsa bile hangi çare uygulanabilir?
+ A global safeguard
- An antidumping duty
- A countervailing duty
- None of them, since every remedy requires unfair pricing or a subsidy
HINT: Hangi çarenin tetiği yalnız ithalat artışı?
EX: **Doğru cevap: küresel korunma önlemi (safeguard).**
Korunma önleminin tetiği haksız fiyat ya da sübvansiyon değil, ciddi zarar veren **ithalat artışıdır**. Amaç sektöre uyum için zaman vermek.
**Diğer şıklar neden yanlış?**
• antidumping: ihraç fiyatının normal değerin altında olmasını ister.
• countervailing: özgül bir sübvansiyon ister.
• none of them: korunma önlemi tam da bu durum için var.

## Q
SRC: Not s. 1
EN: An investigation finds that imports are priced below their normal value and are causing material injury. Which remedy addresses this?
TR: İthalat normal değerin altında fiyatlanıyor ve maddi zarar veriyor. Hangi çare?
+ An antidumping duty
- A countervailing duty
- A global safeguard
- A voluntary export restraint
HINT: Normal değerin altında fiyat = ?
EX: **Doğru cevap: anti-damping vergisi.**
Tetik: ihraç fiyatı < normal değer (damping). Gerekenler: damping, maddi zarar, nedensellik.
**Diğer şıklar neden yanlış?**
• countervailing: sübvansiyona karşıdır.
• safeguard: tetiği ithalat artışı ve ciddi zarar; haksız fiyat gerekmez.
• VER: ihracatçının "gönüllü" miktar kısıtlaması; bir ticaret çaresi değil.

## Q
SRC: Not s. 1 ve 9
EN: Which remedy generally covers a product from all origins, rather than only the investigated sources?
TR: Hangi çare genelde ürünü bütün kaynaklardan kapsar?
+ A global safeguard
- An antidumping duty
- A countervailing duty
- Both antidumping and countervailing duties
HINT: "Global" kelimesi ipucu.
EX: **Doğru cevap: küresel korunma önlemi.**
Korunma önlemi ürünü kaynağı ne olursa olsun kapsar (istisnalarla). AD ve CVD normalde soruşturulan ihracatçılara ya da ülkelere uygulanır.
**Diğer şıklar neden yanlış?**
• antidumping / countervailing: soruşturulan kaynaklara özgü.
• both: ikisi de kaynağa özgü.

## Q
SRC: Not s. 2
EN: A firm sells at home for 25 dollars and exports at 15 dollars. If 25 dollars is the comparable normal value, what is the dumping margin as a share of the export price?
TR: Yurt içi fiyat 25, ihraç fiyatı 15. Damping marjı ihraç fiyatının yüzde kaçı?
+ About 66.7%
- 40%
- 10%
- 60%
HINT: Fark ÷ ihraç fiyatı.
EX: **Doğru cevap: yaklaşık %66.7.**
**Adım adım:** fark 25 − 15 = 10 dolar; 10 ÷ 15 = 2/3 ≈ %66.7.
**Diğer şıklar neden yanlış?**
• %40: 10 ÷ 25; payda normal değer alınmış.
• %10: dolar farkı yüzde sanılmış.
• %60: 15 ÷ 25.

## Q
SRC: Not s. 2
EN: According to the note, which statement about dumping is correct?
TR: Notta damping için hangisi doğru?
+ A firm can earn additional profit from exports priced below normal value without any intent to drive competitors out of the market
- Dumping is only defined when the exporter intends to monopolize the foreign market
- Exporting below the home price always reduces the exporter's total profit
- Dumping occurs whenever the government subsidizes an export
HINT: Örnekte kâr 50'den 100'e çıktı.
EX: **Doğru cevap: niyet olmadan da kâr eder.**
Örnekte 15 dolarlık ihracat MC'nin (10) üstünde: her birim 5 kâr bırakır, kâr 50'den 100'e çıkar. Damping bir fiyatlama kararıdır, yıkıcı niyet şart değil.
**Diğer şıklar neden yanlış?**
• intends to monopolize: tanımda niyet yok.
• always reduces profit: örnekte kârı artırdı.
• subsidy: o telafi edici verginin konusu.

## Q
SRC: Not s. 3
EN: If the exporter's home-market price cannot support a proper comparison, how may authorities determine normal value?
TR: İhracatçının yurt içi fiyatı uygun karşılaştırma vermiyorsa normal değer nasıl belirlenir?
+ Use a representative third-country price, or construct it from production costs plus reasonable expenses and profit
- Use the importing country's own domestic price for the product
- Use the export price plus the importing country's tariff
- Normal value cannot be determined, so no antidumping duty is possible
HINT: İki seçenek: üçüncü ülke ya da maliyetten oluşturma.
EX: **Doğru cevap: üçüncü ülke fiyatı ya da oluşturulmuş normal değer.**
Oluşturulmuş normal değer = üretim maliyeti + makul giderler + kâr. (Bölüm 9'daki güneş paneli örneğinde maliyetler Tayland verisiyle tahmin edilmişti.)
**Diğer şıklar neden yanlış?**
• importing country's price: karşılaştırma ihracatçının tarafındaki fiyatla yapılır.
• export price plus tariff: böyle bir kural yok.
• cannot be determined: iki alternatif yöntem var.

## Q
SRC: Not s. 3
EN: An antidumping investigation must establish:
TR: Anti-damping soruşturması neyi kanıtlamalı?
+ Dumping, injury, and a causal link between the dumped imports and the injury
- Dumping and the exporter's predatory intent
- Serious injury and unforeseen developments
- A specific subsidy and material injury
HINT: Üç karar: damping → zarar → nedensellik.
EX: **Doğru cevap: damping, zarar ve nedensellik.**
**Diğer şıklar neden yanlış?**
• predatory intent: niyet gerekmez.
• serious injury and unforeseen developments: korunma önleminin testleri.
• specific subsidy: telafi edici verginin testi.

## Q
SRC: Not s. 3
EN: Under the Anti-Dumping Agreement, "injury" covers:
TR: Anti-damping anlaşmasında "zarar" neleri kapsar?
+ Material injury, a threat of material injury, or material retardation of the establishment of an industry
- Only serious injury, meaning significant overall impairment
- Only bankruptcies of domestic firms
- Any fall in domestic profits, whatever its cause
HINT: Maddi zarar, tehdidi, kuruluşun gecikmesi.
EX: **Doğru cevap: maddi zarar, maddi zarar tehdidi ya da sektörün kurulmasının maddi gecikmesi.**
**Diğer şıklar neden yanlış?**
• serious injury: korunma önleminin daha yüksek eşiği.
• bankruptcies: zarar iflasla sınırlı değil.
• any fall in profits: diğer nedenlerin (talep düşüşü gibi) etkisi ayrılmalı.

## Q
SRC: Not s. 3
EN: What sets the maximum antidumping duty?
TR: Anti-damping vergisinin üst sınırını ne belirler?
+ The dumping margin
- The subsidy per unit
- The importing country's bound tariff
- The out-of-quota tariff rate
HINT: Vergi neyi aşamaz?
EX: **Doğru cevap: damping marjı.**
**Diğer şıklar neden yanlış?**
• subsidy per unit: telafi edici verginin sınırı.
• bound tariff: bağlı tarife olağan tarifenin tavanıdır; AD vergisinin sınırı değil.
• out-of-quota rate: tarife kotasının parçası.

## Q
SRC: Not s. 4
EN: Under WTO rules, a subsidy is "specific" when:
TR: Sübvansiyon ne zaman "özgül" sayılır?
+ Access to it is limited, in law or in practice, to particular enterprises, industries, or regions
- It is paid as a fixed amount per unit
- It is available equally to all firms in the economy
- It is paid only to exporters in agriculture
HINT: Erişim kimlerle sınırlı?
EX: **Doğru cevap: erişim belirli işletme, sektör ya da bölgelerle sınırlı.**
**Diğer şıklar neden yanlış?**
• fixed amount per unit: ödeme biçimi özgüllüğü belirlemez.
• available to all: bu özgül değildir.
• only agriculture exporters: özgüllük tarıma ya da ihracata özgü değil.

## Q
SRC: Not s. 4
EN: In a small exporting country, how does a production subsidy differ from an export subsidy?
TR: Küçük ihracatçı ülkede üretim sübvansiyonu ihracat sübvansiyonundan nasıl farklı?
+ With a production subsidy, domestic consumers keep paying the world price; with an export subsidy, the domestic price rises and consumption falls
- With a production subsidy, the domestic price rises more than with an export subsidy
- Only the export subsidy raises the return received by producers
- A production subsidy reduces domestic output
HINT: Tüketici fiyatına bak.
EX: **Doğru cevap: üretim sübvansiyonunda tüketici dünya fiyatını öder.**
İki sübvansiyon da üreticinin aldığını ve üretimi artırır. Fark tüketicide: ihracat sübvansiyonu yurt içi fiyatı yükseltir (tüketim düşer), üretim sübvansiyonu yükseltmez.
**Diğer şıklar neden yanlış?**
• price rises more: üretim sübvansiyonunda yurt içi fiyat hiç artmaz.
• only export subsidy raises return: ikisi de artırır.
• reduces output: üretimi artırır.

## Q
SRC: Not s. 4
EN: Which subsidies does the WTO generally prohibit?
TR: WTO hangi sübvansiyonları genelde yasaklar?
+ Subsidies contingent on export performance or on the use of domestic over imported goods
- All production subsidies
- All subsidies given to firms in poorer regions
- Any government payment that benefits consumers
HINT: İhracata bağlı ya da yerli girdi şartlı.
EX: **Doğru cevap: ihracat performansına ya da yerli malı tercih şartına bağlı sübvansiyonlar.**
**Diğer şıklar neden yanlış?**
• all production subsidies: yasak değil; ama özgülse ve zarar veriyorsa CVD'ye konu olabilir.
• poorer regions: bölgesel destek özgül olabilir, ama kendiliğinden yasak değil.
• benefits consumers: tanım üreticiye fayda üzerine kurulu.

## Q
SRC: Not s. 5
EN: An investigation establishes a subsidy of 6 dollars per unit on an imported product, plus material injury and causation. What is the maximum countervailing duty?
TR: Birim başına 6 dolar sübvansiyon, maddi zarar ve nedensellik bulundu. CVD en çok ne olabilir?
+ 6 dollars per unit
- 12 dollars per unit, to deter future subsidies
- The full gap between the export price and the normal value
- There is no upper limit once injury is found
HINT: CVD neyi dengeler?
EX: **Doğru cevap: birim başına 6 dolar.**
CVD sübvansiyonu dengelemek içindir; birim sübvansiyonu aşamaz.
**Diğer şıklar neden yanlış?**
• 12 dollars: cezalandırıcı vergi yok.
• price gap: o damping marjı, AD vergisinin sınırı.
• no limit: sınır birim sübvansiyon.

## Q
SRC: Not s. 5
EN: Besides a domestic countervailing-duty investigation, how else can a government respond to a foreign subsidy?
TR: Yurt içi CVD soruşturması dışında yabancı sübvansiyona nasıl karşılık verilebilir?
+ By challenging it through WTO dispute settlement, which can lead to WTO-authorized countermeasures, as in the Airbus–Boeing cases
- By imposing a global safeguard on the subsidizing country only
- By asking the exporting country for a voluntary export restraint
- By imposing an antidumping duty equal to the subsidy
HINT: İkinci yol WTO'dan geçer.
EX: **Doğru cevap: WTO uyuşmazlık çözümü.**
Bir WTO üyesi öbürünün sübvansiyonuna ya da onun olumsuz etkilerine itiraz eder; uyulmazsa WTO izniyle karşı önlem gelebilir (Airbus, DS316).
**Diğer şıklar neden yanlış?**
• safeguard on one country: küresel korunma kaynaktan bağımsızdır, sübvansiyona yanıt değildir.
• VER: bir ticaret çaresi değil.
• antidumping equal to subsidy: AD dampinge karşıdır; sübvansiyona karşı CVD konur.

## Q
SRC: Not s. 6 ve 9
EN: How does the injury standard for a safeguard compare with that for antidumping and countervailing duties?
TR: Korunma önleminin zarar eşiği AD ve CVD ile nasıl karşılaştırılır?
+ Safeguards require serious injury, a higher threshold than the material injury required for antidumping and countervailing duties
- All three require only material injury
- Safeguards require no injury finding at all
- Antidumping duties require serious injury, while safeguards require only material injury
HINT: Haksızlık yoksa eşik daha yüksek.
EX: **Doğru cevap: korunma ciddi zarar ister; bu maddi zarardan yüksek bir eşik.**
Korunma önlemi "adil" ticarete karşı kullanıldığı için daha zor bir test ister: önemli genel bozulma.
**Diğer şıklar neden yanlış?**
• all material: korunma için yanlış.
• no injury: üçü de zarar ister.
• reversed: eşikler ters yazılmış.

## Q
SRC: Not s. 6
EN: Imports stay at 100,000 units while domestic production falls from 500,000 to 400,000 units. Which statement is correct?
TR: İthalat 100,000'de sabit, yurt içi üretim 500,000'den 400,000'e düştü. Hangisi doğru?
+ Imports relative to domestic production rise from 20% to 25%: a relative increase that can count for a safeguard
- Imports did not increase, so a safeguard is impossible
- The ratio falls from 25% to 20%
- This is evidence of dumping
HINT: 100,000 ÷ 500,000 ve 100,000 ÷ 400,000.
EX: **Doğru cevap: oran %20'den %25'e çıkar; göreli artış.**
Korunma için artış mutlak ya da yurt içi üretime göre olabilir. Yine de ciddi zarar ve nedensellik ayrıca kanıtlanmalı.
**Diğer şıklar neden yanlış?**
• impossible: göreli artış da sayılır.
• falls: oran ters hesaplanmış.
• dumping: fiyat bilgisi yok; damping fiyata bakar.

## Q
SRC: Not s. 7
EN: A safeguard that lasts more than one year must:
TR: Bir yıldan uzun süren korunma önlemi ne yapmalı?
+ Be progressively liberalized
- Be converted into an antidumping duty
- Apply only to the largest exporting country
- Be raised each year to protect the industry
HINT: Önlem giderek gevşer.
EX: **Doğru cevap: aşamalı olarak serbestleştirilmeli.**
Önlem gerekli olanla sınırlı olmalı ve uyumu kolaylaştırmalı.
**Diğer şıklar neden yanlış?**
• antidumping: ayrı çare, ayrı testler.
• largest exporter: küresel korunma bütün kaynaklara uygulanır.
• raised: tersi.

## Q
SRC: Not s. 9
EN: What is the standard duration of these measures?
TR: Önlemlerin standart süresi nedir?
+ Antidumping and countervailing duties: a five-year sunset unless renewed after review; safeguards: normally up to four years initially and eight in total
- All three expire automatically after one year
- Safeguards: a five-year sunset; antidumping duties are permanent
- Antidumping duties: up to four years; safeguards: a five-year sunset
HINT: AD/CVD 5; korunma 4 + toplam 8.
EX: **Doğru cevap: AD ve CVD 5 yıl (gözden geçirmeyle yenilenebilir); korunma 4, toplam 8 yıl.**
Gelişmekte olan ülkeler korunmada toplam süreyi 2 yıl uzatabilir.
**Diğer şıklar neden yanlış?**
• one year: bir yıl, aşamalı serbestleştirme eşiği; süre değil.
• permanent: AD 5 yılda sona erer (sunset).
• reversed: süreler yer değiştirmiş.

## Q
SRC: Not s. 9
EN: What does a sunset review examine?
TR: Sunset gözden geçirmesi neyi inceler?
+ Whether expiry would likely lead to continuation or recurrence of the underlying practice and injury
- Whether the exporting country has joined the WTO
- Whether the duty should be doubled
- Whether imports have risen relative to domestic production
HINT: Önlem kalkarsa ne olur?
EX: **Doğru cevap: önlem kalkarsa uygulamanın ve zararın sürüp sürmeyeceği ya da yeniden başlayıp başlamayacağı.**
**Diğer şıklar neden yanlış?**
• WTO membership: ilgisiz.
• doubled: gözden geçirme vergiyi artırmak için değil, sürdürüp sürdürmemek için.
• relative increase: korunma önleminin başlangıç testi.

## Q
SRC: Not s. 7
EN: In the EU steel safeguard challenged by Türkiye (DS595), how was the measure designed, and what did the panel find?
TR: Türkiye'nin itiraz ettiği AB çelik korunma önlemi nasıl tasarlanmıştı, panel ne buldu?
+ Duty-free imports within tariff-rate quotas and a 25% out-of-quota duty; the EU had insufficiently explained how unforeseen developments led to increased imports
- A 25% duty on Turkish steel only; Türkiye was found to be dumping
- A total ban on steel imports; the panel found prohibited Turkish subsidies
- Antidumping duties on all steel; the panel found no injury
HINT: Tarife kotası + öngörülemeyen gelişmeler.
EX: **Doğru cevap: kota içi vergisiz, kota dışı %25; AB öngörülemeyen gelişmeleri yeterince açıklamamış.**
GATT Madde XIX artışı öngörülemeyen gelişmelere bağlar; AB bu bağı yeterince açıklayamadı.
**Diğer şıklar neden yanlış?**
• Turkish steel only: korunma küresel; damping bulgusu yok.
• ban, subsidies: önlem tarife kotasıydı; sübvansiyon konusu yok.
• antidumping: bu bir korunma önlemi davası.

## Q
SRC: Not s. 7
EN: A tariff-rate quota:
TR: Tarife kotası nedir?
+ Applies a lower tariff to imports up to a threshold quantity and a higher tariff to imports above it
- Bans all imports above the quota
- Applies a tariff only to subsidized imports
- Sets the tariff equal to the dumping margin
HINT: Eşikte oran değişir.
EX: **Doğru cevap: eşiğe kadar düşük, eşiğin üstünde yüksek tarife.**
Kota dışında da ithalat sürebilir, ama daha yüksek oranla.
**Diğer şıklar neden yanlış?**
• bans: o katı kota; tarife kotasında ithalat sürer.
• subsidized imports: o CVD.
• dumping margin: o AD vergisinin sınırı.

## Q
SRC: Not s. 8
EN: In the U.S. solar industry, which sequence of remedies took place?
TR: ABD güneş paneli sektöründe çareler hangi sırayla geldi?
+ 2012: antidumping and countervailing duty orders on imports from China; 2017: a safeguard investigation under Section 201; 2018: a broader safeguard with a tariff-rate quota on cells and higher duties on modules
- 2012: a global safeguard on all origins; 2018: antidumping duties on China only
- 2012: countervailing duties only; 2017: a voluntary export restraint by China
- 2012: a safeguard on China only; 2017: antidumping duties on all origins
HINT: Önce Çin'e özel, sonra küresel.
EX: **Doğru cevap: 2012 AD + CVD (Çin), 2017 Bölüm 201 soruşturması, 2018 korunma önlemi.**
2012'de test maddi zarar; 2017'de ciddi zarar ("substantial cause of serious injury").
**Diğer şıklar neden yanlış?**
• safeguard first: sıra ters.
• CVD only, VER: 2012'de hem AD hem CVD; VER yok.
• safeguard on China only: korunma küresel, AD kaynağa özgü.

## Q
SRC: Not s. 10 · Sınıf alıştırması
EN: Imported tiles sell for 80 dollars and comparable tiles sell for 100 dollars in the exporter's home market. If the prices are comparable, what is the illustrative price gap as a share of the export price?
TR: İthal fayans 80, ihracatçının pazarında 100 dolar. Fark ihraç fiyatının yüzde kaçı?
+ 25%
- 20%
- 80%
- 125%
HINT: 20 ÷ 80.
EX: **Doğru cevap: %25.**
**Adım adım:** fark 100 − 80 = 20; 20 ÷ 80 = 1/4 = %25.
**Diğer şıklar neden yanlış?**
• %20: 20 ÷ 100; payda normal değer alınmış.
• %80: 80 ÷ 100.
• %125: 100 ÷ 80.

## Q
SRC: Not s. 10 · Sınıf alıştırması
EN: In the tile exercise, the foreign government may give selected producers 6 dollars per unit. What must a countervailing-duty investigation still establish?
TR: Fayans örneğinde birim başına 6 dolar olası hibe var. CVD soruşturması daha neyi kanıtlamalı?
+ That the grant confers a benefit and is specific, plus material injury and causation
- Only that tile imports have risen sharply
- That the tiles are sold below normal value
- Nothing more, since a grant automatically allows a duty of any size
HINT: Fayda + özgüllük + maddi zarar + nedensellik.
EX: **Doğru cevap: fayda ve özgüllük, maddi zarar ve nedensellik.**
**Diğer şıklar neden yanlış?**
• imports risen: korunma testi.
• below normal value: AD testi.
• nothing more: CVD de soruşturma ister ve birim sübvansiyonla sınırlıdır.

## Q
SRC: Not s. 10 · Sınıf alıştırması
EN: Tile imports are rising while domestic construction is shrinking. What must the authorities do in each investigation?
TR: Fayans ithalatı artarken inşaat küçülüyor. Yetkililer her soruşturmada ne yapmalı?
+ Separate injury caused by weaker construction demand from injury caused by the relevant imports
- Ignore construction demand, because only imports matter
- Treat the fall in construction demand as proof of dumping
- Automatically choose the remedy with the lowest injury threshold
HINT: Diğer nedenler ayrılır.
EX: **Doğru cevap: zayıf inşaat talebinin zararını ithalatın zararından ayırmak.**
Üç çarede de nedensellik kurulmalı; diğer nedenlerin etkisi ithalata yüklenmemeli.
**Diğer şıklar neden yanlış?**
• ignore demand: tam tersi; diğer nedenler incelenmeli.
• proof of dumping: damping fiyata bakar.
• lowest threshold: çare, tetiğe ve kanıta göre seçilir.

--- LESSON u11a | HM | Yurt içi tekel: tarife ve kota
FX: Ticaretsiz tekel :: MR = MC, P_M > P_C (miktarı kısar, fiyatı yükseltir)
FX: Serbest ticaret (küçük ülke) :: tekel P_W = MC'de üretir; tam rekabetle aynı, piyasa gücü yok
FX: Tarife :: tekel P_W + t koyar, yine fiyat = MC; kayıp −(b + d), tam rekabetle aynı
FX: Kota :: tekele korunaklı pazar; P3 > P_W + t; kota tarifeden pahalı

## CARD Stratejik ticaret politikası ve bu bölüm
• Sektör gençse ve az üretici varsa (eksik rekabet) ticaret politikasının etkileri farklı mı? Hükümet olgun ama az firmalı sektörlerde firmalarına dış piyasada üstünlük sağlayabilir mi? 1980'lerde bu sorular ==stratejik ticaret politikası (strategic trade policy)== adını aldı.
• Bölüm uç durumu kullanır: tek üretici, yurt içi ya da yabancı **tekel**.
• Yabancı tekelin özel durumu: yurt içine kendi pazarından düşük fiyatla satan ==ayrımcı yabancı tekel==, yani **damping**; ona karşı tarife ==anti-damping vergisi==. Son olarak ==bebek endüstri (infant industry)==: henüz en düşük maliyetine ulaşamamış genç sektör.
• ==Piyasa gücü (market power)==: firmanın fiyatını belirleyebilme ölçüsü. Tarifede yurt içi tekel yine çok sayıda ithalatçıyla rekabet eder: gücü sınırlı. Kotada kota dolunca pazarda tek satıcıdır: gücünü kullanır.

## CARD Ticaretsiz ve serbest ticarette yurt içi tekel
@fig hm1
• Ticaret yokken tekel MR = MC olan Q_M'de üretir, P_M koyar (A). Tam rekabette sektör arzı MC olurdu: denge B (Q_C, P_C). Tekel miktarı kısıp fiyatı yükseltir.
@fig hm2
• Serbest ticarette (küçük ülke) dünya fiyatı P_W sabit. Tekel P_W'nin üstüne çıkarsa bütün müşterilerini ithalata kaptırır: yabancı ihracat arzı X* hem talebi hem marjinal geliri (MR*) olur.
• MR* = MC olan B'de S1 üretir, tüketici D1 ister, ithalat M1 = D1 − S1. **Fiyat = MC: tam rekabetle aynı sonuç.** Serbest ticaret küçük ülkede tekelin piyasa gücünü yok eder.

## CARD Tarife ve kota tekelde eşdeğer değil
@fig hm3
• Tarifede yabancılar P_W + t istemek zorunda; tekel fiyatı P_W + t'ye çıkarabilir, daha fazlasına değil. Yine fiyat = MC olan noktada üretir: tüketici −(a + b + c + d), üretici +a, devlet +c, **net −(b + d)**: tam rekabettekiyle aynı.
@fig hm4
• Aynı ithalatı (M2) kotayla sınırlarsak: M2 birim girdikten sonra pazarda yalnız tekel kalır. Talebi D − M2, marjinal geliri MR; MR = MC olan E'de üretir ve fiyatı **P3 > P_W + t** koyar.
• Tüketici kaybı tarifedekinden büyük, tekelin kârı da büyük. **WTO'nun kotaları tarifeye çevirmeyi teşvik etmesinin bir nedeni bu.**

## CARD Japon otomobillerine "gönüllü" ihracat kısıtlaması
• Resesyon dayanıklı mal harcamasını azalttı; otomobil sektöründe işsizlik hızla arttı. 1980'de **United Automobile Workers** ve **Ford**, GATT Madde XIX ve ABD Bölüm 201 kapsamında ITC'ye koruma başvurusu yaptı.
• ITC, sektördeki zararın ana nedeninin ithalat değil **resesyon** olduğuna karar verdi; koruma önermedi. Otomobil fabrikası olan eyaletlerin temsilcileri Senato'ya ithalatı kısıtlayan bir yasa teklifi getirdi. Bunu bilen Japon hükümeti ABD'ye otomobil ihracatını "gönüllü" olarak sınırlayacağını açıkladı.
• 1988'de Japon ihracatı sınırın altına düştü: Japon firmaları ABD'de araba **monte etmeye** başlamıştı.
@fig jcars
• ABD arabalarının ortalama fiyatı 1979'da 4,200 dolardan 1981'de 6,000 dolara çıktı: iki yılda **%43** (Şekil 9-6). Artışın çok az kısmı kaliteden; kotayla korunan ABD üreticileri **piyasa gücünü kullandı**. Japon firmaları fiyat artışını kalite artışıyla birleştirdi; ABD arabalarının kalitesi Japon ithalatı kadar artmadı.
• Hem Japon hem ABD firmalarının fiyatları ciddi biçimde artırabilmesi, politikanın ABD tüketicilerine çok pahalıya mal olduğunu gösterir.

## Q
SRC: Slayt 9 · Clicker 1
EN: Under free trade for a small country, a Home monopolist:
TR: Küçük ülkede serbest ticarette yurt içi tekel nasıl davranır?
+ charges the same price as a perfectly competitive industry
- charges whatever price it wants
- retains its market power
- produces less than a perfectly competitive industry
HINT: X* yatay: tekelin talebi ve MR'ı.
EX: **Doğru cevap: tam rekabetteki fiyatı koyar.**
P_W'nin üstüne çıkarsa müşterileri ithalata gider; MR* = P_W = MC'de üretir.
**Diğer şıklar neden yanlış?**
• whatever price it wants: P_W'nin üstünde satış yapamaz.
• retains market power: ithalat rekabeti piyasa gücünü yok eder.
• produces less: fiyat = MC olduğu için tam rekabetteki kadar üretir.

## Q
SRC: Slayt 9 · Clicker 2
EN: Consider a small country with a Home monopoly that is considering the application of a tariff or an import quota that allows the same imports. Which of the following is correct?
TR: Yurt içi tekel varken aynı ithalatı veren tarife ile kota arasında hangisi doğru?
+ A quota will result in a larger loss for the country
- A tariff will result in a larger loss for the country
- The loss from the tariff and the loss from the quota are equal
- The deadweight loss from the tariff will always be greater
HINT: Korunaklı pazar.
EX: **Doğru cevap: kota daha büyük kayıp verir.**
Kota dolunca tekel tek satıcıdır; fiyatı P3 > P_W + t koyar: tüketici kaybı büyür.
**Diğer şıklar neden yanlış?**
• tariff larger: tarifede tekel yine P_W + t ile sınırlı.
• equal: bu ancak tam rekabette doğru.
• tariff DWL always greater: tersi.

## Q
SRC: Şekil 9-3
EN: When a small country with a Home monopoly imposes a tariff t, what price does the monopolist charge?
TR: Yurt içi tekel varken t tarifesi konunca tekel hangi fiyatı koyar?
+ P_W + t, and no higher, since otherwise it would lose all its customers to imports
- the monopoly price P_M, since the tariff restores its market power
- the world price P_W, since the tariff is paid by foreign firms
- a price below P_W to drive out imports
HINT: İthalat hâlâ P_W + t'den sınırsız gelebilir.
EX: **Doğru cevap: P_W + t, daha fazlası değil.**
Fiyatı yükseltirse tüketiciler P_W + t'den ithal eder. Fiyat = MC; sonuç tam rekabetteki tarifeyle aynı.
**Diğer şıklar neden yanlış?**
• monopoly price: ancak kotada piyasa gücü geri gelir.
• world price: tarife yurt içi fiyatı yükseltir.
• below P_W: zarar eder; anlamsız.

## Q
SRC: Şekil 9-4
EN: With an import quota equal to the imports under the tariff (M2), the Home monopolist faces the demand curve D − M2. What price does it charge?
TR: Kota M2 iken tekel D − M2 talebiyle karşılaşır. Hangi fiyatı koyar?
+ a price P3 higher than P_W + t, where its marginal revenue equals marginal cost
- exactly P_W + t, as with the tariff
- the world price P_W
- the competitive price P_C
HINT: Kalan talepte MR = MC.
EX: **Doğru cevap: P_W + t'den yüksek P3.**
M2 ithal edildikten sonra tekel kalan talebin tek satıcısıdır; MR = MC'de üretir, fiyatı talep eğrisinden okur.
**Diğer şıklar neden yanlış?**
• exactly P_W + t: tarifede geçerli.
• P_W: serbest ticarette geçerli.
• P_C: ticaretsiz tam rekabet fiyatı.

## Q
SRC: Şekil 9-5
EN: Under the VER on Japanese car imports, the average import price rose from 5,150 to 8,050 dollars between 1980 and 1985. How much of the 2,900-dollar increase was quota rents earned by Japanese producers?
TR: Ortalama ithal araba fiyatı 5,150'den 8,050 dolara çıktı. 2,900 dolarlık artışın ne kadarı Japon üreticilerin kota rantı?
+ 1,100 dollars
- 1,650 dollars
- 150 dollars
- 2,900 dollars
HINT: Üç parça: serbest ticaret, kalite, rant.
EX: **Doğru cevap: 1,100 dolar.**
**Adım adım:** 2,900 = 150 (serbest ticarette de olacak artış) + 1,650 (kalite artışı) + 1,100 (kota rantı).
**Diğer şıklar neden yanlış?**
• 1,650: kalite artışı (daha ağır, geniş, güçlü arabalar).
• 150: serbest ticarette de olacak artış.
• 2,900: toplam artış.

## Q
SRC: Slayt 9 · Japon otomobilleri
EN: In 1980 the United Automobile Workers and Ford applied to the ITC for protection. What did the ITC decide?
TR: 1980'de UAW ve Ford'un başvurusunda ITC ne karar verdi?
+ The recession was a more important cause of injury than imports, so it did not recommend protection
- Imports were the main cause of injury, so it imposed a quota
- It recommended a 25% tariff on Japanese cars
- It referred the case to the WTO
HINT: VER neden "gönüllü" yoldan geldi?
EX: **Doğru cevap: zararın ana nedeni resesyondu; koruma önermedi.**
Sonra Kongre'de yasa teklifi çıkınca Japon hükümeti "gönüllü" kısıtlamayı açıkladı.
**Diğer şıklar neden yanlış?**
• imposed a quota: ITC koruma önermedi; sınırı Japonya "gönüllü" koydu.
• 25% tariff: 25% kamyon tarifesi başka bir durum (1962 "tavuk savaşı").
• WTO: 1980'de WTO yoktu (1995).

--- LESSON u11b | FM | Yabancı tekel ve stratejik ticaret politikası
FX: Yabancı tekele tarife :: yurt içi fiyat t'den az artar, tekelin vergi sonrası fiyatı düşer
FX: Ev ülkesi :: tüketici −(c + d), devlet +(c + e); net e − d
FX: Küçük tarifede e > d :: ev ülkesi kazanır (stratejik ticaret politikası)
FX: Japon kamyonlarına %25 :: 1962 "tavuk savaşı" misillemesi, hâlâ yürürlükte

## CARD Yabancı tekele tarife
@fig fmono
| Değişim | Alan |
| Yurt içi tüketici artığı | −(c + d) |
| Yurt içi devlet geliri | +(c + e) |
| **Yurt içi net** | **+(e − d)** |
• Serbest ticarette yabancı tekel MR = MC* olan X1'i ihraç eder, P1 koyar. Tarife marjinal maliyetini **MC* + t**'ye çıkarır: ihracat X2'ye düşer, yurt içi fiyat P2'ye çıkar.
• Tekelin vergi sonrası aldığı fiyat **P3 = P2 − t düşer**: tarifenin bir kısmını o üstlenir. e alanı ev ülkesinin ==dış ticaret hadleri kazancı==; sonuç Bölüm 8'deki büyük ülke durumuna benzer.
• Küçük tarifelerde e > d: ev ülkesi kazanır. Bu, ev ülkesine yabancı firma pahasına kazanç sağlayan **stratejik ticaret politikasının** ilk örneği.

## CARD Japon kamyonlarına %25 tarife
• ABD 1980'lerin başında ithal Japon kompakt kamyonlarına **%25** tarife koydu (bugün hâlâ yürürlükte). Yabancı ihracatçılar tüketici fiyatının çok artmasını önlemek için vergi sonrası fiyatlarını düşürürse ABD hadler kazancı (e) elde eder.
• Yan etki: tarife yüzünden kompakt kamyonların fiyatı yüksek olduğu için ABD otomobil sektörü **kamyon satışına odaklandı**. Benzin ucuzken işe yarar; benzin pahalanınca tüketici yakıt tasarruflu araba ister, ABD sektörü buna odaklanmadığı için ithalat artar ve yurt içi satışlar düşer: 1979 ve 2008'de olduğu gibi.
:::ornek Haber: "The Chickens Have Come Home to Roost"
1962'de Avrupa Ortak Pazarı ABD tavuk üreticilerine kapıyı kapattı. ABD misilleme tarifeleri koydu; bunlar arasında ABD'de çok satan Alman **Volkswagen Combi-Bus**'ı hedefleyen %25 kamyon tarifesi vardı. GATT kuralları misillemenin ayrımcılık yapmadan uygulanmasını istediği için tarife **bütün ülkelerden** gelen kamyon türü araçlara uygulandı ve hiç kaldırılmadı. Sonuçta ABD'nin üç büyük otomobil şirketi kamyonda uzmanlaştı; otomobil ve hibrit pazarında rekabet gücünü kaybetti.
:::

## GEN fmonoTariff

## Q
SRC: Slayt 9 · Clicker 3
EN: When a small import tariff is applied on a Foreign monopoly, Home will:
TR: Yabancı tekele küçük bir tarife konunca ev ülkesi ne yaşar?
+ obtain a terms-of-trade gain
- obtain a terms-of-trade loss
- see prices rise by the full amount of the tariff
- see no benefit from using the tariff as a strategic trade policy
HINT: Tekelin vergi sonrası fiyatı düşer.
EX: **Doğru cevap: dış ticaret hadleri kazancı.**
Tekel net-of-tariff fiyatını P3'e indirir: e alanı.
**Diğer şıklar neden yanlış?**
• terms-of-trade loss: tersi.
• full amount: yurt içi fiyat t'den az artar.
• no benefit: küçük tarifede e > d, kazanç var.

## Q
SRC: Şekil 9-7
EN: With a tariff on a Foreign monopoly, the net change in Home welfare is:
TR: Yabancı tekele tarifede yurt içi net refah değişimi nedir?
+ e − d
- −(b + d)
- c + e
- −(c + d)
HINT: Gelir (c + e) − tüketici kaybı (c + d).
EX: **Doğru cevap: e − d.**
**Adım adım:** −(c + d) + (c + e) = e − d.
**Diğer şıklar neden yanlış?**
• −(b + d): küçük ülkede tam rekabet ya da yurt içi tekelde tarife.
• c + e: yalnızca devlet geliri.
• −(c + d): yalnızca tüketici kaybı.

## Q
SRC: Slayt 9 · Japon kamyonları
EN: Why do some economists think that the 25% U.S. tariff on imported compact trucks had an undesirable side effect?
TR: Bazı iktisatçılar %25 kamyon tarifesinin hangi istenmeyen yan etkisini vurguluyor?
+ It encouraged U.S. automakers to focus on trucks, leaving them unprepared when high gasoline prices raised demand for fuel-efficient cars
- It caused a large terms-of-trade loss for the United States
- It forced Japanese firms to stop selling cars in the United States
- It lowered the price of trucks in the United States
HINT: Benzin pahalanınca ne oldu?
EX: **Doğru cevap: ABD üreticilerini kamyona yöneltti; benzin pahalanınca yakıt tasarruflu arabalarda hazırlıksız kaldılar.**
1979 ve 2008'de ithalat arttı, yurt içi satışlar düştü.
**Diğer şıklar neden yanlış?**
• terms-of-trade loss: yabancı tekele tarife hadler KAZANCI verebilir.
• stop selling cars: tarife kamyonlara; Japon arabaları satılmaya devam etti.
• lowered prices: tarife kamyon fiyatını yükseltti.

## Q
SRC: Haber · Tavuk savaşı
EN: The 25% U.S. tariff on trucks originated in 1962 as retaliation for what, and why did it apply to trucks from all countries?
TR: %25 kamyon tarifesi 1962'de neye misilleme olarak doğdu, neden bütün ülkelere uygulandı?
+ Europe's denial of access to U.S. chicken producers; GATT rules required retaliation to be nondiscriminatory
- Japan's dumping of trucks; antidumping duties apply to all countries
- Mexico's tariffs under NAFTA; regional agreements require common tariffs
- China's export subsidies; countervailing duties apply to all countries
HINT: "The Chickens Have Come Home to Roost".
EX: **Doğru cevap: Avrupa'nın ABD tavuğuna pazarı kapatması; GATT misillemenin ayrımcılık yapmamasını istiyordu.**
Hedef Volkswagen Combi-Bus'tı ama tarife bütün kamyon türü ithalata uygulandı ve hiç kaldırılmadı.
**Diğer şıklar neden yanlış?**
• Japan's dumping: tarife damping nedeniyle değil, tavuk misillemesiyle doğdu.
• NAFTA: 1962'de NAFTA yoktu (1994).
• China's subsidies: tarihsel olarak alakasız.

--- LESSON u11c | DMP | Damping ve anti-damping
FX: Ayrımcı tekel :: MR* (yerel) = MR (ihracat) = MC*
FX: Damping :: ihraç fiyatı < yerel fiyat ya da < ortalama maliyet; fiyat > MC ise kârlı
FX: Anti-damping vergisi :: yerel fiyat (ya da AC) − ihraç fiyatı; Commerce %90 olumlu, ITC "maddi zarar"
FX: Telafi edici vergi :: yabancı hükümetin ihracat sübvansiyonuna karşı

## CARD Ayrımcı tekel ve damping
• Firma iç ve dış pazarda farklı fiyat koyabiliyorsa: ==fiyat ayrımcılığı (price discrimination)==; bu piyasa yapısına ==ayrımcı tekel (discriminating monopoly)== denir.
• Kâr en çoklama koşulu: $$MR^* = MR = MC^*$$ Yerel marjinal gelir = ihracattaki marjinal gelir = marjinal maliyet.
@fig dump
• Toplam üretim Q1 (MC* = MR), yerel satış Q2 (MR* = MR), ihracat Q1 − Q2. Yerel fiyat P* > ihraç fiyatı P: firma ==damping (dumping)== yapıyor.

## CARD Sayısal örnek: maliyetin altında satmak neden kârlı?
:::ornek Slayttaki örnek
Sabit maliyet 100, marjinal maliyet 10 dolar. Yerel fiyat 25, yerel satış 10; ihraç fiyatı 15, ihracat 10.
• Yalnız yerel pazar: kâr = 25 × 10 − 10 × 10 − 100 = **50**. Ortalama maliyet = 200 ÷ 10 = **20**.
• İhraç fiyatı 15 ortalama maliyetin (20) altında: damping. Yine de 10 birim daha ihraç edince kâr = (25 × 10 + 15 × 10) − 10 × 20 − 100 = **100**.
• Neden? Ek birimlerin fiyatı (15) **marjinal maliyetin (10)** üstünde: her birim 5 kâr bırakır. Sabit maliyet zaten ödenmiş.
:::
:::ipucu Kural
Damping, ihraç fiyatı marjinal maliyetin üstünde olduğu sürece kârlıdır; ortalama maliyetin altında olması önemli değil.
:::

## CARD Anti-damping vergileri
• WTO kurallarına göre ithalatçı ülke, yabancı firma damping yaptığında ==anti-damping vergisi (antidumping duty)== koyabilir.
• Damping ölçütü: ihraç fiyatı, ihracatçının kendi pazarındaki fiyatın altında. Yerel fiyat yoksa üçüncü bir pazardaki fiyatla ya da ihracatçının ortalama üretim maliyetiyle karşılaştırılır.
• ABD süreci: firma önce **Ticaret Bakanlığı**'na başvurur; bakanlık ithalatın "adil değerin altında" (yerel fiyatın ya da ortalama maliyetin altında) satılıp satılmadığına karar verir: kararların **%90**'ı olumlu. Sonra **ITC** ithalatın yurt içi sektöre ==maddi zarar (material injury)== verip vermediğine karar verir. Başkanın ayrıca onayı gerekmez.
@fig adthreat
• **Vergi tehdidi bile kayıp verir:** damping suçlaması yabancı firmaların vergi uygulanmadan fiyat artırmasına yol açabilir. Yurt içi tüketici −(a + b + c + d), üretici +a; gelir yok: net kayıp **(b + c + d)**. Yabancı firma vergiyi etkileyebildiği için fiyat artışı ithalatçının hadler kaybıdır.
• Stratejik ticaret politikası mı? Çoğu zaman **hayır**: ABD'de anti-damping hükümleri aşırı kullanılır; Bölüm 201, 232 ya da 301 tarifelerinden çok daha büyük tüketici maliyeti ve refah kaybı yaratır. Aşırı kullanım öteki ülkelerin de damping suçlamasıyla karşılık vermesini davet eder.

## CARD Çin güneş panelleri: anti-damping ve telafi edici vergi
• 2011'de yedi ABD şirketi Çinli üreticilerin maliyetin altında ihracat yaptığını ve devletten büyük ihracat sübvansiyonu aldığını iddia etti. ITC 2011'de ön "maddi zarar" buldu: Çin'den ithalat 2009–2011'de 640 milyon dolardan 3 milyar doların üstüne, dört katına çıktı; birkaç ABD üreticisi iflas etti.
• Ticaret Bakanlığı 2012'de, piyasa ekonomisi olmayan ülkede dampingi ölçmek zor olduğu için maliyetleri **Tayland** verisiyle tahmin etti: Çinli ihracatçılar maliyetin **%32 ve %18** altında satıyordu.
• Kasım 2012'den beri ABD anti-damping vergisi uyguluyor (2018'de yenilendi); AB Aralık 2013'te uyguladı, 2018'de sona erdi.
• Ayrıca ==telafi edici vergi (countervailing duty)== kondu: yabancı hükümet ihracatçılarını daha ucuz satsınlar diye sübvanse ettiğinde uygulanır.
• Çin üretimin bir kısmını **Tayvan**'a taşıdı; 2014'te vergiler Tayvan'ı da kapsadı. Çin üretimi **Malezya** başta olmak üzere Singapur, Almanya ve Güney Kore'ye kaydırdı; Çin'e yönelik vergiler etkisizleşti, ithalat hızla arttı ve ABD fiyatları düştü.
• 2017'de iki şirket bütün ülkelere uygulanacak korunma (Bölüm 201) tarifesi istedi; Başkan Trump 2018'de onayladı, ama başvuran iki şirket ondan önce iflas etmişti.

## GEN dumpProfit

## Q
SRC: Slayt 9 · Clicker 4
EN: Dumping is:
TR: Damping nedir?
+ all of the following: selling abroad at less than the local price, selling abroad below average cost, and it is against WTO rules
- selling a product abroad at a higher price than at home
- an export subsidy paid by the government
- a tariff imposed on imports from a Foreign monopoly
HINT: Clicker 4: "all of the above".
EX: **Doğru cevap: hepsi.**
Yurt dışına yerel fiyatın altında ya da ortalama maliyetin altında satmak; WTO kurallarına aykırı sayılır ve anti-damping vergisine yol açabilir.
**Diğer şıklar neden yanlış?**
• higher price abroad: tersi.
• export subsidy: devletin sübvansiyonu ayrı bir uygulama; ona karşı telafi edici vergi konur.
• tariff: anti-damping vergisi dampinge karşı önlemdir, dampingin kendisi değil.

## Q
SRC: Slayt 9 · Sayısal örnek
EN: A Foreign firm has fixed costs of 100 dollars and marginal costs of 10 dollars. It sells 10 units locally at 25 dollars. If it also exports 10 units at 15 dollars, what happens to its profit?
TR: Sabit maliyet 100, MC 10; yerelde 10 birim 25 dolardan. 10 birim de 15 dolardan ihraç ederse kâr ne olur?
+ It rises from 50 to 100 dollars
- It falls from 50 to 0 dollars, since 15 is below the average cost of 20
- It stays at 50 dollars
- It rises from 50 to 200 dollars
HINT: Ek birimlerin fiyatı MC'nin üstünde mi?
EX: **Doğru cevap: 50'den 100'e çıkar.**
**Adım adım:** yalnız yerel: 250 − 100 − 100 = 50. İhracatla: (250 + 150) − 10 × 20 − 100 = 100. Her ek birim 15 − 10 = 5 kâr bırakır.
**Diğer şıklar neden yanlış?**
• falls to 0: ortalama maliyetle karşılaştırmak yanlış; sabit maliyet zaten ödenmiş.
• stays at 50: ihracat 10 × 5 = 50 ek kâr getirir.
• 200: değişken maliyet düşülmemiş.

## Q
SRC: Şekil 9-8
EN: For a Foreign discriminating monopoly, profits are maximized when:
TR: Ayrımcı yabancı tekelde kâr hangi koşulda en çok?
+ the marginal revenue in the local market equals the marginal revenue in the export market, which equals marginal cost
- the local price equals the export price
- marginal cost equals the local price
- average cost equals the export price
HINT: Üç terim eşit.
EX: **Doğru cevap: MR* = MR = MC*.**
Bir birimi yerelden ihracata kaydırmak kârı değiştirmiyorsa iki pazardaki marjinal gelir eşittir; o da marjinal maliyete eşit olmalı.
**Diğer şıklar neden yanlış?**
• local price = export price: ayrımcılık yok demek; damping olmazdı.
• MC = local price: tam rekabet koşulu; yerelde tekel MR* = MC ister.
• AC = export price: kâr koşulu değil; ihraç fiyatı AC'nin altında olabilir.

## Q
SRC: Slayt 9 · Anti-damping süreci
EN: In the United States, which institution rules on whether imports are sold at "less than fair value," and which rules on "material injury"?
TR: ABD'de "adil değerin altında" ve "maddi zarar" kararlarını kim verir?
+ The Department of Commerce rules on less than fair value; the International Trade Commission rules on material injury
- The ITC rules on both
- The President rules on both
- The WTO rules on less than fair value; Congress rules on material injury
HINT: İki aşama.
EX: **Doğru cevap: adil değer Ticaret Bakanlığı, maddi zarar ITC.**
Ticaret Bakanlığı kararlarının %90'ı olumlu; başkanın onayı gerekmez.
**Diğer şıklar neden yanlış?**
• ITC both: adil değer kararını Ticaret Bakanlığı verir.
• President: anti-damping vergisi başkan onayı gerektirmez.
• WTO and Congress: süreç ulusal kurumlarda yürür.

## Q
SRC: Slayt 9 · Güneş panelleri
EN: In the case of U.S. duties on solar panels from China, what tariff is applied when a foreign government subsidizes its exporting firms?
TR: Yabancı hükümet ihracatçısını sübvanse ediyorsa hangi vergi uygulanır?
+ a countervailing duty
- an antidumping duty
- a safeguard tariff under Section 201
- an optimal tariff
HINT: Sübvansiyona karşı.
EX: **Doğru cevap: telafi edici vergi (countervailing duty).**
Güneş panellerinde hem anti-damping hem telafi edici vergi uygulandı.
**Diğer şıklar neden yanlış?**
• antidumping duty: ihraç fiyatı yerel fiyatın ya da maliyetin altında olduğunda.
• Section 201: ithalat artışına karşı korunma; 2018'de bütün ülkelere uygulandı.
• optimal tariff: büyük ülke kavramı; sübvansiyona karşı araç değil.

## Q
SRC: Slayt 9 · Güneş panelleri
EN: After the United States applied antidumping duties to solar panels from China and then Taiwan, what happened?
TR: ABD Çin'e, sonra Tayvan'a anti-damping vergisi koyunca ne oldu?
+ China relocated production mainly to Malaysia and other countries, so the duties became ineffective and U.S. prices fell
- Imports of solar panels into the United States stopped completely
- U.S. solar panel producers became the world's largest exporters
- The WTO ordered the United States to remove all duties
HINT: Üretim yer değiştirdi.
EX: **Doğru cevap: Çin üretimi Malezya ve başka ülkelere taşıdı; vergiler etkisizleşti, ABD fiyatları düştü.**
**Diğer şıklar neden yanlış?**
• imports stopped: ithalat hızla arttı.
• largest exporters: başvuran şirketlerin ikisi iflas etti.
• WTO ordered: slaytta böyle bir karar yok.

## Q
SRC: Şekil 9-9
EN: A charge of dumping leads Foreign firms to raise their prices even though no antidumping duty is applied. What is the net loss for Home?
TR: Damping suçlaması yabancı firmaları vergisiz fiyat artırmaya itiyor. Ev ülkesinin net kaybı nedir?
+ b + c + d, since there is no tariff revenue
- b + d, as with a tariff
- e − d, a terms-of-trade gain
- zero, since no duty is applied
HINT: Vergi yok, gelir yok.
EX: **Doğru cevap: b + c + d.**
Tüketici −(a + b + c + d), üretici +a; c alanı vergi geliri olmadığı için yabancı firmalara gider.
**Diğer şıklar neden yanlış?**
• b + d: gelir olsaydı (c yurt içinde kalsaydı).
• e − d: fiyat düşseydi hadler kazancı olurdu; burada yabancı fiyat ARTIYOR.
• zero: fiyat artışı tüketiciye kayıp.

--- LESSON u11d | INF | Bebek endüstri korumacılığı
FX: Bebek endüstri :: bugün dünya fiyatında rekabet edemeyen genç sektör; öğrenmeyle maliyet düşer
FX: İki gerekçe :: firmanın kendi öğrenmesi; firmalar arası bilgi taşması (dışsallık): piyasa başarısızlığı
FX: Başarı koşulu :: geçici korumanın maliyeti (b + d) < gelecekteki üretici artığı (e)
FX: DWL / ithalat = ½ · (t / P_W) · %ΔM :: Harley 1983: ½ × 0.45 × 0.17 = %3.8

## CARD Ne zaman haklı?
İki durumda ithalat koruması **potansiyel olarak** haklı:
• Bugünkü tarife yurt içi üretimi artırır, firma üretim tekniklerini **öğrenip** gelecekte maliyetini düşürür.
• Tarife bir dönemde üretimi artırır ve sektördeki **başka firmaların** (hatta başka sektörlerin) gelecekteki maliyetini düşürür: firmalar birbirinin başarısından öğrenir. Bu bir ==dışsallık (externality)==; yarı iletkenlerde firmaların başarılı yenilikleri taklit etmesi ==bilgi taşması (knowledge spillover)== örneği.
• İki durumda da gerekçe bir ==piyasa başarısızlığı (market failure)== varlığına dayanır.
@fig infant
:::ipucu Başarı ölçütü
Bebek endüstri koruması başarılıysa: geçici korumanın maliyeti (b + d), korunmasız devam eden sektörün gelecekteki kazancından (e) küçüktür ve koruma bir gün kaldırılabilir.
:::

## CARD Brezilya'da bilgisayar: başarısız örnek
• Brezilya kişisel bilgisayar ithalatını yasakladı. **Şekil 9-11 (1982–92):** iki ülkede de bilgisayar gücünün fiyatı teknolojiyle hızla düştü, ama ABD fiyatı daha hızlı düştü. Aradaki fark teknoloji açığı; açık hiç kapanmadı: Brezilya korumasız rekabetçi fiyata hiç ulaşamadı. **Bu tek başına korumanın başarısız olduğunu gösterir.**
@fig brazil
| Yıl | Satış (milyon dolar) | Brezilya/ABD fiyatı | Üretici artığı kazancı | Tüketici artığı kaybı | Net kayıp | GSYH'ye oranı |
| 1984 | 126 | %189 | 29 | 80 | 51 | %0.02 |
| 1985 | 384 | %159 | 70 | 179 | 109 | %0.04 |
| 1986 | 746 | %143 | 113 | 277 | 164 | %0.06 |
| 1987 | 644 | %119 | 50 | 112 | 62 | %0.02 |
| 1988 | 279 | %127 | 29 | 68 | 39 | %0.01 |
Tablo 9-1. Ayrıca yüksek fiyatlar üretimde bilgisayar kullanan Brezilya sanayilerine ve bireysel kullanıcılara maliyet yükledi; politikadan memnuniyetsizlik büyüdü.

## CARD Harley-Davidson: ağır motosiklet tarifesi
1983'te yoğun ithalat rekabeti altındaki Harley-Davidson ITC'ye Bölüm 201 korumasıyla başvurdu.
$$\frac{DWL}{P^W\cdot M} = \frac{1}{2}\cdot\frac{t}{P^W}\cdot\%\Delta M = \frac{1}{2}(0.45 \cdot 0.17) = 0.038$$
| Yıl | İthalat (milyon dolar) | Adet | İthalat düşüşü (1982'ye göre) | Tarife | Net kayıp / satış | DWL (milyon dolar) |
| 1982 | 452 | 164,000 | | | | |
| 1983 | 410 | 139,000 | %17 | %45 | %3.8 | 16.3 |
| 1984 | 179 | 80,000 | %69 | %35 | %12.1 | 38.4 |
| 1985 | 191 | 72,000 | %78 | %20 | %7.8 | 25.2 |
| 1986 | 152 | 43,000 | %116 | %15 | %8.7 | 26.4 |
| Ocak–Mart 1987 | 59 | 14,000 | %98 | %15 | %7.3 | 6.3 |
| Toplam 1983–87 | | | | | | 112.5 |
Tablo 9-2. **Gelecekteki üretici artığı:** tarife kalktığı dönemde firmanın borsa değerine bakılırsa korumanın Harley-Davidson'a gelecekteki kazancı **131 milyon** dolar: tarifenin ölü ağırlık kaybından (112.5) büyük.

## CARD Çin'de otomobil sanayii
• 2009'da Çin ABD'yi geçip dünyanın en büyük otomobil pazarı oldu. Yabancı firmalar, yerli üreticiler ve ithalat arasındaki sert rekabet yeni modeller ve düşen fiyatlar getirdi.
• 1980'lerin başından beri yabancı firmalarla Çinli ortaklar arasında ortak girişimlere izin verildi; düzenlemeler ve yüksek tarifeler bazı ortak girişimlerin başarısına yardım etti.
• **Tüketiciye maliyet:** yurt içi firma tekelse kota fiyatı çok yükseltir. Volkswagen'in Şanghay'daki ortak girişimi yerel tekeldi: Şanghay pazarında fiyatlar 1995–2001'de ortalama **%42** yüksekti.
@fig chinamk
• GM, Ford, Hyundai, Tesla gibi yabancı firmaların girişi Shanghai Volkswagen'in yerel tekelini aşındırdı.
• **Bebek endüstri koruması sayılır mı?** Bunun için korumanın gelecekte maliyetleri koruma gereksiz olacak kadar düşürmesi gerekir. Çin otomobile hâlâ %15 tarife uyguluyor: başarılı örnek demek için erken.

## GEN dwlRatio2

## Q
SRC: Slayt 9 · Clicker 5
EN: Infant industry protection may be justified if:
TR: Bebek endüstri koruması ne zaman haklı olabilir?
+ it leads to an increase in Home output that helps the firm learn better production techniques and lower costs in the future
- the industry has political influence
- it allows an uncompetitive industry to remain in business and protect jobs permanently
- the industry is involved in national defense
HINT: Öğrenme ve gelecekte düşen maliyet.
EX: **Doğru cevap: üretim artışı öğrenmeyi sağlayıp gelecekte maliyeti düşürürse.**
**Diğer şıklar neden yanlış?**
• political influence: siyasi gerekçe, iktisadi değil.
• permanently: koruma geçici olmalı; kalıcı korumaya ihtiyaç duyan sektör başarısız örnektir.
• national defense: ayrı bir (güvenlik) gerekçe; bebek endüstri argümanı değil.

## Q
SRC: Slayt 9 · Bebek endüstri
EN: The infant industry argument for tariffs or quotas depends on:
TR: Bebek endüstri argümanı neye dayanır?
+ the existence of some form of market failure, such as learning or knowledge spillovers between firms
- the country being large enough to affect world prices
- the industry already producing at its lowest possible cost
- a permanent tariff that is never removed
HINT: Dışsallık.
EX: **Doğru cevap: öğrenme ya da firmalar arası bilgi taşması gibi bir piyasa başarısızlığı.**
**Diğer şıklar neden yanlış?**
• large country: optimal tarife argümanı; bebek endüstriyle ilgisi yok.
• lowest cost: sektör henüz en düşük maliyetine ulaşmamış olduğu için "bebek".
• permanent tariff: koruma geçici olmalı.

## Q
SRC: Şekil 9-11 · Brezilya
EN: Why is Brazil's protection of its personal computer industry considered unsuccessful?
TR: Brezilya'nın bilgisayar koruması neden başarısız sayılır?
+ The price gap with the United States persisted, so Brazil never produced computers at competitive prices without protection
- Brazilian computer prices fell faster than U.S. prices
- The policy produced net gains every year
- Brazil became the world's largest computer exporter
HINT: Fiyat oranı 1988'de hâlâ %127.
EX: **Doğru cevap: ABD ile fiyat farkı sürdü; Brezilya korumasız rekabetçi fiyata hiç ulaşamadı.**
**Diğer şıklar neden yanlış?**
• fell faster: ABD fiyatı daha hızlı düştü.
• net gains: Tablo 9-1'de her yıl net kayıp (1986'da 164 milyon dolar).
• largest exporter: rekabet edemedi.

## Q
SRC: Tablo 9-1
EN: In 1986, the Brazilian computer industry had a producer surplus gain of 113 million dollars and a consumer surplus loss of 277 million dollars. What was the net loss?
TR: 1986'da üretici artığı kazancı 113, tüketici artığı kaybı 277 milyon dolar. Net kayıp kaçtır?
+ 164 million dollars
- 390 million dollars
- 113 million dollars
- 277 million dollars
HINT: Kayıp − kazanç.
EX: **Doğru cevap: 164 milyon dolar.**
**Adım adım:** 277 − 113 = 164 (GSYH'nin %0.06'sı).
**Diğer şıklar neden yanlış?**
• 390: kazanç ve kayıp toplanmış.
• 113: yalnız üretici kazancı.
• 277: yalnız tüketici kaybı.

## Q
SRC: Slayt 9 · Harley-Davidson
EN: In 1983 the tariff on heavyweight motorcycles was 45% and imports fell by 17%. Using DWL/(P^W · M) = ½ · (t/P^W) · %ΔM, what was the deadweight loss relative to import value?
TR: 1983'te tarife %45, ithalat düşüşü %17. Ölü ağırlık kaybının ithalat değerine oranı kaçtır?
+ 3.8%
- 7.7%
- 22.5%
- 31%
HINT: ½ × 0.45 × 0.17.
EX: **Doğru cevap: %3.8.**
**Adım adım:** ½ × 0.45 × 0.17 = 0.03825.
**Diğer şıklar neden yanlış?**
• 7.7%: ½ unutulmuş.
• 22.5%: ½ × 0.45; ithalat düşüşü unutulmuş.
• 31%: 0.45 − 0.17 gibi anlamsız bir işlem.

## Q
SRC: Tablo 9-2
EN: Was tariff protection for Harley-Davidson justified as infant industry protection, according to the evidence in the chapter?
TR: Harley-Davidson koruması bebek endüstri koruması olarak haklı mıydı?
+ Yes: the future gain in producer surplus (131 million dollars) exceeded the total deadweight loss of the tariff (112.5 million dollars)
- No: the deadweight loss exceeded any future gain
- No: imports never fell after the tariff
- Yes: the tariff created no deadweight loss
HINT: 131 ile 112.5'i karşılaştır.
EX: **Doğru cevap: evet; gelecekteki üretici artığı kazancı (131) toplam ölü ağırlık kaybından (112.5) büyük.**
Kazanç, tarifenin kalktığı dönemde firmanın borsa değerinden tahmin edildi.
**Diğer şıklar neden yanlış?**
• DWL exceeded: 112.5 < 131.
• imports never fell: ithalat 164,000 adetten 1986'da 43,000'e düştü.
• no deadweight loss: 1983–87 toplam 112.5 milyon dolar.

## Q
SRC: Şekil 9-12 · Çin
EN: Why did Shanghai Volkswagen charge the highest markup among automobile producers in China in 1995–2001?
TR: Shanghai Volkswagen neden Çin'de en yüksek marjı koydu?
+ It had a local monopoly in Shanghai, and quotas give a Home monopoly the power to raise prices
- Its marginal costs were the lowest in China
- The Chinese government required it to charge high prices
- It exported most of its output
HINT: Kota + yerel tekel.
EX: **Doğru cevap: Şanghay'da yerel tekeldi; kota yurt içi tekele fiyat artırma gücü verir.**
Şanghay pazarında fiyatlar ortalama %42 yüksekti.
**Diğer şıklar neden yanlış?**
• lowest marginal costs: marj fiyatın MC'nin üstündeki payı; yüksek marj piyasa gücünden.
• government required: slaytta böyle bir şey yok.
• exported: yerel pazarda satıyordu.
`);
