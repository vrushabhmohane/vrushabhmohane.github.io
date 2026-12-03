import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const GITHUB = 'https://github.com/vrushabhmohane'
const LINKEDIN = 'https://www.linkedin.com/in/vrushabh-mohane-bb14141a0/'

const skillGroups = [
  { title: 'Data Engineering', items: ['PySpark', 'Apache Spark', 'Databricks', 'Delta Lake', 'ETL / ELT'] },
  { title: 'Warehousing & SQL', items: ['Snowflake', 'SQL', 'Data Modelling', 'PostgreSQL', 'MicroStrategy'] },
  { title: 'Cloud & Platforms', items: ['AWS', 'Azure', 'S3', 'ADLS Gen2', 'Linux'] },
  { title: 'Automation & AI', items: ['Python', 'Airflow', 'Generative AI', 'Git', 'Jenkins', 'Docker', 'Shell'] },
]

const experience = [
  { role: 'Senior Data Engineer / Technical Consultant', company: 'Infocepts', period: 'Current', detail: 'Working across data engineering initiatives with Databricks and Snowflake, including notebook development, transformations, testing, release coordination and automation.' },
  { role: 'Data Engineering & Technical Operations', company: 'Infocepts', period: 'Earlier responsibilities', detail: 'Experience spanning ETL development, data quality, 24×7 workflow monitoring, migration support and operational automation across enterprise data environments.' },
]

const projects = [
  { title: 'Airflow AI Log Intelligence', category: 'Observability · Automation', description: 'A proof of concept that collects workflow logs through the Airflow API, identifies long-running tasks and classifies failures using configurable patterns.', stack: ['Apache Airflow', 'Python', 'REST API', 'SQL'] },
  { title: 'Databricks Data Engineering', category: 'Data Platform · Lakehouse', description: 'Notebook-driven engineering patterns covering ingestion, transformation, validation and Delta Lake-based processing.', stack: ['Databricks', 'PySpark', 'Delta Lake', 'SQL'] },
  { title: 'ETL Migration Automation', category: 'Migration · Engineering', description: 'Python utilities supporting migration of legacy ETL assets and folder structures from Windows conventions to Linux-friendly layouts.', stack: ['Python', 'Pentaho Kettle', 'Linux', 'Bash'], outcome: '21 of 25 EMEA Windows-based Kettle processes converted for Linux migration.' },
  { title: 'Snowflake Data Solutions', category: 'Warehousing · Analytics', description: 'Warehouse development and data validation involving SQL transformations, views, schema changes and release coordination.', stack: ['Snowflake', 'SQL', 'Data Modelling', 'Git'] },
  { title: 'Jira & Slack Workflow Automation', category: 'Operations · Integration', description: 'Operational workflow automation connecting ticket handling and team notifications to reduce manual coordination.', stack: ['Python', 'Jira', 'Slack', 'REST API'] },
]

const achievements = [
  { value: '85%', title: 'Reduction in migration time', detail: 'Automation impact highlighted by the Director, Technical Consulting, in a LinkedIn recommendation.' },
  { value: '21 / 25', title: 'ETL processes migrated', detail: 'EMEA Windows-based Kettle processes converted for Linux migration.' },
  { value: '~30%', title: 'Operational efficiency improvement', detail: 'Reported improvement from Jira workflow automation.' },
]

const honors = [
  { title: 'The Super Squad', organization: 'Infocepts', date: 'January 2026' },
  { title: 'Dominator Performer', organization: 'Infocepts', date: 'October 2024' },
  { title: 'The Dream Team', organization: 'Infocepts', date: 'April 2024' },
  { title: 'Most Admired Bootcamper', organization: 'Infocepts', date: 'July 2022' },
  { title: 'National-level Karate Gold Medalist', organization: 'WFSKO', date: 'Karate recognition' },
]

