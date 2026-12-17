# Kampüs Market

React Native ve Expo Router kullanılarak geliştirilen çok ekranlı bir alışveriş uygulaması. Ürün listeleme, ada göre arama, ürün detayı görüntüleme ve ortak sepet yönetimi içerir.

## Özellikler

- **Ürün Listesi ve Arama:** Yerel veri kaynağından ürün görseli, adı, fiyatı ve stok durumu listelenir; ada göre anlık filtreleme yapılır.
- **Ürün Detayı:** Dinamik rota (`app/urun/[id].jsx`) ile seçilen ürünün detayları görüntülenir, adet seçimi yapılır ve sepete eklenir.
- **Ortak Sepet Yönetimi:** `SepetContext` sayesinde listeden veya detaydan eklenen ürünler aynı sepette toplanır; adet artırma, azaltma, kaldırma ve sepeti boşaltma işlemleri desteklenir.
- **Stok ve Adet Kontrolleri:** Stokta olmayan ürünler sepete eklenemez, stok sınırı aşılmaz ve adet 1'in altına düşürülmez.
- **Güvenli Alan (Safe Area):** İçerik çentik, durum çubuğu ve başlık altında kalmayacak şekilde `react-native-safe-area-context` ile düzenlenmiştir.

## Dosya Yapısı

- `app/_layout.jsx` – Stack gezinme yapısını ve tüm ekranları saran `SepetProvider` bileşenini içerir.
- `app/index.jsx` – Ürün listesi, arama çubuğu ve alt kısımda toplam adet/tutar gösteren sepet erişim barı.
- `app/urun/[id].jsx` – Ürün kimliğine göre detay bilgileri, adet seçimi ve sepete ekleme ekranı.
- `app/sepet.jsx` – Sepetteki ürünlerin listesi, adet güncelleme, kaldırma, sepeti boşaltma ve toplam özeti.
- `components/UrunKarti.jsx` – Ürün görseli, adı, fiyatı, stok bilgisi, detay ve sepete ekleme alanlarını içeren kart bileşeni.
- `components/AdetSecici.jsx` – Adet artırma ve azaltma butonlarını barındıran yardımcı bileşen.
- `components/SepetOzeti.jsx` – Toplam ürün adedi ve toplam tutarı gösteren özet bileşeni.
- `context/SepetContext.jsx` – Ortak sepet `state`'ini ve sepet işlemlerini (`sepeteEkle`, `adetArtir`, `adetAzalt`, `urunKaldir`, `sepetiBosalt`) sağlar.
- `data/urunler.js` – Uygulamada kullanılan yerel ürün dizisi (`P101`, `P102`, `P103`).
- `assets/` – Ürün ve uygulama görselleri.

## Neden Ortak `SepetProvider` Kullanıldı?

Sepet verisinin `app/index.jsx`, `app/urun/[id].jsx` ve `app/sepet.jsx` ekranlarının tamamında aynı anda güncel kalması gerekir. Her ekranda ayrı `useState` tutulursa ekranlar arası geçişte farklı sepetler oluşur. `SepetProvider` ile sepet durumu `app/_layout.jsx` düzeyinde tek bir merkezde tutulduğunda, herhangi bir ekrandan yapılan ekleme, güncelleme veya silme işlemi diğer tüm ekranlara anında yansır.

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
