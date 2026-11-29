# Budventure: bağlam

Önce `../LAB.md`, sonra `README.md` (mevcut MVP), `ROADMAP.md` ve `BACKLOG.md` dosyalarını oku.

## Tek cümle
Budventure, Türkiye'ye gelen Erasmus ve değişim öğrencilerinin bütçesini otomatik hesaplayan ve parasını en iyi şekilde yönetmesini gösteren bir B2C uygulamasıdır.

## Mevcut durum
`dist/` altında statik bir MVP var: profil, şehir bazlı bütçe, günlük güvenli harcama hakkı, harcama kaydı, deneyim/fiş geçmişi ve tahmin. Veri yalnızca localStorage'da tutulur, sunucu yok. MVP genel "yurt dışındaki öğrenci" için ve EUR cinsinden yazılmış. **Yeni hedef Türkiye'ye gelen öğrenciler**, bu yüzden TRY, kur ve enflasyon, Türk şehirleri ve Türkiye'ye özgü masraflar eklenmeli.

## Türkiye'ye özgü, değer yaratan konular
- EUR→TRY kur ve enflasyonun bütçeye etkisi. Hibe EUR, harcama TRY.
- İkamet izni harcı ve sağlık sigortası.
- Yurt dışından getirilen telefon için IMEI kayıt ücreti (yaklaşık 120 gün sonra hat kapanır, öğrencilerin sık yaşadığı sorun).
- İstanbulkart/öğrenci kartı, öğrenci banka hesabı, yerel hat.
- Şehir bazında maliyetler: İstanbul, Ankara, İzmir, Eskişehir, Antalya…

## Gelir modeli
1. **Yerel kurum reklamları (ana gelir):** Bankalar (öğrenci hesabı), GSM operatörleri, yurtlar/ev arama, dil okulları, öğrenci indirimli kafe ve restoranlar. Reklamlar kullanıcının bütçe bağlamına göre gösterilir ama hiçbir kişisel veri reklamverene gitmez.
2. **Premium:** Ör. çoklu şehir/seyahat planı, ortak harcama bölme, gelişmiş tahmin, fiş tarama (cihaz içinde).

## Dağıtım hedefi
1000 kullanıcı. Kanallar:
- Türkiye ile anlaşmalı Avrupa üniversitelerinin uluslararası ofislerine e-posta (kampanya).
- **ESN Türkiye** şubeleri ve Türk üniversitelerinin "incoming" koordinatörleri. Gelen öğrenciye karşılama paketinde ulaşmak en verimli kanal olabilir.
- Erasmus öğrenci Facebook/WhatsApp grupları ve Instagram.

## Marka
- Mevcut logo: `dist/assets/budventure-logo.png` (sahibinin verdiği kimlik).
- Renkler (`dist/brand.css`): mürekkep `#1c1d2d`, güneş `#ffcc4d`, sırt çantası yeşili `#4c9d68`.
- Ton: sıcak, maceracı, arkadaşça. Dil İngilizce (hedef kitle yabancı öğrenci).

## Sınırlar
- Finansal tavsiye değil, bütçe aracıdır. Kişiye özel yatırım tavsiyesi verilmez.
- Kullanıcı verisi cihazda kalır. Reklam hedefleme cihaz içinde yapılır, reklamverene yalnızca toplu ve anonim sayılar gider.
- Toplu e-posta gönderiminde KVKK/GDPR ve spam kuralları: kurumsal adreslere kişiselleştirilmiş, az sayıda, abonelikten çıkma seçeneği olan mailler.
