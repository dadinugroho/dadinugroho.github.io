'use strict';

/* ── DOM refs ─────────────────────────────────────────────── */
const output = document.getElementById('terminal-output');
const input  = document.getElementById('terminal-input');

/* ── Command definitions ──────────────────────────────────── */
const COMMANDS = {
  help:             'list all available commands',
  about:            'who I am',
  skills:           'what I work with',
  education:        'my academic background',
  playground:         'side projects and what I built',
  contact:          'find me online',
  clear:            'clear the terminal',
};

/* ── Helpers ──────────────────────────────────────────────── */
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls)  e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

function appendLine(html, cls = 'output-line') {
  output.appendChild(el('div', cls, html));
  scrollBottom();
}

function appendBlock(innerHtml) {
  const block = el('div', 'output-block', innerHtml);
  output.appendChild(block);
  scrollBottom();
  return block;
}

function scrollBottom() {
  output.scrollTop = output.scrollHeight;
}

function echoCommand(cmd) {
  appendLine(escHtml(cmd), 'output-line cmd-echo');
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* ── Command handlers ─────────────────────────────────────── */
function cmdHelp() {
  let html = '<div class="section-header">available commands</div>';
  for (const [cmd, desc] of Object.entries(COMMANDS)) {
    html += `<div class="help-row"><span class="help-cmd">${escHtml(cmd)}</span><span class="help-desc">${escHtml(desc)}</span></div>`;
  }
  appendBlock(html);
}

function cmdAbout() {
  const text = `I graduated as a civil engineer, then spent a year waiting to start a ` +
    `master&rsquo;s in civil engineering. That wait pushed me to finally do what I&rsquo;d ` +
    `always wanted &mdash; write code. I enrolled in a Graduate Diploma in Computing ` +
    `and never looked back. 15+ years of PHP and MySQL later, with modern JS ` +
    `stacks on top, I still build things on the side when an idea is worth trying. ` +
    `Currently integrating AI-assisted development into my workflow using Claude Code.`;
  appendBlock(`<div class="section-header">about</div><p>${text}</p>`);
}

function cmdSkills() {
  const groups = [
    {
      name: 'Backend & Data',
      items: [
        { label: 'PHP',   pct: 95 },
        { label: 'MySQL', pct: 95 },
      ],
    },
    {
      name: 'Frontend',
      items: [
        { label: 'JavaScript / TypeScript / React / Next.js', pct: 75 },
      ],
    },
    {
      name: 'Working knowledge',
      items: [
        { label: 'Go, Python, Node.js', pct: 40 },
      ],
    },
    {
      name: 'Deployment & Infrastructure',
      items: [
        { label: 'VPS / Linux (nginx, SSL)', pct: 70 },
        { label: 'Vercel, Netlify',           pct: 65 },
      ],
    },
    {
      name: 'AI & Tooling',
      items: [
        { label: 'Claude Code (actively learning)', pct: 50 },
      ],
    },
  ];

  let html = '<div class="section-header">skills</div>';
  for (const g of groups) {
    html += `<div class="skill-group">`;
    html += `<div class="skill-group-name">${escHtml(g.name)}</div>`;
    for (const item of g.items) {
      html += `
        <div class="skill-item">
          <span class="skill-name">${escHtml(item.label)}</span>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" data-pct="${item.pct}"></div>
          </div>
        </div>`;
    }
    html += `</div>`;
  }

  const block = appendBlock(html);

  // Animate bars after paint
  requestAnimationFrame(() => {
    block.querySelectorAll('.skill-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  });
}

function cmdEducation() {
  const edu = [
    { degree: 'Master of Business Systems',   school: 'Monash University, VIC, Australia' },
    { degree: 'Master of Information Technology', school: 'University of Adelaide, SA, Australia' },
    { degree: 'Graduate Diploma in Computing', school: 'Curtin University of Technology, WA, Australia' },
    { degree: 'Bachelor of Civil Engineering', school: 'Universitas Katolik Parahyangan, Bandung' },
  ];

  let html = '<div class="section-header">education</div>';
  for (const e of edu) {
    html += `
      <div class="edu-item">
        <div class="edu-degree">${escHtml(e.degree)}</div>
        <div class="edu-school">${escHtml(e.school)}</div>
      </div>`;
  }
  appendBlock(html);
}

function cmdThingsIveBuilt() {
  const projects = [
    {
      name:    'project-one',
      desc:    'Full stack web app — placeholder description',
      stack:   ['TypeScript', 'Next.js', 'MySQL'],
      deploy:  'Vercel',
      ai:      true,
      link:    'https://github.com/dadinugroho/project-one',
    },
    {
      name:    'project-two',
      desc:    'Backend service — placeholder description',
      stack:   ['PHP', 'MySQL'],
      deploy:  'VPS (nginx)',
      ai:      false,
      link:    'https://github.com/dadinugroho/project-two',
    },
    {
      name:    'project-three',
      desc:    'Side experiment — placeholder description',
      stack:   ['TypeScript', 'Node.js'],
      deploy:  'Netlify',
      ai:      true,
      link:    'https://github.com/dadinugroho/project-three',
    },
  ];

  let html = '<div class="section-header">playground</div>';
  for (const p of projects) {
    const stackBadges = p.stack.map(s => `<span class="badge stack">${escHtml(s)}</span>`).join('');
    const deployBadge = `<span class="badge deploy">${escHtml(p.deploy)}</span>`;
    const aiBadge     = p.ai ? `<span class="badge ai">AI-assisted</span>` : '';
    html += `
      <div class="project-card">
        <div class="project-name">${escHtml(p.name)}</div>
        <div class="project-desc">${escHtml(p.desc)}</div>
        <div class="project-badges">${stackBadges}${deployBadge}${aiBadge}</div>
        <a class="project-link" href="${escHtml(p.link)}" target="_blank" rel="noopener noreferrer">
          ↗ ${escHtml(p.link)}
        </a>
      </div>`;
  }
  appendBlock(html);
}

function cmdContact() {
  const links = [
    { label: 'GitHub',   url: 'https://github.com/dadinugroho',               display: 'github.com/dadinugroho' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dadinugroho/',      display: 'linkedin.com/in/dadinugroho' },
  ];
  let html = '<div class="section-header">contact</div>';
  for (const l of links) {
    html += `
      <a class="contact-link" href="${escHtml(l.url)}" target="_blank" rel="noopener noreferrer">
        <span class="contact-label">${escHtml(l.label)}</span>
        <span>${escHtml(l.display)}</span>
      </a>`;
  }
  appendBlock(html);
}

function cmdClear() {
  output.innerHTML = '';
}

/* ── Command dispatcher ───────────────────────────────────── */
function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;

  echoCommand(raw.trim());

  switch (cmd) {
    case 'help':              cmdHelp();           break;
    case 'about':             cmdAbout();          break;
    case 'skills':            cmdSkills();         break;
    case 'education':         cmdEducation();      break;
    case 'playground':        cmdThingsIveBuilt(); break;
    case 'contact':           cmdContact();        break;
    case 'clear':             cmdClear();          break;
    default:
      appendLine(
        `<span class="output-error">command not found: ${escHtml(cmd)}</span> — type <span style="color:var(--accent)">help</span> for available commands`,
        'output-line'
      );
  }
}

/* ── Input handler ────────────────────────────────────────── */
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    runCommand(input.value);
    input.value = '';
  }
});

/* ── Right-panel command buttons ──────────────────────────── */
document.querySelectorAll('.cmd-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    runCommand(btn.dataset.command);
    input.focus();
    scrollBottom();
  });
});

/* ── Focus terminal on click anywhere in terminal body ─────── */
document.querySelector('.terminal-body').addEventListener('click', () => {
  input.focus();
});

/* ── Boot sequence ────────────────────────────────────────── */
const BOOT_LINES = [
  { text: 'Last login: Mon Mar 17 09:00:00 on ttys000', delay: 0,   cls: 'output-line boot-line' },
  { text: '',                                             delay: 200, cls: 'output-line boot-line' },
  { text: 'Welcome to adinugroho.info',                  delay: 400, cls: 'output-line boot-line' },
  { text: 'Type <span style="color:var(--accent)">help</span> to see available commands.', delay: 600, cls: 'output-line boot-line' },
  { text: '',                                             delay: 800, cls: 'output-line boot-line' },
];

function runBoot() {
  BOOT_LINES.forEach(({ text, delay, cls }) => {
    setTimeout(() => {
      const d = document.createElement('div');
      d.className = cls;
      d.innerHTML = text;
      output.appendChild(d);
      scrollBottom();
    }, delay);
  });

  setTimeout(() => {
    input.focus();
  }, 900);
}

runBoot();
