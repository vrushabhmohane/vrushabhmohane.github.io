import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const GITHUB = 'https://github.com/vrushabhmohane'
const LINKEDIN = 'https://www.linkedin.com/in/vrushabh-mohane-bb14141a0/'

const skills = [
  'Databricks', 'Apache Spark', 'PySpark', 'Snowflake', 'SQL',
  'Python', 'Delta Lake', 'ETL / ELT', 'Apache Airflow',
  'AWS', 'Azure', 'Data Migration', 'Data Quality', 'Git'
]

const projects = [
  {
    number: '01',
    name: 'Airflow AI Log Monitoring POC',
    type: 'AUTOMATION · OBSERVABILITY',
    description: 'Built a proof of concept to collect Airflow task logs through the API, persist execution details, and identify long-running or failed tasks using configurable patterns.',
    tags: ['Apache Airflow', 'Python', 'REST API', 'SQL']
  },
  {
    number: '02',
    name: 'Databricks & Snowflake Data Engineering',
    type: 'DATA ENGINEERING · CLOUD',
    description: 'Worked on data engineering enhancements across Databricks and Snowflake, including notebook development, validation, SQL changes, and release coordination.',
    tags: ['Databricks', 'PySpark', 'Snowflake', 'Delta Lake']
  },
  {
    number: '03',
    name: 'Pentaho Kettle Windows-to-Linux Migration',
    type: 'MIGRATION · ETL',
    description: 'Supported migration of Kettle jobs and transformations to Linux, including path standardization, environment updates, folder restructuring, and automation scripts.',
    tags: ['Pentaho Kettle', 'Python', 'Linux', 'Shell']
  },
  {
    number: '04',
    name: 'Jira & Slack Workflow Automation',
    type: 'PROCESS AUTOMATION',
    description: 'Created workflow automation to streamline ticket handling and team notifications, reducing repetitive monitoring effort and improving operational visibility.',
    tags: ['Python', 'Jira', 'Slack', 'Automation']
  }
]

const certifications = [
  { name: 'Databricks Certified Data Engineer Professional', issuer: 'Databricks', date: 'Jan 2026', featured: true },
  { name: 'Databricks Certified Generative AI Engineer Associate', issuer: 'Databricks', date: 'Jan 2026', featured: true },
  { name: 'Databricks Certified Data Engineer Associate', issuer: 'Databricks', date: 'Jan 2026', featured: true },
  { name: 'Apache Spark Core APIs', issuer: 'TrendyTech — Big Data by Sumit Mittal', date: 'May 2024' },
  { name: 'Distributed Processing Fundamentals', issuer: 'TrendyTech — Big Data by Sumit Mittal', date: 'May 2024' },
  { name: 'Distributed Storage and Data Lake', issuer: 'TrendyTech — Big Data by Sumit Mittal', date: 'May 2024' },
  { name: 'Big Data — The Big Picture', issuer: 'TrendyTech — Big Data by Sumit Mittal', date: 'May 2024' }
]

