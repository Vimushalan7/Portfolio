/* ================================================================
   VIMUSHALAN R — Portfolio JavaScript
   Cursor, Particles, Parallax, Typing, Reveal, Skills,
   Counter, Contact Form, Magnetic, Nav
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initCursor();
  initNavbar();
  initMobileMenu();
  initThemeToggle();
  initTyping();
  initReveal();
  initCounters();
  initParallax();
  initMagnetic();
  initContactForm();
  initScrollTop();
  initActiveNav();
  initAtomExplosion();
  initScrollIntoPC();
  initChatbot();
});

/* ─── 1. Particle Canvas ─────────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['rgba(59,130,246,', 'rgba(139,92,246,', 'rgba(6,182,212,'];
  const particles = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: Math.random() * 0.5 + 0.1,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    particles.forEach((p, i) => {
      particles.slice(i + 1).forEach(q => {
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(59,130,246,${0.07 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      });
    });

    // Draw dots
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
}

/* ─── 2. Custom Cursor ───────────────────────────────────────── */
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  function animRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  // Hover detection
  document.querySelectorAll('a, button, .glass-card, .chip, .proj-card, .ach-card, .cert-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
}

/* ─── 3. Navbar scroll ───────────────────────────────────────── */
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ─── 4. Mobile Menu ─────────────────────────────────────────── */
function initMobileMenu() {
  const btn = document.getElementById('menuBtn');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ─── 5. Theme Toggle ────────────────────────────────────────── */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme') || 'dark';
  apply(saved);

  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    localStorage.setItem('theme', next);
  });

  function apply(t) {
    root.dataset.theme = t;
    icon.className = t === 'light' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/* ─── 6. Typing Effect ───────────────────────────────────────── */
function initTyping() {
  const el = document.getElementById('typedText');
  if (!el) return;
  const phrases = [
    'Aspiring Software Developer',
    'Full-Stack Web Builder',
    'Algorithm Enthusiast',
    'GIS & Geospatial Engineer',
    'Open Source Learner',
    'ECE + CS Bridge Builder',
  ];
  let pi = 0, ci = 0, del = false;

  function tick() {
    const curr = phrases[pi];
    el.textContent = del ? curr.slice(0, --ci) : curr.slice(0, ++ci);
    let delay = del ? 45 : 85;
    if (!del && ci === curr.length) { delay = 2200; del = true; }
    else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; delay = 300; }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 800);
}

/* ─── 7. Scroll Reveal ───────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, idx) => {
      if (e.isIntersecting) {
        const sibs = [...e.target.parentElement.querySelectorAll('.reveal')];
        const i = sibs.indexOf(e.target);
        e.target.style.transitionDelay = `${i * 80}ms`;
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => obs.observe(el));
}


/* ─── 9. Animated Counters ───────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.counter-val');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimal || 0);
      const duration = 1800;
      const start = performance.now();

      function step(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        el.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(decimals) + (decimals === 0 && target > 2 ? '+' : '');
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

/* ─── 10. Hero Parallax ──────────────────────────────────────── */
function initParallax() {
  const wrapper = document.getElementById('heroParallax');
  if (!wrapper) return;
  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 24;
    const y = (e.clientY / window.innerHeight - 0.5) * 16;
    wrapper.style.transform = `translate(${x}px, ${y}px)`;
  });
}

/* ─── 11. Orbit counter-rotation ─────────────────────────────── */
(function initOrbit() {
  const track = document.querySelector('.orbit-track');
  if (!track) return;
  const items = document.querySelectorAll('.orbit-item');
  let angle = 0;

  function tick() {
    angle = (angle + 0.25) % 360;
    track.style.transform = `rotate(${angle}deg)`;
    items.forEach(item => {
      const n = parseInt(item.style.getPropertyValue('--n'));
      const base = n * 60 - 90;
      item.style.transform =
        `rotate(${base + angle}deg) translateX(180px) rotate(${-(base + angle)}deg)`;
    });
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ─── 12. Magnetic Effect ────────────────────────────────────── */
function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.28;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* ─── 13. Contact Form ───────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const status = document.getElementById('formStatus');
  const btn = form.querySelector('.form-submit');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    if (!name || !email || !msg) {
      show('⚠️ Please fill in all fields.', 'error');
      return;
    }
    const to = 'vimushalan@gmail.com';
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending…</span>';
    btn.disabled = true;
    setTimeout(() => {
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      btn.innerHTML = original;
      btn.disabled = false;
      form.reset();
      show('✅ Email client opened! Hit Send to reach me.', 'success');
    }, 500);
  });

  function show(msg, type) {
    status.textContent = msg;
    status.className = `form-status ${type}`;
    setTimeout(() => { status.textContent = ''; status.className = 'form-status'; }, 7000);
  }
}

