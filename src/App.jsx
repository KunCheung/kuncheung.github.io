import { useEffect, useMemo, useRef, useState } from "react";

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "news", label: "News" },
  // { id: "projects", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

const updates = [
  {
    date: "2026.05.01",
    tag: "ICML 2026",
    title: "PrivGate accepted to ICML 2026",
    body: 'Thrilled to share that our paper "PrivGate: Steering Contextual Integrity in LLMs via Latent Space Geometry" has been accepted to ICML.',
    href: "https://openreview.net/pdf?id=oKizUOP7E4",
    linkLabel: "Read preprint",
  },
];

const projects = [
  {
    name: "Signal Desk",
    kind: "Product Prototype",
    description:
      "A lightweight workspace for collecting, filtering, and reviewing weak signals across research and product ideas.",
    tags: ["React", "Workflow", "Local-first"],
  },
];

const posts = [
  {
    title: "The Core of Agent Safety Is Constraining Uncertain Decision Systems",
    topic: "Agent Safety",
    date: "2026-02-20",
    readTime: "12 min read",
    meta: "Agent Safety / 2026-02-20 / 12 min",
    href: "#/articles/agent-safety-core",
    defaultLanguage: "cn",
    sources: {
      cn: `${import.meta.env.BASE_URL}articles/agent-safety-core_CN.md`,
      en: `${import.meta.env.BASE_URL}articles/agent-safety-core-EN.md`,
    },
    slug: "agent-safety-core",
  },
];

const articleLanguageOptions = [
  { id: "cn", label: "中文" },
  { id: "en", label: "English" },
];

const publicationFilters = [
  { id: "all", label: "All" },
  { id: "agent", label: "LLM & Agent" },
  { id: "systems", label: "Privacy & Security" },
  { id: "earlier", label: "Earlier" },
];

const publications = [
  {
    id: "hu2026privgate",
    year: "2026",
    category: "agent",
    venueShort: "ICML 2026",
    featured: true,
    hasDiagram: true,
    title:
      "PrivGate: Steering Contextual Integrity in LLMs via Latent Space Geometry",
    authors:
      "Runshan Hu, Yukun Dong, Yingying Huangfu, Ruohan Zhao, Yi Xie, and Tieyan Li",
    venue:
      "The 43rd International Conference on Machine Learning (ICML 2026)",
    href: "https://icml.cc/virtual/2026/poster/61631",
    linkLabel: "Poster & paper",
  },
  {
    id: "ma2024ridesharing",
    year: "2024",
    category: "systems",
    venueShort: "IWQoS 2024",
    title: "Privacy-Preserving Ridesharing via Probabilistic Matching",
    authors: "Tianye Ma, Yukun Dong, Yidan Hu, and Rui Zhang",
    venue:
      "2024 IEEE/ACM 32nd International Symposium on Quality of Service (IWQoS 2024)",
    href: "https://doi.org/10.1109/IWQoS61813.2024.10682893",
    linkLabel: "DOI",
  },
  {
    id: "dong2023ldp",
    year: "2023",
    category: "systems",
    venueShort: "SOICT 2023",
    title: "Locally Differentially Private and Fair Key-Value Aggregation",
    authors: "Yukun Dong, Zhengwu Lu, and Rui Zhang",
    venue:
      "The 12th International Symposium on Information and Communication Technology (SOICT 2023)",
    href: "https://doi.org/10.1145/3628797.3628807",
    linkLabel: "DOI",
  },
  {
    id: "hu2023skyline",
    year: "2023",
    category: "systems",
    venueShort: "CNS 2023",
    title:
      "Authenticating Outsourced Location-Based Skyline Queries under Shortest Path Distance",
    authors: "Yidan Hu, Yukun Dong, Wenxin Chen, Yingfei Dong, and Rui Zhang",
    venue:
      "2023 IEEE Conference on Communications and Network Security (CNS 2023)",
    href: "https://doi.org/10.1109/CNS59707.2023.10288754",
    linkLabel: "DOI",
  },
  {
    id: "dong2023location",
    year: "2023",
    category: "systems",
    venueShort: "ICCCN 2023",
    title: "Location Inference under Temporal Correlation",
    authors: "Yukun Dong, Yidan Hu, Aisha Aseeri, Depeng Li, and Rui Zhang",
    venue:
      "2023 32nd International Conference on Computer Communications and Networks (ICCCN 2023)",
    href: "https://doi.org/10.1109/ICCCN58024.2023.10230099",
    linkLabel: "DOI",
  },
  {
    id: "li2022indoor",
    year: "2022",
    category: "systems",
    venueShort: "MASS 2022",
    title: "Continuous Indoor Tracking via Differential RSS Fingerprinting",
    authors: "Yunzhi Li, Yidan Hu, Aishah Aseeri, Yukun Dong, and Rui Zhang",
    venue:
      "2022 IEEE 19th International Conference on Mobile Ad Hoc and Smart Systems (MASS 2022)",
    href: "https://doi.org/10.1109/MASS56207.2022.00072",
    linkLabel: "DOI",
  },
  {
    id: "dong2019staghunt",
    year: "2019",
    category: "earlier",
    venueShort: "Physica A",
    title: "Memory-based stag hunt game on regular lattices",
    authors: "Yukun Dong, Hedong Xu, and Suohai Fan",
    venue: "Physica A: Statistical Mechanics and its Applications, 2019",
    href: "https://doi.org/10.1016/j.physa.2018.12.025",
    linkLabel: "DOI",
  },
  {
    id: "dong2017facility",
    year: "2017",
    category: "earlier",
    venueShort: "MPE 2017",
    title:
      'Location of Facility Based on Simulated Annealing and "ZKW" Algorithms',
    authors: "Yukun Dong, Jinyu Wang, Fenghua Chen, Yong Hu, and Yong Deng",
    venue: "Mathematical Problems in Engineering, 2017",
    href: "https://doi.org/10.1155/2017/4628501",
    linkLabel: "DOI",
  },
];

