# Portfolio Project — Daniel Adinugroho

## What this is
A personal portfolio website for Daniel Adinugroho, hosted on GitHub Pages.
Separate static files — no frameworks, no build tools, no dependencies.
GitHub: https://github.com/dadinugroho
LinkedIn: https://www.linkedin.com/in/dadinugroho/
Live: adinugroho.info

## Style
- Terminal / CLI aesthetic
- Clean and minimal
- Monospace font
- Dark background #0d1117 with green accent #39d353
- CSS variables for all theming

## File Structure
- index.html — markup and terminal shell only, no inline styles or scripts
- css/style.css — all styling and CSS variables
- js/main.js — all terminal logic, commands, and interactions
- CNAME — contains only the text: adinugroho.info

## Terminal Commands
- `help` — lists all available commands with a one-line description each
- `about` — personal bio
- `skills` — technical skills grouped by category
- `education` — academic background
- `things-ive-built` — side projects with stack, deployment, and AI flag
- `contact` — GitHub and LinkedIn links
- `clear` — clears the terminal

## Content

### about
"I graduated as a civil engineer, then spent a year waiting to start a
master's in civil engineering. That wait pushed me to finally do what I'd
always wanted — write code. I enrolled in a Graduate Diploma in Computing
and never looked back. 15+ years of PHP and MySQL later, with modern JS
stacks on top, I still build things on the side when an idea is worth trying.
Currently integrating AI-assisted development into my workflow using Claude Code."

### skills
Display as grouped skill bars, animated on render:

Backend & Data:
- PHP — 15+ years
- MySQL — 15+ years

Frontend:
- JavaScript / TypeScript / React / Next.js — 5+ years

Working knowledge:
- Go, Python, Node.js

Deployment & Infrastructure:
- VPS / Linux (nginx, SSL, manual server config)
- Vercel, Netlify

AI & Tooling:
- Claude Code (actively learning)

### education
Newest first:
- Master of Business Systems, Monash University, VIC, Australia
- Master of Information Technology, University of Adelaide, SA, Australia
- Graduate Diploma in Computing, Curtin University of Technology, WA, Australia
- Bachelor of Civil Engineering, Universitas Katolik Parahyangan, Bandung

### things-ive-built
Three placeholder project cards. Each must show:
- Project name (styled as a repo name)
- Short one-line description
- Stack badges
- Deployment badge (VPS / Vercel / Netlify)
- "AI-assisted" badge in accent color where applicable
- Clickable GitHub link

1. project-one
   Description: Full stack web app — placeholder description
   Stack: TypeScript, Next.js, MySQL
   Deployed: Vercel
   AI-assisted: yes
   Link: https://github.com/dadinugroho/project-one

2. project-two
   Description: Backend service — placeholder description
   Stack: PHP, MySQL
   Deployed: VPS (nginx)
   AI-assisted: no
   Link: https://github.com/dadinugroho/project-two

3. project-three
   Description: Side experiment — placeholder description
   Stack: TypeScript, Node.js
   Deployed: Netlify
   AI-assisted: yes
   Link: https://github.com/dadinugroho/project-three

### contact
- GitHub: https://github.com/dadinugroho (opens in new tab)
- LinkedIn: https://www.linkedin.com/in/dadinugroho/ (opens in new tab)
No email.

## Mobile
- Clickable command buttons below the input for mobile users
- Fully responsive

## Rules for Claude
- Files are separated: index.html, css/style.css, js/main.js, CNAME
- No inline styles or scripts in index.html
- No npm, no build tools, no dependencies, no CDN links
- Do not break the terminal aesthetic when making changes
- Read /mnt/skills/public/frontend-design/SKILL.md before making UI changes
- CNAME contains only: adinugroho.info
- TypeScript must appear as a tag on at least one project
- Each project card must show stack, deployment method, and AI-assisted flag
