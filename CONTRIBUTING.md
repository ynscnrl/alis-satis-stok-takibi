# Katkı rehberi

Türkçe veya İngilizce katkı gönderebilirsin. Contributions in English are welcome.

## Bir sorun veya öneri paylaş

1. [Açık ve kapalı kayıtları](https://github.com/ynscnrl/alis-satis-stok-takibi/issues?q=is%3Aissue) ara. Aynı konu varsa yeni bulgularını o kayda ekle.
2. [Hata veya özellik şablonunu](https://github.com/ynscnrl/alis-satis-stok-takibi/issues/new/choose) seç. Örnek ürün adları ve fiyatlar kullan. Gerçek işlem geçmişini, müşteri bilgilerini veya JSON yedeğini paylaşma.
3. Stok veya kâr hatalarında işlemleri oluş sırasıyla yaz. Örneğin 5 adet 50 TL alış ve 2 adet 75 TL satış için 3 adet stok ve 50 TL kâr beklenir.

## Kod değişikliği öner

Depoyu kendi hesabına çatalla (fork), `main` üzerinden kısa isimli bir dal aç ve tek bir soruna odaklan. Uygulamanın doğrudan `index.html` açılarak çevrimdışı çalışmasını koru.

- Node.js 22 veya daha yeni bir sürümle proje klasöründe `node --test stok.test.cjs` çalıştır. Ek paket gerekmez.
- Bir hatayı düzeltiyorsan aynı hatayı yakalayan bir test ekle. Maliyet ve kâr hesaplarında kuruş yuvarlamasını kontrol et.
- Arayüz değişikliklerini boş bir tarayıcı profilinde temsili kayıtlarla dene. Alış, satış, düzenleme ve sayfa yenileme sonrası kalan stoğu kontrol et.
- Yedekleme değişikliklerinde eski kayıtları, geçersiz dosyaları ve geri yüklemeyi iptal etmeyi de dene.

`main` dalına bir pull request aç. Hangi sorunu çözdüğünü, ilgili issue numarasını ve çalıştırdığın testleri yaz. Arayüz değiştiyse örnek verili ekran görüntüsü ekle.

## English quick start

Search existing issues first. Use fictional data, never a real backup. Fork the project, branch from `main`, keep offline use working and run `node --test stok.test.cjs` with Node.js 22 or newer. Add a regression test when fixing a bug. Describe the change and test results in your pull request.
