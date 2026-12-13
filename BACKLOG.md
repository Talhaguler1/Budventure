# Budventure backlog

## Şimdi
- [ ] [SEN] Elindeki ek materyalleri gönder (tasarım, sunum, notlar, kullanıcı geri bildirimi). Repo zaten `projeler/budventure` klasöründe.
- [ ] [SEN] Sitemap taslağını (ROADMAP.md sonunda) gözden geçir: eklenecek ve çıkarılacak sayfaları söyle.
- [x] [CLAUDE-L] MVP'yi Türkiye'ye uyarla: TRY + kur, 5 şehir maliyet tablosu (kaynaklı), IMEI/ikamet/sigorta kalemleri. Testler güncellenecek.
- [x] [CLAUDE-M] Türkiye ile anlaşmalı Avrupa üniversitelerinin uluslararası ofis listesini çıkarma yöntemi ve ESN Türkiye şube listesi. İlk 50 hedef.
- [x] [CLAUDE-M] Uluslararası ofis e-posta şablonları (EN): ilk mail, takip, ESN versiyonu.

- [ ] [SEN] Özyeğin International Office'e sor: Erasmus/değişim öğrencileri GSS'ye (aylık ₺1.321,20) kayıt olabiliyor mu, yoksa özel sigorta mı isteniyor? Özel sigortanın tipik fiyatı nedir? Cevaba göre sigorta kalemini güncelleyelim.
- [ ] [SEN] 2-3 gelen öğrenciye şehir tablosundaki "tahmin" rakamlarını sor (paylaşımlı oda, yemek, telefon paketi, eğlence; özellikle İstanbul ve Eskişehir). Liste: `dist/assets/SOURCES.md`.
- [ ] [SEN] Değişim öğrencisinin öğrenci İstanbulkart alıp alamadığını ve kart ücretini (₺10 mu ₺140 mı) International Office'ten teyit et.
- [ ] [SEN] Ocak 2027'de yeni tarifeler çıkınca (IMEI harcı, ikamet kart bedeli, GSS primi) haber ver ya da bir `[CLAUDE-S]` güncelleme işi aç.

- [x] [CLAUDE-M] Sunumu Türkiye'ye gelen öğrenci hedefine göre güncelle: yerel `materyal/Budventure-Turkiye.pptx` (14 slayt) ve `materyal/SUNUM-GUNCELLEME.md`. Görsel önizleme yapılamadı (LibreOffice yok) (özet ve taşınacak/değişecek parçalar: yerel `materyal/OZET.md`).

- [x] [CLAUDE-L] Dinamik demo: telefona kurulabilir web app (PWA) ve maskot Simit (İstanbul sokak kedisi) ile onboarding, günlük bütçe halkası, hızlı ekleme, 🐟 seri, geliş görevleri.
- [x] Demo linki: qualifilab.com/projeler/budventure/app/ (qualifi-41598058 reposunda public/projeler/budventure/app, commit 7ca242b).
- [ ] [SEN] Lovable'da Publish et; sonra telefondan qualifilab.com/projeler/budventure/app/index.html adresini aç ve ana ekrana ekle.
- [x] [CLAUDE-S] Site kopyasını dist/ ile eşitleme: `node scripts/sync-site.mjs` (`--check` yalnızca farkları gösterir). Commit ve push yapmaz.
- [ ] [SEN] Görüşmelerde Simit'e ve seri (streak) fikrine tepkileri not al: motive ediyor mu, çocukça mı buluyorlar?

- [ ] [SEN] `outreach/targets.csv`: A grubundaki ofislerin genel e-posta adreslerini kurum sayfalarından teyit et ve ilk 10 maili gönder (önce Özyeğin, Marmara, İTÜ, ODTÜ, Ege, Anadolu, Akdeniz). Gönderim kaydını repo dışında tut.
- [x] [CLAUDE-M] (ilk tur: Özyeğin + Marmara İktisat; `outreach/partner-overlap.md`, `partners-raw.csv`, C grubu güncellendi) C grubu için Türk ev sahibi üniversitelerin partner listelerinden "en çok Türk partneri olan Avrupa üniversiteleri" tablosunu çıkar (`outreach/README.md` yöntemi).

