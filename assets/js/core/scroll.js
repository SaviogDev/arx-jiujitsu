const reveals = document.querySelectorAll('.reveal');

const handleScrollReveal = () => {
  const triggerPoint = window.innerHeight * 0.85;

  reveals.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < triggerPoint) {
      element.classList.add('active');
    }
  });
};

window.addEventListener('scroll', handleScrollReveal);
window.addEventListener('load', handleScrollReveal);
