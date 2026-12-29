# necmeddincunedioglu.com — Kişisel Web Sitesi

Necmeddin Cunedioğlu'nun kişisel sitesi: projeler, yazılar ve kitaplık. HTML, CSS ve
JavaScript ile statik olarak geliştirilmiştir; herhangi bir build adımı gerektirmez.

**Sitenin bugünkü hâli:** Aralık 2026'da içerik sıfırlandı. Projeler ve kişisel bilgiler
duruyor; yazı ve kitap listeleri bilinçli olarak boş. Düzen ve altyapı yerinde, içerik
zamanla elle eklenerek büyüyecek. Boş bölümler sitede kendiliğinden gizlenir.

## İçerik

- **Ana Sayfa**: Kısa tanıtım, "Şu sıralar" bloğu, son yazılar (boşken gizli), raftan dört
  kitap (boşken gizli) ve seçili ürünler
- **Yazılar**: Teknik olan olmayan bütün içerik tek akışta; tür (Hepsi / Yazılar / Teknik),
  etiket ve arama ile süzülür. Ayrı bir Teknik sayfası yok; `teknik.html` yalnızca
  `yazilar.html?tur=teknik` adresine yönlendiren bir kalıntıdır. **Şu an boş.**
- **Kitaplık**: Okunan kitaplar ve okuma listesi; durumuna göre süzülebilir. **Şu an boş.**
- **Hakkımda**: Anlatı biçiminde tanıtım — neyle uğraştığım, nasıl çalıştığım, kısa yol haritası ve araçlar
- **Projelerim**: Filtrelenebilir proje galerisi (Yapay Zeka / Web Uygulaması) ve proje detay sayfaları

İletişim kanalları ayrı bir sayfada değil, her sayfanın altındaki footer'da.

## Yeni yazı / not eklemek

Tüm içerik listesi tek bir dosyadan okunur: `data/posts.json`.

1. `sablon-yazi.html` dosyasını `yazi-kisa-slug.html` adıyla kopyala.
2. Başlığı, `meta description`, canonical/OG adreslerini ve tarihi güncelle;
   `<meta name="robots" content="noindex">` satırını sil.
3. Gövde metnini `.post-body` içine yaz.
4. `data/posts.json` içindeki `icerikler` listesine kaydı ekle:

```json
{
  "slug": "kisa-slug",
  "url": "yazi-kisa-slug.html",
  "tur": "yazi",
  "baslik": "Başlık",
  "ozet": "Listede görünecek iki cümlelik özet.",
  "tarih": "2026-09-01",
  "etiketler": ["etiket-1", "etiket-2"],
  "sure": 5
}
```

- `tur`: `"yazi"` ya da `"teknik"`. İkisi de aynı akışta listelenir; tür yalnızca
  süzgeci ve satırdaki "Teknik" rozetini belirler.
- İsteğe bağlı `durum` alanı içeriğin olgunluğunu gösterir: `fikir` | `gelisiyor` | `olgun`.
  `guncelleme` tarihi de eklenebilir.
- Kayıt eklendiği anda ana sayfadaki "Son Yazılar" ve `yazilar.html` listesi kendiliğinden
  güncellenir; tür ve etiket süzgeçleri de kayıtlardan otomatik üretilir.
- İçerik listesi boşken ana sayfadaki "Son Yazılar" bölümü kendiliğinden gizlenir.
5. `python3 tools/uret.py` çalıştır — `sitemap.xml` ve `rss.xml` yeniden üretilir.

### Bir yazıyı yayından almak (silmeden)

Kaydı `icerikler` listesinden çıkarıp `_taslaklar` listesine taşı. Ne `js/posts.js` ne de
`tools/uret.py` bu listeyi okur; yazı listelerden, ana sayfadan, `sitemap.xml` ve `rss.xml`
dosyalarından düşer ama HTML dosyası ve tüm metadata yerinde kalır. Yazı dosyasına da
`<meta name="robots" content="noindex">` ekle. Geri almak için kaydı `icerikler`e taşı,
noindex satırını sil ve `python3 tools/uret.py` çalıştır.

## Uzun yazı ve izleme notu düzeni

Uzun yazılar için ek bir okuma düzeni var. Kullanmak için sayfaya `css/okuma.css` ile
`js/okuma.js` ekle ve makaleyi `<article class="post-article okuma">` olarak aç. Depoda
şu an örnek bir yazı yok; aşağıdaki parçalar hazır bekliyor.

Hazır parçalar:

