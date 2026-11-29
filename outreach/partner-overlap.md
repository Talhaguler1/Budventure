# Türkiye ile anlaşmalı Avrupa üniversiteleri: ilk tablo

`README.md`'deki yöntemin ilk uygulaması (Kasım 2026). Ham veri: `partners-raw.csv` (175 kurum, 7 ülke; ODTÜ kayıtlarında Erasmus kodu da var).

## Kaynaklar ve sınırlar
| Türk üniversitesi | Sayfa | Durum |
|---|---|---|
| Özyeğin | https://www.ozyegin.edu.tr/en/node/2360 (Partner Institutions, tüm fakülteler) | Sayfanın ilk yarısı birebir okundu. İkinci yarısı otomatik özetten alındı: bu kurumlar `partners-raw.csv`'de "özet, teyit et" diye işaretli. |
| Marmara | https://econ-ikf.marmara.edu.tr/en/facilities/erasmus | Yalnızca İktisat bölümü, sayfa 2019 tarihli. Güncel olmayabilir. |
| ODTÜ | "Erasmus Agreements List for Student Exchange", 24.10.2024 (XLSX, http://ico.metu.edu.tr/erasmus-eu-agreements-0 sayfasından) | Tüm bölümler, birebir okundu. 7 ülkede 111 partner. Eşleştirme isim benzerliğiyle yapıldı (≥0,92) ve elle kontrol edildi. |
| Boğaziçi | https://intl.bogazici.edu.tr/erasmus-partners | Sayfa ana siteye yönlendiriyor, veri alınamadı. Doğru adres bulunmalı. |

Yalnızca Almanya, Polonya, Hollanda, Fransa, İspanya, İtalya ve Belçika tarandı (Türkiye'ye en çok öğrenci gönderdiği söylenen ülkeler ve büyük Erasmus göndericileri).

## Birden fazla Türk partneri olanlar
Üç kaynakta birden: **Università di Bologna** (Özyeğin, ODTÜ, Marmara), **Universität Kassel** ve **Universität Regensburg** (Özyeğin, ODTÜ, Marmara).

İki kaynakta, ikisi de birebir okunmuş:
| Kurum | Ülke | Türk partnerleri |
|---|---|---|
| Tilburg University | Hollanda | Özyeğin, ODTÜ |
| Sapienza Università di Roma | İtalya | Özyeğin, ODTÜ |
| Università di Napoli Federico II | İtalya | Özyeğin, ODTÜ |
| Università di Cagliari | İtalya | Özyeğin, ODTÜ |
| Università della Campania Luigi Vanvitelli | İtalya | Özyeğin, ODTÜ |
| Lodz University of Technology | Polonya | Özyeğin, ODTÜ |
| Free University of Bozen-Bolzano | İtalya | Özyeğin, Marmara (İktisat) |
| University of Lodz | Polonya | Özyeğin, Marmara (İktisat) |
| Universidad de Zaragoza | İspanya | Özyeğin, Marmara (İktisat) |
| Philipps-Universität Marburg | Almanya | ODTÜ, Marmara (İktisat) |
| Leuphana Universität Lüneburg | Almanya | ODTÜ, Marmara (İktisat) |

İki kaynakta (Özyeğin kaydı canlı sayfadan teyit edildi): Liège, NEOMA, Bochum, Bremen, Göttingen, Mannheim, Cattolica, Firenze, Pavia, Salerno, Trento, Adam Mickiewicz, Jagiellonian, Poznan University of Technology.

## targets.csv'deki C grubu değişti
Önceki C grubu "büyük Erasmus göndericisi ama Türk partnerliği bilinmiyor" adaylarıydı. Yerine **en az iki Türk ev sahibinin partner listesinde görünen** 13 kurum kondu (ODTÜ eklendikten sonra yeniden sıralandı; üç kaynaklı olanlar önde). Özyeğin partnerleri ayrıca değerli, çünkü Talha'nın kendi üniversitesine öğrenci gönderiyorlar; ilk mailde "partner kurumunuz Özyeğin'de okuyan bir öğrenciyim" diyebilir.

## Sonraki adımlar
- Boğaziçi, İTÜ, Ege, Anadolu ve Akdeniz'in güncel partner sayfalarını bulup aynı tabloya eklemek. Kesişim büyüdükçe sıralama güçlenir.
- "Özet, teyit et" işaretli Özyeğin kayıtlarını canlı sayfadan kontrol etmek.
- Erasmus+ veri panosundan ülke bazında Türkiye'ye gelen öğrenci sayılarını eklemek.

## İkinci tur notları (Kasım 2026, yarım kaldı)
| Üniversite | Ne bulundu | Sonraki adım |
|---|---|---|
| ODTÜ (çözüldü) | Partner sayfası (http://ico.metu.edu.tr/metu-partners) ve Erasmus alt sayfası (http://ico.metu.edu.tr/erasmus-eu-agreements-0) isim vermiyor; liste yalnızca XLSX dosyalarında. En güncel olanı: "Erasmus Agreements List for Student Exchange", 24.10.2024 (`/system/files/student_mobility_agreement_ilan_asof23.10.2024_0.xlsx`). | XLSX'i indirip ülke sütununa göre filtrelemek (dosya indirmesi gerektiği için bu turda yapılmadı). |
| Boğaziçi | `intl.bogazici.edu.tr/erasmus-partners` ana siteye yönlendiriyor. | Doğru partner sayfasını uluslararası ofisin sitesinden bulmak. |
| İTÜ, Ege, Anadolu, Akdeniz | Aramada kendi partner listeleri çıkmadı; yalnızca karşı tarafın (yabancı üniversitelerin) listelerinde adları geçiyor. | Her birinin Erasmus ofisi sayfasında "partner/anlaşmalar" bölümünü elle bulmak ya da Erasmus Without Papers panosuna bakmak. |

## Üçüncü tur notları (Kasım 2026)
- **ODTÜ:** Tamamlandı (yukarıda).
- **Anadolu:** Liste Erasmus başvuru sisteminde: https://app.uib.anadolu.edu.tr/en/euc-agreements/list. Varsayılan görünüm yalnızca 20 kayıt gösteriyor, tam liste fakülte/yıl filtresi seçilip form gönderilerek açılıyor. Bir tarayıcıda "2026-2027" ve fakülte seçilerek okunabilir. Görünen 20 kayıt arasında tablodaki kurumlardan yalnızca Göttingen var.
- **Akdeniz:** Sayfa (https://uio.akdeniz.edu.tr/en/erasmus_bilateral_agreements-4130) yalnızca bir KA131 raporuna link veriyor (`app.erasmus.akdeniz.edu.tr/tr/euc-iias/quota-distribution-report-v2`); rapor tarayıcı dışından 404 dönüyor.
- **Ege:** Bulunan "Anlaşmalı Üniversiteler ve Kuruluşlar" sayfası Erasmus listesi değil, genel ikili anlaşmalar. 2024-25 Erasmus anlaşma listesi sayfası içerik göstermiyor. Diş Hekimliği Fakültesi sayfasında fakülte düzeyinde bir partner tablosu var (dent.ege.edu.tr/tr-23601/.html).
- **Boğaziçi ve İTÜ:** Güncel partner listesi bulunamadı.

- **Özyeğin teyidi:** Özetten gelen 41 kaydın hepsi canlı partner sayfasında var (Kasım 2026, tarayıcıyla kontrol edildi). "Teyit et" işaretleri kaldırıldı.