/* ─── 14. Scroll-to-Top ──────────────────────────────────────── */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ─── 15. Active Nav Link ────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => obs.observe(s));
}

/* ─── Page Entrance ──────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loaderWrapper = document.getElementById('loaderWrapper');
  const loaderBar = document.getElementById('loaderBar');
  const loaderText = document.getElementById('loaderText');

  if (loaderWrapper && loaderBar && loaderText) {
    let progress = 0;

    // Simulate loading progress
    const loaderInterval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(loaderInterval);

        loaderBar.style.width = '100%';
        loaderText.textContent = 'Environment Ready.';

        // Add a slight delay before fading out for better UX
        setTimeout(() => {
          loaderWrapper.classList.add('loaded');
        }, 600);
      } else {
        loaderBar.style.width = `${progress}%`;
      }
    }, 150);
  } else {
    // Fallback if loader elements are missing
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1.2s ease';
    requestAnimationFrame(() => { document.body.style.opacity = '1'; });
  }
});

/* ─── 16. Atom Explosion on VR Click ────────────────────────── */
function initAtomExplosion() {
  const core = document.querySelector('.avatar-core');
  if (!core) return;

  let busy = false;

  core.addEventListener('click', (e) => {
    if (busy) return;
    busy = true;

    const rect = core.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    // 1. Core flash animation
    core.classList.remove('exploded');
    void core.offsetWidth; // reflow to retrigger
    core.classList.add('exploded');

    // 2. Full-page radial flash
    const flash = document.createElement('div');
    flash.className = 'atom-flash';
    flash.style.setProperty('--fx', cx + 'px');
    flash.style.setProperty('--fy', cy + 'px');
    document.body.appendChild(flash);
    flash.addEventListener('animationend', () => flash.remove());

    // 3. Glowing Boxes — fly and tumble in all directions
    const boxCount = 35;
    const palettes = [
      'rgba(59,130,246,0.9)',
      'rgba(139,92,246,0.9)',
      'rgba(6,182,212,0.9)',
      'rgba(16,185,129,0.9)',
      'rgba(245,158,11,0.9)'
    ];
    const sizes = [12, 16, 20, 24, 30];

    for (let i = 0; i < boxCount; i++) {
      const angle = (i / boxCount) * 360 + (Math.random() * 20 - 10);
      const dist = 300 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.9;
      const rad = (angle * Math.PI) / 180;
      const ex = Math.cos(rad) * dist;
      const ey = Math.sin(rad) * dist;

      const el = document.createElement('div');
      el.className = 'burst-box';

      const color = palettes[i % palettes.length];
      const size = sizes[Math.floor(Math.random() * sizes.length)];
      const delay = Math.random() * 0.15;
      const rotation = (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 720); // tumble amount

      el.style.left = cx + 'px';
      el.style.top = cy + 'px';
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.background = color;

      // Intensive background glow for each box
      el.style.boxShadow = `0 0 ${size * 1.5}px ${color}, 0 0 ${size * 3}px ${color}`;

      el.style.setProperty('--ex', ex + 'px');
      el.style.setProperty('--ey', ey + 'px');
      el.style.setProperty('--rot', rotation + 'deg');

      el.style.animationDelay = delay + 's';
      el.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';

      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }

    setTimeout(() => {
      core.classList.remove('exploded');
      busy = false;
    }, 800);
  });
}

/* ─── 17. Scroll Into PC Animation ────────────────────────────── */
function initScrollIntoPC() {
  const bgGrid = document.querySelector('.bg-grid');
  const particleCanvas = document.getElementById('particleCanvas');
  const particlesCtx = particleCanvas ? particleCanvas.getContext('2d') : null;

  window.addEventListener('scroll', () => {
    const scroll = window.scrollY;

    // "Get into the PC" effect: continuous zoom into background grid
    if (bgGrid) {
      // Exponential feeling zoom
      const scale = 1 + (scroll * 0.005);
      bgGrid.style.transform = `scale(${scale})`;
      // Opacity goes down slightly so it doesn't overpower content
      bgGrid.style.opacity = Math.max(0.05, 0.25 - scroll * 0.0001);
    }

    // Scale particles slightly so it feels like flying
    if (particleCanvas) {
      particleCanvas.style.transform = `scale(${1 + scroll * 0.002})`;
    }
  }, { passive: true });
}

