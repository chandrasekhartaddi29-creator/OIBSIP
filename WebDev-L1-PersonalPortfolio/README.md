# Personal Portfolio Website — Taddi Chandrasekhar

**Oasis Infobyte Web Development Internship — Level 1, Task 2**

A modern, responsive personal portfolio website built with **HTML5**, **CSS3**, and vanilla **JavaScript** (zero external frameworks or paid assets) using a **navy blue, white, and light blue** theme.

---

## Profile Included

- **Name:** Taddi Chandrasekhar
- **Qualification:** MCA – JNTU GV, Vizianagaram (2026)
- **Career Interests:** Software Development, Python, Java, AI Engineering, and Web Development
- **Skills:** C, Java, Python, HTML, CSS, JavaScript, DBMS, and AI/RAG Fundamentals
- **Projects:**
  1. INFLOW Assistant – Hybrid RAG project
  2. National Campaign and Digital Platform for Reducing Edible Oil Consumption
  3. TechNova Responsive Landing Page (links directly to `../WebDev-L1-LandingPage/index.html`)
- **Internship:** Cloud Computing Internship at Adhoc Solutions

> **Data Integrity Note:** No personal details, certificates, hackathons, emails, or social media URLs were fabricated. The **Certifications & Hackathons** section uses clean empty-state slots ready to update, and the **Contact** section uses clearly labeled placeholders until verified links are added.

---

## Features

- **Sticky Responsive Navigation** with active section highlighting on scroll and a keyboard-accessible mobile drawer menu.
- **Scroll Progress Bar & Back-to-Top Button** powered by vanilla JavaScript.
- **Hero Section** with a rotating career-interest subtitle (`Software Development`, `Python & Java`, `AI Engineering`, `Web Development`) and a factual `profile.json` developer snapshot card.
- **Interactive Skill & Project Filters** to browse by category (`All`, `Languages`, `Web Development`, `Data & AI`, and `AI / RAG`, `Web & Platforms`).
- **Accessible Project Details Modal** (`Esc` key, backdrop click, and focus restoration).
- **Validated Contact Form Demo** with inline client-side error messages and accessible confirmation feedback.
- **Scroll Reveal Animations** implemented as progressive enhancement with full `prefers-reduced-motion` support.
- **Fully Responsive** across desktop, tablet, and mobile viewports using CSS Flexbox, Grid, and media queries.

---

## Folder Structure

```text
WebDev-L1-PersonalPortfolio/
├── index.html   # Semantic HTML5 markup & inline SVG visuals
├── style.css    # Navy blue, white & light blue responsive styling
├── script.js    # Vanilla JS interactivity, filters, modal & validation
└── README.md    # Project documentation & setup guide
```

---

## How to Run Using VS Code Live Server

1. Open **VS Code**.
2. Go to **Extensions** (`Ctrl+Shift+X`), search for **Live Server** (by *Ritwick Dey*), and install it if not already installed.
3. Choose **File → Open Folder...** and select `OIBSIP/WebDev-L1-PersonalPortfolio`.
   - *Tip:* Opening the parent `OIBSIP` folder instead also lets the **Open Task 1** link inside the TechNova project card resolve cleanly to `WebDev-L1-LandingPage/index.html`.
4. Right-click `index.html` and click **Open with Live Server** (or click **Go Live** in the bottom-right status bar).
5. Your browser will open automatically (typically at `http://127.0.0.1:5500/`).

### Updating Placeholders

- **Email & Social Links:** Search for `Placeholder` in `index.html` (Contact section and Footer) and replace the bracketed placeholders with your real email address, LinkedIn URL, and GitHub URL.
- **Certifications & Hackathons:** Replace the empty-state text in `#certifications` inside `index.html` with your verified credentials and hackathon participation details.
- **Contact Form Backend:** Connect `#contact-form` in `index.html` / `script.js` to a backend API or form service (such as Formspree or Web3Forms) to process live submissions.

---

## Technologies Used

- **HTML5**
- **CSS3** (Custom Properties, Flexbox, Grid, Keyframe Animations, Media Queries)
- **JavaScript (ES6+)** — Vanilla, zero dependencies
