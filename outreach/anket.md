# Gelen öğrenci anketi (EN) ve analiz şablonu

**Amaç:** Türkiye'ye gelen değişim öğrencilerinde (1) para ve bütçe sorunlarının gerçekten olup olmadığını, (2) hangi masrafların sürpriz olduğunu, (3) Budventure'ın özelliklerinden hangisinin işe yarayacağını ve (4) bir hafta harcama kaydı tutmaya gönüllü kim olduğunu ölçmek. Eski sunumdaki 25 kişilik anket yurt dışına giden Türk öğrencilerle yapılmıştı; bu anket onun yerine geçer.

**Nasıl kullanılır**
- Google Forms'a soru soru kopyala. Soru tipleri parantez içinde.
- Dağıtım: ESN şubeleri, Özyeğin International Office, Erasmus WhatsApp grupları. Hedef: en az 40 yanıt; iki şehirden en az 10'ar yanıt.
- **Kişisel veri:** Anket anonim. Son soru isteğe bağlı bir e-posta alanı, yalnızca pilot için. E-postalar ayrı tutulur, analize ve repoya girmez. Formun başına gizlilik metnini koy (aşağıda).
- Süre: 3–4 dakika. Zorunlu sorular yalnızca 1, 2, 3 ve 6.

---

## Form metni

**Title:** Money in Türkiye: a 3-minute survey for exchange students

**Description:**
We are students building Budventure, a free budgeting app for Erasmus and exchange students in Türkiye. Your answers help us understand what is hard about money here. The survey is anonymous and takes about 3 minutes. If you leave an email at the end, we will only use it to invite you to test the app, and we will delete it afterwards.

### Section 1: Your stay
1. **Which city are you studying in?** (Multiple choice, required) İstanbul / Ankara / İzmir / Eskişehir / Antalya / Other
2. **How long is your stay in Türkiye?** (Multiple choice, required) Up to 3 months / 4–5 months (one semester) / 6–12 months / More than 12 months
3. **Where does most of your money come from?** (Checkboxes, required) Erasmus+ grant / Other scholarship / Savings / Family / Job in Türkiye / Other
4. **Roughly how much do you have per month, in euros?** (Multiple choice) Under €400 / €400–599 / €600–799 / €800–999 / €1,000 or more / Prefer not to say

### Section 2: Money and surprises
5. **Before you arrived, how did you estimate your costs?** (Checkboxes) University information / ESN or other students / Blogs or videos / Cost-of-living websites / I did not really estimate / Other
6. **Since arriving, how often do you worry about running out of money before the end of your stay?** (Linear scale 1–5, required) 1 = never, 5 = very often
7. **Which costs surprised you?** (Checkboxes) Rent or deposit / Residence permit or insurance / Phone (IMEI registration or SIM) / Transport before getting a student card / Food and groceries / Going out and travel / Exchange rate or bank fees / Prices rising during my stay / None
8. **How do you get Turkish lira?** (Checkboxes) Home bank card at ATMs / Paying by card in shops / Exchange offices / Turkish bank account / Transfer app / Other
9. **How do you track your spending today?** (Multiple choice) An app (which one?) / A spreadsheet / Notes or in my head / I check my bank app / I don't track it

### Section 3: What would help
10. **Which would help you most?** (Rank top 3, or checkboxes limited to 3) A daily amount I can safely spend / Monthly plan in lira from my euro funding / Reminders for paperwork (residence permit, IMEI deadline) / City cost guide / Tracking spending in lira and euros / Student discounts and cheap places nearby / Splitting costs with friends
11. **How likely are you to use a free budgeting app made for exchange students in Türkiye?** (Linear scale 1–5) 1 = very unlikely, 5 = very likely
12. **Would you test Budventure for one week and log your spending?** (Multiple choice) Yes / Maybe / No. If yes or maybe: **Email (optional, only to invite you to the test)** (Short answer)

**Thank-you message:** Thank you! If you want to try it now: qualifilab.com/projeler/budventure

---

## Analiz şablonu

Yanıtları Google Sheets'e aktar; e-posta sütununu ayrı bir dosyaya taşı ve analiz dosyasından sil.

### Temel tablo
| Gösterge | Nasıl hesaplanır | Sonuç | Not |
|---|---|---|---|
| Yanıt sayısı (şehir bazında) | S1 dağılımı | | Şehir başına en az 10 hedef |
| Endişe oranı | S6'da 4 ya da 5 verenlerin yüzdesi | | Problem gerçek mi? |
| En sık sürpriz masraf | S7, ilk 3 seçenek ve yüzdeleri | | SOURCES.md tahminlerini kontrol et |
| IMEI farkındalığı | S7'de "Phone (IMEI or SIM)" seçenlerin yüzdesi, kalış süresine göre (S2) | | 4+ ay kalanlarda bak |
| Harcama takip eden oranı | S9'da "I don't track" dışındakiler | | |
| En çok istenen özellik | S10, her seçeneğin ilk 3'e girme yüzdesi | | Ürün önceliği |
| Kullanım niyeti | S11'de 4–5 verenlerin yüzdesi | | Eski anket: %84 (farklı kitle) |
| Pilot havuzu | S12 "Yes" + "Maybe" sayısı | | Hedef: 10 kişi bir hafta |

### Kesişimler (en az 30 yanıt olunca)
- Aylık bütçe (S4) × endişe (S6): Düşük bütçeli öğrenciler daha mı endişeli?
- Kalış süresi (S2) × IMEI sürprizi (S7): 120 günden uzun kalanlar IMEI'yi biliyor mu?
- Şehir (S1) × sürpriz masraflar (S7): Şehre göre fark var mı?

### Karar kuralları (önceden yaz, sonra bak)
- Endişe oranı %40'ın altındaysa: "Para endişesi" mesajı zayıf, "geliş evrakı ve planlama" mesajı öne çıkar.
- S10'da "daily amount" ilk 3'te değilse: ana ekranın odağı yeniden düşünülür.
- S12'de 10'dan az "Yes" varsa: pilot için ESN ile birebir davet yapılır.

### Raporlama
Sonuçları kişisel veri olmadan `outreach/anket-sonuclari.md` dosyasına yaz (yalnızca yüzdeler ve sayılar). Sunumun 9. slaytını bu verilerle güncelle.