const awards = [
  { name: 'The Super Squad', issuer: 'Infocepts', date: 'Jan 2026' },
  { name: 'Dominator Performer', issuer: 'Infocepts', date: 'Oct 2024' },
  { name: 'The Dream Team', issuer: 'Infocepts', date: 'Apr 2024' }
]

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home">VM<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact" className="nav-contact">Let's talk <Arrow /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="pulse" /> DATA ENGINEER · TECHNICAL CONSULTANT</p>
            <h1>Building data<br /><em>that moves</em><br />business forward.</h1>
            <p className="hero-intro">I'm Vrushabh Mohane — a data engineering professional working across Databricks, Snowflake, cloud platforms, and automation. I turn complex data workflows into dependable, scalable solutions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <Arrow /></a>
              <a className="button button-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Decorative data visualization">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="core-card">
              <div className="core-top"><span>DATA / SYSTEMS</span><span>01—04</span></div>
              <div className="data-mark"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              <div className="core-bottom"><strong>From raw data</strong><span>to meaningful outcomes.</span></div>
            </div>
            <div className="float-chip chip-a">✳ Spark</div>
            <div className="float-chip chip-b">▦ Databricks</div>
            <div className="float-chip chip-c">⌁ Snowflake</div>
          </div>
          <div className="hero-foot"><span>BASED IN NAGPUR, INDIA</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span className="strip-label">MY FOCUS</span>
            <p>Reliable pipelines. Thoughtful engineering. <strong>Useful data.</strong></p>
          </div>
        </section>

        <section className="section-wrap content-section" id="about">
          <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>Engineering with<br /><em>the bigger picture</em> in mind.</h2></div>
          <div className="about-content">
            <p className="large-copy">I work at the intersection of data engineering and practical problem-solving — building, improving, and supporting data workflows that teams can trust.</p>
            <p>My experience spans ETL development, data quality, platform operations, migration, and modern cloud data engineering. I enjoy understanding how data moves from source systems to analytics, and finding ways to make that journey more efficient and observable.</p>
            <div className="about-links"><a href={GITHUB} target="_blank" rel="noreferrer">GitHub <Arrow /></a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div>
          </div>
        </section>

        <section className="section-wrap content-section skills-section" id="skills">
          <div className="section-heading"><p className="eyebrow">02 / TOOLKIT</p><h2>Tools of the<br /><em>trade.</em></h2></div>
          <div className="skills-content">
            <p className="section-note">Technologies I use to build, transform, orchestrate, and operate data platforms.</p>
            <div className="skill-grid">{skills.map((skill, i) => <div className="skill-item" key={skill}><span>0{i + 1}</span>{skill}<b>↗</b></div>)}</div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap content-section">
            <div className="section-heading"><p className="eyebrow">03 / SELECTED WORK</p><h2>Problems worth<br /><em>solving.</em></h2></div>
            <div className="project-list">{projects.map(project => (
              <article className="project" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-main"><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
                <span className="project-arrow">↗</span>
              </article>
            ))}</div>
          </div>
        </section>

        <section className="section-wrap content-section" id="certifications">
          <div className="section-heading"><p className="eyebrow">04 / CREDENTIALS</p><h2>Learning. Building.<br /><em>Getting better.</em></h2><p className="section-note">Selected certifications and technical learning relevant to my data engineering journey.</p></div>
          <div className="credentials-content">
            <div className="featured-label">DATABRICKS CERTIFICATIONS <span>01 — 03</span></div>
            {certifications.filter(c => c.featured).map((c, i) => <article className="credential featured-credential" key={c.name}><span className="credential-index">0{i + 1}</span><div><h3>{c.name}</h3><p>{c.issuer}</p></div><time>{c.date}</time></article>)}
            <div className="featured-label secondary-label">ADDITIONAL TECHNICAL LEARNING <span>04 — 07</span></div>
            {certifications.filter(c => !c.featured).map(c => <article className="credential" key={c.name}><span className="credential-dot"></span><div><h3>{c.name}</h3><p>{c.issuer}</p></div><time>{c.date}</time></article>)}
            <div className="awards-block"><div className="featured-label">AWARDS & RECOGNITION</div><div className="award-grid">{awards.map(a => <article className="award-card" key={a.name}><span>✳</span><h3>{a.name}</h3><p>{a.issuer} · {a.date}</p></article>)}</div></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow">05 / GET IN TOUCH</p>
            <h2>Have a data challenge?<br /><em>Let's talk.</em></h2>
            <p>I'm always open to discussing data engineering, cloud platforms, automation, and interesting opportunities.</p>
            <div className="contact-actions"><a className="button button-primary" href="mailto:ADD_YOUR_EMAIL_HERE">Email me <Arrow /></a><a className="button button-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow /></a></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home">VM<span>.</span></a><span>© {new Date().getFullYear()} Vrushabh Mohane</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
