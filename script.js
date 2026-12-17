document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '5519971372243';

  // 1. Ano atual no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menu Mobile (Hambúrguer)
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Interatividade das Pílulas da TCC
  const pills = document.querySelectorAll('.pill');
  const pillarNote = document.getElementById('pillarNote');

  const pillarTexts = {
    pensamentos:
      'Compreender como nossos pensamentos, sentimentos e comportamentos estão relacionados ajuda a identificar padrões que causam sofrimento.',
    sentimentos:
      'Durante a terapia, vamos conversar sobre suas dificuldades e acolher suas emoções com respeito e leveza.',
    comportamentos:
      'Identificamos maneiras diferentes e mais saudáveis de lidar com as situações do dia a dia e viver com mais equilíbrio.'
  };

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((item) => item.classList.remove('active'));
      pill.classList.add('active');

      const key = pill.getAttribute('data-pillar');
      if (pillarNote && pillarTexts[key]) {
        pillarNote.textContent = pillarTexts[key];
      }
    });
  });

  // 4. Acordeão das Perguntas Frequentes (calcula altura real para não cortar nenhum texto)
  const faqItems = document.querySelectorAll('.faq-item');

  const setFaqState = (item, open) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    item.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', String(open));
    answer.style.maxHeight = open ? `${answer.scrollHeight + 24}px` : '0px';
  };

  faqItems.forEach((item) => {
    const isInitiallyActive = item.classList.contains('active');
    setFaqState(item, isInitiallyActive);

    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const shouldOpen = !item.classList.contains('active');

        faqItems.forEach((other) => setFaqState(other, false));
        if (shouldOpen) {
          setFaqState(item, true);
        }
      });
    }
  });

  window.addEventListener('resize', () => {
    faqItems.forEach((item) => {
      if (item.classList.contains('active')) {
        const answer = item.querySelector('.faq-answer');
        if (answer) {
          answer.style.maxHeight = `${answer.scrollHeight + 24}px`;
        }
      }
    });
  });

  // 5. Formulário de Contato -> Envia direto para o WhatsApp da profissional
  const whatsappForm = document.getElementById('whatsappForm');

  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const modalidade = document.getElementById('modalidade').value;
      const mensagem = document.getElementById('mensagem').value.trim();

      const texto =
        `Olá, Jéssica! Vim pelo site da *Unity Psicologia Clínica*.\n\n` +
        `*Nome:* ${nome}\n` +
        `*Atendimento / Interesse:* ${modalidade}\n` +
        `*Mensagem:* ${mensagem}`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // 6. Link ativo no menu conforme rolagem
  const sections = document.querySelectorAll('section[id]');

  const highlightActiveNav = () => {
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightActiveNav, { passive: true });
});