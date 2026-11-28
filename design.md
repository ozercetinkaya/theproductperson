# The Product Person — Tasarım dokümanı

Son güncelleme: 27 Kasım 2026  
Durum: Kullanıcı genel tasarım yönünü uygun buldu; daha fazla renk istedi. V1.1 renk revizyonu uygulandı, inceleme bekliyor.  
Plan: [plan.md](./plan.md) · Yerel önizleme: [localhost:3000](http://localhost:3000)

## 1. Amaç ve birlikte çalışma biçimi

Özer Çetinkaya’nın kişisel markasını, portfolyosunu ve kariyer fırsatlarını birlikte destekleyen İngilizce bir site. İlk ekranda kişinin yaklaşımı anlaşılmalı; çalışmalarına, CV’sine ve iletişime kolayca ulaşılmalı.

Kullanıcı kristi.digital’e benzer, bire bir kopya olmayan bir tasarım istedi. Blog/admin ve Docker talepleri bu görsel hedefe ek gereksinimlerdir. Önceki çalışmada teknik altyapıya öncelik verilip ana sayfa dönüşümü eksik bırakıldı. Bu sürümde tasarım çalışan siteye taşındı; aşağıdaki görsel seçimler **inceleme önerisidir, kullanıcı onayı değildir**.

Karar verme yöntemi: çalışan masaüstü ve mobil ekranı göster → renk, başlık, portre ve bölüm sırasını birlikte değerlendir → geri bildirimi uygula → yayın öncesi son kontrol. Rutin uygulama işleri bu değerlendirmeyi beklerken ilerleyebilir; canlı yayın ayrı bir karardır.

## 2. Kesinleşen kapsam

| Konu | Karar |
| --- | --- |
| Amaç | Kişisel marka / portfolyo + kariyer |
| Dil | Site İngilizce, çalışma dokümanları Türkçe |
| Referans | [kristi.digital](https://kristi.digital/) tasarım dili; özgün uyarlama |
| Sayfalar | Ana sayfa, Work, About, Writing, yazı detayı, iletişim |
| Yönetim | Strapi kaldırıldı; Payload CMS, Türkçe / İngilizce admin, PostgreSQL |
| Çalıştırma | Docker Compose, kalıcı veritabanı ve medya |
| SEO | Yazıya özel metadata, temiz URL, yönlendirmeler, sitemap, robots ve yapısal veri |

## 3. Referans → özgün uyarlama

Referansın canlı sayfası, CSS’i ve masaüstü ekranı incelendi. Üst klasördeki `index.html` / `index.css` yalnızca inceleme malzemesidir; uygulama `theproductperson/` içindedir.

| Referansta görülen | Bu sitede uygulanan |
| --- | --- |
| Çok büyük, koyu, geometrik başlık | Yerel Inter 900; “PRODUCT MIND. PEOPLE FIRST.” |
| Sıcak açık arka plan | Krem `#F7F4EE`, koyu yeşile yakın mürekkep rengi |
| Siyah-beyaz portre ve renkli çerçeve | Özer’in kendi portresi, mint kemer, lila isim etiketi |
| Kalın konturlar ve kısa gölgeler | 2 px kontur, 4–5 px kaydırılmış gölge |
| Canlı renk blokları | Sarı aksiyonlar; mint, sarı ve lila yaklaşım kartları |
| Portre etrafında kişisel grafikler | Merak notu, yıldız, isim etiketi; iş arama durumu iddiası yok |
| Kişisel ve doğrudan anlatım | Ürün düşüncesi, gerçek deneyimler, CV ve çalışma vitrini |

Referansın fotoğrafları, lisanslı fontu, sloganları, ikon dosyaları ve Webflow kodu kullanılmaz. Tasarımın ayrışan yönleri: mint portre çerçevesi, metin tabanlı yeni marka işareti, italik serif vurgular, not kâğıdı biçimindeki kişisel bölüm ve satır düzenindeki yazı vitrini.

## 4. V1 tasarım sistemi

**Yön:** Sıcak, güçlü, kişisel. İlk ekranda belirgin grafik karakter; yazı detayında sakin okuma alanı.

| Token | Değer | Kullanım |
| --- | --- | --- |
| Paper | `#F7F4EE` | Ana zemin |
| Ink | `#242824` | Metin ve konturlar |
| Muted | `#555D58` | Açıklamalar |
| Teal | `#006B70` | Odak ve bağlantı etkileşimleri |
| Yellow | `#F4CF60` | Portre alt etiketi, proje etiketi, önceliklendirme kartı |
| Mint | `#9DDBBD` | Portre çerçevesi ve keşif kartı |
| Lilac | `#C4AFF0` | Proje görseli, teslimat kartı, iletişim |
| Coral | `#F29E86` | Ana çalışma butonu, yıldız ve kişisel not |
| Sky | `#E2EDF8` | Ana sayfa yazı vitrini zemini |
| Border | `2px solid Ink` | Buton, kart, görsel çerçeveleri |
| Shadow | `4–5px 4–5px 0 Ink` | Kısa, sert gölge |

- **Yazı:** Yerel Inter 400–900. Ana başlık 900, bölüm başlıkları 800. Bölüm içi seçili kelimeler sistem Georgia italik; ek font isteği yok.
- **Ölçek:** Masaüstü ana başlık en çok 90 px; mobilde ekran genişliğine göre 42–68 px. Bölüm başlıkları 40–60 px, gövde 15–17 px. Makale gövdesi ayrı okuma ölçüsünü korur.
- **Yerleşim:** En fazla 1200 px içerik alanı; masaüstünde geniş boşluk, mobilde 20 px yan boşluk. Bölüm aralıkları 104 / 72 / 58 px.
- **Köşeler:** Buton 6 px, büyük kart 10–14 px. Sadece portre ve küçük etiketlerde daha yuvarlak biçimler.
- **Marka:** Lila daire içindeki yıldız ve “the product person.” yazısı V1 marka önerisidir. Eski logo dosyaları korunmuştur; son marka tercihi birlikte yapılır.
- **Hareket:** Buton hover’da 2 px yaklaşır; içerik giriş animasyonuna bağlı değildir. Azaltılmış hareket tercihi desteklenir.

Uygulama kaynağı: `src/app/site.css`. Admin kendi stil sistemini kullanır; public site CSS’i admin’e taşınmaz.

## 5. Ana sayfa: uygulanan akış

| Sıra | Bölüm | İşlev |
| --- | --- | --- |
| 1 | Üst şerit + navigasyon | Kimlik; Work, About, Writing ve Let’s talk |
| 2 | Hero | İsim, kısa değer önerisi, gerçek portre, çalışmalara kaydırma, CV |
| 3 | Deneyim şeridi | Endeksa, Kbox, Userspots, Intema; önceki deneyim olarak etiketli |
| 4 | Ideas into action | CMS’de yayındaki en fazla iki proje; gerçek ekran görseli ve rol |
| 5 | How I work | İnsanları anla → seçimleri yap → üret ve öğren |
| 6 | Kişisel bölüm | Not kâğıdı görseli, kısa biyografi, About bağlantısı |
| 7 | Thinking out loud | CMS’de yayındaki son üç yazı; yazı yoksa bölüm gösterilmez |
| 8 | İletişim | E-posta, LinkedIn ve etiketli form |
| 9 | Footer | Kısa kimlik, sayfa bağlantıları ve sessiz admin bağlantısı |

### İlk ekran metni

> Hi, I’m Özer. The Product Person.
>
> **Product mind. People first.**
>
> I connect user needs, business goals, and technology to turn complex problems into useful products.
>
> **Explore my work ↓** · **View my CV ↗**

Başlık, açıklama, CV ve iletişim bağlantıları Site ayarları üzerinden yönetilir. Başlıktaki noktayla ayrılan cümleler ayrı satırlara yerleşir. Metin kısa tutulmalı. Yeni varsayılanlar mevcut özel CMS metinlerinin üzerine yazılmaz.

Mobilde metin → butonlar → portre sırası korunur. Portre küçük ekranda gizlenmez. Tek sütuna geçiş 800 px’de; açılır menü 600 px ve altında kullanılır.

## 6. İçerik ve diğer sayfalar

- **Work:** Yayındaki gerçek proje “Today I Learned”, mevcut açıklaması, rolü, araçları, katkıları ve GitHub bağlantısıyla gösterilir. Kartlarda tarayıcı çerçevesi ve lila görsel alanı kullanılır.
- **About:** Gerçek profil fotoğrafı, kısa biyografi ve beş önceki deneyim. İşveren ve tarih bilgileri mevcut site içeriğinden gelir; güncellik yayın öncesi kullanıcıyla kontrol edilir.
- **Writing:** Arama, kategori, sayfalama ve yayın tarihi korunur. Kartlar yeni kontur ve tipografi sistemini kullanır; makale detayının okunabilirliği önceliklidir.
- **İletişim:** Mevcut Formspree entegrasyonu; görünür etiketler, required/email doğrulama, gönderiliyor, başarı ve hata durumları. Gerçek test mesajı gönderilmez.
- **Gerçek içerik sınırı:** İlk aktarımda bir proje ve bir yazı bulundu. Eksikliği doldurmak için sahte proje, yorum, müşteri veya başarı metriği üretilmez.
- **Sonraki içerik kararı:** Endeksa ve Kbox deneyimlerinin ayrıca vaka çalışmasına dönüştürülmesi, paylaşılabilir görsel ve sonuçlar sağlandıktan sonra değerlendirilir.

## 7. Kullanılabilirlik ve erişilebilirlik

- Tek H1, anlamlı bölüm başlıkları, main alanına atlama bağlantısı.
- Klavye odağı görünür; mobil menü Escape ile kapanır ve odak menü düğmesine döner.
- Ana butonlar ve menü hedefleri en az 44 px; form alanlarında mobil yakınlaştırmayı önleyen 16 px yazı.
- Portre ve içerik görsellerinin alternatif metinleri var. Dekoratif grafikler ekran okuyucudan gizlenir.
- Ana içerik sunucuda üretilir. Blog ve proje sorguları yalnızca yayındaki içerikleri alır.
- Ekran kontrolleri: 360, 390, 768, 1024, 1440 px; menü, CV, görseller ve iç bağlantılar.
- Form başarı durumu yalnızca servisten başarılı yanıt geldikten sonra gösterilir; hata durumunda metin korunur ve e-posta alternatifi sunulur.
- Test edilmemiş performans veya erişilebilirlik puanı iddia edilmez.

## 8. Uygulama ve değerlendirme sınırı

Next.js 16 / React 19, Payload CMS ve PostgreSQL mevcut altyapıdır. Docker uygulama ve veritabanını, medya ve kayıtları kalıcı volume’larda çalıştırır. Canlı domain/hosting bu tasarım incelemesinde değiştirilmez.

V1 görsel tasarımı uygulandı; bu tamamlanma, kullanıcı tarafından estetik onay verildiği anlamına gelmez. Sonraki ortak kararlar sırasıyla: **başlık ve portre → renk / grafik yoğunluğu → bölüm sırası → yayınlanacak projeler**. Teknik kullanım için README, ilerleme ve test kaydı için plan.md kullanılır.

## 9. Blog yönetimi, admin ve temel SEO

### Yönetim altyapısı kararı

Kullanıcı Strapi'nin kaldırılmasını ve projenin Docker ile çalışmasını istedi. Bunun için Payload CMS + PostgreSQL seçildi ve `/admin` proje içine entegre edildi. Payload'ın editörü, taslak / otomatik kayıt, sürüm geçmişi, medya kütüphanesi ve SEO eklentisi kullanılıyor. [Payload](https://payloadcms.com/docs/getting-started/what-is-payload).

Docker Compose iki servis içeriyor: uygulama ve veritabanı. İlk açılışta şema geçişleri ve mevcut yayınlanmış içeriğin aktarımı otomatik çalışıyor. Parolalar kurulumda rastgele oluşturuluyor; kullanıcı ilk yönetici hesabını panelde kendisi açıyor. Kullanıcıya ait yönetici parolası kodda veya varsayılan ayarlarda bulunmuyor.

### Önerilen yönetim ekranları

| Ekran | Temel işlevler |
| --- | --- |
| Giriş ve hesap | Yönetici girişi, çıkış, oturum süresi ve parola yenileme akışı; ilk sürüm tek yönetici |
| Yönetim ana ekranı | Yeni yazı oluşturma, son düzenlenen içerikler, gerçek taslak / yayın sayıları |
| Yazılar | Başlıkla arama, durum / kategori filtresi, sayfalama, oluşturma, düzenleme, yayından kaldırma ve silme |
| Yazı editörü | İçerik, kapak, kategori / etiket, SEO alanları, önizleme, taslak kaydetme ve yayınlama |
| Medya | Görsel yükleme / seçme, alt metin ve açıklama; kapak kırpma / odak noktası için desteklenen yöntem |
| Sayfalar ve projeler | Tanımlı ana sayfa metinleri, About içeriği, CV, seçili projeler ve sıralamaları |
| Site ayarları | Site adı, varsayılan SEO açıklaması / paylaşım görseli, sosyal ve iletişim bağlantıları |

Admin dili için başlangıç önerisi Türkçe; yayınlanan içerik İngilizce kalır. Yönetim panelinde sakin yüzeyler, okunaklı alanlar ve belirgin kayıt / yayın durumu öncelikli. Payload paneli Türkçe / İngilizce dil desteği, sade bir karşılama alanı ve hızlı içerik bağlantılarıyla özelleştirildi.

### Yazı oluşturma ve yayınlama akışı

1. Yeni yazı aç, başlık ve içeriği düzenle, kapak ekle.
2. Taslak olarak kaydet; kayıt sonucu ve kaydedilmemiş değişiklikler görünür olsun.
3. SEO ve paylaşım görünümünü kontrol et; yazıyı gerçek site şablonuyla masaüstü / mobil önizle.
4. Yayınla; yazı, liste, ana sayfa seçkisi ve sitemap yeni durumu yansıtsın.
5. Yayındaki yazıda yapılan düzenlemeler tekrar yayınlanana kadar taslakta kalsın. Yayından kaldırma canlı sürümü de kaldırmalı.

Boş başlık / içerik, geçersiz veya çakışan slug ve başarısız görsel yüklemesi alanın yanında açıklanır. Yayınlama, işlem sunucuda tamamlanınca başarılı sayılır. Silme gibi geri alınması zor işlemlerde panel içinde açık bir teyit gösterilir.

### Yazı alanları ve tasarım kontrolü

| Alan grubu | İçerik |
| --- | --- |
| Temel | Başlık, benzersiz slug, kısa özet, yapılandırılmış içerik |
| İçerik blokları | Paragraf, H2 / H3, liste, bağlantı, alıntı, görsel / açıklama, kod ve basit tablo |
| Görseller | Kapak, içerik görselleri, alt metin; onaylı görsel oranları |
| Organizasyon | Bir ana kategori, isteğe bağlı etiketler, yazar, öne çıkarma seçimi |
| Tarihler ve durum | Taslak / yayında bilgisi, ilk yayın ve gerçek güncelleme tarihi; okuma süresi içerikten hesaplanır |
| SEO | SEO başlığı, meta açıklaması, paylaşım başlığı / açıklaması / görseli; gelişmiş canonical ve indeksleme ayarı |

Editörün blokları, sitenin sabit tipografi ve boşluk kurallarını kullanır. Böylece her yazıda tekrar font, renk veya CSS seçmek gerekmez. İçindekiler bölümü H2 / H3 başlıklardan üretilebilir; gösterimi yazı bazında seçilebilir. Kapaklı ve kapaksız yazı düzenleri aynı tasarım sistemiyle çalışır.

Tam sürükle-bırak sayfa oluşturucu bu ilk sürümün önerilen kapsamına dahil değil. Sayfa yönetimi tanımlı alanlar ve bileşenlerle yapılır. Mevcut HTML içerikler tespit edilip desteklenen bloklara dönüştürülür veya izinli etiketlerle güvenli biçimde gösterilir; geçiş sırasında yazılar kaybedilmez.

### SEO: panel alanları ve sitenin üreteceği çıktılar

Yazıya özel başlık, açıklama, canonical ve paylaşım etiketleri Next.js'in sunucu tarafındaki metadata mekanizmasına bağlandı. Editöre alan eklemek tek başına yeterli değil; kaydedilen değerler yayınlanan sayfada ve paylaşım önizlemelerinde kullanılmalı. [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).

| İhtiyaç | Panelde kontrol | Yayınlanan sitede davranış |
| --- | --- | --- |
| Başlık ve açıklama | Düzenlenebilir alanlar ve yaklaşık arama sonucu önizlemesi | Yazıya özel title / description; boşsa başlık ve özetten kontrollü varsayılan |
| Temiz URL | Slug önerisi ve benzersizlik kontrolü | `/blog/[slug]`; eski adreslerden kalıcı yönlendirme |
| Canonical | Otomatik kendi adresi; ileri kullanımda geçerli URL ile değişiklik | Her yazı için tek canonical adres |
| Sosyal paylaşım | Özel paylaşım görseli ve metni; kapak / site varsayılanı kullanılabilir | Open Graph ve sosyal paylaşım kartı etiketleri |
| Keşfedilebilirlik | Yayın ve indeksleme seçimi | Sitemap yalnızca yayındaki, indekslenebilir canonical sayfaları içerir; uygun robots.txt üretilir |
| Yapısal bilgi | Yazar, kapak, gerçek yayın / güncelleme tarihleri | Görünür içerikle eşleşen BlogPosting ve BreadcrumbList verileri |
| Okunabilir içerik | Tek sayfa başlığı, düzenli alt başlıklar ve görsel alt metinleri | Sunucuda üretilen yazı içeriği, anlamlı başlık sırası ve optimize görseller |

Arama sonucu önizlemesi yaklaşık bir gösterimdir; başlık / açıklama uzunluk sayaçları yazım yardımıdır. Google'ın mutlaka aynı metni göstereceği veya belirli bir sıralama sağlayacağı varsayılmaz. [Google SEO başlangıç rehberi](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

Yapısal veriler içerik alanlarından üretilecek ve doğrulanacak. [Google Article / BlogPosting rehberi](https://developers.google.com/search/docs/appearance/structured-data/article). Search Console doğrulaması ve sitemap gönderimi yayın aşamasında site sahibinin mevcut hesabıyla ele alınabilir; ilk sürümde panel içi trafik analitiği zorunlu değil.

### Erişim, veri ve yayın tutarlılığı

- Yönetim ve tüm yazma işlemleri sunucu tarafında kimlik / yetki kontrolü ister. Oturumsuz ziyaretçi yazı oluşturamaz, düzenleyemez veya dosya yükleyemez.
- Taslakların gövdesi ve metadata'sı herkese açık API, sayfa ve sitemap üzerinden açığa çıkmaz. Önizleme yetkili oturum veya süreli, doğrulanan bağlantıyla açılır; public önbelleğe girmez.
- Yönetim ve önizleme sayfaları indekslenmez. `noindex` ve robots kuralları erişim kontrolünün yerine kullanılmaz.
- Gizli API anahtarları tarayıcıya gönderilmez. Payload oturumu, aynı origin CSRF kuralları ve sunucuda yetki denetimi kullanılır.
- İçerik blokları, URL'ler ve yüklenen dosyalar sunucuda doğrulanır. Mevcut ham HTML gösterimi temizleme / güvenli renderer ile ele alınır.
- Yayınlama, güncelleme ve yayından kaldırma; yazı, liste, metadata ve sitemap önbelleklerini tutarlı yeniler. Var olmayan / yayınlanmayan yazı herkese açık adreste 404 döndürür.
- İçerik deposu ve medyanın kalıcı saklanması, yedeklenmesi ve mevcut yazıların geçişi uygulama planına dahil edilir.

Sürüm geçmişi ilk uygulamaya dahil edildi. Zamanlanmış yayın, çok yazarlı onay süreçleri, yorumlar ve AI içerik araçları sonraki sürüm adaylarıdır. İlk sürümün tamamlanması bunlara bağlı değildir.

## 10. Karar günlüğü

| ID | Konu | Durum | Sonuç / sonraki adım |
| --- | --- | --- | --- |
| D01 | Amaç | Kullanıcı kesinleştirdi | Kişisel marka + kariyer |
| D02 | Dil | Kullanıcı kesinleştirdi | İngilizce |
| D03 | Görsel yoğunluk | V1 uygulandı, inceleme bekliyor | Büyük başlık, kontur, kişisel etiketler |
| D04 | Renk ve font | V1 uygulandı, inceleme bekliyor | Krem / mint / sarı / lila, Inter + Georgia |
| D05 | Akış ve CTA | V1 uygulandı, inceleme bekliyor | Work öncelikli, CV ilk ekranda |
| D06 | Başlık ve portre | V1 uygulandı, inceleme bekliyor | Product mind. People first. + mevcut gerçek portre |
| D07 | Proje seçimi | İlk gerçek içerik uygulandı | Today I Learned; yeni vaka çalışmaları ayrıca seçilecek |
| D08 | Altyapı | Uygulandı | Next.js + React + Payload + PostgreSQL |
| D09 | Blog / admin | Kullanıcı istedi; uygulandı | İçerik, görsel, taslak, yayın, SEO |
| D10 | CMS | Uygulandı | Strapi kaldırıldı, Payload `/admin` |
| D11 | Blog URL | Uygulandı | Temiz slug ve eski URL yönlendirmeleri |
| D12 | Yönetim kapsamı | Uygulandı | Yazılar, medya, kategoriler, projeler, site ayarları |
| D13 | Docker | Uygulandı ve önceki aşamada doğrulandı | Kalıcı volume, migration, sağlık kontrolü |
| D14 | Marka işareti | V1 önerisi | Yazı + yıldız; kullanıcının değerlendirmesi bekleniyor |


## 11. Renk revizyonu — V1.1

Kullanıcı geri bildirimi: “evet ama biraz daha renklendir sadece sarı kullanmışsın”. Genel tasarım yönü olumlu karşılandı; bu yanıt tüm metinleri veya marka detaylarını kesinleştirmez.

- İlk ekranda ikinci başlık satırı koyu turkuaz; ana buton mercan, CV butonu mint.
- Üst şerit ve iletişim navigasyon butonu lila; portre zemini daha canlı mint, yıldız mercan.
- Deneyim ve yaklaşım zeminleri açık yeşil; kişisel not mercan; yazı vitrini açık mavi.
- İletişim alanı daha belirgin lila, form gönderme butonu mint. Sarı küçük vurgular ve yaklaşım kartında kalır.
- Krem okuma yüzeyleri, koyu konturlar ve koyu gövde metni renkler arasında tutarlılığı sağlar.

## 12. Ayrı CV bölümü

Kullanıcının isteğiyle ana sayfada kişisel tanıtımdan sonra, yazılardan önce `#cv` bölümü eklendi. Lila belge illüstrasyonu, kısa İngilizce tanıtım, mint “View my CV” ve açık zeminli “Download PDF” butonları kullanılır. Belge çizimi dekoratiftir; gerçek PDF önizlemesi değildir. Footer’da CV bağlantısı bulunur.

Dosya admin → Site ayarları → CV (PDF) alanından seçilir/yüklenir. Kaydedilen aynı dosya hero, CV bölümü ve About bağlantılarına yansır. Yeni dosya seçilene kadar mevcut PDF kullanılır.

## 13. Ayrı CV sayfası

CV görüntüleme akışı `/cv` sayfasına taşındı. Sayfa site navigasyonu içinde açılır; lila araç çubuğu altında PDF gösterilir. İndirme ve yeni sekmede PDF açma seçenekleri bulunur. Tarayıcı gömülü PDF göstermediğinde açık dosya bağlantısı daima erişilebilir. Ana sayfa, About, menü ve footer’daki CV görüntüleme bağlantıları bu sayfaya gider. Dosya kaynağı Site ayarları → CV (PDF) alanıdır.

## 14. Framer Motion ve Featured blog posts — 28 Kasım 2026

Kullanıcı Framer kütüphanesiyle portre girişi, isim etiketi hareketi, dönen yıldız ve kart hover animasyonları istedi. Mevcut React projesine `framer-motion` eklendi.

| Öğe | Davranış |
| --- | --- |
| Portre | Görsel yüklenip alan ilk kez göründüğünde çerçeve içinden alttan yukarı 1,15 saniyede girer; çerçeve taşan kısmı keser |
| Özer etiketi | 4,5 saniyelik döngüde 10 px yukarı/aşağı hareket, 3–8 derece salınım |
| Yıldız | 18 saniyede bir tam tur; sabit hız |
| Kartlar | Framer Motion spring ile 7 px yükselme, büyüyen sert gölge; yaklaşım ve öne çıkan yazılarda hafif eğim |
| Klavye | Kartın bağlantısına odaklanınca aynı yükselme davranışı |
| Hareket kontrolü | Portre döngüleri durdurulabilir; ekran dışında veya sekme gizliyken bekler; azaltılmış hareket tercihinde animasyonlar kapanır |

Ana sayfada mevcut küçük yazı listesi, `#featured-posts` altında belirgin mavi (`#BCDCF3`) zemin, büyük kapaklar ve beyaz konturlu kartlarla yenilendi. İngilizce başlık: “Featured blog posts.” CMS’de “Öne çıkar” işaretli yayındaki yazılar önce, ardından son yayınlar gelir; en fazla iki yazı gösterilir. Tek yazı varsa geniş yatay kart, mobilde tek sütun kullanılır. Sahte içerik eklenmez; yazı yoksa bölüm gizlenir.

Animasyonlar yalnızca ilgili istemci bileşenlerinde çalışır; başlıklar ve yazı içerikleri sunucuda üretilmeye devam eder. JavaScript kapalıyken portre ve kart içerikleri görünür kalır.

## 15. FAQ, geniş blog kartları ve sekiz araç logosu — 28 Kasım 2026

Kullanıcı kararları: dört sekmenin **her birinde beş soru**, toplam 20 soru; Figma, Claude, OpenAI, React, GitHub, Supabase ve Notion önerisine **Jira** eklenerek sekiz logo onaylandı.

- FAQ sekmeleri: About me, How I work, Tools & AI, Working together. İngilizce içerik, renkli aktif sekme, yerel HTML `details/summary` açılır cevaplar. Sekmeler ok tuşları, Home/End ve Tab ile erişilebilir. Yanıt metinleri portföydeki bilgilerle sınırlı; fiyat, teslim süresi veya güncel müsaitlik vaat edilmez.
- Featured blog posts: gönderilen yeni referansa göre sarı (#F8CE46) bölüm zemini, beyaz yuvarlatılmış kartlar, siyah kontur ve sert gölge. Tek yayındaki yazı tam genişlikte; ikinci yazıyla iki eşit sütun. Mobilde tek sütun. CMS sorgusu en fazla iki yayındaki yazıyı getirir ve Öne çıkar tercihini korur.
- Sekiz ayrı yerleşim: hero/Figma, çalışma alanı/React, yaklaşım/Jira, kişisel not/Notion, CV/GitHub, blog/Claude, FAQ/OpenAI, iletişim/Supabase. Bunlar araç etiketleri; müşteri veya ortaklık logoları değildir.
- Kutular Framer Motion ile farklı sürelerde 8 px ve hafif açı salınımı yapar. Sayfa dışındayken veya tarayıcı sekmesi gizliyken bekler. Portredeki “Pause animations” tüm sürekli hareketleri durdurur; azaltılmış hareket tercihinde statik kalırlar.
- Logolar yerel SVG dosyalarıdır; kaynaklar `public/tool-logos/SOURCES.md` içinde kayıtlıdır. Logo geometrisi korunur; renkli kutular sitenin özgün tasarımıdır.

FAQ metinleri `src/data/faq.js` içinde yönetilir; bu aşamada admin paneline yeni bir FAQ koleksiyonu eklenmedi. Metinler kullanıcı incelemesine açıktır.

## 16. Logo konum revizyonu — 28 Kasım 2026

Kullanıcının görsellerle istediği yerleşim: Figma hero metninin altında sola hizalandı. Jira çalışma alanı ile yeşil yaklaşım bölümünün ortak sınırına taşındı; kutu iki zemine de taşar. OpenAI FAQ içinde aynı yükseklikte sola alındı. Mobil yerleşimler ve mevcut salınım davranışları korundu.

## 17. Footer, Product Notes ve ürün illüstrasyonları — 28 Kasım 2026

Kullanıcı referansı: Kristi Digital footer ekran görüntüsü, `blog.kristi.digital/subscribe` ve blog navigasyonu. Yerleşim dili uyarlanır; isim, logo, içerik ve bağlantılar The Product Person'a aittir.

- Footer: geniş kimlik bloğu, hap biçimli özgün marka düğmesi, hover/klavye odağında yükselme ve sert gölge. Tıklayınca geçerli sayfanın en üstüne gider. İsim: Özer Çetinkaya. Unvan önerisi: Product Manager · Product Enthusiast · Curious Builder.
- Quick links: About, My work, CV, FAQ, Contact. Explore: Blog, Newsletter, How I work, Featured posts. Yalnızca mevcut LinkedIn, GitHub ve e-posta bağlantıları kullanılır.
- Blog/subscribe navigasyonu: sarı zemin, özgün Product Notes işareti, gerçek sayfa bağlantıları, arama, Subscribe ve en sağda gözler. Gözler imleci takip eder ve aralıklı kırpılır; ana siteye döner. Hareket azaltma ve ortak durdurma kontrolü korunur.
- Dört ek salınan kutu: Growth (blog vitrini sınırı), Roadmaps (yaklaşım alt sınırı), Discovery (kişisel tanıtım), Experiments (iletişim alt sınırı). Özgün SVG çizimlerdir; marka logoları gibi görünmezler.
- `/subscribe`: kişisel anlatım, büyük başlık, lila kayıt kartı, üç içerik konusu ve CMS'deki gerçek yazılardan önizleme. Hayali abone sayısı, yayın sıklığı veya gönderilmiş bülten örneği kullanılmaz.
- Kullanıcı Beehiiv hesabı olmadığını, kolay yolu tercih ettiğini belirtti. Payload içinde **Aboneler** koleksiyonu eklendi. Form açık izin, sunucu doğrulaması, tekrar kayıt kontrolü, temel istek sınırı ve honeypot kullanır. Liste anonim ziyaretçilere kapalıdır; çıkış/silme talepleri iletişim e-postası üzerinden yönetilir. Bu aşama abone listesi toplar, otomatik/toplu e-posta göndermez.
- `BLOG_URL` boşken mevcut `/blog` adresleri çalışır. Alt alan adı açıldığında kalıcı yönlendirmeler, canonical, dahili bağlantılar, ayrı sitemap ve yapılandırılmış veriler birlikte güncellenir. Analiz ve canlı geçiş adımları `BLOG-DOMAIN.md` içindedir. Railway/DNS henüz değiştirilmedi.

## 18. Resume 2026 ve bağımsız yayın ana sayfası

Kaynak: kullanıcının 28 Kasım 2026 tarihinde verdiği `Ozer Resume 2026.pdf`. CV, içerik kaynağı olarak okundu; içerdiği başarılar kullanıcı tarafından sağlanan beyanlardır.

- Güncel EmlakJet rolü (2026–devam) ve Endeksa Product Manager terfisi (2025–2026) eklendi. Eski Product Owner, Kbox ve Userspots geçmişi korundu ve CV'deki kapsam/sonuçlarla genişletildi.
- Ana sayfa, hero açıklaması, About, FAQ ve site SEO açıklaması güncellendi. About'a altı yetkinlik grubu, dört eğitim, AWS/Interaction Design Foundation sertifikaları ve diller eklendi. Telefon numarası sayfa metinlerine eklenmedi; kullanıcının yayınlanmasını istediği orijinal PDF içinde yer alır.
- Yeni PDF medya koleksiyonuna alınır ve Site ayarları → CV alanına bağlanır. `/cv` ve tüm indirme bağlantıları aynı belgeyi kullanır; dosya yoksa 2026 PDF fallback'i geçerlidir.
- Blog ayrı bir yayın ana sayfasıdır: tanıtım + gerçek abonelik formu, Start here, kategorilere göre ayrı yazı rafları ve Browse everything arşivi. Sarı ana zemin, büyük beyaz kartlar, kapsül başlıklar ve konu filtreleri referansın yapısından uyarlanmıştır.
- Kategoriler admin'de bölüm açıklaması, sıra, görünürlük, renk ve 2/3 kart sayısıyla yönetilir. Başlangıç konuları: Product Management, Discovery & UX, AI & Data, Building & Learning. Mevcut kategoriler silinmez. Her raf yalnızca o kategorinin yayındaki yazılarını çeker; taslaklar görünmez. Yazısız raflarda kısa bir boş durum vardır; sahte makale oluşturulmaz.
- See all posts ilgili kategoriyle arşivi açar. Arama, filtreleme, sayfalama ve alt alan adı/canonical altyapısı korunur.

## Fizzhall product case study — 28 November 2026

- Added `/projects/fizzhall`, reached through homepage Work and the Selected Work listing. Preserve the existing project alongside Fizzhall.
- Direction: the layered cards, bold borders, colour blocks and offset shadows of the supplied Layers reference, adapted to this site's palette. Product screenshots remain Fizzhall's actual UI.
- Story: end-to-end product management ownership (confirmed by Özer), followed by Cocktail Listing, Quiz, Recipe Detail, Events and Weekly Pick. Purple events section; two Tom Collins views for Weekly Pick.
- No invented research, timeline or business metrics. Performance numbers deferred at the owner's request. Evaluation ideas are labelled as future evaluation, not achieved outcomes.
- Screenshots are stored locally, responsive, and enlarge in a native dialog with keyboard dismissal. Motion is limited to hover/focus and respects reduced-motion preferences.
- CMS Projects: optional `caseStudySlug` connects a published project to an authored case study. Card title, summary, image, role, tags, order and publication remain editable in Payload; case study narrative/components are authored in the repository. Adding a slug alone does not create a page.
- SEO: canonical URL, Open Graph, Twitter card, CreativeWork structured data and published-project sitemap entry. Draft/unknown case studies return not found.
- Follow-up: added a sixth surface, Insights & Guides, with both the homepage Learn the Craft preview and the standalone Fizzhall journal. Sky background distinguishes learning from weekly curation.