const recommendations = [
  { name: 'Saurabh Verma', role: 'Engineering Lead · Qualtrics', date: 'January 30, 2026', quote: '“Vrushabh developed an automation script that really made a difference — it cut down the manual effort and sped up the entire migration process.”', focus: 'Technical skills, positive attitude and problem-solving.' },
  { name: 'Kenyon Porter', role: 'Senior Development Manager · Qualtrics', date: 'January 28, 2026', quote: '“He quickly made a significant impact on our team... His ability to deliver results consistently made him an invaluable asset.”', focus: 'Adaptability, dependability and proactive execution.' },
  { name: 'Pavithra Balakrishnan', role: 'Director, Technical Consulting · Professional Services', date: 'December 28, 2025', quote: '“One of the biggest successes he had was in creating an automation code that reduced our migration time by 85%.”', focus: 'Technical expertise, diligence, testing and migration ownership.' },
]

function SectionTitle({ kicker, title, description }) {
  return <div className="section-title"><span className="kicker">{kicker}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const links = [['about', 'About'], ['experience', 'Experience'], ['skills', 'Skills'], ['projects', 'Projects'], ['recognition', 'Recognition'], ['recommendations', 'Recommendations']]
  return <>
    <header className="header"><a className="wordmark" href="#home">VM<span>.</span></a><button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">{menuOpen ? 'Close' : 'Menu'}</button><nav className={menuOpen ? 'navigation open' : 'navigation'}>{links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Contact ↗</a></nav></header>
    <main>
      <section className="hero wrap" id="home"><div className="hero-content"><span className="eyebrow"><i/> DATA ENGINEER · TECHNICAL CONSULTANT</span><h1>Vrushabh Mohane<span className="period">.</span></h1><h2>Building reliable data platforms and intelligent automation.</h2><p>I work across Databricks, Snowflake, Python and cloud technologies to build, transform and improve data solutions.</p><div className="hero-tags">{['Databricks', 'Snowflake', 'PySpark', 'Python', 'SQL'].map(x => <span key={x}>{x}</span>)}</div><div className="hero-links"><a className="primary-link" href="#projects">Explore selected work <span>↗</span></a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a></div><div className="hero-meta"><span>NAGPUR, INDIA</span><span>DATA ENGINEERING · CLOUD · AI</span></div></div><aside className="hero-note"><span className="note-label">HOW I APPROACH ENGINEERING</span><p>Understand the data.<br/>Build with intent.<br/><strong>Deliver with reliability.</strong></p><div className="note-rule"/><span className="note-foot">DATA · SYSTEMS · AUTOMATION</span></aside></section>

      <section className="section wrap" id="about"><SectionTitle kicker="01 / ABOUT" title="Engineering with a practical mindset." description="A little about the person behind the pipelines."/><div className="about-layout"><p className="about-lead">I work at the intersection of <strong>data engineering, analytics and automation</strong> — helping turn raw information into reliable, useful data products.</p><div className="about-copy"><p>My experience spans ETL development, production monitoring, data quality, migration and modern lakehouse and warehouse platforms. I've worked with teams to build dependable workflows, troubleshoot pipeline issues and automate repetitive engineering tasks.</p><p>I'm especially interested in scalable Spark workloads, strong data foundations and practical applications of AI in data operations.</p><a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">More about my professional journey ↗</a></div></div></section>

      <section className="section wrap" id="experience"><SectionTitle kicker="02 / EXPERIENCE" title="Where I've added value." description="A career shaped by engineering, operations and continuous improvement."/><div className="experience-list">{experience.map((item, i) => <article className="experience-item" key={item.role}><span className="item-index">0{i + 1}</span><div><div className="item-meta">{item.company}<span>{item.period}</span></div><h3>{item.role}</h3><p>{item.detail}</p></div></article>)}</div></section>

      <section className="section wrap" id="skills"><SectionTitle kicker="03 / TOOLKIT" title="Tools I work with." description="A focused toolkit for building, moving and managing data."/><div className="skill-list">{skillGroups.map((group, i) => <article className="skill-row" key={group.title}><span className="item-index">0{i + 1}</span><h3>{group.title}</h3><div className="skill-items">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></section>

      <section className="section wrap" id="projects"><SectionTitle kicker="04 / SELECTED WORK" title="Projects & engineering work." description="A selection of technical work and concepts that reflect how I approach data problems. Client-specific details are intentionally excluded."/><div className="project-list">{projects.map((p, i) => <article className="project-row" key={p.title}><span className="item-index">0{i + 1}</span><div className="project-main"><span className="project-category">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p>{p.outcome && <p className="project-outcome">{p.outcome}</p>}<div className="project-tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div></div><span className="project-arrow">↗</span></article>)}</div></section>

      <section className="section wrap" id="recognition"><SectionTitle kicker="05 / IMPACT & RECOGNITION" title="Outcomes that speak." description="Selected contributions, achievements and recognition across engineering and beyond."/><div className="achievement-grid">{achievements.map(a => <article className="achievement" key={a.title}><strong>{a.value}</strong><h3>{a.title}</h3><p>{a.detail}</p></article>)}</div><div className="honors-heading"><span className="kicker">HONORS & AWARDS</span><h3>Recognition along the way</h3></div><div className="honors-list">{honors.map((h, i) => <article className="honor-row" key={h.title}><span className="item-index">0{i + 1}</span><div><h4>{h.title}</h4><p>{h.organization}</p></div><time>{h.date}</time></article>)}</div><p className="small-note">Karate achievement details and award dates can be expanded with supporting certificates or links.</p></section>

      <section className="section wrap" id="certifications"><SectionTitle kicker="06 / CERTIFICATIONS" title="Learning that compounds." description="Building depth in modern data platforms and expanding into emerging technologies."/><div className="cert-list"><article className="cert-row"><span className="cert-symbol">✳</span><div><span className="project-category">DATABRICKS</span><h3>Databricks Certified Data Engineer Associate</h3><p>Data engineering foundations, platform concepts and pipeline development.</p></div><span className="verified">✓</span></article><article className="cert-row"><span className="cert-symbol">✳</span><div><span className="project-category">DATABRICKS</span><h3>Databricks Certified Generative AI Associate</h3><p>Foundational knowledge of generative AI concepts and applications.</p></div><span className="verified">✓</span></article></div><p className="small-note">Only certifications confirmed in the current portfolio are listed. Additional credentials can be added with their exact titles and verification links.</p></section>

      <section className="section wrap" id="recommendations"><SectionTitle kicker="07 / RECOMMENDATIONS" title="What colleagues say." description="A few words from people I've had the opportunity to work with."/><div className="recommendation-grid">{recommendations.map((r, i) => <article className="recommendation" key={r.name}><span className="quote-mark">“</span><p className="quote">{r.quote}</p><div className="recommendation-bottom"><div><h3>{r.name}</h3><p>{r.role}</p><span>{r.date}</span></div><a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label={`View ${r.name}'s recommendation on LinkedIn`}>↗</a></div><div className="recommendation-focus">Recognized for: {r.focus}</div></article>)}</div><a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">Read recommendations on LinkedIn ↗</a></section>

      <section className="contact" id="contact"><div className="wrap contact-inner"><span className="kicker">08 / GET IN TOUCH</span><h2>Have a data challenge<br/>in mind? <span>Let's talk.</span></h2><p>I'm always happy to connect with people building thoughtful data products, solving engineering challenges or exploring new ideas.</p><div className="hero-links contact-links"><a className="primary-link" href={LINKEDIN} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a><a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a></div></div></section>
    </main>
    <footer className="footer wrap"><span>© {new Date().getFullYear()} Vrushabh Mohane</span><span>Built with curiosity and clean code.</span><a href="#home">Back to top ↑</a></footer>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
