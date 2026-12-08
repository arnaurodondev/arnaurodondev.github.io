// All site text lives here. Edit this file, then run `node build.mjs`.
// Rules: short plain sentences; facts only from context/facts.md.
//
// todo("...")  renders a visible [TODO] marker. `node build.mjs --release` refuses to build while any remain.
// photo(...)   refers to a file in static/img/. If the file is missing, the build shows a marked
//              placeholder (draft) or leaves the figure out (--release).

// Amazon: show only "Software Development Engineer, Amazon, Madrid". No team or internal details.
export const AMAZON_POLICY_CHECKED = true; // 3 Dec 2026: title only ("Software Development Engineer, Amazon, Madrid"), no team

export const todo = (text) => `<span class="todo">[TODO: ${text}]</span>`;
const amazon = (text) =>
  AMAZON_POLICY_CHECKED ? text : `${text} <span class="todo">[pending Amazon policy check]</span>`;

export const site = {
  name: "Arnau Rodon Comas",
  url: "https://arnaurodondev.github.io",
  description:
    "Arnau Rodon Comas: projects and research on information, intelligent systems and financial markets.",
  email: "arnaurodondev@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/arnaurodondev" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/arnau-rodon/" },
    { label: "FinNLP paper", href: "https://aclanthology.org/2026.finnlp-1.31/" },
    { label: "SSRN", href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5130289" },
  ],
  updated: "December 2026",
};

// Photo slots. `file` is the name in static/img/. `drop` is the name to put in
// ~/Admin/profile-refresh-2026/photos/ before running scripts/import-photos.sh.
export const photos = {
  headshot: { file: "headshot.jpg", drop: "headshot.jpg", alt: "Arnau Rodon Comas" },
  atlanta: {
    file: "atlanta-finalist-2026-1600.jpg",
    small: "atlanta-finalist-2026-800.jpg",
    alt: "Arnau Rodon Comas with the competition organisers and judges, holding the finalist cheque and certificate, Atlanta, May 2026",
  },
  posterFinnlp: {
    file: "finnlp-2026-poster.jpg",
    small: "finnlp-2026-poster-thumb.jpg",
    alt: "Visual summary of the FinNLP 2026 paper: Continuous Financial Knowledge Graph Construction with Citation-Grounded Agentic Question Answering",
  },
  budapestFinnlp: {
    file: "budapest-finnlp-poster-2026-10-28.jpg",
    drop: "budapest-finnlp-poster-2026-10-28.jpg",
    alt: "Arnau Rodon Comas presenting the FinNLP paper in Budapest",
  },
  budapestRealm: {
    file: "budapest-realm-poster-2026-10-29.jpg",
    drop: "budapest-realm-poster-2026-10-29.jpg",
    alt: "Arnau Rodon Comas presenting the REALM paper in Budapest",
  },
  badge: {
    file: "emnlp-2026-name-badge.jpg",
    drop: "emnlp-2026-name-badge.jpg",
    alt: "EMNLP 2026 name badge",
  },
  brno: {
    file: "brno-wfbs-talk-2025-12.jpg",
    drop: "brno-wfbs-talk-2025-12.jpg",
    alt: "Arnau Rodon Comas presenting at the World Finance & Banking Symposium, Brno",
  },
  worldviewArch: {
    file: "worldview-architecture.png",
    alt: "Worldview architecture: an NLP path and a structured data path feed a shared store that an agent queries through typed tools",
  },
  weathervaneArch: {
    file: "weathervane-architecture.png",
    drop: "weathervane-architecture.png",
    alt: "Weathervane walk-forward research process",
  },
};

