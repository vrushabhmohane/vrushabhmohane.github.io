import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const GITHUB = 'https://github.com/vrushabhmohane9-collab'
const LINKEDIN = 'https://www.linkedin.com/in/vrushabh-mohane-bb14141a0/'

const skills = [
  ['Data Engineering', 'PySpark', 'Apache Spark', 'Delta Lake', 'Databricks', 'ETL / ELT'],
  ['Warehousing & SQL', 'Snowflake', 'SQL', 'Data Modelling', 'PostgreSQL', 'MicroStrategy'],
  ['Cloud & Platforms', 'AWS', 'Azure', 'S3', 'ADLS Gen2', 'Linux'],
  ['Automation & Tools', 'Python', 'Airflow', 'Git', 'Jenkins', 'Docker', 'Shell Scripting'],
]

const projects = [
  {
    number: '01', type: 'OBSERVABILITY · AUTOMATION', title: 'Airflow AI Log Intelligence',
    description: 'A proof of concept to collect workflow logs through the Airflow API, identify long-running tasks and classify failures using configurable patterns.',
    stack: ['Apache Airflow', 'Python', 'REST API', 'SQL'],
    outcome: 'Designed a reusable foundation for centralized pipeline monitoring and faster issue triage.',
  },
  {
    number: '02', type: 'DATA PLATFORM · LAKEHOUSE', title: 'Databricks Data Engineering',
    description: 'Notebook-driven data engineering patterns covering ingestion, transformation, validation and Delta Lake-based processing.',
    stack: ['Databricks', 'PySpark', 'Delta Lake', 'SQL'],
    outcome: 'Focus on maintainable transformations, data quality and scalable processing patterns.',
  },
  {
    number: '03', type: 'MIGRATION · ENGINEERING AUTOMATION', title: 'ETL Migration Automation',
    description: 'Python utilities to help migrate legacy ETL assets and folder structures from Windows conventions to Linux-friendly layouts.',
    stack: ['Python', 'Pentaho Kettle', 'Linux', 'Bash'],
    outcome: 'Automated repetitive path, naming and directory preparation tasks for migration work.',
  },
  {
    number: '04', type: 'DATA WAREHOUSING · ANALYTICS', title: 'Snowflake Data Solutions',
    description: 'Warehouse development and data validation work involving SQL transformations, views, schema changes and release coordination.',
    stack: ['Snowflake', 'SQL', 'Data Modelling', 'Git'],
    outcome: 'Emphasis on dependable datasets, controlled changes and production-aware delivery.',
  },
  {
    number: '05', type: 'OPERATIONS · INTEGRATION', title: 'Jira & Slack Workflow Automation',
    description: 'Operational workflow automation connecting ticket handling and team notifications to reduce manual coordination.',
    stack: ['Python', 'Jira', 'Slack', 'REST API'],
    outcome: 'Improved repeatability and visibility across monitoring workflows.',
  },
]

const experience = [
  { role: 'Senior Data Engineer / Technical Consultant', company: 'Infocepts', period: 'Current', detail: 'Working across data engineering initiatives with Databricks and Snowflake, including notebook development, data transformations, testing, release coordination and automation.' },
  { role: 'Data Engineering & Technical Operations', company: 'Infocepts', period: 'Previous responsibilities', detail: 'Experience spanning ETL development, data quality, 24×7 workflow monitoring, migration support and operational automation across enterprise data environments.' },
]

