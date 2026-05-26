document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Efecto Typewriter mejorado
function typeWriter(element) {
  const text = element.innerHTML;
  element.innerHTML = '';
  element.classList.add('is-typing');
  
  let i = 0;
  const speed = 70; 

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      // Mantener el cursor parpadeando un poco y luego quitarlo si se desea
      // element.classList.remove('is-typing'); 
    }
  }
  type();
}

// Observer para activar la animación al hacer scroll
const observerOptions = {
  threshold: 0.5
};

const typewriterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = "true";
      typeWriter(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.typewriter').forEach(el => {
  typewriterObserver.observe(el);
});