/* ─── 18. Chatbot ────────────────────────────────────────────── */
function initChatbot() {
  const toggleBtn = document.getElementById('cbToggle');
  const chatContainer = document.getElementById('chatbotContainer');
  const closeBtn = document.getElementById('cbClose');
  const messagesBox = document.getElementById('cbMessages');
  const inputEl = document.getElementById('cbInput');
  const sendBtn = document.getElementById('cbSend');

  if (!toggleBtn || !chatContainer) return;

  function toggleChat() {
    chatContainer.classList.toggle('open');
    if (chatContainer.classList.contains('open')) {
      inputEl.focus();
    }
  }

  toggleBtn.addEventListener('click', toggleChat);
  closeBtn.addEventListener('click', toggleChat);

  function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `cb-msg cb-msg-${sender}`;
    const bubble = document.createElement('div');
    bubble.className = 'cb-bubble';
    bubble.textContent = text;
    msgDiv.appendChild(bubble);
    messagesBox.appendChild(msgDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function handleSend() {
    const text = inputEl.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    inputEl.value = '';

    // Simulate thinking
    setTimeout(() => {
      botResponse(text);
    }, 600 + Math.random() * 600);
  }

  sendBtn.addEventListener('click', handleSend);
  inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  function botResponse(userText) {
    const lower = userText.toLowerCase();
    let reply = "I'm not exactly sure about that! I'm a simple bot right now. Try asking me about Vimushalan's 'projects', 'skills', 'education', 'resume', or how to 'contact' him.";

    if (/\b(hi|hello|hey|greetings|hola)\b/.test(lower)) {
      reply = "Hello there! How can I assist you today? You can ask me about Vimushalan's projects, skills, education, or resume.";
    } else if (/\b(who are you|name|bot|assistant)\b/.test(lower)) {
      reply = "I'm Vimushalan's virtual assistant! I'm here to guide you through his portfolio and answer any quick questions.";
    } else if (/\b(resume|cv|portfolio|download)\b/.test(lower)) {
      reply = "You can easily download his complete resume using the 'Resume' button in the hero section at the top, or in the footer below!";
    } else if (/\b(project|projects|work|built|made)\b/.test(lower)) {
      reply = "He's built some amazing things! A Water Billing System in Java, a Hospital Appointment Booking app (CareQ), and he won a National Mapathon. Check the Projects section for details.";
    } else if (/\b(skill|skills|tech|technologies|stack|language|languages|python|java|html|css|javascript)\b/.test(lower)) {
      reply = "Vimushalan is highly proficient in Java, Python, C++, Web Development (HTML, CSS, JS), and MySQL. Take a look at the Skills section for more details.";
    } else if (/\b(contact|email|reach|hire|message)\b/.test(lower)) {
      reply = "You can email him directly at vimushalan@gmail.com, or use the form in the Contact section to send a message straight to his inbox.";
    } else if (/\b(education|college|degree|university|study|school)\b/.test(lower)) {
      reply = "Vimushalan is currently pursuing his B.E. in Electronics and Communication Engineering at Government College of Engineering, Salem (2023–2027) and maintaining an impressive 8.58 CGPA.";
    } else if (/\b(intern|internship|internships|hire|hiring|job|role|opportunity)\b/.test(lower)) {
      reply = "Yes, he's actively available for internships! He's looking for challenging IT roles where he can apply his skills and grow as a software professional.";
    } else if (/\b(achievement|achievements|award|awards|win|won)\b/.test(lower)) {
      reply = "He recently secured the top position in the National-level IIT Bombay FOSSEE-AAI Geospatial Mapathon 2025! Quite an achievement.";
    } else if (/\b(github|linkedin|social|profile)\b/.test(lower)) {
      reply = "You can find his social links in the Hero section or the Contact area. Feel free to connect with him on LinkedIn!";
    } else if (/\b(thanks|thank you|awesome|great|cool|nice|good)\b/.test(lower)) {
      reply = "You're very welcome! Feel free to ask if you need to know anything else or want to get in touch with him.";
    } else if (/\b(bye|goodbye|see ya|cya|exit)\b/.test(lower)) {
      reply = "Goodbye! Thanks for visiting Vimushalan's portfolio. Have a wonderful day!";
    }

    addMessage(reply, 'bot');
  }
}
