const galleryImages = document.querySelectorAll('.gallery img');

if (galleryImages.length > 0) {
  const lightbox = document.createElement('div');
  lightbox.classList.add('lightbox');

  const lightboxImg = document.createElement('img');
  lightbox.appendChild(lightboxImg);

  document.body.appendChild(lightbox);

  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.remove('active');
    }
  });
}
