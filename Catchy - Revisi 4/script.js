document.addEventListener('DOMContentLoaded', function () {
  // Samain posisi nav ras dengan tinggi navbar yang asli
  const headerEl = document.querySelector('header');
  if (headerEl) {
    const setHeaderHeight = function () {
      const h = headerEl.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--header-h', h + 'px');
    };
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight);
    window.addEventListener('load', setHeaderHeight);
    if ('ResizeObserver' in window) {
      new ResizeObserver(setHeaderHeight).observe(headerEl);
    }
  }
  const searchInput = document.getElementById('breedSearch');
  if (searchInput) {
    const medCards = document.querySelectorAll('.med-card');

    // Halaman obat/nutrisi: ganti placeholder + bikin pesan "tidak ditemukan"
    let medEmpty = null;
    if (medCards.length > 0) {
      searchInput.placeholder = 'Cari obat & nutrisi...';
      medEmpty = document.createElement('p');
      medEmpty.textContent = 'Obat atau nutrisi yang dicari tidak ditemukan.';
      medEmpty.style.cssText = 'display:none;text-align:center;margin:20px 0;';
      const grid = document.querySelector('.med-grid');
      grid.parentNode.insertBefore(medEmpty, grid.nextSibling);
    }

    searchInput.addEventListener('input', function (e) {
      const keyword = e.target.value.toLowerCase().trim();

      // ---- Halaman Ras Kucing ----
      const breedCards = document.querySelectorAll('.breed-card');
      breedCards.forEach(card => {
        const name = card.querySelector('.breed-name').textContent.toLowerCase();
        card.style.display = name.includes(keyword) ? 'flex' : 'none';
      });

      // ---- Halaman Tentang ----
      const breedDetails = document.querySelectorAll('.breed-detail');
      breedDetails.forEach(section => {
        const name = section.querySelector('h2').textContent.toLowerCase();
        section.style.display = name.includes(keyword) ? 'grid' : 'none';
      });

      // ---- Halaman Nutrisi & Kesehatan (card obat/nutrisi) ----
      if (medCards.length > 0) {
        let found = 0;
        medCards.forEach(card => {
          const title = card.querySelector('h3').textContent.toLowerCase();
          const badge = card.querySelector('.med-badge');
          const kategori = badge ? badge.textContent.toLowerCase() : '';
          const cocok = (title + ' ' + kategori).includes(keyword);
          card.style.display = cocok ? '' : 'none'; // '' = balik ke default grid
          if (cocok) found++;
        });
        medEmpty.style.display = found === 0 ? 'block' : 'none';
      }
    });
  }
});