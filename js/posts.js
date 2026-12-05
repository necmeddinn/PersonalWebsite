// Tüm yazıları data/posts.json dosyasından okuyup sayfaya basar.
// Kullanım: bir konteynere data-post-list ekle.
//   data-tur="hepsi" | "yazi" | "teknik"  -> başlangıçta hangi tür listelensin
//   data-limit="4"                         -> en fazla kaç kayıt (yoksa hepsi)
//   data-filtre="true"                     -> tür süzgeci + etiket süzgeci + arama bağlansın
// Adres çubuğuyla eşleşir: yazilar.html?tur=teknik&etiket=python
(function () {
    const OK_SVG =
        '<svg aria-hidden="true" viewBox="0 0 16 16" class="arrow-icon"><path d="M4 12 12 4M5 4h7v7" /></svg>';

    const TURLER = [
        { deger: 'hepsi', ad: 'Hepsi' },
        { deger: 'yazi', ad: 'Yazılar' },
        { deger: 'teknik', ad: 'Teknik' },
    ];

    document.addEventListener('DOMContentLoaded', () => {
        const listeler = document.querySelectorAll('[data-post-list]');
        if (!listeler.length) return;

        fetch('data/posts.json')
            .then((r) => r.json())
            .then((veri) => {
                const icerikler = (veri.icerikler || []).sort((a, b) => (a.tarih < b.tarih ? 1 : -1));
                listeler.forEach((liste) => kur(liste, icerikler));
            })
            .catch(() => {
                listeler.forEach((liste) => {
                    liste.innerHTML =
                        '<p class="post-empty">İçerikler yüklenemedi. Sayfayı yenilemeyi deneyebilirsin.</p>';
                });
            });
    });

    function kur(liste, icerikler) {
        const limit = parseInt(liste.dataset.limit || '0', 10);
        const adres = new URLSearchParams(window.location.search);

        let aktifTur = liste.dataset.tur || 'hepsi';
        if (liste.dataset.filtre === 'true' && adres.get('tur')) aktifTur = adres.get('tur');
        if (!TURLER.some((t) => t.deger === aktifTur)) aktifTur = 'hepsi';

        let aktifEtiket = adres.get('etiket') || 'hepsi';
        let arama = '';

        const kapsam = () => {
            let k = icerikler.filter((i) => aktifTur === 'hepsi' || i.tur === aktifTur);
            if (limit > 0) k = k.slice(0, limit);
            return k;
        };

        // Hiç içerik yoksa: ana sayfada bölümü tamamen gizle, liste sayfasında boş durum göster
        if (!icerikler.length) {
            const bolum = liste.closest('section');
            if (limit > 0 && bolum) {
                bolum.hidden = true;
            } else {
                const suzgec = document.querySelector('.post-filters');
                if (suzgec) suzgec.hidden = true;
                liste.innerHTML =
                    '<p class="post-empty">Burası şimdilik boş. İlk içerik hazır olduğunda burada olacak.</p>';
            }
            return;
        }

        const turKutusu = liste.dataset.filtre === 'true' ? document.querySelector('[data-type-filter]') : null;
        const etiketKutusu = liste.dataset.filtre === 'true' ? document.querySelector('[data-tag-filter]') : null;
        const aramaKutusu = liste.dataset.filtre === 'true' ? document.querySelector('#post-search') : null;

        const ciz = () => {
            const gosterilecek = kapsam().filter((i) => {
                const etiketUyar = aktifEtiket === 'hepsi' || (i.etiketler || []).includes(aktifEtiket);
                const metin = (i.baslik + ' ' + i.ozet + ' ' + (i.etiketler || []).join(' ')).toLocaleLowerCase('tr');
                const aramaUyar = !arama || metin.includes(arama);
                return etiketUyar && aramaUyar;
            });

            liste.innerHTML = gosterilecek.length
                ? gosterilecek.map(kart).join('')
                : '<p class="post-empty">Bu süzgeçle eşleşen bir şey yok. Başka bir etiket dene.</p>';
        };

        // Etiket düğmeleri seçili türe göre yeniden üretilir
        const etiketleriCiz = () => {
            if (!etiketKutusu) return;
            const etiketler = [...new Set(kapsam().flatMap((i) => i.etiketler || []))].sort((a, b) =>
                a.localeCompare(b, 'tr')
            );
            if (aktifEtiket !== 'hepsi' && !etiketler.includes(aktifEtiket)) aktifEtiket = 'hepsi';

            etiketKutusu.innerHTML = ['hepsi']
                .concat(etiketler)
                .map((e) => {
                    const secili = e === aktifEtiket ? ' active' : '';
                    const ad = e === 'hepsi' ? 'Tüm etiketler' : e;
                    return `<button class="tag-chip${secili}" type="button" data-etiket="${e}">${ad}</button>`;
                })
                .join('');
        };

        if (turKutusu) {
            turKutusu.innerHTML = TURLER.map((t) => {
                const secili = t.deger === aktifTur ? ' active' : '';
                return `<button class="type-chip${secili}" type="button" data-tur="${t.deger}" aria-pressed="${t.deger === aktifTur}">${t.ad}</button>`;
            }).join('');

            turKutusu.addEventListener('click', (olay) => {
                const dugme = olay.target.closest('.type-chip');
                if (!dugme) return;
                aktifTur = dugme.dataset.tur;
                turKutusu.querySelectorAll('.type-chip').forEach((d) => {
                    const secili = d === dugme;
                    d.classList.toggle('active', secili);
                    d.setAttribute('aria-pressed', String(secili));
                });
                adresiGuncelle(aktifTur, aktifEtiket);
                etiketleriCiz();
                ciz();
            });
        }

        if (etiketKutusu) {
            etiketleriCiz();
            etiketKutusu.addEventListener('click', (olay) => {
                const dugme = olay.target.closest('.tag-chip');
                if (!dugme) return;
                aktifEtiket = dugme.dataset.etiket;
                etiketKutusu.querySelectorAll('.tag-chip').forEach((d) => d.classList.remove('active'));
                dugme.classList.add('active');
                adresiGuncelle(aktifTur, aktifEtiket);
                ciz();
            });
        }

        if (aramaKutusu) {
            aramaKutusu.addEventListener('input', () => {
                arama = aramaKutusu.value.trim().toLocaleLowerCase('tr');
                ciz();
            });
        }

        ciz();
    }

    // Seçili tür ve etiketi adres çubuğuna yazar; böylece bağlantı paylaşılabilir olur.
    function adresiGuncelle(tur, etiket) {
        const url = new URL(window.location.href);
        if (tur === 'hepsi') url.searchParams.delete('tur');
        else url.searchParams.set('tur', tur);
        if (etiket === 'hepsi') url.searchParams.delete('etiket');
        else url.searchParams.set('etiket', etiket);
        window.history.replaceState({}, '', url);
    }

    function kart(i) {
        const tarih = new Date(i.tarih).toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });

        const durumlar = { fikir: 'Fikir', gelisiyor: 'Gelişiyor', olgun: 'Olgun' };
        const durum = i.durum
            ? `<span class="post-status status-${i.durum}">${durumlar[i.durum] || i.durum}</span>`
            : '';
        const sure = i.sure ? `<span class="read-time">${i.sure} dk okuma</span>` : '';
        const tur = i.tur === 'teknik' ? '<span class="tag tag-tur">Teknik</span>' : '';

        const etiketler = (i.etiketler || [])
            .map((e) => `<a class="tag" href="yazilar.html?etiket=${encodeURIComponent(e)}">${e}</a>`)
            .join('');

        return `
        <article class="essay-row">
            <time datetime="${i.tarih}">${tarih}</time>
            <div class="essay-content">
                <a href="${i.url}"><h3>${i.baslik}</h3></a>
                <p>${i.ozet}</p>
                <div class="metadata">
                    ${tur}
                    ${etiketler}
                    ${sure}
                    ${durum}
                </div>
            </div>
            <a class="row-arrow" href="${i.url}" aria-label="${i.baslik} yazısını oku">${OK_SVG}</a>
        </article>`;
    }
})();