| Parça | Nasıl kullanılır |
| --- | --- |
| Okuma ilerleme çubuğu | `<div class="reading-progress"><span></span></div>` — `<body>`in ilk çocuğu |
| Dizi rozeti | `<span class="post-kicker">…</span>` — başlığın üstünde |
| Giriş cümlesi | `<p class="post-dek">…</p>` |
| İçindekiler | `<nav class="post-toc">` + `<ol>` içinde `#kimlik` bağlantıları; geniş ekranda sola sabitlenir, dar ekranda kart olur. Bölüm `<h2>`lerine `id` vermeyi unutma |
| Video kartı | `<div class="watch-card">` içinde `<div class="video-embed" data-video="YT_KIMLIK">`; kapak görseline tıklanana kadar YouTube yüklenmez |
| Zaman damgası | `<a class="stamp" href="https://youtu.be/…?t=255">` — paragraf içinde videoya derin bağlantı |
| Not kutusu | `<div class="note-block"><span class="note-label">Kendime not</span>…</div>` |
| Vurgu alıntısı | `<blockquote class="pull-quote">… <cite>Kaynak</cite></blockquote>` |
| Kapanış listesi | `<div class="takeaways"><h2>…</h2><ol>…</ol></div>` |
| Kaynak notu | `<p class="source-note">…</p>` |
| Şekil çerçevesi | `<figure class="figure">` + `.figure-head` (başlık/açıklama) + `<figcaption class="figure-caption">` |
| Tablo | `<div class="table-scroll"><table>…</table></div>` — dar ekranda kendi içinde yatay kayar |

Bölüm `<h2>`leri kendiliğinden `01`, `02` diye numaralanır; `.takeaways` içindeki başlık
numaralanmaz.

### Etkileşimli şekiller

`js/sekil.js` ekli olduğunda iki şekil kendiliğinden çalışır. İkisi de yalnızca ilgili öğe
sayfada varsa devreye girer, yoksa hiçbir şey yapmaz.

- **Soyutlama merdiveni (akordiyon):** `<figure class="figure" data-katmanlar>` içinde
  `.layer` blokları. Her blokta bir `.layer-toggle` düğmesi (`aria-controls` ile gövdeye bağlı)
  ve `hidden` başlayan bir `.layer-body`. Hep bir katman açık kalır.
- **Amdahl grafiği:** `<figure class="figure" data-amdahl>` içinde bir `input[type=range]`,
  `.chart-curve` yolu olan bir SVG ve `data-cikti="tavan|64|verim"` taşıyan okuma kutuları.
  Eğri, üst sınır çizgisi ve özet metni kaydıraç oynadıkça yeniden hesaplanır.
- **"Kendini tart" testi:** `<figure class="figure" data-kalibrasyon>` içinde `<ol class="quiz">`
  ve her soru için `<li class="quiz-item" data-dogru="dogru|yanlis">`. Soruda iki düğme grubu
  bulunur: `.quiz-cevap` (`data-cevap`) ve `.quiz-emin` (`data-emin="1|2|3"`), ayrıca `hidden`
  başlayan bir `.quiz-exp` açıklaması. Alttaki `.quiz-go` düğmesi cevapları açar ve
  `.quiz-result` içine emin olma / doğru bilme karşılaştırmasını yazar.
- **Üç adımlı döngü şeması** (JS gerekmez): `.chart-canvas` içinde `.cycle-node`, `.cycle-text`,
  `.cycle-arrow`, `.cycle-head` sınıflı bir SVG; altında `.cycle-notes` kart ızgarası.

## Tasarım

Arayüz, "dijital bahçe" tasarım paketine göre kurulmuştur: kâğıt zeminli, ince çizgilerle
bölünmüş, editoryal bir düzen.

- **Renkler:** kâğıt `#faf9f6`, mürekkep `#1a1a1a`, orman yeşili `#3f5948`, yaprak yeşili `#52705b`,
  çizgi `#dcd9d0`. Raf kapaklarında kil `#a9553f`, kum `#d5c6a7`, is `#292a2a`.
- **Tipografi:** başlıklar ve yazı gövdesi Newsreader (serif), arayüz metinleri DM Sans.
  Değişkenler: `--serif`, `--sans`.
- **Kitap rafı:** kapaklar görsel değil, tipografiktir: `.book-cover` üzerine ton rengi ve
  ince bir doku bindirilir. Renkler `data/kitaplar.json` içindeki `ton` alanından gelir.
- **Düzen:** `.site-shell` (en çok 1440 piksel) + `.topbar` / `.site-footer`; bölümler
  `.content-section` ile ince çizgilerle ayrılır. Yazı sayfalarında okuma kolonu 720 piksel.
- **İkon yok:** oklar tek bir satır içi SVG (`.arrow-icon`), sosyal bağlantılar metin olarak.
  Font Awesome bağımlılığı kaldırıldı.
- Tek tema (kâğıt) vardır; açık/koyu tema değiştirici ve `js/theme.js` kaldırılmıştır.
- Tamamen responsive: 900 piksel altında gezinme yatay kayan bir şeride döner.

## Kitaplık

Raf `data/kitaplar.json` dosyasından okunur ve `js/kitaplik.js` ile basılır. Tüm liste
`kitaplik.html` sayfasında; ana sayfada yalnızca ilk dört kitap görünür. Her kayıt şöyle:

