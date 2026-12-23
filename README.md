# Alış, Satış ve Stok Takibi

Alış ve satışlarını kaydedip kalan stoğu ve satıştan elde edilen kârı takip etmek için tek sayfalık bir araç.

1. `index.html` dosyasını tarayıcıda aç.
2. **Örnekle dene** düğmesiyle temsili hesapları gör. Örnek, kendi kayıtlarına eklenmez.
3. **Kayıtlarıma dön** düğmesine basıp önce ürünün alışını, sonra satışını gir.
4. **Ürün stokları** bölümünde **Stoğu sil** düğmesiyle ürünün kalan tüm adedini stoktan çıkar. İşlem geçmişe eklenir. Önceki alışlar, satışlar ve satış kârı korunur.
5. **İşlem geçmişi** bölümünde bir alışın ya da satışın yanında **Düzenle** düğmesine bas. Adedi veya birim fiyatı düzeltip kaydet. Stok ve kâr işlem sırasına göre yeniden hesaplanır. Geçmişte herhangi bir işlem için stok yetersiz kalırsa düzeltme kaydedilmez.

Örnekte 5 adet ürün 50 TL'den alınır ve 2 adet 75 TL'den satılır. Sonuç 3 adet stok, 150 TL satış ve 50 TL kârdır.

Satılan ürünlerin maliyeti ağırlıklı ortalama alış fiyatına göre hesaplanır. Stoktan fazla satış kaydedilemez. Tutarlar kargo, vergi ve komisyonu içermez.

Kayıtlar tarayıcıda yerel olarak saklanır. Tarayıcı verileri temizlenirse kayıtlar silinebilir ve farklı cihazlar arasında eşitlenmez. Dosyayı doğrudan açarken aynı tarayıcıyı ve aynı dosya konumunu kullan.


## Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
