(function () {
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const cards = Array.from(document.querySelectorAll('.product-card'));
  const track = document.getElementById('carouselTrack');
  const slides = Array.from(document.querySelectorAll('.carousel-card'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsWrap = document.getElementById('carouselDots');
  let index = 0;

  function applyFilters() {
    const q = (searchInput.value || '').toLowerCase().trim();
    const cat = categoryFilter.value;
    cards.forEach(card => {
      const name = card.querySelector('.product-name')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('.product-description')?.textContent.toLowerCase() || '';
      const sku = card.querySelector('.product-sku')?.textContent.toLowerCase() || '';
      const category = card.getAttribute('data-category') || '';
      const matchText = !q || name.includes(q) || desc.includes(q) || sku.includes(q);
      const matchCat = cat === 'all' || category === cat;
      card.style.display = (matchText && matchCat) ? '' : 'none';
    });
  }
  function renderDots() {
    dotsWrap.innerHTML = '';
    slides.forEach((_, i) => { const b = document.createElement('button'); b.type='button'; b.className = i===index?'active':''; b.ariaLabel='Ir al destacado '+(i+1); b.addEventListener('click',()=>goTo(i)); dotsWrap.appendChild(b); });
  }
  function goTo(i){ if(!slides.length) return; index=(i+slides.length)%slides.length; track.style.transform=`translateX(-${index*100}%)`; renderDots(); }
  prevBtn?.addEventListener('click',()=>goTo(index-1)); nextBtn?.addEventListener('click',()=>goTo(index+1));
  searchInput?.addEventListener('input', applyFilters); categoryFilter?.addEventListener('change', applyFilters);
  renderDots(); setInterval(()=>goTo(index+1),5000);
})();