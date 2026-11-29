# Outreach: uluslararası ofisler ve ESN

Bu klasör Budventure'ı Türkiye'ye gelen öğrencilere ulaştıracak kurumsal kanalları toplar. Repo public olduğu için burada **kişi adı ve kişisel e-posta yoktur**. Yalnızca kurum adı, kurumsal sayfa ve genel ofis adresi bulunur. Genel adresi sayfadan teyit etmeden listeye yazmıyoruz.

Dosyalar:
- `targets.csv`: ilk 50 hedef (izleme tablosu).
- `esn-turkiye.md`: ESN Türkiye şubeleri ve nasıl ulaşılacağı.
- `email-templates.md`: İngilizce e-posta şablonları (ilk mail, takip, ESN).

## Neden bu sıra?
1. **Türk üniversitelerinin incoming ofisleri (A grubu):** Gelen öğrenciye karşılama paketinde, oryantasyon gününde ya da "before you arrive" e-postasında ulaşırlar. En kısa yol bu.
2. **ESN şubeleri (B grubu):** Öğrencilerle WhatsApp/Instagram üzerinden her gün konuşuyorlar, buddy programı yürütüyorlar. Ürünü deneyecek ilk 10 öğrenci büyük ihtimalle buradan gelir.
3. **Avrupa'daki gönderen üniversiteler (C grubu):** Türkiye'ye öğrenci gönderen ofisler, "outgoing to Türkiye" bilgilendirmesinde linki paylaşabilir. Etkisi daha yavaş, ama Güz 2027 için önemli.

## Türkiye ile anlaşmalı Avrupa üniversitelerini bulma yöntemi
Tek bir resmi "Türkiye ile anlaşmalı üniversiteler" listesi yok. Üç adımlı bir yöntem öneriyoruz:

1. **Ev sahibi üniversitelerin partner listeleri:** Hedef şehirlerdeki büyük ev sahibi üniversitelerin (Marmara, İTÜ, Boğaziçi, ODTÜ, Ege, Anadolu, Akdeniz, Özyeğin…) Erasmus ofisi sayfalarında "partner universities / bilateral agreements" listesi yayımlanır. Bu listeleri bir tabloda birleştirip **en çok Türk üniversitesiyle anlaşması olan Avrupa üniversitelerini** sıralarız. Birden fazla Türk partneri olan kurum, Türkiye'ye düzenli öğrenci gönderiyor demektir.
2. **Ülke önceliği:** Kaynaklarımız Türkiye'ye en çok öğrenci gönderen ülkeler olarak Almanya, Polonya, Hollanda ve Fransa'yı gösteriyor (ikincil kaynak, rakamlar doğrulanmadı). Doğrulama için Avrupa Komisyonu'nun Erasmus+ veri panosu ve Türkiye Ulusal Ajansı'nın üniversite bazlı verileri kullanılır.
3. **Ofis sayfası ve genel adres:** Her aday için "international office / outgoing students" sayfasını ve genel adresini (ör. `outgoing@…`, `erasmus@…`) kurumun kendi sitesinden alırız. Kişi adı yazılmaz.

Bu yöntem bir `[CLAUDE-M]` işi olarak otomatikleştirilebilir (partner listelerinden tablo çıkarmak). `targets.csv` dosyasındaki C grubu şimdilik **doğrulanmamış adaylardır**: büyük Erasmus göndericileri, Türk partnerliği henüz teyit edilmedi.

## Hedef seçimi (ilk 50)
- **A grubu, 23 kurum:** Budventure'ın 5 şehrindeki (İstanbul, Ankara, İzmir, Eskişehir, Antalya) büyük ev sahibi üniversiteler. Marmara ve İTÜ son yıllarda en çok Erasmus öğrencisi kabul eden üniversiteler arasında haberlere çıktı.
- **B grubu, 14 kayıt:** ESN Türkiye ulusal yapısı ve bu üniversitelerdeki ESN şubeleri.
- **C grubu, 13 kurum:** Almanya, Polonya, Hollanda, Fransa, İspanya, İtalya ve Belçika'dan büyük gönderen üniversiteler (Türk partnerliği teyit edilecek).

Özyeğin, Talha'nın kendi üniversitesi olduğu için ilk pilot ve referans noktası.

## Takip kuralları (KVKK/GDPR ve spam)
- Yalnızca kurumsal ofis adreslerine, kişiselleştirilmiş ve az sayıda mail. Toplu gönderim yok.
- Her mailde kim olduğumuz, neden yazdığımız ve "bir daha yazmayalım mı?" seçeneği.
- Bir kuruma en fazla iki mail (ilk + bir takip). Cevap yoksa bırak.
- `targets.csv` içindeki `status` sütunu: `todo` → `sent` → `followed-up` → `replied` / `no-reply` / `declined`.
- Mailleri Talha gönderir. Gönderim kaydı repo dışında tutulur (kişi adı içerebileceği için).

## Kaynaklar
- ESN section finder: https://esn.org/sections
- ESN Türkiye: https://activities.esn.org/organisation/esn-turkiye ve https://erasmusgeneration.org/countries/turkiye
- En çok kabul eden üniversiteler (haber): https://haberuskudar.com/son-8-yilda-erasmusa-en-cok-ogrenci-gonderen-yildiz-teknik-en-cok-ogrenci-kabul-eden-marmara
- Gönderen ülkeler (ikincil kaynak, doğrulanmadı): https://erasmag.eu/doing-erasmus-in-turkey-crossing-a-bridge-between-cultures/
