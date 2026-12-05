// Proje arşivindeki tür süzgeci: Tümü / Yapay Zeka / Web Uygulaması.
document.addEventListener('DOMContentLoaded', () => {
    const dugmeler = document.querySelectorAll('.filter-btn');
    const kartlar = document.querySelectorAll('.project-card');
    if (!dugmeler.length || !kartlar.length) return;

    dugmeler.forEach((dugme) => {
        dugme.addEventListener('click', () => {
            dugmeler.forEach((d) => {
                d.classList.remove('active');
                d.setAttribute('aria-pressed', 'false');
            });
            dugme.classList.add('active');
            dugme.setAttribute('aria-pressed', 'true');

            const secim = dugme.dataset.filter;
            kartlar.forEach((kart) => {
                const uyar = secim === 'all' || kart.dataset.category === secim;
                kart.classList.toggle('hide', !uyar);
            });
        });
    });
});
