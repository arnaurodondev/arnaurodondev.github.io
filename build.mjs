// Static site builder. No dependencies: needs only Node 18+.
//   node build.mjs            draft build: shows [TODO] markers and photo placeholders
//   node build.mjs --release  publish build: leaves out missing photos, fails if any TODO remains
// Output goes to docs/ (GitHub Pages serves it from the main branch, /docs folder).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site, photos, home, papers, events, projects, otherProjects, about } from "./content.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const STATIC = path.join(ROOT, "static");
const OUT = path.join(ROOT, "docs");
const RELEASE = process.argv.includes("--release");

const missing = new Set();

// ---------- images ----------

function imageSize(file) {
  const b = fs.readFileSync(file);
  if (b.slice(1, 4).toString() === "PNG") return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

const exists = (f) => fs.existsSync(path.join(STATIC, "img", f));

function placeholder(p, cls = "") {
  missing.add(p.drop || p.file);
  if (RELEASE) return "";
  return `<div class="placeholder ${cls}" role="img" aria-label="Photo to add: ${p.drop || p.file}"><span><strong>Photo to add</strong>photos/<code>${p.drop || p.file}</code></span></div>`;
}

function img(key, { cls = "", sizes = "", lazy = true, small = false } = {}) {
  const p = photos[key];
  if (!p) throw new Error(`unknown photo key ${key}`);
  if (!exists(p.file)) return placeholder(p, cls);
  const src = small && p.small && exists(p.small) ? p.small : p.file;
  const dim = imageSize(path.join(STATIC, "img", src));
  const attrs = [
    `src="img/${src}"`,
    `alt="${esc(p.alt)}"`,
    dim ? `width="${dim.w}" height="${dim.h}"` : "",
    lazy ? `loading="lazy"` : "",
    cls ? `class="${cls}"` : "",
  ];
  if (p.small && exists(p.small) && !small) {
    attrs.push(`srcset="img/${p.small} 800w, img/${p.file} 1600w"`, `sizes="${sizes || "(max-width: 760px) 100vw, 728px"}"`);
  }
  return `<img ${attrs.filter(Boolean).join(" ")}>`;
}

function figure(key, caption = "", opts = {}) {
  const inner = img(key, opts);
  if (!inner) return "";
  const p = photos[key];
  const linked = exists(p.file) ? `<a href="img/${p.file}">${inner}</a>` : inner;
  return `<figure>${linked}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
}

// ---------- helpers ----------

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const linkRow = (links) =>
  links?.length ? `<div class="linkrow">${links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}</div>` : "";

const tagList = (tags) =>
  tags?.length ? `<ul class="tags">${tags.map((t) => `<li>${t}</li>`).join("")}</ul>` : "";

const paras = (lines) => (lines || []).map((l) => `<p>${l}</p>`).join("");

function bibBlock(file) {
  const text = fs.readFileSync(path.join(STATIC, file), "utf8").trim();
  return `<details><summary>Show BibTeX</summary><pre>${esc(text)}</pre></details>`;
}

// ---------- layout ----------

const NAV = [
  ["index.html", "Home"],
  ["publications.html", "Publications &amp; talks"],
  ["projects.html", "Projects"],
  ["about.html", "About"],
];

function layout({ file, title, description, body }) {
  const fullTitle = title ? `${title} · ${site.name}` : site.name;
  const nav = NAV.map(([href, label]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${esc(description || site.description)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description || site.description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${site.url}/${file === "index.html" ? "" : file}">
<link rel="canonical" href="${site.url}/${file === "index.html" ? "" : file}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<script>try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site-header"><div class="wrap">
<a class="brand" href="index.html">${site.name}</a>
<nav class="nav" aria-label="Main">${nav}</nav>
<button class="theme-toggle" type="button" aria-label="Switch between light and dark theme">Light / dark</button>
</div></header>
<main><div class="wrap">
${body}
</div></main>
<footer class="site-footer"><div class="wrap">
<p>© 2026 ${site.name}. Last updated ${site.updated}.</p>
</div></footer>
<script src="theme.js" defer></script>
</body>
</html>
`;
}

// ---------- pages ----------

function pageHome() {
  const avatar = img("headshot", { cls: "avatar", lazy: false });
  const featured = home.featured
    .map((f) => {
      return `<a class="card" href="${f.href}"><div class="body"><h3>${f.title}</h3><p>${f.text}</p><span class="card-link">Explore project</span></div></a>`;
    })
    .join("");
  const news = home.news.map((n) => `<li><span class="date">${n.date}</span><span>${n.text}</span></li>`).join("");
  const links = [
    `<a href="mailto:${site.email}">Email</a>`,
    ...site.links.map((l) => `<a href="${l.href}">${l.label}</a>`),
  ].join("");
  return layout({
    file: "index.html",
    title: "",
    body: `
<section class="hero">
${avatar}
<div class="intro">
<h1>${site.name}</h1>
${paras(home.intro)}
<div class="links">${links}</div>
</div>
</section>

<h2>Selected projects <span class="heading-note">— with more to come</span></h2>
<div class="cards">${featured}</div>

<h2>News</h2>
<ul class="news">${news}</ul>
`,
  });
}

function pagePublications() {
  const paperHtml = papers
    .map((p) => {
      const fig = p.figure ? figure(p.figure.photo, p.figure.caption, { small: true }) : "";
      const main = `
<h3>${p.title}</h3>
<div class="meta">${p.authors}. ${p.venue}<span class="tag">${p.status}</span></div>
${paras(p.summary)}
${linkRow(p.links)}
${p.note ? `<p class="small">${p.note}</p>` : ""}
${p.bibtex ? bibBlock(p.bibtex) : ""}`;
      return fig
        ? `<article class="entry with-figure" id="${p.id}"><div>${main}</div>${fig}</article>`
        : `<article class="entry" id="${p.id}">${main}</article>`;
    })
    .join("");

  const eventHtml = events
    .map((e) => {
      const figs = e.photos.map((k) => figure(k)).filter(Boolean);
      const gallery = figs.length ? `<div class="gallery${e.wide ? " one" : ""}">${figs.join("")}</div>` : "";
      return `<article class="entry" id="${e.id}">
<div class="timeline-date">${e.date} · ${e.place}</div>
<h3>${e.title}</h3>
<p>${e.text}</p>
${gallery}
</article>`;
    })
    .join("");

  return layout({
    file: "publications.html",
    title: "Publications & talks",
    description: "Papers by Arnau Rodon Comas: FinNLP and REALM workshop papers at EMNLP 2026, a working paper on market-state momentum, and a talk in Brno.",
    body: `
<h1>Publications &amp; talks</h1>
<p class="muted">Three papers, all single-author. I presented both EMNLP 2026 workshop papers in person in Budapest.</p>
<h2>Papers</h2>
${paperHtml}
<h2>Talks and events</h2>
${eventHtml}
`,
  });
}

const projectFlows = {
  worldview: {
    label: "How Worldview works",
    steps: [
      ["Sources", "News, filings and market data"],
      ["Organise", "Knowledge graph, text and structured data"],
      ["Retrieve", "Agent combines specialised tools"],
      ["Answer", "Claims linked to evidence"],
    ],
  },
  momentum: {
    label: "The market-state research process",
    steps: [
      ["Data", "US equities and market index"],
      ["Market state", "Trailing index window"],
      ["Portfolios", "Momentum or reversal"],
      ["Evaluate", "Costs, risk and sensitivity"],
    ],
  },
  weathervane: {
    label: "The Weathervane research process",
    steps: [
      ["Inputs", "Historical market data"],
      ["Regime", "Identify market conditions"],
      ["Strategy", "Form and rebalance portfolios"],
      ["Review", "Costs and trade-level audit"],
    ],
    note: "Walk-forward evaluation and hold-out periods help assess the strategy on unseen data.",
  },
};

function projectFlow(id) {
  const flow = projectFlows[id];
  if (!flow) return "";
  return `<section class="project-flow" aria-label="${esc(flow.label)}"><h4>${esc(flow.label)}</h4><ol>${flow.steps.map(([title, detail]) => `<li><strong>${esc(title)}</strong><span>${esc(detail)}</span></li>`).join("")}</ol>${flow.note ? `<p>${esc(flow.note)}</p>` : ""}</section>`;
}

function pageProjects() {
  const main = projects
    .map((p) => {
      const fig = p.photo ? `<details class="architecture-detail"><summary>View the detailed architecture</summary>${figure(p.photo, "Worldview architecture: ingestion, storage and retrieval layers.")}</details>` : "";
      return `<article class="entry" id="${p.id}">
<h3>${p.title}</h3>
<div class="meta">${p.tagline}</div>
${paras(p.text)}
${projectFlow(p.id)}
${tagList(p.tags)}
${linkRow(p.links)}
${fig}
</article>`;
    })
    .join("");
  const other = otherProjects
    .map((p) => `<article class="entry"><h3>${p.title}</h3><p class="small">${p.text}</p></article>`)
    .join("");
  return layout({
    file: "projects.html",
    title: "Projects",
    description: "Projects by Arnau Rodon Comas: Worldview, market-state momentum and Weathervane.",
    body: `
<h1>Projects</h1>
<p class="muted">Research code and systems I built. Financial results are backtests unless stated otherwise.</p>
<h2>Main projects</h2>
${main}
<h2>Earlier work</h2>
${other}
`,
  });
}

function cvItems(items) {
  return items
    .map(
      (i) => `<div class="cv-item"><div><strong>${i.title}</strong>${i.org ? `<div class="muted small">${i.org}</div>` : ""}</div><div class="date">${i.date}</div>${
        i.lines?.length || i.text ? `<div class="lines">${paras(i.lines || [i.text])}</div>` : ""
      }</div>`
    )
    .join("");
}

function pageAbout() {
  const awards = about.awards.map((a) => `<div class="cv-item"><div>${a.text}</div><div class="date">${a.date}</div></div>`).join("");
  return layout({
    file: "about.html",
    title: "About",
    description: "Education, awards, experience and contact details for Arnau Rodon Comas.",
    body: `
<h1>About</h1>
${paras(home.intro)}

<h2>Education</h2>
${cvItems(about.education)}

<h2>Awards</h2>
${awards}

<h2>Experience</h2>
${cvItems(about.experience)}

<h2>Student activities</h2>
${cvItems(about.student)}

<h2>Languages</h2>
<p>${about.languages}</p>

<h2>Contact</h2>
<p>Email: <a href="mailto:${site.email}">${site.email}</a></p>
<p>${site.links.slice(0, 2).map((l) => `<a href="${l.href}">${l.label}</a>`).join(" · ")}</p>
`,
  });
}

function page404() {
  return layout({
    file: "404.html",
    title: "Not found",
    body: `<h1>Page not found</h1><p><a href="index.html">Go to the home page</a>.</p>`,
  });
}

// ---------- build ----------

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(STATIC, OUT, { recursive: true });

const pages = {
  "index.html": pageHome(),
  "publications.html": pagePublications(),
  "projects.html": pageProjects(),
  "about.html": pageAbout(),
  "404.html": page404(),
};
let todoCount = 0;
for (const [name, html] of Object.entries(pages)) {
  todoCount += (html.match(/class="todo"/g) || []).length;
  fs.writeFileSync(path.join(OUT, name), html);
}

console.log(`Built ${Object.keys(pages).length} pages into ${path.relative(process.cwd(), OUT) || OUT}`);
if (missing.size) {
  console.log(`Photos not yet added (${RELEASE ? "left out" : "shown as placeholders"}):`);
  for (const f of missing) console.log(`  - ${f}`);
}
if (todoCount) {
  console.log(`${todoCount} TODO marker(s) in the output.`);
  if (RELEASE) {
    console.error("Release build refused: resolve every TODO in content.mjs first.");
    fs.rmSync(OUT, { recursive: true, force: true });
    process.exit(1);
  }
}
