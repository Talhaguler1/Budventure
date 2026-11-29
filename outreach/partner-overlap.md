# Türkiye ile anlaşmalı Avrupa üniversiteleri: ilk tablo

`README.md`'deki yöntemin ilk uygulaması (Kasım 2026). Ham veri: `partners-raw.csv` (87 kurum, 7 ülke).

## Kaynaklar ve sınırlar
| Türk üniversitesi | Sayfa | Durum |
|---|---|---|
| Özyeğin | https://www.ozyegin.edu.tr/en/node/2360 (Partner Institutions, tüm fakülteler) | Sayfanın ilk yarısı birebir okundu. İkinci yarısı otomatik özetten alındı: bu kurumlar `partners-raw.csv`'de "özet, teyit et" diye işaretli. |
| Marmara | https://econ-ikf.marmara.edu.tr/en/facilities/erasmus | Yalnızca İktisat bölümü, sayfa 2019 tarihli. Güncel olmayabilir. |
| Boğaziçi | https://intl.bogazici.edu.tr/erasmus-partners | Sayfa ana siteye yönlendiriyor, veri alınamadı. Doğru adres bulunmalı. |

Yalnızca Almanya, Polonya, Hollanda, Fransa, İspanya, İtalya ve Belçika tarandı (Türkiye'ye en çok öğrenci gönderdiği söylenen ülkeler ve büyük Erasmus göndericileri).

## Birden fazla Türk partneri olanlar
| Kurum | Ülke | Türk partnerleri |
|---|---|---|
| Università di Bologna | İtalya | Özyeğin, Marmara (İktisat) |
| Free University of Bozen-Bolzano | İtalya | Özyeğin, Marmara (İktisat) |
| University of Lodz | Polonya | Özyeğin, Marmara (İktisat) |
| Universidad de Zaragoza | İspanya | Özyeğin, Marmara (İktisat) |
| Universität Bremen | Almanya | Marmara (İktisat); Özyeğin (teyit et) |
| Universität Kassel | Almanya | Marmara (İktisat); Özyeğin (teyit et) |
| Universität Regensburg | Almanya | Marmara (İktisat); Özyeğin (teyit et) |
| Università Cattolica del Sacro Cuore | İtalya | Marmara (İktisat); Özyeğin (teyit et) |

## targets.csv'deki C grubu değişti
Önceki C grubu "büyük Erasmus göndericisi ama Türk partnerliği bilinmiyor" adaylarıydı. Yerine **partner sayfalarında görünen** 13 kurum kondu: yukarıdaki kesişimden 7'si, artı Özyeğin'in birebir okunan listesinden 6'sı (Tilburg, Maastricht, Sapienza, Politecnico di Torino, Cracow University of Technology, Thomas More). Özyeğin partnerleri ayrıca değerli, çünkü Talha'nın kendi üniversitesine öğrenci gönderiyorlar; ilk mailde "partner kurumunuz Özyeğin'de okuyan bir öğrenciyim" diyebilir.

## Sonraki adımlar
- Boğaziçi, ODTÜ, İTÜ, Ege, Anadolu ve Akdeniz'in güncel partner sayfalarını bulup aynı tabloya eklemek. Kesişim büyüdükçe sıralama güçlenir.
- "Özet, teyit et" işaretli Özyeğin kayıtlarını canlı sayfadan kontrol etmek.
- Erasmus+ veri panosundan ülke bazında Türkiye'ye gelen öğrenci sayılarını eklemek.

## İkinci tur notları (Kasım 2026, yarım kaldı)
| Üniversite | Ne bulundu | Sonraki adım |
|---|---|---|
| ODTÜ | Partner sayfası (http://ico.metu.edu.tr/metu-partners) ve Erasmus alt sayfası (http://ico.metu.edu.tr/erasmus-eu-agreements-0) isim vermiyor; liste yalnızca XLSX dosyalarında. En güncel olanı: "Erasmus Agreements List for Student Exchange", 24.10.2024 (`/system/files/student_mobility_agreement_ilan_asof23.10.2024_0.xlsx`). | XLSX'i indirip ülke sütununa göre filtrelemek (dosya indirmesi gerektiği için bu turda yapılmadı). |
| Boğaziçi | `intl.bogazici.edu.tr/erasmus-partners` ana siteye yönlendiriyor. | Doğru partner sayfasını uluslararası ofisin sitesinden bulmak. |
| İTÜ, Ege, Anadolu, Akdeniz | Aramada kendi partner listeleri çıkmadı; yalnızca karşı tarafın (yabancı üniversitelerin) listelerinde adları geçiyor. | Her birinin Erasmus ofisi sayfasında "partner/anlaşmalar" bölümünü elle bulmak ya da Erasmus Without Papers panosuna bakmak. |