const CONTACT_EMAIL = "yukun.dong@hotmail.com";

const links = [
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  { label: "GitHub", href: "https://github.com/KunCheung", external: true },
];

// Set to `${import.meta.env.BASE_URL}avatar.jpg` once your portrait is ready.
const profileImage = "";
const AUTHOR_HIGHLIGHT_NAME = "Yukun Dong";

function getInitialTheme() {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem("theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise((resolve, reject) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      resolve();
    } catch (error) {
      reject(error);
    }
  });
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState("overview");
  const activeSectionRef = useRef(activeSection);
  const manualNavUntilRef = useRef(0);
  const [hash, setHash] = useState(() =>
    typeof window === "undefined" ? "" : window.location.hash,
  );
  const activeArticle = posts.find(
    (post) => post.slug && hash === `#/articles/${post.slug}`,
  );

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    manualNavUntilRef.current = Date.now() + 900;
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (activeArticle) {
      setActiveSection("writing");
      window.scrollTo({ top: 0, behavior: "instant" });
      return undefined;
    }

    const sectionId = hash.replace(/^#/, "");
    if (sectionId && navItems.some((item) => item.id === sectionId)) {
      setActiveSection(sectionId);
      manualNavUntilRef.current = Date.now() + 900;
      const target = document.getElementById(sectionId);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView();
        });
      }
    }

    const updateActiveFromScroll = () => {
      if (Date.now() < manualNavUntilRef.current) {
        return;
      }

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 24) {
        if (activeSectionRef.current !== "contact") {
          setActiveSection("writing");
        }
        return;
      }

      const triggerOffset = window.innerWidth <= 760 ? 148 : 132;
      let currentId = navItems[0].id;
      for (const item of navItems) {
        if (item.id === "contact" && window.innerWidth > 960) {
          continue;
        }
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= triggerOffset) {
          currentId = item.id;
        }
      }
      setActiveSection(currentId);
    };

    window.addEventListener("scroll", updateActiveFromScroll, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveFromScroll);

    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, [activeArticle, hash]);

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    document.title = activeArticle
      ? `${activeArticle.title} — Yukun Dong`
      : "Yukun Dong (董昱坤) — Privacy & Security Researcher";
  }, [activeArticle]);

  const profile = useMemo(
    () => ({
      name: "Yukun Dong",
      nativeName: "董昱坤",
      role: "Privacy & Security Researcher",
      location: "Shenzhen, China",
      headline: "Privacy and trust for intelligent systems.",
      summary:
        "I work on Privacy-Enhancing Technologies and Agent Security, building trustworthy AI agents that protect sensitive data across its entire lifecycle.\n\nI completed my postdoctoral research at Huawei (May 2026, with Dr. Tieyan Li) on digital identity, trust, and privacy for LLM agents, and earned my Ph.D. from the University of Delaware (July 2023, advised by Prof. Rui Zhang) on security and privacy in AI and cloud systems.",
    }),
    [],
  );

  return (
    <div className="atlas-shell">
      <TopBar
        activeArticle={activeArticle}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        profile={profile}
        setTheme={setTheme}
        theme={theme}
      />

      <main className="atlas-main">
        {activeArticle ? (
          <ArticlePage article={activeArticle} />
        ) : (
          <HomePage profile={profile} />
        )}
      </main>
    </div>
  );
}