function Arrow() { return <span aria-hidden="true">↗</span> }
function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>
}
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [active, setActive] = React.useState('home')
  React.useEffect(() => {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'certifications', 'contact']
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), { rootMargin: '-35% 0px -55% 0px' })
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  const closeMenu = () => setMenuOpen(false)
  return <>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">VM</span><span>VRUSHABH<span className="brand-muted">.MOHANE</span></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '✕' : '☰'}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {[['about','About'],['skills','Skills'],['experience','Experience'],['projects','Projects'],['certifications','Certifications']].map(([id,label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's connect <Arrow/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse"/> DATA ENGINEER <span className="availability-divider">/</span> TECHNICAL CONSULTANT</div>
          <h1>Turning complex data<br/>into <span className="gradient-text">clear outcomes.</span></h1>
          <p className="hero-lede">Hi, I'm <strong>Vrushabh Mohane</strong> — I build and improve data solutions using modern data platforms, thoughtful engineering and automation.</p>
          <div className="hero-tags"><span>Databricks</span><span>Snowflake</span><span>PySpark</span><span>Python</span><span>Cloud</span></div>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <Arrow/></a><a className="button button-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a></div>
          <div className="hero-footnote"><span className="mono">BASED IN</span> Nagpur, India <span className="foot-dot">·</span> <span className="mono">FOCUS</span> Data Engineering & AI</div>
        </div>
        <div className="hero-visual" aria-label="Decorative data engineering illustration">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="core-card"><div className="core-top"><span className="window-dots"><i/><i/><i/></span><span className="mono">DATA_FLOW.PY</span><span className="live-dot"/></div><div className="code-lines"><div><b>01</b><span className="code-purple">source</span> <em>=</em> <strong>"raw_data"</strong></div><div><b>02</b><span className="code-blue">ingest</span><em>(</em><span className="code-green">source</span><em>)</em></div><div><b>03</b><span className="code-purple">transform</span> <em>=</em> <span className="code-blue">clean</span><em>(</em><span className="code-green">data</span><em>)</em></div><div><b>04</b><span className="code-blue">write_delta</span><em>(</em><span className="code-green">transform</span><em>)</em></div><div className="code-success"><b>05</b> ✓ pipeline completed</div></div><div className="core-bottom"><span>● PIPELINE STATUS</span><strong>HEALTHY</strong></div></div>
          <div className="float-chip chip-dbx"><span className="chip-icon">▧</span><span><b>Databricks</b><small>Lakehouse</small></span></div>
          <div className="float-chip chip-snow"><span className="snowflake">✳</span><span><b>Snowflake</b><small>Data warehouse</small></span></div>
          <div className="float-chip chip-python"><span className="python-mark">Py</span><span><b>Python</b><small>Automation</small></span></div>
          <div className="visual-caption mono">DESIGN · BUILD · OPTIMIZE</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading eyebrow="01 / ABOUT" title="Engineer by craft.\nCurious by nature." text="A little about the person behind the pipelines."/>
        <div className="about-grid"><div className="about-main"><p className="about-lead">I work at the intersection of <span>data engineering, analytics and automation</span> — helping turn raw information into reliable, useful data products.</p><p>My experience spans ETL development, production monitoring, data quality, migration and modern lakehouse and warehouse platforms. I've worked with teams to build dependable workflows, troubleshoot pipeline issues and automate repetitive engineering tasks.</p><p>I'm especially interested in scalable Spark workloads, strong data foundations and practical applications of AI in data operations.</p><a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">More about my journey on LinkedIn <Arrow/></a></div><div className="about-aside"><div className="stat-card"><div className="stat-number">01</div><div><b>Engineering mindset</b><span>Build for clarity, reliability and maintainability.</span></div></div><div className="stat-card"><div className="stat-number">02</div><div><b>End-to-end perspective</b><span>From ingestion and transformation to delivery and operations.</span></div></div><div className="stat-card"><div className="stat-number">03</div><div><b>Always learning</b><span>Exploring cloud, modern data stacks and generative AI.</span></div></div></div></div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Tools I work with" text="A growing toolkit for building, moving and managing data."/>
        <div className="skills-grid">{skills.map(([title,...items],i)=><div className="skill-card" key={title}><div className="skill-card-top"><span className="skill-index">0{i+1}</span><span className="skill-symbol">{['⌘','▤','☁','⚙'][i]}</span></div><h3>{title}</h3><div className="skill-pills">{items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've added value" text="A career shaped by engineering, operations and continuous improvement."/>
        <div className="timeline">{experience.map((item,i)=><article className="timeline-item" key={item.role}><div className="timeline-marker">0{i+1}</div><div className="timeline-content"><div className="timeline-meta"><span>{item.company}</span><span>{item.period}</span></div><h3>{item.role}</h3><p>{item.detail}</p></div></article>)}</div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects & engineering work" text="A selection of technical work and concepts that reflect how I approach data problems. Some are independent proof-of-concept descriptions; client-specific details are intentionally excluded."/>
        <div className="projects-grid">{projects.map(project=><article className="project-card" key={project.number}><div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span><span className="project-arrow"><Arrow/></span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-outcome"><span>ENGINEERING NOTE</span>{project.outcome}</div><div className="project-stack">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div>
      </section>

      <section className="section-wrap cert-section" id="certifications">
        <SectionHeading eyebrow="05 / LEARNING" title="Certifications & growth" text="Building depth in modern data platforms and expanding into emerging technologies."/>
        <div className="cert-grid"><div className="cert-card"><div className="cert-icon">✳</div><div><span className="cert-label">DATABRICKS</span><h3>Databricks Certified Data Engineer Associate</h3><p>Data engineering foundations, platform concepts and pipeline development.</p></div><span className="cert-check">✓</span></div><div className="cert-card"><div className="cert-icon">✳</div><div><span className="cert-label">DATABRICKS</span><h3>Databricks Certified Generative AI Associate</h3><p>Foundational knowledge of generative AI concepts and applications.</p></div><span className="cert-check">✓</span></div><div className="cert-card cert-more"><div className="cert-icon">＋</div><div><span className="cert-label">CONTINUOUS LEARNING</span><h3>More learning in progress</h3><p>Expanding skills across Spark optimization, cloud data engineering, AI and data architecture.</p></div></div></div>
        <p className="cert-footnote">Additional certifications and credential links can be added once verified.</p>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="eyebrow">06 / GET IN TOUCH</div><h2>Have a data challenge<br/>in mind? <span>Let's talk.</span></h2><p>I'm always happy to connect with people building thoughtful data products, solving engineering challenges or exploring new ideas.</p><div className="contact-actions"><a className="button button-primary" href="mailto:ADD_YOUR_EMAIL_HERE">Send me an email <Arrow/></a><a className="button button-ghost" href={GITHUB} target="_blank" rel="noreferrer">GitHub <Arrow/></a><a className="button button-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a></div></div></section>
    </main>
    <footer className="footer"><div className="footer-brand"><span className="brand-mark">VM</span><span>Built with curiosity & clean code.</span></div><div className="footer-right"><span>© {new Date().getFullYear()} Vrushabh Mohane</span><a href="#home">Back to top ↑</a></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