- [ ] [SEN] `materyal/Budventure-Turkiye.pptx` dosyasını PowerPoint'te aç, taşan metin var mı bak; ekip isimlerini ve Türkiye'ye gelen Erasmus sayısını teyit et.

- [x] [CLAUDE-S] Partner tablosu: ODTÜ 2024 listesi eklendi (175 kurum; C grubu yeniden sıralandı). Anadolu, Akdeniz, Ege, Boğaziçi, İTÜ için durum `outreach/partner-overlap.md` sonunda.
- [ ] [SEN] Anadolu'nun Erasmus anlaşma listesi filtre formu gönderilerek açılıyor (app.uib.anadolu.edu.tr). İzin verirsen Claude tarayıcıda fakülte fakülte okuyabilir, ya da listeyi Anadolu UİB'den XLSX olarak isteyebilirsin. Akdeniz KA131 raporu için de aynısı.

- [x] [CLAUDE-M] Gelen öğrenci anketi (EN, 12 soru, Google Forms'a kopyalanabilir) ve analiz şablonu: `outreach/anket.md`.
- [ ] [SEN] Anketi Google Forms'a kopyala ve ESN, Özyeğin International Office ve Erasmus gruplarında paylaş (hedef: en az 40 yanıt).

- [x] [CLAUDE-M] Rehber sayfaları: /projeler/budventure/guides/imei, /residence-permit, /banking, /transport (EN, kaynaklı, sitemap'te; site reposu 9b0d2bb). Canlı için Lovable Publish.

- [x] [CLAUDE-S] Partners sayfası taslağı (TR + EN): /projeler/budventure/partners (site reposu 249c12d). Sponsor alanları "planlanan" olarak işaretli; fiyat ve kullanıcı iddiası yok.

- [x] [CLAUDE-L] Demo üç yolculuğu kapsıyor: Türkiye'ye gelen (İstanbul, Simit), Türkiye'den giden (Berlin, Bärli ayı) ve iki ülke arası (Roma, Lupa kurt). "Nereden geliyorsun?" adımı, şehir başına maskot, para birimi, vize/EHIC/izin görevleri, TL birikim dönüşümü; 55 test. Pitch görselleri materyal/how-it-works/ altında (yerel).
- [ ] [SEN] Berlin ve Roma maliyetlerini bir öğrenciyle kontrol et; İtalya vize/permesso tutarları tahmin.
- [ ] [SEN] Site kopyasını eşitle (scripts/sync-site.mjs) ve Lovable'da Publish: yeni maskotlar ve şehirler sitedeki demoya da gelsin.
- [x] [CLAUDE-M] Demo onboarding ve erişilebilirlik: AA kontrastlı birincil butonlar, görünür odak, klavyeyle Simit, Escape ile kapanan ekleme paneli, ekran okuyucu etiketleri (adım, aria-pressed, gizli emoji), tipik tutar düğmeleri, otomatik odak; 46 test; site kopyası eşitlendi.

- [x] [CLAUDE-M] Outreach paketi: outreach/taslaklar/ (C grubu 13 + ESN 9 kişiselleştirilmiş taslak, Instagram DM, takvim ve takip CSV). Hiçbiri gönderilmedi.
- [ ] [SEN] outreach/taslaklar/takip.csv: genel adresleri teyit et; ESN maillerini 7 ve 9 Aralık, C grubunu 12–26 Ocak tarihlerinde gönder.

- [x] [CLAUDE-M] Sponsor teklif dosyası tamamlandı: sponsor/teklif.html (yazdırılabilir A4, 5 sayfa; banka, GSM, yurt, dil okulu, kafe için yerleşim; Pilot/Dönem/Yıl paketleri; tüm rakamlar hedef olarak etiketli).

- [x] [CLAUDE-M] Demoda "Your first 30 days" kontrol listesi (kayıt, SIM, vergi no, ikamet, sigorta, ulaşım kartı, banka, IMEI): geliş tarihine göre tarih, plandan maliyet, rehber linkleri, ana ekranda sıradaki adım; service worker artık her istekte sunucuyu kontrol ediyor; 50 test; site kopyası eşitlendi.

- [x] [CLAUDE-S] SEO kontrolü: tüm Budventure sayfalarına canonical, og:url, og:image; proje sayfasından şehir rehberleri, pratik rehberler ve partners sayfasına link; şehir rehberlerinden pratik rehberlere link (site reposu).
- [ ] [SEN] Site şablonu (src/routes/__root.tsx) /projeler/budventure altındaki İngilizce sayfalara da <html lang="tr"> veriyor. İçerik main lang="en" ile işaretli, ama doğru çözüm şablonda: /projeler/budventure için lang="en" (partners sayfası iki dilli). Budventure dışı bir dosya olduğu için dokunulmadı; site oturumuna iletilmeli.
- [ ] [SEN] sponsor/teklif.html tarayıcıda görsel olarak kontrol edilmedi; açıp yazdır önizlemesine bak.

- [x] [CLAUDE-M] Pazar büyüklüğü: PAZAR.md (Avrupa Komisyonu verisiyle Türkiye'ye gelen Erasmus+ öğrencileri 2018–2024; YÖK uluslararası öğrenci ve şehir dağılımı; senaryolu SAM). Sponsor dosyası ve sunumun 8. slaytı güncellendi.
- [ ] [SEN] Türkiye Ulusal Ajansı'ndan Türkiye'ye gelen Erasmus+ öğrencilerinin yükseköğretim payını ve şehir/ülke kırılımını iste (PAZAR.md, açık sorular).

- [x] [CLAUDE-M] Rakip ve muadil uygulamalar: RAKIPLER.md (seyahat bütçe, genel bütçe ve banka, Türkiye rehber kaynakları; fiyat, Türkiye desteği, konumlandırma).

- [x] [CLAUDE-S] Sponsor adayları: sponsor/adaylar.csv (7 banka, 3 GSM, 4 yurt platformu, 4 yurt markası/yurt, dil okulu ve kafe kategorileri, 2 tamamlayıcı para servisi; kamuya açık kaynaklı, kişi adı yok).
- [x] [CLAUDE-S] Dil okulu adayları eklendi (Ankara, Marmara, İMÜ, Anadolu, ESOGÜ TÖMER; İzmir ve Antalya bulunamadı).
- [ ] [SEN] İstanbul pilot kampüsü (Özyeğin, Çekmeköy) çevresindeki öğrenci indirimli kafe ve restoranları yerinde listele; kamuya açık kaynakta yok.

## Sonra
- [ ] [SEN] 5 gelen öğrenciyle görüşme ayarla (Özyeğin International Office).
- [x] [CLAUDE-M] MVP'yi qualifilab.com/projeler/budventure/app altında yayınla (PWA): manifest, service worker, çevrimdışı çalışma doğrulandı; site kopyası dist/ ile eşit. Canlıya çıkması için Lovable Publish gerekiyor.
- [x] [CLAUDE-M] Şehir maliyet rehberi, önce İstanbul: qualifilab.com/projeler/budventure/cities/istanbul (site reposu commit d3cd5b4), sitemap'e eklendi. Canlı için Lovable Publish gerekiyor.
- [x] [CLAUDE-M] Diğer şehir rehberleri: Ankara, İzmir, Eskişehir, Antalya (site reposu commit 097c0cb, ortak CityGuide bileşeni, sitemap'te). Canlı için Lovable Publish gerekiyor.
- [x] [CLAUDE-S] Sponsor teklif dosyasının iskeleti (TR): `sponsor/teklif-iskeleti.md`.
- [ ] [SEN] Sponsor paket fiyatları, pilot koşulu (ücretsiz/sembolik), fatura yapısı ve KVKK hukuki teyidi (`sponsor/teklif-iskeleti.md` içindeki [SEN] alanları).
