/* =========================================================
   KRISHANTHAN ABILAKSHAN — PORTFOLIO
   Vanilla JS — interactions & animations
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. LOADING SCREEN
     --------------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('done'), 500);
  });
  // Safety fallback in case 'load' fires very late
  setTimeout(() => loader.classList.add('done'), 3000);

  /* ---------------------------------------------------------
     2. SCROLL PROGRESS INDICATOR
     --------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }

  /* ---------------------------------------------------------
     3. BACK TO TOP BUTTON
     --------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 480);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', () => {
    updateScrollProgress();
    toggleBackToTop();
  }, { passive: true });
  updateScrollProgress();
  toggleBackToTop();

  /* ---------------------------------------------------------
     4. MOBILE NAV TOGGLE
     --------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     5. CUSTOM CURSOR GLOW (desktop only)
     --------------------------------------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (isFinePointer && !prefersReducedMotion) {
    let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateGlow() {
      // Smooth trailing follow
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px)`;
      requestAnimationFrame(animateGlow);
    }
    animateGlow();
  }

  /* ---------------------------------------------------------
     6. TYPING EFFECT (hero tagline)
     --------------------------------------------------------- */
  const typedTextEl = document.getElementById('typedText');
  const phrases = [
    'Turning ideas into solutions through code.',
    'Exploring AI-powered software.',
    'Learning, building, shipping.'
  ];

  if (typedTextEl) {
    if (prefersReducedMotion) {
      typedTextEl.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let deleting = false;

      function typeLoop() {
        const current = phrases[phraseIndex];

        if (!deleting) {
          charIndex++;
          typedTextEl.textContent = current.slice(0, charIndex);
          if (charIndex === current.length) {
            deleting = true;
            setTimeout(typeLoop, 1600);
            return;
          }
        } else {
          charIndex--;
          typedTextEl.textContent = current.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
          }
        }
        setTimeout(typeLoop, deleting ? 35 : 55);
      }
      typeLoop();
    }
  }

  /* ---------------------------------------------------------
     7. SCROLL REVEAL (IntersectionObserver)
     --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('in-view'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------------------------------------------------------
     7b. LANGUAGE PROFICIENCY BARS
     --------------------------------------------------------- */
  const langBars = document.querySelectorAll('.lang-bar-fill');

  function fillBar(bar) {
    const pct = bar.getAttribute('data-fill') || 0;
    bar.style.setProperty('--fill-pct', pct + '%');
    bar.classList.add('filled');
  }

  if (langBars.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      langBars.forEach(fillBar);
    } else {
      const langObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            fillBar(entry.target);
            langObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      langBars.forEach(bar => langObserver.observe(bar));
    }
  }

  /* ---------------------------------------------------------
     8. FLOATING PARTICLES (hero canvas)
     --------------------------------------------------------- */
  const canvas = document.getElementById('particles');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    const heroSection = document.getElementById('hero');
    let particles = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const colors = ['#5B8CFF', '#8B5CF6', '#00D4FF'];

    function resizeCanvas() {
      const rect = heroSection.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(rect.width, rect.height);
    }

    function initParticles(w, h) {
      const count = Math.min(60, Math.floor((w * h) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2
      }));
    }

    function drawParticles() {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    drawParticles();
    window.addEventListener('resize', resizeCanvas);
  }

  /* ---------------------------------------------------------
     9. GLASS CARD HOVER SPOTLIGHT
     --------------------------------------------------------- */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.glass').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(255,255,255,0.10), var(--glass-bg) 70%)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.background = 'var(--glass-bg)';
      });
    });
  }

  /* ---------------------------------------------------------
     10. FOOTER YEAR
     --------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     11. ACTIVE NAV LINK ON SCROLL
     --------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.style.color = '');
          link.style.color = '#fff';
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(section => navObserver.observe(section));
  }

  /* ---------------------------------------------------------
     12. FAQ CHAT ASSISTANT (fully client-side, no API/backend)
     --------------------------------------------------------- */
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatChips = document.getElementById('chatChips');

  if (chatToggle && chatWindow) {
    // ---- knowledge base, mirrors the portfolio content ----
    const KB = {
      greeting: "Hi! I'm Abi's portfolio assistant \ud83e\udd16 Ask me about his skills, education, achievements, certificates, languages, or how to reach him.",
      skills: "Abilakshan works with:<br><b>Programming:</b> Python, Java, HTML5, CSS3, JavaScript<br><b>Technical:</b> AI, Data Analysis, Problem Solving, Software Development, UI/UX<br><b>Tools:</b> Git, GitHub, VS Code, Microsoft Office<br><b>Professional:</b> Communication, Teamwork, Continuous Learning, Time Management",
      education: "He's pursuing a <b>BSc (Hons) in Software Engineering</b> at <b>SLTC Research University</b> (2025 \u2013 2029).",
      achievement: "He's currently developing <b>Leo AI</b> \u2014 an intelligent personal assistant focused on productivity, automation, and AI-powered user interaction.",
      certificates: "He completed <b>Java Programming for Beginners</b> (issued 21 July 2026, certificate code 10494569). You can view it in the <a href='#certifications'>Certifications</a> section.",
      languages: "He speaks <b>Tamil</b> (fluent), <b>English</b> (80%), and <b>Sinhala</b> (70%).",
      contact: "You can reach him at <a href='mailto:abilakshan0101@gmail.com'>abilakshan0101@gmail.com</a>, call <b>076 808 1754</b>, or check <a href='https://github.com/Abilakshan' target='_blank' rel='noopener'>GitHub</a> / <a href='https://www.linkedin.com/in/abi-lakshan-533497392/' target='_blank' rel='noopener'>LinkedIn</a>.",
      about: "Krishanthan Abilakshan is a Software Engineering undergraduate at SLTC Research University, passionate about software development, AI, and building applications that create real value.",
      resume: "You can download his CV from the <b>Download CV</b> button in the hero section, or the <b>Resume</b> link in the navbar.",
      location: "He's based in <b>Batticaloa, Sri Lanka</b>.",
      fallback: "I'm not totally sure about that \u2014 but I can tell you about his skills, education, achievement, certificates, languages, or how to contact him. Try one of the buttons below!"
    };

    const rules = [
      { keys: ['skill', 'programming', 'tech stack', 'tools', 'python', 'java', 'javascript'], key: 'skills' },
      { keys: ['education', 'university', 'degree', 'study', 'sltc', 'college'], key: 'education' },
      { keys: ['achievement', 'leo', 'project', 'building', 'working on'], key: 'achievement' },
      { keys: ['certificate', 'certification', 'course'], key: 'certificates' },
      { keys: ['language', 'tamil', 'english', 'sinhala'], key: 'languages' },
      { keys: ['contact', 'email', 'phone', 'reach', 'call', 'linkedin', 'github'], key: 'contact' },
      { keys: ['resume', 'cv', 'download'], key: 'resume' },
      { keys: ['location', 'live', 'based', 'batticaloa', 'sri lanka'], key: 'location' },
      { keys: ['who', 'about', 'abilakshan', 'krishanthan', 'himself'], key: 'about' },
      { keys: ['hi', 'hello', 'hey', 'ayubowan', 'vanakkam'], key: 'greeting' },
    ];

    function findAnswer(text) {
      const q = text.toLowerCase();
      for (const rule of rules) {
        if (rule.keys.some(k => q.includes(k))) return KB[rule.key];
      }
      return KB.fallback;
    }

    function appendMessage(html, sender) {
      const msg = document.createElement('div');
      msg.className = `chat-msg ${sender}`;
      msg.innerHTML = html;
      chatMessages.appendChild(msg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return msg;
    }

    function showTyping() {
      const typing = document.createElement('div');
      typing.className = 'chat-typing';
      typing.id = 'chatTyping';
      typing.innerHTML = '<span></span><span></span><span></span>';
      chatMessages.appendChild(typing);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return typing;
    }

    function respondTo(text) {
      appendMessage(text.replace(/</g, '&lt;'), 'user');
      const typing = showTyping();
      const delay = prefersReducedMotion ? 0 : 450 + Math.random() * 350;
      setTimeout(() => {
        typing.remove();
        appendMessage(findAnswer(text), 'bot');
      }, delay);
    }

    let chatStarted = false;
    function openChat() {
      chatWindow.hidden = false;
      requestAnimationFrame(() => chatWindow.classList.add('open'));
      chatToggle.classList.add('open');
      chatToggle.setAttribute('aria-expanded', 'true');
      if (!chatStarted) {
        chatStarted = true;
        appendMessage(KB.greeting, 'bot');
      }
      chatInput.focus({ preventScroll: true });
    }

    function closeChat() {
      chatWindow.classList.remove('open');
      chatToggle.classList.remove('open');
      chatToggle.setAttribute('aria-expanded', 'false');
      setTimeout(() => { chatWindow.hidden = true; }, 300);
    }

    chatToggle.addEventListener('click', () => {
      const isOpen = chatWindow.classList.contains('open');
      isOpen ? closeChat() : openChat();
    });
    chatClose.addEventListener('click', closeChat);

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      respondTo(text);
      chatInput.value = '';
    });

    chatChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.chat-chip');
      if (!chip) return;
      const label = chip.textContent;
      respondTo(label);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chatWindow.classList.contains('open')) closeChat();
    });
  }
});
