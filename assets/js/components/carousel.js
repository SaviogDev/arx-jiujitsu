const track = document.querySelector('.carousel__track');
const prevBtn = document.querySelector('.carousel__btn.prev');
const nextBtn = document.querySelector('.carousel__btn.next');

let index = 0;

nextBtn.addEventListener('click', () => {
  const items = document.querySelectorAll('.partner');
  if (index < items.length - 1) {
    index++;
    track.style.transform = `translateX(-${index * (items[0].offsetWidth + 32)}px)`;
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    track.style.transform = `translateX(-${index * (document.querySelector('.partner').offsetWidth + 32)}px)`;
  }
});
