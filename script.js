document.addEventListener('DOMContentLoaded', function() {
  // Samain posisi nav ras dengan tinggi navbar yang asli
  const header = document.querySelector('header');
  if (header) {
    const setHeaderHeight = () => {
      document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    };
    setHeaderHeight();
    window.addEventListener('resize', setHeaderHeight);
    window.addEventListener('load', setHeaderHeight); // jaga-jaga kalau logo/gambar telat load
  }

  const searchInput = document.getElementById('breedSearch');

  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      const keyword = e.target.value.toLowerCase();

      const breedCards = document.querySelectorAll('.breed-card');
      if (breedCards.length > 0) {
        breedCards.forEach(card => {
          const name = card.querySelector('.breed-name').textContent.toLowerCase();
          card.style.display = name.includes(keyword) ? 'flex' : 'none';
        });
      }

      const breedDetails = document.querySelectorAll('.breed-detail');
      if (breedDetails.length > 0) {
        breedDetails.forEach(section => {
          const name = section.querySelector('h2').textContent.toLowerCase();
          section.style.display = name.includes(keyword) ? 'grid' : 'none';
        });
      }
    });
  }
});