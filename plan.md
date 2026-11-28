# The Product Person — Adım adım uygulama planı

Son güncelleme: 27 Kasım 2026  
Tasarım kaynağı: [design.md](./design.md) · [Çalışan önizleme](http://localhost:3000)

## Güncel durum

Ana sayfanın referansa dayanan V1 tasarımı artık uygulandı. About, Work, Writing ve yazı detayı aynı görsel sistemle çalışıyor. Blog/admin ve Docker altyapısı hazır. **Genel yön olumlu karşılandı; kullanıcının daha fazla renk isteği V1.1 olarak uygulandı. Sıradaki ortak adım renk revizyonunun değerlendirilmesi; canlı siteye yayın yapılmadı.**

Önceki planda tasarım adımları beklerken CMS/Docker tamamlandı. Bu sıra asıl görsel hedefi geciktirdi. Aşağıdaki plan mevcut sonucu ve kalan kararları esas alır; tamamlanmış teknik işler yeniden başlatılmaz.

## 1. Referansı ve kapsamı anla — tamamlandı

- [x] kristi.digital’in canlı içeriğini, stillerini ve masaüstü görünümünü incele.
- [x] Mevcut siteyi, kaynak kodunu, fotoğrafları ve gerçek içerikleri incele.
- [x] Kişisel marka + kariyer hedefini ve İngilizce dili kesinleştir.
- [x] Blog/admin, temel SEO ve Docker gereksinimlerini ekle.

Çıktı: design.md içindeki referans → özgün uyarlama tablosu ve kapsam.

## 2. Çalışan ilk tasarımı hazırla — V1 uygulandı

- [x] Krem zemin, büyük başlık, mint portre çerçevesi, sarı/lila vurgular.
- [x] Gerçek portre, kişisel etiketler, Work ve CV butonları.
- [x] Masaüstü ve mobil navigasyon, görünür odak, Escape ile menüyü kapatma.
- [x] Gerçek proje vitrini, yaklaşım kartları, kişisel bölüm ve yazı vitrini.
- [x] Görünür etiketli, gönderiliyor/başarı/hata durumlu iletişim formu.
- [x] About, Work, Writing ve yazı detayını ortak tasarıma uyarlama.
- [x] Tasarım kararlarını kodda kullanılan değerlerle design.md’ye yazma.

Çıktı: localhost:3000 üzerinde çalışan site; `test-results/home-desktop.png` ve `home-mobile.png`.

## 3. İlk ekranı birlikte değerlendir — sıradaki ortak adım

- [ ] “Product mind. People first.” başlığının konumlandırmasını değerlendir.
- [ ] Krem/mint/lila/sarı paletin ve grafik yoğunluğunun uygunluğunu değerlendir.
- [ ] Portre çerçevesi, kişisel etiketler ve yeni yazı tabanlı marka işaretini değerlendir.
- [ ] Geri bildirimi uygula; yeni masaüstü ve mobil ekranla tekrar göster.

Genel yön kullanıcı tarafından uygun bulundu. Daha belirgin mint, lila, mercan ve açık mavi dağılımı uygulandı; detay seçimleri henüz kesinleşmedi. Tek seferde tüm siteyi kararlaştırmak yerine önce ilk ekran kesinleştirilir.

## 4. İçeriği ve bölüm sırasını kesinleştir

- [x] Eski sitenin herkese açık bir projesini ve bir yazısını görselleriyle aktar.
- [x] Eksik içeriği sahte proje, yorum veya metrikle doldurmadan gerçek kayıtları göster.
- [ ] Ana sayfadaki bölüm sırasını birlikte değerlendir.
- [ ] Güncel rol, CV, biyografi ve deneyim tarihlerini kullanıcıyla kontrol et.
- [ ] Endeksa / Kbox için ayrıca yayınlanabilir vaka çalışmaları seç.
- [ ] Ek vaka çalışması gerekiyorsa görsel, katkı ve doğrulanmış sonuçları toparla.

Mevcut proje: Today I Learned. Mevcut yazı: The Art of Software Development. Özel veya taslak eski backend kayıtlarına erişilmedi.

## 5. Blog, admin, SEO ve Docker — uygulandı

- [x] Strapi istemcisini kaldır; Payload CMS + PostgreSQL’e geç.
- [x] Yazı editörü, kategori, etiket, medya, taslak, sürüm geçmişi ve yayın akışını kur.
- [x] Yetkili önizleme; public erişimde taslakların korunması.
- [x] SEO başlığı/açıklaması, canonical, paylaşım görseli, noindex ve yapısal veri.
- [x] Temiz blog URL’leri, eski URL/slug yönlendirmeleri, sitemap ve robots.
- [x] Site ayarları, CV, iletişim bağlantıları ve proje yönetimi.
- [x] Docker imajı, Compose, otomatik migration, sağlık kontrolü, kalıcı veri/medya.
- [x] Ayrı test ortamında admin ve yayın yaşam döngüsünü doğrula.
- [x] Container yeniden oluşturma sonrasında veri ve görsel kalıcılığını doğrula.
- [x] Kurulum, yedekleme ve yönetim kullanımını README’ye yaz.

## 6. Doğrulama ve son tasarım incelemesi

- [x] Üretim Docker derlemesi, TypeScript ve ESLint.
- [x] Ana sayfa, About, Work, Writing ve yazı detayında 360 / 390 / 768 / 1024 / 1440 px taşma kontrolü: 25 kontrol başarılı.
- [x] Chrome’da sayfa hatası yok; her sayfada tek H1.
- [x] Mobil menü açma, Escape ile kapanma ve odağın düğmeye dönmesi.
- [x] Contact bağlantısının hedefi ve menünün bağlantı sonrası kapanması.
- [x] CV 200/PDF, form etiketleri, tarayıcı required/email doğrulaması.
- [x] Admin’in ilk kullanıcı kurulum ekranı korunuyor; kullanıcı ortamında test hesabı açılmadı.
- [ ] Son görselleri kullanıcıyla değerlendir ve geri bildirimi uygula.
- [ ] Yayın öncesi performans ve erişilebilirlik ölçümünü tamamla.

Tasarım kontrol sonucu: `test-results/design-checks.json`. Formdan gerçek mesaj gönderilmedi; gerçek teslimat testi yapılmış sayılmaz. Önceki CMS doğrulamasında 7 birim kontrolü ve 2 Chrome senaryosu geçti. Yeni tasarım aşamasında CMS yaşam döngüsü senaryoları tekrar çalıştırılmadı.

## 7. Yayına hazırla ve yayın kararını al

- [ ] Yerel admin hesabını site sahibi oluştursun.
- [ ] Üretim domaini, HTTPS, kalıcı depolama ve yedek planını yapılandır.
- [ ] Parola sıfırlama için SMTP’yi yapılandır.
- [ ] Tam yedekten geri yükleme denemesi yap; önceki aşamada yedek alındı, tam geri yükleme denenmedi.
- [ ] Kullanıcıyla somut son sürümü değerlendir ve yayın kararını al.
- [ ] Yayın kararı sonrasında dağıtım ve canlı temel akış kontrolü.
- [ ] Search Console ve sitemap gönderimini site sahibinin hesabıyla ele al.

Yerel çalışma adresleri: site `http://localhost:3000`, yönetim `http://localhost:3000/admin`. Ayrı CMS test ortamı durduruldu; kayıtları silinmedi. Canlı theproductperson.com bu çalışma sırasında değiştirilmedi.

## V1.1 — Renk geri bildirimi

- [x] Sarı ağırlığını azalt; mint, lila ve mercanı ilk ekrana taşı.
- [x] Bölüm zeminlerine yeşil ve açık mavi ekle; design.md paletini güncelle.
- [ ] Yeni renk dağılımını kullanıcıyla değerlendir.

## CV bölümü — kullanıcı isteği

- [x] Kişisel tanıtım ile yazılar arasına ayrı CV bölümü ekle.
- [x] PDF görüntüleme ve indirme bağlantılarını mevcut CMS alanına bağla.
- [x] Footer’dan bölüme erişim ekle; yükleme adımlarını README ve panel açıklamasına yaz.
- [ ] Site sahibi güncel CV’sini panelden yükleyip seçsin.

## Ayrı CV sayfası

- [x] `/cv` adresinde site tasarımıyla uyumlu PDF görüntüleme sayfasını oluştur.
- [x] Ana sayfa, About, üst menü ve footer bağlantılarını bu sayfaya yönlendir.
- [x] İndirme ve ayrı sekmede PDF açma seçeneklerini koru; sitemap’e ekle.

## Railway yayını — 28 Kasım 2026

Kullanıcı Railway’e deploy edilmesini istedi; yayın yetkisi verildi. Hesap erişimi henüz sağlanmadığı için Railway üzerinde servis veya domain oluşturulmadı.

- [x] `railway.json`: Docker builder, sağlık kontrolü ve yeniden başlatma ayarları.
- [x] Kalıcı medya için root mount hazırlığı ve web sunucusunda UID/GID 1001.
- [x] İlk admin’in ortam değişkenleriyle oluşturulması; mevcut kullanıcılar korunur.
- [x] Üretim build, lint, TypeScript ve 11 otomatik kontrol başarılı.
- [x] Ayrı sıfır veritabanında kurulum, admin girişi, içerik migration’ları ve PDF yüklemesi doğrulandı.
- [x] Test container’ları yeniden oluşturuldu; tek admin, tek yazı/proje ve PDF’in aynı baytlarla korunduğu doğrulandı.
- [x] Yerel veritabanı ve medya yedeği alındı; test ortamı kullanıcı ortamından ayrı.
- [ ] Railway hesabına erişim kur.
- [ ] Railway projesi, PostgreSQL, web servisi ve medya volume oluştur; sırları tanımla.
- [ ] Güncel kaynak kodunu deploy et ve Railway URL’sinde doğrula.
- [ ] Admin giriş bilgilerini özel kanalla teslim et; ilk giriş sonrası bootstrap sırlarını kaldır.
- [ ] Son alan adı ve DNS geçişini tamamla.

## Framer Motion ve blog vitrini

- [x] `framer-motion` bağımlılığını ekle.
- [x] Fotoğrafı çerçeve içine alttan getir; isim etiketini hareketlendir; yıldızı döndür.
- [x] Proje, yaklaşım ve blog kartlarına hover/klavye odak hareketleri ekle.
- [x] Ana sayfa yazı alanını renkli Featured blog posts vitrinine dönüştür; CMS öncelik seçimini bağla.
- [x] Azaltılmış hareket, döngüleri durdurma ve ekran dışında duraklatma davranışlarını uygula.
- [x] Tarayıcıda hareketleri, mobil düzeni ve bağlantıları doğrula.

Railway yayını kullanıcının bekleme talebiyle durmaya devam ediyor; bu değişiklikler yerel site içindir.

Framer Motion doğrulaması: portre girişi, yıldız dönüşü, isim salınımı, durdur/devam ettir, ekran dışında duraklama, kart hover/klavye odağı, azaltılmış hareket, JavaScript kapalıyken görünür içerik ve blog bağlantısı kontrol edildi. Altı genişlikte taşma yok; tarayıcı hatası yok. Sonuç: `test-results/motion-checks.json`. Docker build, TypeScript ve ESLint başarılı.

## FAQ ve araç logoları — 28 Kasım 2026

- [x] Kullanıcıyla soru sayısını ve sekiz markayı netleştir.
- [x] Dört sekme, her sekmede beş İngilizce soru ve açılır cevaplar ekle.
- [x] Blog vitrinini sarı zeminde beyaz kartlarla yenile; tek/çift yazı düzenini koru.
- [x] Sekiz SVG araç logosunu farklı bölümlere, salınan renkli kutular içinde ekle.
- [x] Tüm sürekli hareketleri ortak durdur/devam ettir kontrolüne bağla.
- [x] Docker localhost görünümünde FAQ, mobil düzen, animasyon ve ikinci blog yazısı senaryosunu doğrula.

Railway yayını hâlâ kullanıcının isteğiyle beklemede.

Doğrulama: dört sekmede 20 cevap açılıp kapandı; ok tuşları ve Home/End çalıştı. Sekiz SVG yüklendi; ortak durdurma/devam, ekran dışında duraklama ve azaltılmış hareket kontrol edildi. 360, 390, 601, 768, 1024 ve 1440 px genişliklerde yatay taşma yok. Ayrı yerel CMS testinde taslak görünmedi; ikinci yayın iki eşit sütuna geçti, mobilde alt alta dizildi; geçici yazı kaldırıldı ve test container’ları durduruldu. Sonuçlar `test-results/faq-stickers-checks.json` ve `test-results/featured-layout-checks.json`.

## Logo konum revizyonu

- [x] Figma’yı sola ve OpenAI’yi aynı yükseklikte sola taşı.
- [x] Jira’yı krem/yeşil bölüm sınırında iki zemine taşacak şekilde konumlandır.
- [x] Güncel Docker sürümünde masaüstü ve mobil yerleşimleri doğrula: 390, 768 ve 1440 px; üç konum doğru, yatay taşma yok.

## Footer, subscribe, ürün çizimleri ve blog alan adı

- [x] Referansları ve Google'ın alt alan adı/URL taşıma rehberlerini incele.
- [x] Footer'ı gerçek sayfalarla ve tepeye dönen hover'lı marka düğmesiyle yenile.
- [x] Blog navigasyonuna animasyonlu, ana siteye dönen gözler ekle.
- [x] Dört özgün ürün yönetimi çizimini sayfaya dağıt.
- [x] Subscribe sayfasını ve Payload Aboneler koleksiyonunu oluştur.
- [x] Alt alan adı için yönlendirme, canonical, sitemap ve bağlantı yapılandırmasını hazırla.
- [x] Tip/lint kontrolleri ve 14 birim kontrolünü çalıştır.
- [x] Ayrı Docker test ortamında kayıt, erişim, yönlendirme ve mobil görünümü doğrula.
- [x] Güncel localhost sürümünü başlat ve son görsel kontrolü yap.
- [ ] Railway yayını devam ettiğinde gerçek blog DNS/HTTPS geçişini yap (kullanıcı bekletiyor).

Son doğrulama: gerçek form kaydı, izin alanları, tekrar kayıt, çıkış durumunun korunması, anonim erişimin engellenmesi, 308 yönlendirme, canonical/JSON-LD/sitemap, footer hover ve tepeye dönüş, gözlerin imleç takibi ve ana sayfa bağlantısı başarılı. 360/390/768/1024/1440 px taşma yok, tarayıcı hatası yok. Geçici abone silindi, test ortamı durduruldu. Rapor: `test-results/newsletter-blog-checks.json`.

## Resume 2026 ve blog yayın sayfası

- [x] Sağlanan PDF'i oku; deneyim, başarı, eğitim ve yetkinlik eksiklerini belirle.
- [x] Ana sayfa/About/FAQ metinlerini güncelle; yeni PDF'i CV akışına bağla.
- [x] Blog'a Start here, kategori rafları, abonelik alanı ve Browse everything ekle.
- [x] Admin'de raf sırası, renk, açıklama, görünürlük ve kart sayısı alanlarını ekle.
- [x] TypeScript ve ESLint doğrulaması.
- [x] Docker migration ve tarayıcıda CV, kategori rafları ve filtreleri doğrula.

Doğrulama: admin kategori sırası/renk/görünürlüğü, kategori arşiv bağlantıları, 2026 PDF birebir bayt eşleşmesi, EmlakJet/Endeksa rolleri ve eğitim alanları başarılı. 390/768/1440 px taşma ve tarayıcı hatası yok. Rapor: `test-results/editorial-checks.json`. Yerel Docker güncellendi; Railway beklemede.

## Fizzhall case study — 28 November 2026

- [x] Review Layers visual reference and live Fizzhall flows.
- [x] Implement product-perspective case study with six product surfaces, including Cocktail Listing and Insights & Guides.
- [x] Connect homepage/project cards, CMS project record and canonical/sitemap metadata.
- [x] Complete Docker and responsive browser verification: 320/390/768/1440 px, screenshot dialogs, image loading, links, canonical, sitemap, unknown-route 404 and reduced motion. Evidence: test-results/fizzhall-checks.json.
- [ ] Later editorial decision with Özer: timeline, evidence of specific decisions, and measured outcomes. Do not invent these.