```json
{
  "baslik": "Ego Düşmanındır",
  "yazar": "Ryan Holiday",
  "not": "Rafta neden durduğuna dair kendi cümlen.",
  "durum": "okudum",
  "kapak": "clay"
}
```

- `durum`: `okudum` | `okuyacagim`. `okuyacagim` olanlarda kartta "Okuma listesinde"
  etiketi çıkar.
- `kapak`: kapak rengi — `clay` | `forest` | `sand` | `ink`.
- `isaret` (isteğe bağlı): kapağın köşesindeki harf; yazılmazsa başlığın ilk harfi kullanılır.
- `not` isteğe bağlıdır; yazılmazsa kart yalnızca kapak ve künye gösterir.
- Sıralama JSON'daki sıradır.

Rafı basan `<div class="book-grid" data-book-shelf>` şu öznitelikleri tanır:
`data-limit="4"` (en fazla kaç kitap), `data-durum="okudum"` (yalnızca o durum),
`data-filtre="true"` (durum süzgeci kurulsun). Süzgeç düğmeleri sayfaya elle yazılmaz;
`kitaplik.html` içindeki `<div class="book-filters" data-book-filter hidden>` kabına
verideki durumlardan üretilir — listede tek bir durum varsa süzgeç hiç görünmez.
Süzgeçsiz bir raf boş kalırsa bölüm kendiliğinden gizlenir.

## SEO & Paylaşım

- Her sayfada `meta description`, canonical, Open Graph ve Twitter Card etiketleri
- `img/og-cover.jpg` — sosyal medya paylaşım görseli (1200×630)
- `favicon.png`, `apple-touch-icon.png`
- `sitemap.xml`, `rss.xml` ve `robots.txt` (ilk ikisi `tools/uret.py` ile üretilir)
- Yazı ve not sayfalarında JSON-LD `BlogPosting` şeması
- Ana sayfada JSON-LD `Person` şeması
- Google Analytics (gtag)

## Dosya Yapısı

```
/
├── index.html               # Ana sayfa
├── hakkimda.html            # Hakkımda
├── projelerim.html          # Proje galerisi
├── kitaplik.html            # Kitaplık (durum süzgeci)
├── proje-*.html             # Proje detay sayfaları
├── yazilar.html             # Tek akış (tür + etiket süzgeci + arama)
├── teknik.html              # Eski adresi koruyan yönlendirme (noindex)
├── yazi-*.html              # Tekil içerik sayfaları (şablondan üretilir)
├── sablon-yazi.html         # Yeni yazı şablonu (noindex)
├── data/posts.json          # Tüm yazı ve notların listesi
├── data/kitaplar.json       # Ana sayfadaki kitaplık rafı
├── tools/uret.py            # sitemap.xml + rss.xml üreteci
├── rss.xml                  # (üretilir — elle düzenleme)
├── favicon.png / apple-touch-icon.png
├── sitemap.xml / robots.txt
├── img/                     # Optimize edilmiş görseller (kapaklar, profil, logo, og)
├── css/
│   ├── style.css            # Tasarım değişkenleri, üst çubuk, giriş, kitap rafı, alt bilgi, 404
│   ├── hakkimda.css
│   ├── projelerim.css
│   ├── kitaplik.css         # Kitaplık sayfası (süzgeç + raf aralıkları)
│   ├── proje-detay.css
│   ├── blog.css             # Yazı akışı, tür/etiket süzgeçleri, tekil yazı sayfası temeli
│   └── okuma.css            # Uzun yazı düzeni (ilerleme çubuğu, içindekiler, video kartı, şekiller)
└── js/
    ├── script.js            # Alt bilgideki yıl, proje galerisi
    ├── projelerim.js        # Proje filtreleme
    ├── posts.js             # data/posts.json'u okuyup akışı basar; tür + etiket süzgeci, arama
    ├── kitaplik.js          # data/kitaplar.json'u okuyup rafı basar; durum süzgeci
    ├── okuma.js             # Okuma ilerleme çubuğu, içindekiler takibi, tıklayınca yüklenen video
    └── sekil.js             # Etkileşimli şekiller (soyutlama merdiveni, Amdahl grafiği)
```

## Notlar

- Sitede kişisel fotoğraf kullanılmıyor; görsel kimlik daire içindeki NC harfleri ve kâğıt/orman
  yeşili palet üzerinden kurulu.
- Proje kapakları: canlı sitelerin ekran görüntüleri (PomoStat, UseToolSuite, Pratik
  İngilizcem), Hisse Danışmanı'nın gerçek ekranları ve YouTube tanıtım videolarının
  kapakları (NTradeWeb, Fizyoterapi AI).
- Hisse Danışmanı ekranlarında (`img/fintech-*.webp`) portföydeki işlemler örnektir; gerçek
  defterle görüntü alınmaz. `-kesit` geniş ekranın, `-yakin` telefonun yakın planı; soneksiz
  dosya tıklayınca açılan tam ekran.
