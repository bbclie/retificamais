 // ── Navbar scroll ──────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
        scrollTopBtn.classList.add('show');
      } else {
        navbar.classList.remove('scrolled');
        scrollTopBtn.classList.remove('show');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ── Mobile Menu ────────────────────────────────────────────
    const hamburger = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
    mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });

    // ── Reveal on Scroll ───────────────────────────────────────
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings
          const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
          const idx = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => revealObserver.observe(el));

    // ── Gallery / Carousel ─────────────────────────────────────
    const track = document.getElementById('gallery-track');
    const slides = track.querySelectorAll('.gallery-slide');
    const dotsContainer = document.getElementById('gallery-dots');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');

    let currentIndex = 0;
    let slidesVisible = window.innerWidth <= 768 ? 1 : 3;
    const totalSlides = slides.length;
    const maxIndex = totalSlides - slidesVisible;

    // Create dots
    function buildDots() {
      dotsContainer.innerHTML = '';
      const dotCount = maxIndex + 1;
      for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Ir para foto ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    }

    function goTo(idx) {
      currentIndex = Math.max(0, Math.min(idx, maxIndex));
      const slideWidth = slides[0].offsetWidth + 16; // gap = 1rem = 16px
      track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
      document.querySelectorAll('.gallery-dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentIndex);
      });
    }

    prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    buildDots();

    window.addEventListener('resize', () => {
      slidesVisible = window.innerWidth <= 768 ? 1 : 3;
      buildDots();
      goTo(0);
    });

    // ── Lightbox ───────────────────────────────────────────────
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    slides.forEach(slide => {
      slide.addEventListener('click', () => {
        const img = slide.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = slide.dataset.caption || img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    // ── WhatsApp Form ──────────────────────────────────────────
    document.getElementById('form-whatsapp-btn').addEventListener('click', () => {
      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const veiculo = document.getElementById('veiculo').value;
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !telefone) {
        alert('Por favor, preencha seu nome e telefone.');
        return;
      }

      const veiculoMap = {
        'carro-gasolina': 'Carro (motor gasolina)',
        'carro-diesel': 'Carro (motor diesel)',
        'caminhao': 'Caminhão',
        'outro': 'Outro veículo automotivo'
      };

      const veiculoLabel = veiculoMap[veiculo] || 'Não informado';

      let text = `Olá! Gostaria de um orçamento.\n\n`;
      text += `*Nome:* ${nome}\n`;
      text += `*Telefone:* ${telefone}\n`;
      text += `*Veículo:* ${veiculoLabel}\n`;
      if (mensagem) text += `*Problema:* ${mensagem}\n`;

      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/5531986033453?text=${encoded}`, '_blank');
    });

    // ── Smooth scroll for nav links ───────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });