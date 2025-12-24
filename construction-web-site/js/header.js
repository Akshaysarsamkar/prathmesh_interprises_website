const accordionItems = document.querySelectorAll('[data-accordion]');

accordionItems.forEach(item => {
  const btn = item.querySelector('.icon-btn');

  btn.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    accordionItems.forEach(i => {
      i.classList.remove('active');
      i.querySelector('.icon-btn').textContent = '+';
    });

    if (!isActive) {
      item.classList.add('active');
      btn.textContent = '×';
    }
  });
});