export const home = {
  intro: [
    "Hi, I'm Arnau. I like building things and thinking about the systems people use to understand the world and make decisions.",
    "I'm interested in how information is shared and verified, how people coordinate without relying on a central authority, and how economic and political systems shape behaviour. That curiosity takes me from philosophy and ethics to decentralised systems, economics and robotics.",
    "If you have an idea or project you'd like to discuss, or are simply curious about something here, feel free to reach out. I'd love to hear from you.",
  ],

  featured: [
    {
      title: "Worldview",
      text: "A financial intelligence platform that connects information from different sources and makes it easier to trace.",
      href: "projects.html#worldview",
    },
    {
      title: "Market-state momentum",
      text: "Research into how a momentum strategy can adapt to different market conditions.",
      href: "projects.html#momentum",
    },
    {
      title: "Weathervane",
      text: "A framework for researching and backtesting systematic equity strategies.",
      href: "projects.html#weathervane",
    },
  ],
  news: [
    { date: "Nov 2026", text: amazon("Started as a Software Development Engineer at Amazon, Madrid.") },
    {
      date: "Oct 2026",
      text: 'Presented two papers in person at EMNLP 2026 workshops in Budapest: <a href="publications.html#finnlp-2026">FinNLP</a> and <a href="publications.html#realm-2026">REALM</a>.',
    },
    { date: "Sep 2026", text: "FinNLP paper accepted at EMNLP 2026." },
    { date: "Jul 2026", text: "Finished my BSc at UPF. Thesis grade: 9.8/10." },
    { date: "May 2026", text: 'Top-5 finalist at the <a href="publications.html#atlanta-2026">Southeastern Hedge Fund Competition</a> in Atlanta.' },
    { date: "Dec 2025", text: 'Presented my momentum paper at the <a href="publications.html#brno-2025">World Finance &amp; Banking Symposium</a> in Brno.' },
  ],
};

