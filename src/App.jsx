import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["about", "skills", "projects", "experience", "contact"];

const SKILLS = [
  { category: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL", "HTML"] },
  { category: "Frameworks & Tools", items: ["React", "Node.js", "Express", "Vite", "Docker", "AWS", "Git", "Linux", "Salesforce", "VirtualBox", "VSCode"] },
  { category: "AI & Databases", items: ["OpenAI API", "Claude", "PostgreSQL", "MySQL", "SQLite", "REST APIs", "ChatGPT"] },
  { category: "Networking & Security", items: ["WireGuard", "VPNs", "Wireshark", "tcpdump", "Networking", "JWT Auth", "Cybersecurity", "Compliance"] },
  { category: "Relevant Coursework", items: ["Computer Science 1 & 2", "Computer Organization", "Discrete Mathematics", "Data Structures", "Calculus 1 & 2", "Network Programming", "Linear Algebra & Matrix Theory", "Physics 1"] },
];

const PROJECTS = [
  {
    id: "01",
    name: "Varenis Apparel",
    desc: "A clothing brand e-commerce store co-founded and built end-to-end, from custom backend to storefront. Integrated with Printful for fulfillment and Stripe for live payments, backed by PostgreSQL on Neon. Handles per-address shipping rates, international orders, and legal checkout requirements — deployed on Render and Vercel.",
    stack: ["React", "Node.js", "PostgreSQL", "Stripe", "Printful API", "Render", "Vercel"],
    link: "https://varenisapparel.com",
    repo: null,
    status: "wip",
  },
  {
    id: "02",
    name: "Resume Tailor",
    desc: "A full-stack AI-powered app that tailors resumes to specific job postings. Users upload a resume and paste a job link — the backend scrapes and cleans the posting, then runs a two-stage OpenAI pipeline to rewrite the resume for that role. Built end-to-end with authentication, a PostgreSQL database, and deployed to AWS using Docker and Fargate.",
    stack: ["TypeScript", "Node.js", "Express", "React", "PostgreSQL", "OpenAI API", "AWS", "Docker"],
    link: null,
    repo: null,
    status: "wip",
  },
    {
    id: "03",
    name: "AI Sports Betting Bot",
    desc: "A Python-based sports analytics bot that collects and compares betting odds across multiple sportsbooks, tracks historical line movement in SQLite, and identifies favorable odds shifts. Currently expanding with PyTorch-based predictive modeling to estimate outcomes and evaluate betting value.",
    stack: ["Python", "Pandas", "NumPy", "scikit-learn", "PyTorch", "SQLite"],
    link: null,
    repo: null,
    status: "wip",
  }, 
    {
    id: "04",
    name: "VPN Server & Management App",
    desc: "Final project for COMP 2100 (Network Programming). Developed a Python-based VPN management system using WireGuard, Linux, and VirtualBox, configuring an encrypted tunnel between a macOS client and an Ubuntu server with split tunneling and cryptographic peer authentication. Built an interactive CLI to manage connections, register and remove peers, monitor network traffic, validate configurations, and log admin activity. Used Wireshark and tcpdump to analyze packet encapsulation and encryption, passing 12 functionality tests with 0% packet loss across 40 ICMP requests in a local test environment.",
    stack: ["Python", "WireGuard", "Linux", "VirtualBox", "Wireshark", "tcpdump"],
    link: null,
    repo: "https://github.com/marchesee/Wireguard-VPN-MANAGER",
    status: "shipped",
  },
  {
    id: "05",
    name: "Salesforce Security Platform",
    desc: "During my internship at AdMagic, I built a Salesforce login risk classifier flagging geographic and behavioral anomalies, authored corporate security policies covering incident response and password management, and reviewed Amazon's vendor compliance questionnaire — contributing directly to the company's security posture.",
    stack: ["Salesforce", "Apex", "Metadata API", "CSV Import", "Technical Writing", "Compliance"],
    link: null,
    repo: null,
    status: "shipped",
  },
  {
    id: "06",
    name: "The Spiral",
    desc: "A console-based game built in Java featuring custom game logic, ASCII art, and smooth controls — all implemented from scratch without any game framework.",
    stack: ["JavaScript", "HTML", "CSS"],
    link: null,
    repo: "https://github.com/marchesee/CS1050-Project",
    status: "shipped",
  },
  {
    id: "07",
    name: "Alvirdle",
    desc: "A Wordle-style word guessing game built for Alvirne High School — custom word list, daily puzzle rotation, and shareable results, all running in the browser with no backend.",
    stack: ["JavaScript", "HTML", "CSS"],
    link: null,
    repo: null,
    status: "shipped",
  },
];

const EXPERIENCE = [
  {
    role: "IT & Software Development Intern",
    company: "AdMagic / Alvirne High School",
    period: "Apr 2024 – Jun 2025",
    bullets: [
      "Built a Salesforce framework classifying login attempts by geographic risk and suspicious patterns.",
      "Authored security policies on incident response and password management for corporate compliance.",
      "Reviewed Amazon's security compliance questionnaire and drafted required response sections.",
      "Designed custom metadata tables and a CSV import process for structured data handling.",
    ],
  },
    {
    role: "Undergraduate Researcher",
    company: "Wentworth Institute of Technology — with Professor Salem Othman",
    period: "Sep 2026 – Present",
    bullets: [
      "Began undergraduate research with Professor Salem Othman at Wentworth.",
    ],
  },
  {
    role: "Guest Services & Security Associate",
    company: "Tuscan Village, Salem NH",
    period: "May 2025 – May 2026",
    bullets: [
      "Provide front-line customer service and safety/security monitoring across site operations.",
      "Proactively identify and resolve operational issues in a fast-paced public environment.",
      "Model service best practices to support team performance and guest satisfaction.",
    ],
  },
  {
    role: "Crew Member",
    company: "Dairy Queen, Salem NH",
    period: "May 2022 – Jul 2024",
    bullets: [
      "Maintained health/safety compliance while managing orders and equipment during high-volume shifts.",
      "Built multitasking, time management, and teamwork skills through two years of daily operations.",
    ],
  },
];

const STATUS_COLORS = { shipped: "#4ade80", wip: "#facc15", academic: "#818cf8" };
const STATUS_LABELS = { shipped: "completed", wip: "in progress", academic: "professional" };

function TypewriterText({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setStarted(true), delay); return () => clearTimeout(t); }, [delay]);
  useEffect(() => {
    if (!started) return;
    let i = 0;
    const iv = setInterval(() => { setDisplayed(text.slice(0, i + 1)); i++; if (i >= text.length) clearInterval(iv); }, 38);
    return () => clearInterval(iv);
  }, [started, text]);
  return <span>{displayed}<span style={{ opacity: displayed.length < text.length ? 1 : 0 }}>▊</span></span>;
}

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef();
  const inView = useInView(ref);
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  useEffect(() => {
    const handleScroll = () => {
      for (const id of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) { setActiveSection(id); return; }
      }
      setActiveSection("about");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("eddiemarchese132@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const S = styles;

  return (
    <div style={S.root}>
      <div style={S.scanlines} aria-hidden />
      <nav style={S.nav}>
        <span style={S.navLogo} onClick={() => scrollTo("about")}>edward.marchese<span style={{ color: "#4ade80" }}>/</span></span>
        <div style={S.navLinks}>
          {NAV_LINKS.map((l) => (
            <button key={l} style={{ ...S.navLink, ...(activeSection === l ? S.navLinkActive : {}) }} onClick={() => scrollTo(l)}>{l}</button>
          ))}
        </div>
        <button style={S.menuBtn} onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
          <span style={{ ...S.hamburger, transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ ...S.hamburger, opacity: menuOpen ? 0 : 1 }} />
          <span style={{ ...S.hamburger, transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </nav>
      {menuOpen && (
        <div style={S.mobileMenu}>
          {NAV_LINKS.map((l) => <button key={l} style={S.mobileLink} onClick={() => scrollTo(l)}>{l}</button>)}
        </div>
      )}

      <section id="about" style={S.hero}>
        <div style={S.heroInner}>
          <div style={S.terminalBar}>
            <span style={{ ...S.dot, background: "#ff5f57" }} />
            <span style={{ ...S.dot, background: "#febc2e" }} />
            <span style={{ ...S.dot, background: "#28c840" }} />
            <span style={S.terminalTitle}>~/edward-marchese — bash</span>
          </div>
          <div style={S.terminal}>
            <div style={S.termLine}><span style={S.prompt}>eddie@cs ~</span><span style={S.cmd}> $ whoami</span></div>
            <div style={S.heroName}><TypewriterText text="Edward Marchese" delay={400} /></div>
            <div style={S.heroSub}><span style={S.greenText}>Computer Science</span> · Sophomore · Wentworth Institute of Technology</div>
            <div style={{ ...S.termLine, marginTop: 20 }}><span style={S.prompt}>eddie@cs ~</span><span style={S.cmd}> $ cat about.txt</span></div>
            <p style={S.heroBio}>
              CS student with hands-on internship experience in cybersecurity, Salesforce development, and compliance engineering.
              I've written production security policies, built Salesforce risk classification frameworks, and reviewed corporate
              compliance questionnaires — all before finishing high school. Currently pursuing a CS degree at Wentworth Institute
              of Technology, looking to deepen my expertise in software development and security.
            </p>
            <div style={S.heroLinks}>
              <a style={S.pill} href="https://www.linkedin.com/in/edward-m-546166292/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a style={S.pill} href="mailto:eddiemarchese132@gmail.com">Email ↗</a>
              <a style={S.pill} href="https://claude.ai/artifact/Ng3xM7nEpp73S1DMYCdKqb" target="_blank" rel="noreferrer">Blog ↗</a>
              <a style={S.pill} href="https://drive.google.com/uc?export=download&id=1mCfhmVEYadGLiDuSi8UrSUnrsIS76S2u" target="_blank" rel="noreferrer">Resume ↓</a>
            </div>
          </div>
        </div>
        <div style={S.scrollHint}>scroll ↓</div>
      </section>

      <section id="skills" style={S.section}>
        <FadeIn><div style={S.sectionHeader}><span style={S.sectionNum}>01</span><h2 style={S.sectionTitle}>skills</h2></div></FadeIn>
        <div style={S.skillsGrid}>
          {SKILLS.map((cat, i) => (
            <FadeIn key={cat.category} delay={i * 80}>
              <div style={S.skillCard}>
                <div style={S.skillCat}>{cat.category}</div>
                <div style={S.skillTags}>{cat.items.map((item) => <span key={item} style={S.tag}>{item}</span>)}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="projects" style={S.section}>
        <FadeIn><div style={S.sectionHeader}><span style={S.sectionNum}>02</span><h2 style={S.sectionTitle}>projects</h2></div></FadeIn>
        <div style={S.projectsList}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.id} delay={i * 70}>
              <div style={S.projectCard}>
                <div style={S.projectTop}>
                  <span style={S.projectNum}>{p.id}</span>
                  <div style={S.projectMeta}>
                    <h3 style={S.projectName}>{p.name}</h3>
                    <span style={{ ...S.statusBadge, background: STATUS_COLORS[p.status] + "22", color: STATUS_COLORS[p.status], border: `1px solid ${STATUS_COLORS[p.status]}44` }}>
                      {STATUS_LABELS[p.status]}
                    </span>
                  </div>
                </div>
                <p style={S.projectDesc}>{p.desc}</p>
                <div style={S.projectStack}>{p.stack.map((s) => <span key={s} style={S.stackTag}>{s}</span>)}</div>
                {(p.repo || p.link) && (
                  <div style={S.projectActions}>
                    {p.repo && <a href={p.repo} style={S.actionLink} target="_blank" rel="noreferrer">↗ source</a>}
                    {p.link && <a href={p.link} style={{ ...S.actionLink, color: "#4ade80", borderColor: "#4ade8044" }} target="_blank" rel="noreferrer">↗ live demo</a>}
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="experience" style={S.section}>
        <FadeIn><div style={S.sectionHeader}><span style={S.sectionNum}>03</span><h2 style={S.sectionTitle}>experience</h2></div></FadeIn>
        <div style={S.timeline}>
          {EXPERIENCE.map((exp, i) => (
            <FadeIn key={i} delay={i * 90}>
              <div style={S.timelineItem}>
                <div style={S.timelineDot} />
                <div style={S.timelineContent}>
                  <div style={S.expHeader}>
                    <div>
                      <div style={S.expRole}>{exp.role}</div>
                      <div style={S.expCompany}>{exp.company}</div>
                    </div>
                    <span style={S.expPeriod}>{exp.period}</span>
                  </div>
                  <ul style={S.expBullets}>
                    {exp.bullets.map((b, j) => (
                      <li key={j} style={S.expBullet}><span style={S.bulletArrow}>▸</span> {b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={100}>
          <div style={{ marginTop: 40 }}>
            <div style={{ ...S.sectionHeader, borderColor: "#161616", marginBottom: 24 }}>
              <span style={S.sectionNum}>↳</span>
              <h3 style={{ ...S.sectionTitle, fontSize: 16 }}>education</h3>
            </div>
            <div style={S.eduGrid}>
              <div style={S.eduCard}>
                <div style={S.expRole}>B.S. Computer Science</div>
                <div style={S.expCompany}>Wentworth Institute of Technology · Boston, MA</div>
                <div style={S.expPeriod}>Expected May 2029</div>
              </div>
              <div style={S.eduCard}>
                <div style={S.expRole}>High School Diploma</div>
                <div style={S.expCompany}>Alvirne High School · Hudson, NH</div>
                <div style={{ ...S.expPeriod, color: "#4ade8077" }}>GPA 3.6 · Graduated Jun 2025</div>
                <div style={{ marginTop: 8, fontSize: 12, color: "#555" }}>
                  NHS · Tri-M Music Honor Society · Marching Band Lead Snare & Squad Leader · Varsity Hockey · Key Club
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section id="contact" style={S.section}>
        <FadeIn><div style={S.sectionHeader}><span style={S.sectionNum}>04</span><h2 style={S.sectionTitle}>contact</h2></div></FadeIn>
        <FadeIn delay={100}>
          <div style={S.contactBox}>
            <p style={S.contactText}>
              I'm a CS Sophomore actively looking for <span style={S.greenText}>internships and co-ops</span> in software development or cybersecurity.
              If you're working on something interesting — or just want to connect — reach out.
            </p>
            <div style={S.contactRow}>
              <span style={S.contactEmail}>eddiemarchese132@gmail.com</span>
              <button style={{ ...S.pill, cursor: "pointer", background: copied ? "#4ade8022" : "transparent" }} onClick={handleCopy}>
                {copied ? "✓ copied" : "copy email"}
              </button>
            </div>
            <div style={S.socialRow}>
              <a href="https://www.linkedin.com/in/edward-m-546166292/" style={S.socialLink} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="tel:6033201449" style={S.socialLink}>(603) 320-1449</a>
            </div>
          </div>
        </FadeIn>
      </section>

      <footer style={S.footer}>
        <span style={{ color: "#555" }}>edward marchese © 2025</span>
        <span style={{ color: "#333" }}>wentworth institute of technology</span>
      </footer>
    </div>
  );
}

const styles = {
  root: { background: "#0a0a0a", color: "#d4d4d4", fontFamily: "'JetBrains Mono','Fira Code','Courier New',monospace", minHeight: "100vh", position: "relative", overflowX: "hidden" },
  scanlines: { position: "fixed", inset: 0, background: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.03) 2px,rgba(0,0,0,0.03) 4px)", pointerEvents: "none", zIndex: 999 },
  nav: { position: "fixed", top: 0, left: 0, right: 0, height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", background: "rgba(10,10,10,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid #1a1a1a", zIndex: 100 },
  navLogo: { fontSize: 14, fontWeight: 700, color: "#e8e8e8", cursor: "pointer", letterSpacing: "0.02em" },
  navLinks: { display: "flex", gap: 4 },
  navLink: { background: "none", border: "none", color: "#555", fontSize: 12, cursor: "pointer", padding: "5px 10px", borderRadius: 4, transition: "color .2s", fontFamily: "inherit", letterSpacing: ".04em" },
  navLinkActive: { color: "#4ade80" },
  menuBtn: { display: "none", flexDirection: "column", gap: 4, background: "none", border: "none", cursor: "pointer", padding: 4 },
  hamburger: { display: "block", width: 22, height: 1.5, background: "#d4d4d4", transition: "transform .2s, opacity .2s" },
  mobileMenu: { position: "fixed", top: 56, left: 0, right: 0, background: "#0d0d0d", borderBottom: "1px solid #1a1a1a", display: "flex", flexDirection: "column", zIndex: 99, padding: 8 },
  mobileLink: { background: "none", border: "none", color: "#d4d4d4", fontSize: 14, cursor: "pointer", padding: "12px 20px", textAlign: "left", fontFamily: "inherit", borderRadius: 4 },
  hero: { minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px 32px 40px", maxWidth: 760, margin: "0 auto", position: "relative" },
  heroInner: { width: "100%" },
  terminalBar: { display: "flex", alignItems: "center", gap: 6, background: "#161616", border: "1px solid #222", borderBottom: "none", borderRadius: "8px 8px 0 0", padding: "10px 16px" },
  dot: { width: 11, height: 11, borderRadius: "50%", display: "inline-block" },
  terminalTitle: { fontSize: 11, color: "#444", marginLeft: 8 },
  terminal: { background: "#111", border: "1px solid #222", borderRadius: "0 0 8px 8px", padding: "24px 28px 28px" },
  termLine: { display: "flex", alignItems: "center", marginBottom: 3, fontSize: 12 },
  prompt: { color: "#4ade80" }, cmd: { color: "#9ca3af" },
  heroName: { fontSize: "clamp(30px,5vw,56px)", fontWeight: 700, color: "#f0f0f0", letterSpacing: "-.02em", lineHeight: 1.1, margin: "8px 0 5px" },
  heroSub: { fontSize: 13, color: "#777", marginBottom: 16 },
  greenText: { color: "#4ade80" },
  heroBio: { fontSize: 13, lineHeight: 1.78, color: "#999", borderLeft: "2px solid #1e1e1e", paddingLeft: 14, margin: "12px 0 20px", maxWidth: 580 },
  heroLinks: { display: "flex", gap: 8, flexWrap: "wrap" },
  pill: { padding: "6px 15px", border: "1px solid #2a2a2a", borderRadius: 40, fontSize: 12, color: "#bbb", background: "transparent", transition: "border-color .2s,color .2s", cursor: "pointer", fontFamily: "inherit", textDecoration: "none" },
  scrollHint: { position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", fontSize: 11, color: "#333" },
  section: { padding: "72px 32px", maxWidth: 760, margin: "0 auto" },
  sectionHeader: { display: "flex", alignItems: "baseline", gap: 10, marginBottom: 32, borderBottom: "1px solid #1a1a1a", paddingBottom: 14 },
  sectionNum: { fontSize: 11, color: "#4ade80", fontWeight: 700 },
  sectionTitle: { fontSize: 20, fontWeight: 700, color: "#f0f0f0", margin: 0, letterSpacing: "-.01em" },
  skillsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 },
  skillCard: { background: "#111", border: "1px solid #1e1e1e", borderRadius: 8, padding: "18px 20px" },
  skillCat: { fontSize: 11, color: "#4ade80", fontWeight: 700, marginBottom: 10, letterSpacing: ".08em", textTransform: "uppercase" },
  skillTags: { display: "flex", flexWrap: "wrap", gap: 6 },
  tag: { fontSize: 11, background: "#161616", color: "#888", padding: "3px 9px", borderRadius: 4, border: "1px solid #222" },
  projectsList: { display: "flex", flexDirection: "column", gap: 10 },
  projectCard: { background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "20px 22px" },
  projectTop: { display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 10 },
  projectNum: { fontSize: 11, color: "#2a2a2a", fontWeight: 700, marginTop: 3, flexShrink: 0 },
  projectMeta: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", flex: 1 },
  projectName: { margin: 0, fontSize: 15, fontWeight: 700, color: "#f0f0f0" },
  statusBadge: { fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: 600, letterSpacing: ".04em" },
  projectDesc: { fontSize: 12, color: "#777", lineHeight: 1.75, margin: "0 0 12px" },
  projectStack: { display: "flex", flexWrap: "wrap", gap: 5 },
  stackTag: { fontSize: 10, color: "#818cf8", background: "#818cf80a", border: "1px solid #818cf820", padding: "2px 7px", borderRadius: 4 },
  projectActions: { display: "flex", gap: 10, marginTop: 12 },
  actionLink: { fontSize: 11, color: "#444", borderBottom: "1px solid #222", paddingBottom: 1, textDecoration: "none" },
  timeline: { position: "relative", paddingLeft: 20 },
  timelineItem: { position: "relative", paddingLeft: 24, paddingBottom: 32, borderLeft: "1px solid #1a1a1a" },
  timelineDot: { position: "absolute", left: -5, top: 5, width: 9, height: 9, borderRadius: "50%", background: "#4ade80", border: "2px solid #0a0a0a" },
  timelineContent: { paddingLeft: 8 },
  expHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 4 },
  expRole: { fontSize: 14, fontWeight: 700, color: "#e8e8e8" },
  expCompany: { fontSize: 12, color: "#4ade80", marginTop: 2 },
  expPeriod: { fontSize: 11, color: "#3a3a3a", whiteSpace: "nowrap" },
  expBullets: { margin: 0, padding: 0, listStyle: "none" },
  expBullet: { fontSize: 12, color: "#777", lineHeight: 1.72, marginBottom: 4, display: "flex", gap: 7 },
  bulletArrow: { color: "#4ade8044", flexShrink: 0, marginTop: 2 },
  eduGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 },
  eduCard: { background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "18px 20px" },
  contactBox: { background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "28px 30px" },
  contactText: { fontSize: 14, color: "#888", lineHeight: 1.78, marginBottom: 20 },
  contactRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 16, flexWrap: "wrap" },
  contactEmail: { fontSize: 14, color: "#e8e8e8", fontWeight: 600 },
  socialRow: { display: "flex", gap: 14, flexWrap: "wrap" },
  socialLink: { fontSize: 12, color: "#555", textDecoration: "none" },
  footer: { borderTop: "1px solid #141414", padding: "16px 28px", display: "flex", justifyContent: "space-between", fontSize: 11, color: "#2a2a2a", maxWidth: 760, margin: "0 auto" },
};
