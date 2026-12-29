// Site genelinde çalışan küçük yardımcılar: alt bilgideki yıl, proje galerisi ve ekran görüntüleri.
document.addEventListener('DOMContentLoaded', () => {
    yilYaz();
    galeriler();
    ekranKutusu();
});

// Alt bilgideki telif yılını güncel tutar.
function yilYaz() {
    const alan = document.getElementById('current-year');
    if (alan) alan.textContent = String(new Date().getFullYear());
}

// Proje detay sayfalarındaki görsel galerisi (ok tuşları + noktalar).
function galeriler() {
    document.querySelectorAll('.gallery-container').forEach((galeri) => {
        const serit = galeri.querySelector('.gallery-wrapper');
        const kareler = galeri.querySelectorAll('.gallery-slide');
        if (!serit || !kareler.length) return;

        const geri = galeri.querySelector('.gallery-nav.prev');
        const ileri = galeri.querySelector('.gallery-nav.next');
        const noktaKutusu = galeri.querySelector('.gallery-indicators');

        if (noktaKutusu) {
            noktaKutusu.innerHTML = '';
            kareler.forEach((_, sira) => {
                const nokta = document.createElement('button');
                nokta.type = 'button';
                nokta.className = 'indicator' + (sira === 0 ? ' active' : '');
                nokta.dataset.index = String(sira);
                nokta.setAttribute('aria-label', sira + 1 + '. görsel');
                noktaKutusu.appendChild(nokta);
            });
        }

        const noktalar = galeri.querySelectorAll('.indicator');
        let sira = 0;

        const ciz = () => {
            serit.style.transform = `translateX(-${sira * 100}%)`;
            noktalar.forEach((n, i) => n.classList.toggle('active', i === sira));
        };

        if (ileri) {
            ileri.addEventListener('click', (olay) => {
                olay.preventDefault();
                sira = (sira + 1) % kareler.length;
                ciz();
            });
        }

        if (geri) {
            geri.addEventListener('click', (olay) => {
                olay.preventDefault();
                sira = (sira - 1 + kareler.length) % kareler.length;
                ciz();
            });
        }

        noktalar.forEach((nokta) => {
            nokta.addEventListener('click', () => {
                sira = parseInt(nokta.dataset.index, 10) || 0;
                ciz();
            });
        });
    });
}

// Proje sayfasındaki ekran görüntüsünün tamamını sayfadan çıkmadan açar.
// Betik çalışmazsa bağlantı görseli doğrudan açar.
function ekranKutusu() {
    const baglantilar = [...document.querySelectorAll('.plate-art')];
    if (!baglantilar.length || typeof HTMLDialogElement === 'undefined') return;

    const kutu = document.createElement('dialog');
    kutu.className = 'viewer';
    kutu.setAttribute('aria-label', 'Ekran görüntüsü');
    kutu.innerHTML = `
        <div class="viewer-bar">
            <span class="viewer-title" aria-live="polite"></span>
            <button type="button" data-is="kapat">Kapat</button>
        </div>
        <div class="viewer-stage"><img alt=""></div>
        <div class="viewer-nav">
            <button type="button" data-is="geri">← Önceki</button>
            <span class="viewer-count"></span>
            <button type="button" data-is="ileri">Sonraki →</button>
        </div>`;
    document.body.appendChild(kutu);

    const sahne = kutu.querySelector('.viewer-stage');
    const gorsel = sahne.querySelector('img');
    let sira = 0;

    // Dar ekranda kenar çubuğunu atlayıp asıl içerikten başlar.
    const hizala = () => {
        const oran = Number(baglantilar[sira].dataset.sol ?? 0.215);
        sahne.scrollLeft = gorsel.offsetWidth * oran;
    };

    const goster = (yeni) => {
        sira = (yeni + baglantilar.length) % baglantilar.length;
        const levha = baglantilar[sira].closest('.plate');
        gorsel.src = baglantilar[sira].href;
        gorsel.alt = levha.querySelector('img').alt;
        kutu.querySelector('.viewer-title').textContent = levha.querySelector('h3').textContent;
        kutu.querySelector('.viewer-count').textContent = `${sira + 1} / ${baglantilar.length}`;
        hizala();
    };

    gorsel.addEventListener('load', hizala);

    baglantilar.forEach((baglanti, i) => {
        baglanti.addEventListener('click', (olay) => {
            if (olay.metaKey || olay.ctrlKey || olay.shiftKey) return;
            olay.preventDefault();
            kutu.showModal();
            goster(i);
        });
    });

    kutu.addEventListener('click', (olay) => {
        const is = olay.target.dataset.is;
        if (is === 'geri') goster(sira - 1);
        else if (is === 'ileri') goster(sira + 1);
        else if (is === 'kapat' || olay.target === sahne) kutu.close();
    });

    kutu.addEventListener('keydown', (olay) => {
        if (olay.key === 'ArrowLeft') goster(sira - 1);
        if (olay.key === 'ArrowRight') goster(sira + 1);
    });
}
