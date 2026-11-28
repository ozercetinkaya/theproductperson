import Link from 'next/link'

export default function Welcome() {
  return <section className="cms-welcome">
    <p className="cms-eyebrow">THE PRODUCT PERSON / YÖNETİM</p>
    <h1>Fikirlerini yayına taşı.</h1>
    <p>Yazını oluştur, taslak olarak geliştir ve hazır olduğunda yayınla. SEO alanları ve önizleme her yazının yanında.</p>
    <div className="cms-quicklinks">
      <Link href="/admin/collections/posts/create">Yeni yazı oluştur ↗</Link>
      <Link href="/admin/collections/posts">Yazılarım</Link>
      <Link href="/admin/collections/media">Medya kütüphanesi</Link>
      <Link href="/" target="_blank" rel="noopener noreferrer">Siteyi görüntüle ↗</Link>
    </div>
  </section>
}
