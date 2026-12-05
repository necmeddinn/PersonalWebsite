// Site genelinde çalışan küçük yardımcılar: alt bilgideki yıl ve proje galerisi.
document.addEventListener('DOMContentLoaded', () => {
    yilYaz();
    galeriler();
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