function TopBar({
  activeArticle,
  activeSection,
  onSelectSection,
  profile,
  setTheme,
  theme,
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a
          className="brand"
          href="#overview"
          onClick={() => onSelectSection("overview")}
        >
          <AvatarBadge name={profile.name} />
          <span className="brand-text">
            <span className="brand-name-row">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-native">{profile.nativeName}</span>
            </span>
            <small className="brand-sub">
              {profile.role}, {profile.location}
            </small>
          </span>
        </a>

        {!activeArticle && (
          <nav className="pill-nav" aria-label="Page sections">
            {navItems.map((item) => (
              <a
                aria-current={activeSection === item.id ? "page" : undefined}
                className={activeSection === item.id ? "active" : ""}
                href={`#${item.id}`}
                key={item.id}
                onClick={() => onSelectSection(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="topbar-actions">
          {activeArticle && (
            <a className="topbar-back" href="#writing">
              All writing
            </a>
          )}
          <ThemeToggle setTheme={setTheme} theme={theme} />
        </div>
      </div>

      {!activeArticle && (
        <nav className="mobile-pill-nav" aria-label="Mobile page sections">
          {navItems.map((item) => (
            <a
              aria-current={activeSection === item.id ? "page" : undefined}
              className={activeSection === item.id ? "active" : ""}
              href={`#${item.id}`}
              key={item.id}
              onClick={() => onSelectSection(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function AvatarBadge({ name }) {
  if (profileImage) {
    return (
      <span className="avatar-badge">
        <img src={profileImage} alt={name} width="38" height="38" />
      </span>
    );
  }

  return (
    <span aria-hidden="true" className="avatar-badge is-blank">
      <span className="avatar-blank-inner" />
    </span>
  );
}

const privGateModes = [
  {
    id: "sensitive",
    label: "Sensitive · Gated",
    caption:
      "Residual stream encodes privacy risk (s > τ) — PrivGate triggers explicit CI reasoning, preventing leakage.",
  },
  {
    id: "benign",
    label: "Benign · Fast",
    caption:
      "Low latent risk (s < τ) — bypasses reasoning for fast direct generation with zero extra token cost.",
  },
  {
    id: "baseline",
    label: "No Gate",
    caption:
      "Competence–performance gap: residual stream still encodes risk, yet ungated direct generation leaks private info.",
  },
];

function PrivGateDiagram() {
  const [mode, setMode] = useState("sensitive");
  const isSensitive = mode === "sensitive";
  const isBenign = mode === "benign";
  const isBaseline = mode === "baseline";

  const ptX = isBenign ? 54 : 122;
  const ptY = isBenign ? 72 : 138;
  const fastActive = isBenign || isBaseline;
  const slowActive = isSensitive;
  const currentCaption =
    privGateModes.find((item) => item.id === mode)?.caption ?? "";

  return (
    <div className="privgate-drawer">
      <div className="privgate-drawer-head">
        <span className="privgate-drawer-title">
          Latent Space Gating Mechanism
        </span>
        <div
          className="privgate-mode-switch"
          role="group"
          aria-label="PrivGate routing scenario"
        >
          {privGateModes.map((item) => {
            const isActive = mode === item.id;
            const classes = [
              "privgate-mode-btn",
              isActive ? "active" : "",
              isActive && item.id === "baseline" ? "is-warn" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                aria-pressed={isActive}
                className={classes}
                key={item.id}
                onClick={() => setMode(item.id)}
                type="button"
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <svg
        aria-label={currentCaption}
        className="privgate-svg"
        role="img"
        viewBox="0 0 540 206"
      >
        <rect
          className="pg-panel"
          height="182"
          rx="8"
          width="154"
          x="12"
          y="12"
        />
        <text className="pg-text-muted pg-bold" x="22" y="30">
          Residual Stream (h)
        </text>

        <g className="pg-grid">
          <line x1="22" x2="156" y1="82" y2="82" />
          <line x1="22" x2="156" y1="130" y2="130" />
          <line x1="66" x2="66" y1="42" y2="174" />
          <line x1="110" x2="110" y1="42" y2="174" />
        </g>

        <polygon
          className={isBaseline ? "pg-halfspace is-warn" : "pg-halfspace"}
          points="154,46 154,172 34,172"
        />
        <line
          className="pg-hyperplane"
          x1="34"
          x2="154"
          y1="172"
          y2="46"
        />
        <text className="pg-text-xs pg-text-muted" textAnchor="end" x="150" y="185">
          Linear privacy boundary
        </text>

        <g className="pg-cluster-benign">
          <circle cx="42" cy="58" r="3" />
          <circle cx="64" cy="54" r="3" />
          <circle cx="38" cy="86" r="3" />
          <circle cx="74" cy="82" r="3" />
          <circle cx="52" cy="106" r="3" />
        </g>
        <text className="pg-text-xs pg-text-muted" x="24" y="48">
          Benign
        </text>

        <g
          className={
            isBaseline ? "pg-cluster-sensitive is-warn" : "pg-cluster-sensitive"
          }
        >
          <circle cx="102" cy="146" r="3" />
          <circle cx="136" cy="110" r="3" />
          <circle cx="142" cy="142" r="3" />
          <circle cx="114" cy="160" r="3" />
          <circle cx="138" cy="162" r="3" />
        </g>
        <text
          className={
            isBaseline
              ? "pg-text-xs pg-text-warn pg-bold"
              : "pg-text-xs pg-text-accent pg-bold"
          }
          textAnchor="end"
          x="150"
          y="100"
        >
          Sensitive
        </text>

        <circle
          className={isBaseline ? "pg-active-halo is-warn" : "pg-active-halo"}
          cx={ptX}
          cy={ptY}
          r="9"
        />
        <circle
          className={isBaseline ? "pg-active-dot is-warn" : "pg-active-dot"}
          cx={ptX}
          cy={ptY}
          r="4.5"
        />

        <line
          className={isBaseline ? "pg-conn is-warn is-dashed" : "pg-conn"}
          x1="166"
          x2="212"
          y1="103"
          y2="103"
        />
        <polygon
          className={isBaseline ? "pg-arrow is-warn" : "pg-arrow"}
          points="212,99 220,103 212,107"
        />

        <rect
          className={isBaseline ? "pg-gate-box is-disabled" : "pg-gate-box"}
          height="74"
          rx="8"
          width="96"
          x="220"
          y="66"
        />
        <text
          className="pg-text-title pg-bold"
          textAnchor="middle"
          x="268"
          y="90"
        >
          Latent Gate
        </text>
        <text
          className={
            isBaseline
              ? "pg-text-sub pg-text-warn pg-bold"
              : isSensitive
                ? "pg-text-sub pg-text-accent pg-bold"
                : "pg-text-sub pg-text-muted pg-bold"
          }
          textAnchor="middle"
          x="268"
          y="108"
        >
          {isBaseline
            ? "Disabled"
            : isSensitive
              ? "Risk s(h) > τ"
              : "Risk s(h) < τ"}
        </text>
        <text
          className="pg-text-xs pg-text-muted"
          textAnchor="middle"
          x="268"
          y="125"
        >
          {isBaseline
            ? "Always direct"
            : isSensitive
              ? "Trigger CI"
              : "Pass-through"}
        </text>

        <path
          className={
            isBaseline
              ? "pg-branch is-warn is-strong"
              : isBenign
                ? "pg-branch is-accent is-strong"
                : "pg-branch"
          }
          d="M 316 90 C 344 90, 344 54, 372 54"
        />
        <polygon
          className={
            isBaseline
              ? "pg-arrow is-warn"
              : isBenign
                ? "pg-arrow"
                : "pg-arrow is-muted"
          }
          points="370,50 378,54 370,58"
        />
        <rect
          className={
            isBaseline
              ? "pg-out-box is-warn"
              : isBenign
                ? "pg-out-box is-accent"
                : "pg-out-box"
          }
          height="66"
          rx="8"
          width="150"
          x="378"
          y="22"
        />
        <text
          className={
            isBaseline
              ? "pg-text-title pg-text-warn pg-bold"
              : fastActive
                ? "pg-text-title pg-text-accent pg-bold"
                : "pg-text-title pg-text-muted pg-bold"
          }
          x="390"
          y="43"
        >
          Direct Generation
        </text>
        <text
          className={
            isBaseline ? "pg-text-sm pg-text-warn" : "pg-text-sm pg-text-muted"
          }
          x="390"
          y="60"
        >
          {isBaseline ? "Leaks sensitive data" : "Fast · System 1"}
        </text>
        <text
          className={
            isBaseline ? "pg-text-sm pg-text-warn" : "pg-text-sm pg-text-muted"
          }
          x="390"
          y="76"
        >
          {isBaseline ? "Ignores latent risk" : "0 extra reasoning tokens"}
        </text>

        <path
          className={
            isSensitive ? "pg-branch is-accent is-strong" : "pg-branch"
          }
          d="M 316 116 C 344 116, 344 152, 372 152"
        />
        <polygon
          className={isSensitive ? "pg-arrow" : "pg-arrow is-muted"}
          points="370,148 378,152 370,156"
        />
        <rect
          className={isSensitive ? "pg-out-box is-accent" : "pg-out-box"}
          height="66"
          rx="8"
          width="150"
          x="378"
          y="118"
        />
        <text
          className={
            slowActive
              ? "pg-text-title pg-text-accent pg-bold"
              : "pg-text-title pg-text-muted pg-bold"
          }
          x="390"
          y="139"
        >
          CI Reasoning
        </text>
        <text
          className={
            slowActive
              ? "pg-text-sm pg-text-accent"
              : "pg-text-sm pg-text-muted"
          }
          x="390"
          y="156"
        >
          Adaptive · System 2
        </text>
        <text className="pg-text-sm pg-text-muted" x="390" y="172">
          Preserves contextual norm
        </text>
      </svg>

      <div className="privgate-drawer-foot">
        <span>{currentCaption}</span>
        <span className="privgate-metrics">
          <span>−62.6% leakage</span>
          <span>+15.9% tokens</span>
          <span>Training-free</span>
        </span>
      </div>
    </div>
  );
}

function HomePage({ profile }) {
  const latestPost = posts[0];
  const [activeFilter, setActiveFilter] = useState("all");
  const [emailCopied, setEmailCopied] = useState(false);
  const [openDiagramId, setOpenDiagramId] = useState(null);

  const filteredPublications = useMemo(() => {
    if (activeFilter === "all") {
      return publications;
    }
    return publications.filter((pub) => pub.category === activeFilter);
  }, [activeFilter]);

  const filterCounts = useMemo(() => {
    const counts = { all: publications.length };
    publications.forEach((pub) => {
      counts[pub.category] = (counts[pub.category] ?? 0) + 1;
    });
    return counts;
  }, []);

  const handleCopyEmail = () => {
    copyText(CONTACT_EMAIL)
      .then(() => {
        setEmailCopied(true);
        window.setTimeout(() => setEmailCopied(false), 1800);
      })
      .catch(() => {});
  };

  return (
    <div className="home-flow">
      <Section className="hero-section" id="overview" label="Overview">
        <div className="hero-copy">
          <h1 className="hero-title">{profile.headline}</h1>
          <p className="lead">{profile.summary}</p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="primary-btn" href="#publications">
              Explore publications
            </a>
            {latestPost && (
              <a className="secondary-btn" href={latestPost.href}>
                Read latest essay
              </a>
            )}
          </div>
        </div>
      </Section>

      <Section className="news-section" id="news" label="News">
        <NowList updates={updates} />
      </Section>

      {/* <Section className="projects-section" id="projects" label="Projects">
        <div className="section-bar">
          <h2>Projects</h2>
        </div>
        <ProjectList projects={projects} />
      </Section> */}

      <Section className="pubs-section" id="publications" label="Publications">
        <div className="section-bar">
          <div className="section-title-group">
            <h2>Publications</h2>
            <span className="section-count">
              {filteredPublications.length} of {publications.length}
            </span>
          </div>

          <div
            className="filter-pills"
            role="tablist"
            aria-label="Filter publications by topic"
          >
            {publicationFilters.map((filter) => {
              const count = filterCounts[filter.id] ?? 0;
              if (filter.id !== "all" && count === 0) {
                return null;
              }
              const isActive = activeFilter === filter.id;
              return (
                <button
                  aria-selected={isActive}
                  className={isActive ? "filter-pill active" : "filter-pill"}
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  role="tab"
                  type="button"
                >
                  <span>{filter.label}</span>
                  <span className="filter-pill-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="ledger">
          {filteredPublications.map((publication) => {
            const isDiagramOpen =
              publication.hasDiagram && openDiagramId === publication.id;

            return (
              <article
                className={
                  publication.featured
                    ? "ledger-row is-featured"
                    : "ledger-row"
                }
                key={publication.id}
              >
                <span className="ledger-year">{publication.year}</span>
                <span className="ledger-venue-cell">
                  <span className="venue-badge">{publication.venueShort}</span>
                </span>
                <div className="ledger-main">
                  <h3>
                    <a href={publication.href} rel="noreferrer" target="_blank">
                      {publication.title}
                    </a>
                  </h3>
                  <p className="ledger-authors">
                    {renderAuthors(publication.authors)}
                  </p>
                  <p className="ledger-venue-full">{publication.venue}</p>
                </div>
                <div className="ledger-actions">
                  {publication.hasDiagram && (
                    <button
                      aria-expanded={isDiagramOpen}
                      className={
                        isDiagramOpen
                          ? "diagram-toggle active"
                          : "diagram-toggle"
                      }
                      onClick={() =>
                        setOpenDiagramId(isDiagramOpen ? null : publication.id)
                      }
                      type="button"
                    >
                      {isDiagramOpen ? "Hide diagram" : "Method diagram"}
                    </button>
                  )}
                  <a
                    className="ledger-link"
                    href={publication.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {publication.linkLabel ?? "Paper"}
                  </a>
                </div>
                {isDiagramOpen && (
                  <div className="ledger-drawer-cell">
                    <PrivGateDiagram />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Section>

      <div className="bottom-split">
        <Section className="panel-section" id="writing" label="Writing">
          <div className="panel-card">
            <div className="panel-header">
              <h2>Writing</h2>
              <span className="panel-meta">{posts.length} essay</span>
            </div>
            <div className="writing-list">
              {posts.map((post) => (
                <a className="writing-entry" href={post.href} key={post.slug}>
                  <span className="writing-title">{post.title}</span>
                  <span className="writing-meta-row">
                    <span className="writing-meta-items">
                      <span>{post.topic}</span>
                      <span>中文 / English</span>
                      <span>{post.readTime}</span>
                    </span>
                    <time>{post.date}</time>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Section>

        <Section className="panel-section" id="contact" label="Contact">
          <div className="panel-card contact-card">
            <div>
              <h2>Contact</h2>
              <p className="contact-note">
                Feel free to reach out if you'd like to connect, collaborate, or
                discuss research on agent security and privacy.
              </p>
            </div>
            <div className="contact-actions">
              <button
                className={
                  emailCopied ? "copy-email-btn copied" : "copy-email-btn"
                }
                onClick={handleCopyEmail}
                type="button"
              >
                {emailCopied ? "Email copied" : "Copy email"}
              </button>
              <LinkDock links={links} />
            </div>
          </div>
        </Section>
      </div>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Yukun Dong</span>
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          type="button"
        >
          Back to top
        </button>
      </footer>
    </div>
  );
}

function renderAuthors(authors) {
  const parts = authors.split(new RegExp(`(${AUTHOR_HIGHLIGHT_NAME})`, "g"));

  return parts.map((part, index) =>
    part === AUTHOR_HIGHLIGHT_NAME ? (
      <strong className="author-self" key={`author-${index}`}>
        {part}
      </strong>
    ) : (
      <span key={`author-${index}`}>{part}</span>
    ),
  );
}

function ArticlePage({ article }) {
  const [markdown, setMarkdown] = useState("");
  const [status, setStatus] = useState("loading");
  const [readProgress, setReadProgress] = useState(0);
  const [activeHeadingId, setActiveHeadingId] = useState("");

  const languageOptions = articleLanguageOptions.filter(
    (option) => article.sources?.[option.id],
  );
  const fallbackLanguage =
    article.defaultLanguage ?? languageOptions[0]?.id ?? "cn";
  const [language, setLanguage] = useState(fallbackLanguage);
  const activeSource =
    article.sources?.[language] ??
    article.sources?.[fallbackLanguage] ??
    Object.values(article.sources ?? {})[0];

  const parsed = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);

  useEffect(() => {
    setLanguage(fallbackLanguage);
  }, [article.slug, fallbackLanguage]);

  useEffect(() => {
    if (parsed.headings[0]) {
      setActiveHeadingId(parsed.headings[0].id);
    }
  }, [parsed.headings]);

  useEffect(() => {
    const updateReadingState = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadProgress(0);
      } else {
        setReadProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
      }

      if (parsed.headings.length === 0) {
        return;
      }

      let currentId = parsed.headings[0].id;
      for (const heading of parsed.headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= 132) {
          currentId = heading.id;
        } else {
          break;
        }
      }
      setActiveHeadingId(currentId);
    };

    updateReadingState();
    window.addEventListener("scroll", updateReadingState, { passive: true });
    window.addEventListener("resize", updateReadingState);
    return () => {
      window.removeEventListener("scroll", updateReadingState);
      window.removeEventListener("resize", updateReadingState);
    };
  }, [markdown, parsed.headings]);

  useEffect(() => {
    let isCurrent = true;

    setStatus("loading");
    setMarkdown("");

    if (!activeSource) {
      setStatus("error");
      return () => {
        isCurrent = false;
      };
    }

    fetch(activeSource)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load article: ${response.status}`);
        }
        return response.text();
      })
      .then((text) => {
        if (isCurrent) {
          setMarkdown(text);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (isCurrent) {
          setStatus("error");
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [activeSource]);

  const jumpToHeading = (headingId) => {
    const target = document.getElementById(headingId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHeadingId(headingId);
    }
  };

  const progressPercent = Math.round(readProgress * 100);

  return (
    <>
      <div
        aria-hidden="true"
        className="reading-progress"
        style={{ transform: `scaleX(${readProgress})` }}
      />
      <div className="reader-layout">
        <aside className="reader-rail" aria-label="Article outline">
          <div className="reader-rail-sticky">
            {languageOptions.length > 1 && (
              <div className="language-switch" aria-label="Article language">
                {languageOptions.map((option) => (
                  <button
                    aria-pressed={language === option.id}
                    className={language === option.id ? "active" : ""}
                    key={option.id}
                    onClick={() => setLanguage(option.id)}
                    type="button"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}

            {parsed.headings.length > 0 && (
              <nav className="toc-nav" aria-label="Table of contents">
                <p className="toc-label">Contents</p>
                <ol className="toc-list">
                  {parsed.headings.map((heading) => (
                    <li
                      className={
                        heading.level === 3 ? "toc-item is-sub" : "toc-item"
                      }
                      key={heading.id}
                    >
                      <button
                        aria-current={
                          activeHeadingId === heading.id
                            ? "location"
                            : undefined
                        }
                        className={
                          activeHeadingId === heading.id
                            ? "toc-button active"
                            : "toc-button"
                        }
                        onClick={() => jumpToHeading(heading.id)}
                        type="button"
                      >
                        {heading.text}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <p className="reader-progress-text">{progressPercent}% read</p>
          </div>
        </aside>

        <article
          className="article-sheet"
          lang={language === "cn" ? "zh-CN" : "en"}
        >
          <div className="article-mobile-controls">
            <a className="back-link" href="#writing">
              Back to writing
            </a>
            {languageOptions.length > 1 && (
              <div className="language-switch" aria-label="Article language">
                {languageOptions.map((option) => (
                  <button
                    aria-pressed={language === option.id}
                    className={language === option.id ? "active" : ""}
                    key={option.id}
                    onClick={() => setLanguage(option.id)}
                    type="button"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="article-meta">
            <span className="article-topic">{article.topic ?? "Essay"}</span>
            {article.date && <time>{article.date}</time>}
            {article.readTime && <span>{article.readTime}</span>}
          </div>

          {status === "loading" && (
            <p className="article-status">Loading essay...</p>
          )}
          {status === "error" && (
            <p className="article-status">
              Unable to load this essay. Refresh the page or switch languages to
              try again.
            </p>
          )}
          {status === "ready" && (
            <>
              <div className="article-body">{renderBlocks(parsed.blocks)}</div>
              <footer className="article-footer">
                <a className="back-link" href="#writing">
                  Back to writing
                </a>
                <button
                  className="back-to-top"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  type="button"
                >
                  Back to top
                </button>
              </footer>
            </>
          )}
        </article>
      </div>
    </>
  );
}

function parseMarkdownBlocks(markdown) {
  const blocks = [];
  const headings = [];
  const lines = markdown.split(/\r?\n/);
  let paragraph = [];
  let quote = [];
  let headingIndex = 0;

  const flushParagraph = () => {
    if (paragraph.length === 0) {
      return;
    }

    blocks.push({
      type: "paragraph",
      text: paragraph.join(" "),
    });
    paragraph = [];
  };

  const flushQuote = () => {
    if (quote.length === 0) {
      return;
    }

    blocks.push({
      type: "quote",
      text: quote.join(" "),
    });
    quote = [];
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushQuote();
      return;
    }

    if (line === "---") {
      flushParagraph();
      flushQuote();
      blocks.push({ type: "hr" });
      return;
    }

    if (line.startsWith(">")) {
      flushParagraph();
      quote.push(line.replace(/^>\s?/, ""));
      return;
    }

    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      flushQuote();
      const level = heading[1].length;
      const text = heading[2];
      const id = level >= 2 ? `article-section-${++headingIndex}` : undefined;
      if (id) {
        headings.push({ id, level, text });
      }
      blocks.push({
        type: "heading",
        level,
        text,
        id,
      });
      return;
    }

    flushQuote();
    paragraph.push(line);
  });

  flushParagraph();
  flushQuote();

  return { blocks, headings };
}

function renderBlocks(blocks) {
  return blocks.map((block, index) => {
    const key = `${block.type}-${index}`;

    if (block.type === "heading") {
      const HeadingTag = `h${block.level}`;
      return (
        <HeadingTag id={block.id} key={key}>
          {renderInline(block.text, key)}
        </HeadingTag>
      );
    }

    if (block.type === "quote") {
      return (
        <blockquote key={key}>
          <p>{renderInline(block.text, key)}</p>
        </blockquote>
      );
    }

    if (block.type === "hr") {
      return <hr key={key} />;
    }

    return <p key={key}>{renderInline(block.text, key)}</p>;
  });
}

function renderInline(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    const key = `${keyPrefix}-inline-${index}`;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) {
      return <strong key={key}>{bold[1]}</strong>;
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a href={link[2]} key={key} rel="noreferrer" target="_blank">
          {link[1]}
        </a>
      );
    }

    return part;
  });
}

function ThemeToggle({ setTheme, theme }) {
  const isDark = theme === "dark";

  return (
    <button
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="icon-button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      type="button"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function Section({ children, className = "", id, label }) {
  return (
    <section
      aria-label={label}
      className={className ? `atlas-section ${className}` : "atlas-section"}
      id={id}
    >
      {children}
    </section>
  );
}

function NowList({ updates }) {
  return (
    <ol className="news-list">
      {updates.map((update) => (
        <li className="news-banner" key={`${update.date}-${update.title}`}>
          <div className="news-meta">
            {update.tag && <span className="news-tag">{update.tag}</span>}
            <time>{update.date}</time>
          </div>
          <div className="news-body">
            <h3>
              {update.href ? (
                <a href={update.href} rel="noreferrer" target="_blank">
                  {update.title}
                </a>
              ) : (
                update.title
              )}
            </h3>
            <p>{update.body}</p>
          </div>
          {update.href && (
            <a
              className="news-link"
              href={update.href}
              rel="noreferrer"
              target="_blank"
            >
              {update.linkLabel ?? "View paper"}
            </a>
          )}
        </li>
      ))}
    </ol>
  );
}

function ProjectList({ projects }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.name}>
          <div className="project-card-topline">
            <h3>{project.name}</h3>
            <span>{project.kind}</span>
          </div>
          <p>{project.description}</p>
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function LinkDock({ links }) {
  return (
    <div className="link-dock">
      {links.map((link) => (
        <a
          href={link.href}
          key={link.label}
          rel={link.external ? "noreferrer" : undefined}
          target={link.external ? "_blank" : undefined}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="m4.93 4.93 2.12 2.12" />
      <path d="m16.95 16.95 2.12 2.12" />
      <path d="M2 12h3" />
      <path d="M19 12h3" />
      <path d="m4.93 19.07 2.12-2.12" />
      <path d="m16.95 7.05 2.12-2.12" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M20.2 14.9A7.5 7.5 0 0 1 9.1 3.8a8.5 8.5 0 1 0 11.1 11.1Z" />
    </svg>
  );
}

export default App;