export const papers = [
  {
    id: "finnlp-2026",
    title: "Continuous Financial Knowledge Graph Construction with Citation-Grounded Agentic Question Answering",
    authors: "Arnau Rodon Comas",
    venue: "11th Workshop on Financial Technology and Natural Language Processing (FinNLP) at EMNLP 2026, pages 383–393. Budapest, October 2026.",
    status: "Published",
    summary: [
      "This paper describes a platform that continuously constructs a temporal knowledge graph from financial news and regulatory filings, preserving source and validity information.",
      "A citation-grounded agent uses the graph and other sources to answer questions with traceable evidence.",
    ],
    links: [
      { label: "Paper", href: "https://aclanthology.org/2026.finnlp-1.31/" },
      { label: "PDF", href: "https://aclanthology.org/2026.finnlp-1.31.pdf" },
      { label: "BibTeX", href: "files/finnlp-2026.bib" },
      { label: "Visual summary (PDF)", href: "files/finnlp-2026-poster.pdf" },
      { label: "Code", href: "https://github.com/arnaurodondev/WorldView" },
    ],
    figure: {
      photo: "posterFinnlp",
      caption: "A one-page visual summary of the paper, shown at the workshop.",
      link: "img/finnlp-2026-poster.jpg",
    },
    bibtex: "files/finnlp-2026.bib",
  },
  {
    id: "realm-2026",
    title: "Cross-Modal Tool Chaining in a Deployed Agentic Retrieval System",
    authors: "Arnau Rodon Comas",
    venue: "Workshop on Research on Agent Language Models (REALM) at EMNLP 2026. Budapest, 29 October 2026.",
    status: "Non-archival",
    summary: [
      "Real questions about companies need different kinds of evidence: relationships between firms, passages of text, exact figures and a user's own portfolio. This paper shows how a deployed agent can chain these sources, using one result to decide what to look up next.",
      "It also measures how much the agent depends on that access: with text retrieval alone, answer quality roughly halves.",
    ],
    links: [
      { label: "PDF", href: "files/realm-2026.pdf" },
      { label: "Code", href: "https://github.com/arnaurodondev/WorldView" },
    ],
  },
  {
    id: "ssrn-2025",
    title: "Winners & Losers in Motion: A Market-State Momentum Signal that Reverses Roles for Robust Returns (1940–2024)",
    authors: "Arnau Rodon Comas",
    venue: "SSRN working paper 5130289. Not peer-reviewed.",
    status: "Working paper",
    summary: [
      "Momentum investing, buying recent winners and selling recent losers, earns well for years but can crash. This paper tests a signal that adapts to the market state, switching how winners and losers are treated when the market is rising or falling.",
      "It is tested on 84 years of US equities, from 1940 to 2024, after trading costs. Results are historical backtests, and the replication code is public.",
    ],
    links: [
      { label: "SSRN", href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5130289" },
      { label: "BibTeX", href: "files/ssrn-2025-momentum.bib" },
      { label: "Code", href: "https://github.com/arnaurodondev/market-state-cross-sectional-momentum" },
    ],
    bibtex: "files/ssrn-2025-momentum.bib",
  },
];

export const events = [
  {
    id: "realm-2026-talk",
    date: "29 Oct 2026",
    title: "REALM Workshop at EMNLP 2026",
    place: "Budapest, Hungary",
    text: 'Presented <a href="#realm-2026">Cross-Modal Tool Chaining in a Deployed Agentic Retrieval System</a>.',
    photos: ["budapestRealm"],
  },
  {
    id: "finnlp-2026-talk",
    date: "28 Oct 2026",
    title: "FinNLP Workshop at EMNLP 2026",
    place: "Budapest, Hungary",
    text: 'Presented <a href="#finnlp-2026">Continuous Financial Knowledge Graph Construction with Citation-Grounded Agentic Question Answering</a>.',
    photos: ["budapestFinnlp", "badge"],
  },
  {
    id: "atlanta-2026",
    date: "4 May 2026",
    title: "Southeastern Hedge Fund Competition, finals",
    place: "Georgia State University, Atlanta, USA",
    text: 'Presented the <a href="projects.html#weathervane">Weathervane</a> strategy to the judges. Top-5 finalist and the only solo entrant among 44 teams. US$1,000 finalist prize.',
    photos: ["atlanta"],
    wide: true,
  },
  {
    id: "brno-2025",
    date: "15–17 Dec 2025",
    title: "World Finance & Banking Symposium",
    place: "Brno, Czech Republic",
    text: 'Presented <a href="#ssrn-2025">Winners &amp; Losers in Motion</a>.',
    photos: ["brno"],
  },
];

export const projects = [
  {
    id: "worldview",
    title: "Worldview",
    tagline: "Open-source financial AI platform: knowledge graph, vector search and cited answers",
    photo: "worldviewArch",
    text: [
      "I built Worldview to explore how an AI system can work with financial information that changes over time and comes from different kinds of sources.",
      "Its event-driven services process news, filings and market data into a knowledge graph, text index and structured stores. The graph preserves provenance, temporal validity and conflicting evidence, so the system can track how information changes.",
      "A tool-using agent combines graph traversal, text retrieval and structured lookups. A citation contract is designed to tie its claims to retrieved evidence; evaluation combines deterministic checks with an LLM judge calibrated against human labels.",
      "Worldview was my bachelor's thesis and the basis for both EMNLP 2026 workshop papers. The hosted version was shut down in August 2026; the code is available under Apache 2.0.",
    ],
    tags: ["Python", "TypeScript", "Kafka", "PostgreSQL", "Kubernetes", "Knowledge graphs", "LLM agents", "Retrieval"],
    links: [
      { label: "Code", href: "https://github.com/arnaurodondev/WorldView" },
      { label: "Paper", href: "publications.html#finnlp-2026" },
    ],
  },
  {
    id: "momentum",
    title: "Market-state momentum",
    tagline: "Code for the SSRN working paper",
    text: [
      "This project asks whether a momentum strategy can respond to changing market conditions. It uses a trailing market-index window to identify the market state, then switches between momentum and reversal when forming portfolios of recent winners and losers.",
      "The research pipeline covers US equities from 1940 to 2024 and tests parameter choices, liquidity constraints and historical trading costs. The results are historical backtests, presented in an SSRN working paper.",
      "The code and aggregate results are available; reproducing the analysis requires licensed CRSP data through WRDS, which is not included.",
    ],
    tags: ["Python", "Asset pricing", "Statistics"],
    links: [
      { label: "Code", href: "https://github.com/arnaurodondev/market-state-cross-sectional-momentum" },
      { label: "Paper", href: "publications.html#ssrn-2025" },
    ],
  },
  {
    id: "weathervane",
    title: "Weathervane",
    tagline: "Systematic equity research and backtesting framework",
    text: [
      "I built Weathervane to research a market-adaptive equity momentum strategy and make the path from a trading signal to a backtest easier to inspect.",
      "The configuration-driven engine supports regime switching, portfolio formation, transaction costs and trade-level audit output. Its research process uses walk-forward evaluation, hold-out periods and no-lookahead controls to reduce the risk of overfitting.",
      "The strategy was a top-five finalist at the 2026 Southeastern Hedge Fund Competition, where I presented it in Atlanta. Results are historical backtests; it was never traded with real money. Reproducing the backtest requires licensed CRSP data.",
    ],
    tags: ["Python", "Backtesting", "Walk-forward testing", "Quantitative finance"],
    links: [
      { label: "Code", href: "https://github.com/arnaurodondev/weathervane-strategy" },
      { label: "Competition", href: "publications.html#atlanta-2026" },
    ],
  },

];

export const otherProjects = [
  {
    title: "Passive Indexing: An Option for Retirement Pensions",
    text: "High-school research project: a quantitative look at index tracking as a way to invest for retirement. Second place, UB-Santander award, 2022.",
  },
];

export const about = {
  education: [
    {
      title: "BSc Mathematical Engineering in Data Science",
      org: "Universitat Pompeu Fabra, Barcelona",
      date: "2022–2026",
      lines: [
        "Grade average 8.88/10. Ranked 4th of 48.",
        "Thesis on Worldview, graded 9.8/10.",
      ],
    },
    {
      title: "Exchange year",
      org: "University of Essex, United Kingdom",
      date: "2024–2025",
      lines: ["82/100. First class in all 8 modules."],
    },
  ],
  awards: [
    { date: "2026", text: "Top-5 finalist, Southeastern Hedge Fund Competition, Georgia State University, Atlanta. Only solo entrant among 44 teams." },
    { date: "2022", text: "Second place, UB-Santander award for high-school economics research." },
    { date: "2022", text: "Distinction in the university entrance exam (top 1% in Catalonia)." },
  ],
  experience: [
    {
      title: "Software Development Engineer",
      org: amazon("Amazon, Madrid"),
      date: "Nov 2026–now",
      lines: [],
    },
    {
      title: "Data Solutions Engineer, then Solutions Co-Lead",
      org: "MeshX (data and AI platform company) · London, then Barcelona",
      date: "Mar 2025–Nov 2026",
      lines: [
        "Forward-deployed with an aviation client handling 20–25k flights a month. Built its flight-level costing platform, an ontology linking the client's source platforms so independent data streams can be cross-checked, and the platform's first machine-learning layer with MLflow.",
        "Solutions Co-Lead from August 2026: co-led the engagement with a second lead, directing 3 engineers. Set priorities, owned project timelines and managed stakeholder expectations across finance and operations.",
      ],
    },
  ],
  student: [
    {
      title: "Quantitative Equity Researcher",
      org: "University of Essex Equity Fund",
      date: "Oct 2024–Jun 2025",
      lines: ["A student-run investment fund. Voluntary and unpaid, outside class hours."],
    },
  ],
  languages: "Catalan and Spanish (native). English (full professional, TOEFL iBT 111/120).",
};
