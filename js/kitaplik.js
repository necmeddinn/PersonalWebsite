// Kitaplık rafını data/kitaplar.json dosyasından okuyup sayfaya basar.
// Kullanım: <div class="book-grid" data-book-shelf data-limit="4"></div>
//   data-limit="4"        -> en fazla kaç kitap gösterilsin (yoksa hepsi)
//   data-durum="okudum"   -> yalnızca o durumdakiler ("okudum" | "okuyacagim")
//   data-filtre="true"    -> [data-book-filter] kabına durum süzgeci basılır (kitaplik.html)
// Süzgeç düğmeleri veriye bakılarak üretilir: tek bir durum varsa süzgeç hiç görünmez.
// Not: posts.js ile aynı global adları paylaşmamak için her şey bu kapanışın içinde.
(function () {
    let tumKitaplar = [];

    document.addEventListener('DOMContentLoaded', () => {
        const raflar = document.querySelectorAll('[data-book-shelf]');
        if (!raflar.length) return;

        fetch('data/kitaplar.json')
            .then((r) => r.json())
            .then((veri) => {
                tumKitaplar = veri.kitaplar || [];
                raflar.forEach((raf) => {
                    rafiKur(raf);
                    if (raf.dataset.filtre === 'true') suzgeciBagla(raf);
                });
            })
            .catch(() => raflar.forEach(gizle));
    });

    function gizle(raf) {
        const bolum = raf.closest('section');
        if (bolum) bolum.hidden = true;
    }

    // Süzgeç düğmelerini verideki durumlardan üretir; tek durum varsa süzgeç gösterilmez.
    function suzgeciBagla(raf) {
        const kap = document.querySelector('[data-book-filter]');
        if (!kap) return;

        const adlar = { okudum: 'Okuduklarım', okuyacagim: 'Okuma listem' };
        const durumlar = Object.keys(adlar).filter((d) => tumKitaplar.some((k) => k.durum === d));
        if (durumlar.length < 2) return;

        kap.hidden = false;
        kap.innerHTML = [['hepsi', 'Tümü']]
            .concat(durumlar.map((d) => [d, adlar[d]]))
            .map(([deger, ad], i) =>
                `<button class="filter-btn${i === 0 ? ' active' : ''}" type="button" ` +
                `data-durum="${deger}" aria-pressed="${i === 0}">${ad}</button>`)
            .join('');

        const dugmeler = kap.querySelectorAll('.filter-btn');
        dugmeler.forEach((dugme) => {
            dugme.addEventListener('click', () => {
                dugmeler.forEach((d) => {
                    d.classList.remove('active');
                    d.setAttribute('aria-pressed', 'false');
                });
                dugme.classList.add('active');
                dugme.setAttribute('aria-pressed', 'true');
                rafiKur(raf, dugme.dataset.durum);
            });
        });
    }

    function rafiKur(raf, secim) {
        const durum = secim || raf.dataset.durum;
        const limit = parseInt(raf.dataset.limit || '0', 10);

        let kapsam = durum && durum !== 'hepsi'
            ? tumKitaplar.filter((k) => k.durum === durum)
            : tumKitaplar;
        if (limit > 0) kapsam = kapsam.slice(0, limit);

        // Süzgeçsiz raf boşsa bölümü tamamen gizle; süzgeçte boşsa yalnızca not yaz.
        if (!kapsam.length) {
            if (raf.dataset.filtre === 'true') {
                raf.innerHTML = tumKitaplar.length
                    ? '<p class="book-empty">Bu başlıkta henüz kitap yok.</p>'
                    : '<p class="book-empty">Raf şimdilik boş. İlk kitaplar yakında burada olacak.</p>';
            } else {
                gizle(raf);
            }
            return;
        }

        raf.innerHTML = kapsam.map(kitapKarti).join('');
    }

    function kitapKarti(k) {
        const kapak = ['clay', 'forest', 'sand', 'ink'].includes(k.kapak) ? k.kapak : 'forest';
        const isaret = k.isaret || (k.baslik || '?').trim().charAt(0);
        const not = k.not ? `<p class="book-note">“${k.not}”</p>` : '';
        const etiket =
            k.durum === 'okuyacagim'
                ? '<span class="book-flag">Okuma listesinde</span>'
                : '';

        return `
        <article class="book-card">
            <div class="book-cover ${kapak}">
                <span class="book-mark" aria-hidden="true">${isaret}</span>
                <span class="book-cover-title">${k.baslik}</span>
                <span class="book-cover-author">${k.yazar || ''}</span>
            </div>
            <div class="book-info">
                <h3>${k.baslik}</h3>
                <p class="book-author">${k.yazar || ''}</p>
                ${etiket}
                ${not}
            </div>
        </article>`;
    }
})();
