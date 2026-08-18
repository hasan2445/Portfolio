(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll progress bar ---------- */
  const scrollBar = document.getElementById('scrollBar');
  const updateScrollBar = () => {
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    scrollBar.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateScrollBar);
  updateScrollBar();

  /* ---------- cursor glow ---------- */
  const glow = document.getElementById('cursorGlow');
  if (!prefersReduced && window.matchMedia('(hover:hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  /* ---------- active nav highlight ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navA = document.querySelectorAll('.nav-links a');
  const highlight = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navA.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', highlight);
  highlight();

  /* ---------- back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 600));
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReduced) { el.textContent = target + suffix; countIO.unobserve(el); return; }
      let start = 0;
      const dur = 1200;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(el => countIO.observe(el));

  /* ---------- skill filter ---------- */
  const filterChips = document.querySelectorAll('.filter-chip');
  const skillCards = document.querySelectorAll('.skill-card');
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.getAttribute('data-filter');
      skillCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-group') === filter;
        card.classList.toggle('hide', !match);
      });
    });
  });

  /* ---------- tilt effect on cards ---------- */
  if (!prefersReduced && window.matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });

    /* ---------- magnetic buttons ---------- */
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- typing terminal intro ---------- */
  const outEl = document.getElementById('typed-out');
  const introScript = [
    { t: '> loading profile: mohammad_hasan.json', c: '' },
    { t: '> role: AI/ML Engineer · NLP & Full-Stack Dev', c: '' },
    { t: '> stack: Python, React, FastAPI, RAG, LLMs', c: '' },
    { t: '> status: open to new opportunities ✓', c: 'amber' }
  ];
  function typeIntro(done) {
    if (prefersReduced) {
      outEl.innerHTML = introScript.map(s => `<div class="${s.c}">${s.t}</div>`).join('');
      if (done) done();
      return;
    }
    let li = 0;
    function typeLine() {
      if (li >= introScript.length) { if (done) done(); return; }
      const div = document.createElement('div');
      if (introScript[li].c) div.className = introScript[li].c;
      outEl.appendChild(div);
      let ci = 0;
      const text = introScript[li].t;
      const iv = setInterval(() => {
        div.textContent = text.slice(0, ci + 1);
        ci++;
        if (ci >= text.length) {
          clearInterval(iv);
          li++;
          setTimeout(typeLine, 220);
        }
      }, 18);
    }
    typeLine();
  }

  /* ---------- interactive terminal command line ---------- */
  const termBody = document.getElementById('termBody');
  const termInput = document.getElementById('termInput');

  const commands = {
    help: `available commands:
  about        — quick bio
  skills       — tech stack
  coding       — competitive programming stats
  projects     — selected builds
  experience   — work history
  education    — academic background
  contact      — how to reach me
  resume       — jump to contact for resume
  clear        — clear the terminal
  sudo hire-me — you know what to do`,
    about: `Mohammad Hasan — AI/ML Engineer, NLP & Full-Stack Dev.
B.Tech Computer Engineering @ Jamia Millia Islamia (2023–2027), Delhi.
Builds RAG pipelines, AI moderation agents, and full-stack dashboards.`,
    skills: `Languages   : Python, C++, HTML/CSS, React.js
AI / ML     : RAG, LLMs, AI Agents, NLP, Deep Learning, FastAPI, Next.js
Dev Tools   : VS Code, Postman, AWS, Azure, Vercel, Render, GitHub
Core CS     : DSA, DBMS, OOPS, Operating Systems`,
    coding: `LeetCode        : 1871 peak (Knight, top 6%)
CodeChef        : 3-star, max 1652
GeeksforGeeks   : 500+ coding score
HackerRank      : 5-star Problem Solving
Google Big Code : Top 2% (1,500 / 83,000+)
Certification   : Microsoft Azure AI Fundamentals`,
    projects: `01. Medigyaan-AI — RAG medical chatbot (Pinecone, FastAPI)
02. Discord Role Management Agent — NLP command interface
03. Visualizer.ai — prompt-to-dashboard analytics platform`,
    experience: `AI & Full-Stack Developer @ MixOrg (May–Aug 2025)
  → automated 85% of moderation work, cut manual load 60%
Tech Lead @ IEEE JMI (2023–Present)`,
    education: `Jamia Millia Islamia — B.Tech Computer Engineering
Delhi, India · 2023 – 2027`,
    contact: `email   : hasanmohammad2445@gmail.com
phone   : +91 95558 30239
linkedin: linkedin.com/in/hasan2445`,
    resume: `scrolling to contact section…`,
    ls: `about  skills  coding  projects  experience  education  contact`,
    whoami: `mohammad_hasan — ai/ml engineer`
  };

  function printLine(text, cls) {
    const div = document.createElement('div');
    if (cls) div.className = cls;
    div.textContent = text;
    termBody.appendChild(div);
    termBody.scrollTop = termBody.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    printLine('$ ' + raw, 'out');
    if (!cmd) return;
    if (cmd === 'clear') { termBody.innerHTML = ''; return; }
    if (cmd === 'sudo hire-me') {
      printLine("permission granted. redirecting to #contact…", 'amber');
      document.getElementById('contact').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }
    if (commands[cmd]) {
      printLine(commands[cmd]);
      if (cmd === 'resume') document.getElementById('contact').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }
    printLine(`command not found: ${cmd} — type 'help' for a list of commands`, 'amber');
  }

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && termInput.value.trim() !== '') {
      runCommand(termInput.value);
      termInput.value = '';
    }
  });

  // run intro, then hint at interactivity
  typeIntro(() => {
    setTimeout(() => printLine("type 'help' to explore ↓", 'amber'), 300);
  });
})();
