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

// Carousel Functionality
const initCarousel = (trackSelector, prevBtnId, nextBtnId) => {
  const track = document.querySelector(trackSelector);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);

  if (track && prevBtn && nextBtn) {
    let index = 0;

    const updateSlide = () => {
      const item = track.querySelector('.carousel-item');
      const itemWidth = item ? item.offsetWidth : 250;
      const gap = 24; 
      track.style.transform = `translateX(-${index * (itemWidth + gap)}px)`;
    };

    nextBtn.addEventListener('click', () => {
      const items = track.children.length;
      const item = track.querySelector('.carousel-item');
      const itemWidth = item ? item.offsetWidth : 250;
      const visibleItems = Math.floor(track.parentElement.offsetWidth / itemWidth);
      if (index < items - visibleItems) { index++; updateSlide(); }
    });

    prevBtn.addEventListener('click', () => { if (index > 0) { index--; updateSlide(); } });
    window.addEventListener('resize', updateSlide);
  }
};

initCarousel('#galleryTrack', 'prevBtn', 'nextBtn');
initCarousel('#vaultTrack', 'prevVaultBtn', 'nextVaultBtn');

// Image Modal Logic
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('imgFull');
const modalCaption = document.getElementById('modalCaption');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const modalTextContent = document.getElementById('modalTextContent');
const modalPlay = document.getElementById('modalPlay');
const closeModal = document.querySelector('.close-modal');
const allPortfolioImages = Array.from(document.querySelectorAll('.portfolio-item img'));
let currentModalIndex = 0;
let autoPlayTimer = null;

if (modal && modalImg && allPortfolioImages.length > 0) {
  const updateModal = (index) => {
    currentModalIndex = index;
    const img = allPortfolioImages[index];

    // Reset UI para modo imagen
    modalImg.style.display = 'block';
    modalTextContent.style.display = 'none';
    [modalPrev, modalNext, modalPlay].forEach(btn => btn.style.display = 'block');
    
    // Reiniciar la animación de fade
    modalImg.classList.remove('fade-anim');
    void modalImg.offsetWidth; // Forzar reflow para que el navegador note el cambio
    
    modalImg.src = img.src;
    modalCaption.textContent = img.alt || `Archive ${index + 1}`;
    modalImg.classList.add('fade-anim');
  };

  allPortfolioImages.forEach((img, index) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Evita el scroll al estar abierto
      updateModal(index);
    });
  });

  modalPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentModalIndex = (currentModalIndex - 1 + allPortfolioImages.length) % allPortfolioImages.length;
    updateModal(currentModalIndex);
  });

  modalNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentModalIndex = (currentModalIndex + 1) % allPortfolioImages.length;
    updateModal(currentModalIndex);
  });

  const stopSlideshow = () => {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
      modalPlay.querySelector('i').setAttribute('data-lucide', 'play');
      lucide.createIcons();
    }
  };

  modalPlay.addEventListener('click', (e) => {
    e.stopPropagation();
    if (autoPlayTimer) {
      stopSlideshow();
    } else {
      modalPlay.querySelector('i').setAttribute('data-lucide', 'pause');
      lucide.createIcons();
      autoPlayTimer = setInterval(() => {
        modalNext.click();
      }, 3000); // Cambia cada 3 segundos
    }
  });

  // Lógica para Journal Cards
  document.querySelectorAll('.journal-card').forEach(card => {
    card.style.cursor = 'zoom-in';
    card.addEventListener('click', () => {
      const title = card.querySelector('h3').textContent;
      const text = card.querySelector('p').textContent;

      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      stopSlideshow();

      // Configurar modo texto
      modalImg.style.display = 'none';
      [modalPrev, modalNext, modalPlay].forEach(btn => btn.style.display = 'none');
      
      modalTextContent.style.display = 'block';
      modalTextContent.textContent = text;
      modalCaption.textContent = title;
    });
  });

  const hideModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    stopSlideshow();
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('.close-modal')) {
      hideModal();
    }
  });
}

// Lógica de la barra de progreso de lectura
window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const progressBar = document.getElementById("progressBar");
  if (progressBar) {
    progressBar.style.width = scrolled + "%";
  }
});
