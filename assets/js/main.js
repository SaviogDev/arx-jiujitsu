window.addEventListener('load', () => {
  const loader = document.querySelector('.loader');

  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 700);
  }
});
