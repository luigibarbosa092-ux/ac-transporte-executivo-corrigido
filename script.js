/**
 * AC TRANSPORTE EXECUTIVO - INTERATIVIDADE
 */

document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('.header');

  function handleHeaderScroll() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }
  }

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', hamburger.classList.contains('open'));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('open');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function(e) {
      if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const headerButton = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    if (!headerButton || !content) return;

    headerButton.addEventListener('click', function() {
      const isActive = item.classList.contains('active');

      accordionItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.accordion-content');
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = `${content.scrollHeight}px`;
      }
    });
  });

  const contactForm = document.getElementById('whatsapp-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const whatsapp = document.getElementById('whatsapp').value.trim();
      const email = document.getElementById('email').value.trim();
      const tipoServico = document.getElementById('tipo-servico').value;
      const data = document.getElementById('data').value;
      const horario = document.getElementById('horario').value;
      const origem = document.getElementById('origem').value.trim();
      const destino = document.getElementById('destino').value.trim();
      const passageiros = document.getElementById('passageiros').value;
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !whatsapp || !email || !tipoServico || !data || !horario || !origem || !destino || !passageiros) {
        alert('Por favor, preencha todos os campos obrigatórios para solicitar o orçamento.');
        return;
      }

      const dataFormatada = data.split('-').reverse().join('/');
      let textMessage = 'Olá, gostaria de solicitar um orçamento para transporte executivo.\n\n';
      textMessage += `Nome: ${nome}\n`;
      textMessage += `WhatsApp: ${whatsapp}\n`;
      textMessage += `E-mail: ${email}\n`;
      textMessage += `Tipo de serviço: ${tipoServico}\n`;
      textMessage += `Data: ${dataFormatada}\n`;
      textMessage += `Horário: ${horario}\n`;
      textMessage += `Origem: ${origem}\n`;
      textMessage += `Destino: ${destino}\n`;
      textMessage += `Número de passageiros: ${passageiros}\n`;
      textMessage += `Mensagem: ${mensagem || 'Nenhuma observação adicional.'}`;

      const encodedMessage = encodeURIComponent(textMessage);
      window.open(`https://wa.me/5581995470044?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
    });
  }

  const inputWhatsApp = document.getElementById('whatsapp');
  if (inputWhatsApp) {
    inputWhatsApp.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);
      if (value.length > 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }
      e.target.value = value;
    });
  }

  const sections = document.querySelectorAll('section[id]');
  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  const tickerWrapper = document.getElementById('testimonials-wrapper');
  if (tickerWrapper) {
    let isDown = false;
    let startX;
    let scrollLeft;

    tickerWrapper.addEventListener('mousedown', (e) => {
      isDown = true;
      tickerWrapper.classList.add('paused');
      startX = e.pageX - tickerWrapper.offsetLeft;
      scrollLeft = tickerWrapper.scrollLeft;
    });

    tickerWrapper.addEventListener('mouseleave', () => {
      isDown = false;
      tickerWrapper.classList.remove('paused');
    });

    tickerWrapper.addEventListener('mouseup', () => {
      isDown = false;
      tickerWrapper.classList.remove('paused');
    });

    tickerWrapper.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - tickerWrapper.offsetLeft;
      const walk = (x - startX) * 1.5;
      tickerWrapper.scrollLeft = scrollLeft - walk;
    });

    tickerWrapper.addEventListener('touchstart', () => tickerWrapper.classList.add('paused'), { passive: true });
    tickerWrapper.addEventListener('touchend', () => tickerWrapper.classList.remove('paused'), { passive: true });
  }
});
