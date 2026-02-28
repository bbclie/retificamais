 // ─── NAV scroll ───
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ─── Hamburger ───
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });

  function closeMobile() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  mobileClose.addEventListener('click', closeMobile);

  // ─── Scroll reveal ───
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ─── Form submit ───
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    if (!name || !phone) {
      alert('Por favor, preencha nome e telefone para continuar.');
      return;
    }
    const vehicle = document.getElementById('vehicle').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();
    const text = `Olá! Gostaria de solicitar um orçamento.\n\nNome: ${name}\nTelefone: ${phone}\nVeículo: ${vehicle || 'Não informado'}\nServiço: ${service || 'Não especificado'}\nMensagem: ${message || 'Sem mensagem adicional'}`;
    const url = `https://wa.me/5511900000000?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
  });

  // ─── Active nav link ───
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
    });
  }, { passive: true });