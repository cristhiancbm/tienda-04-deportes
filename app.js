(function () {
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const cards = Array.from(document.querySelectorAll('.product-card'));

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

  searchInput?.addEventListener('input', applyFilters);
  categoryFilter?.addEventListener('change', applyFilters);
})();
