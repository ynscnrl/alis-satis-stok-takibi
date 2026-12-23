<img src="logo.png" width="80" height="80" alt="">

# Alış, Satış ve Stok Takibi

[English guide](README.en.md)
Bir ürünün kaç adet kaldığını, kalan stoğun maliyetini ve satıştan ne kadar kâr ettiğini tarayıcıda takip et. Hesap açman veya program kurman gerekmez.

[**Canlı demoyu aç**](https://ynscnrl.github.io/alis-satis-stok-takibi/) · [Son sürümü indir](https://github.com/ynscnrl/alis-satis-stok-takibi/releases/latest) · [Hata bildir veya özellik öner](https://github.com/ynscnrl/alis-satis-stok-takibi/issues/new/choose)

## İlk işlemini kaydet

**Örnekle dene** ile kayıtlarına dokunmadan örnek hesapları incele. **Kayıtlarıma dön** ile kendi listene geç. İnternet olmadan kullanmak için sürüm sayfasından `index.html` dosyasını indir ve tarayıcıda aç.

1. **Alış** seç. Ürün adını, adedi ve birim fiyatı girip **İşlemi kaydet** düğmesine bas.
2. **Satış** seç. Listeden aynı ürünü seç, satılan adedi ve birim satış fiyatını gir. Kalan stoktan fazla satış yapamazsın.
3. **Özet** bölümünde toplam alış, satış, kâr veya zarar ve stok maliyetini kontrol et.

![İşlem formu ve beş adet alış, iki adet satış sonrası özet](ozet.jpg)

## Kâr nasıl hesaplanır?

5 ürünü 50 TL’den alıp 2 ürünü 75 TL’den sattığında satış tutarı 150 TL, satılan ürünlerin maliyeti 100 TL ve gerçekleşen kâr 50 TL olur. Kalan 3 ürünün stok maliyeti 150 TL’dir.

Farklı fiyatlardan alış yaptığında uygulama ağırlıklı ortalama maliyeti kullanır. Örneğin 3 ürünü 50 TL’den, 2 ürünü 75 TL’den alırsan ortalama maliyet (150 + 150) / 5 = 60 TL olur. 80 TL’ye bir satış yaparsan kârın 20 TL’dir. Kargo, vergi ve komisyon bu hesaba dahil değildir.

## Kayıtları düzelt ve yedekle

- **Düzenle** ile alış veya satış adedini ve birim fiyatını değiştirebilirsin. Uygulama işlemleri sırayla yeniden hesaplar. Bir işlemde stok yetersiz kalırsa değişikliği kaydetmez.
- **Stoğu sil** seçilen ürünün kalan adedini sıfırlar. Önceki işlemler ve satış kârı korunur. Stok silme işlemi geçmişe eklenir.
- **Yedek indir** tarihli bir JSON dosyası oluşturur. Dosyayı güvenli bir yerde sakla. Örnek modundaysan önce kendi kayıtlarına dön.
- **Yedekten geri yükle** ile JSON dosyanı seç. Uygulama dosyayı ve stok hareketlerini denetler. **Onay verdiğinde mevcut kayıtların tamamı yedekteki kayıtlarla değiştirilir.** Önce güncel bir yedek indir.

![Stok tablosu, yedekleme düğmeleri ve düzenlenebilir işlem geçmişi](islemler.jpg)

Kayıtlar tarayıcıda yerel olarak saklanır. Tarayıcı verilerini temizlersen kayıtlarını kaybedebilirsin. Canlı demo, yerel dosya, farklı tarayıcılar ve cihazlar arasında otomatik eşitleme yoktur. Yerel dosyayı aynı tarayıcıda ve aynı konumda aç. Taşımadan veya güncellemeden önce yedek al.

## Geri bildirim

[GitHub Issues](https://github.com/ynscnrl/alis-satis-stok-takibi/issues) üzerinden mevcut talepleri inceleyebilir veya [yeni bir kayıt açabilirsin](https://github.com/ynscnrl/alis-satis-stok-takibi/issues/new/choose). Hata bildirirken tarayıcını, izlediğin adımları, beklediğin ve gördüğün sonucu yaz. Örnek rakamlar kullan. Gerçek satış bilgilerini veya yedek dosyanı paylaşma.

İlk kullanıcı talebi olan [yanlış alış veya satış kaydını düzeltme](https://github.com/ynscnrl/alis-satis-stok-takibi/issues/1) v1.1.0 sürümünde çözüldü.

## Testler

Depoyu indirip proje klasöründe Node.js 22 veya üzeriyle `node --test stok.test.cjs` komutunu çalıştır. Ek paket gerekmez. Testler örnek kayıtlarla stok, maliyet, kâr, düzeltme ve yedekleme işlemlerini denetler.

Kod veya belge değişikliği önermeden önce [katkı rehberini](CONTRIBUTING.md) incele.

## Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
