function initProductSearch() {
  const input = document.getElementById('product-search');
  const cards = document.querySelectorAll('.product-card');
  const categoryBtns = document.querySelectorAll('.category-btn');

  if (input) {
    input.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(term) ? '' : 'none';
      });
    });
  }

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('bg-red-600', 'text-white'));
      categoryBtns.forEach(b => b.classList.add('bg-slate-800', 'text-slate-400'));
      btn.classList.remove('bg-slate-800', 'text-slate-400');
      btn.classList.add('bg-red-600', 'text-white');

      const cat = btn.dataset.category;
      cards.forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.category === cat) ? '' : 'none';
      });
    });
  });
}
