import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const GITHUB = 'https://github.com/vrushabhmohane'
const LINKEDIN = 'https://www.linkedin.com/in/vrushabh-mohane-bb14141a0/'

const skills = [
  'Databricks', 'Apache Spark', 'PySpark', 'Snowflake', 'SQL', 'Python',
  'Delta Lake', 'ETL / ELT', 'Apache Airflow', 'AWS', 'Azure',
  'Data Migration', 'Data Quality', 'Git', 'Linux', 'Jira & Slack Automation'
]

const experience = [
  {
    period: 'CURRENT',
    company: 'INFOCEPTS',
    role: 'Senior Data Engineer / Technical Consultant',
    description: 'Working across data engineering initiatives with Databricks and Snowflake, including notebook development, transformations, data validation, SQL enhancements, and release coordination.'
  },
  {
    period: 'EARLIER RESPONSIBILITIES',
    company: 'INFOCEPTS',
    role: 'Data Engineering & Technical Operations',
    description: 'Experience spanning ETL development, data quality, 24×7 workflow monitoring, migration support, production issue resolution, and operational automation across enterprise data environments.'
  }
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
  { name: 'The Dream Team', issuer: 'Infocepts', date: 'Apr 2024' },
  { name: 'National-level Karate Gold Medalist', issuer: 'WSKO', date: 'Karate recognition' }
]

const recommendations = [
  {
    quote: 'Vrushabh developed an automation script that really made a difference — it cut down the manual effort and sped up the entire migration process.',
    name: 'Saurabh Verma',
    role: 'Engineering Lead · Qualitics',
    date: 'January 30, 2026',
    note: 'Technical skills, positive attitude and problem-solving.'
  },
  {
    quote: 'He quickly made a significant impact on our team... His ability to deliver results consistently made him an invaluable asset.',
    name: 'Kenyon Porter',
    role: 'Senior Development Manager · Qualitics',
    date: 'January 28, 2026',
    note: 'Adaptability, dependability and proactive execution.'
  },
  {
    quote: 'One of the biggest successes he had was in creating an automation code that reduced our migration time by 85%.',
    name: 'Pavithra Balakrishnan',
    role: 'Director, Technical Consulting · Professional Services',
    date: 'December 28, 2025',
    note: 'Technical expertise, diligence, testing and migration ownership.'
  }
]

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

function SectionHeading({ number, label, title, subtitle }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{number} / {label}</p>
      <h2>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home">VM<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#work">Projects</a>
          <a href="#recognition">Recognition</a>
          <a href="#recommendations">Recommendations</a>
          <a className="nav-contact" href="#contact">Contact <Arrow /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="pulse" /> DATA ENGINEER · TECHNICAL CONSULTANT</p>
            <h1>Building reliable<br /><em>data platforms</em><br />and intelligent automation.</h1>
            <p className="hero-intro">I'm Vrushabh Mohane — a data engineering professional working across Databricks, Snowflake, cloud platforms, and automation. I turn complex data workflows into dependable, scalable solutions.</p>
            <div className="hero-tags"><span>Databricks</span><span>Snowflake</span><span>PySpark</span><span>Python</span><span>SQL</span></div>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <Arrow /></a>
              <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
              <a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            </div>
          </div>
          <aside className="hero-card">
            <p className="eyebrow">HOW I APPROACH ENGINEERING</p>
            <p>Understand the data.<br />Build with intent.<br /><em>Deliver with reliability.</em></p>
            <div className="hero-card-foot">DATA · SYSTEMS · AUTOMATION</div>
          </aside>
          <div className="hero-foot"><span>NAGPUR, INDIA</span><span>DATA ENGINEERING · CLOUD · AI</span></div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span className="strip-label">MY FOCUS</span><p>Reliable pipelines. Thoughtful engineering. <strong>Useful data.</strong></p></div>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading number="01" label="ABOUT" title={<>Engineering with a<br /><em>practical mindset.</em></>} subtitle="A little about the person behind the pipelines." />
          <div className="about-content">
            <p className="large-copy">I work at the intersection of data engineering, analytics and automation — helping turn raw information into reliable, useful data products.</p>
            <div>
              <p>My experience spans ETL development, production monitoring, data quality, migration and modern lakehouse and warehouse platforms. I've worked with teams to build dependable workflows, troubleshoot pipeline issues and automate repetitive engineering tasks.</p>
              <p>I'm especially interested in scalable Spark workloads, strong data foundations and practical applications of AI in data operations.</p>
              <div className="about-links"><a href={GITHUB} target="_blank" rel="noreferrer">Explore GitHub <Arrow /></a><a href={LINKEDIN} target="_blank" rel="noreferrer">Professional profile <Arrow /></a></div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="experience">
          <SectionHeading number="02" label="EXPERIENCE" title={<>Where I've<br /><em>added value.</em></>} subtitle="A career shaped by engineering, operations and continuous improvement." />
          <div className="experience-list">
            {experience.map((item, i) => <article className="experience-item" key={item.role}>
              <span className="item-number">0{i + 1}</span>
              <div><p className="eyebrow">{item.company} <span className="muted-label">{item.period}</span></p><h3>{item.role}</h3><p>{item.description}</p></div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap content-section skills-section" id="skills">
          <SectionHeading number="03" label="TOOLKIT" title={<>Tools of the<br /><em>trade.</em></>} />
          <div className="skills-content"><p className="section-note">Technologies I use to build, transform, orchestrate, and operate data platforms.</p>
            <div className="skill-grid">{skills.map((skill, i) => <div className="skill-item" key={skill}><span>{String(i + 1).padStart(2, '0')}</span>{skill}<b>↗</b></div>)}</div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap content-section">
            <SectionHeading number="04" label="SELECTED WORK" title={<>Problems worth<br /><em>solving.</em></>} />
            <div className="project-list">{projects.map(project => <article className="project" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-main"><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <span className="project-arrow">↗</span>
            </article>)}</div>
          </div>
        </section>

        <section className="section-wrap content-section" id="recognition">
          <SectionHeading number="05" label="RECOGNITION & CERTIFICATIONS" title={<>Learning that<br /><em>keeps compounding.</em></>} subtitle="Credentials, team recognition and achievements along the way." />
          <div className="recognition-layout">
            <div className="credentials-content">
              <div className="eyebrow list-label">DATABRICKS CERTIFICATIONS</div>
              {certifications.filter(c => c.featured).map((c, i) => <article className="credential" key={c.name}><span className="credential-index">0{i + 1}</span><div><h3>{c.name}</h3><p>{c.issuer}</p></div><time>{c.date}</time></article>)}
              <div className="eyebrow list-label extra-label">ADDITIONAL TECHNICAL LEARNING</div>
              {certifications.filter(c => !c.featured).map((c, i) => <article className="credential compact-credential" key={c.name}><span className="credential-dot"></span><div><h3>{c.name}</h3><p>{c.issuer}</p></div><time>{c.date}</time></article>)}
            </div>
            <div className="awards-block"><div className="eyebrow list-label">AWARDS & ACHIEVEMENTS</div><div className="award-grid">{awards.map(a => <article className="award-card" key={a.name}><span>✳</span><h3>{a.name}</h3><p>{a.issuer} · {a.date}</p></article>)}</div></div>
          </div>
        </section>

        <section className="section-wrap content-section recommendations-section" id="recommendations">
          <SectionHeading number="06" label="RECOMMENDATIONS" title={<>What colleagues<br /><em>say about working with me.</em></>} subtitle="A few words from people I've had the opportunity to work with." />
          <div className="recommendation-grid">{recommendations.map(r => <article className="recommendation-card" key={r.name}>
            <span className="quote-mark">“</span><blockquote>{r.quote}</blockquote><div className="recommendation-person"><strong>{r.name}</strong><span>{r.role}</span><time>{r.date}</time></div><p className="recommendation-note">Recognized for: {r.note}</p>
          </article>)}</div>
          <a className="text-link recommendation-link" href={`${LINKEDIN}/details/recommendations/`} target="_blank" rel="noreferrer">Read recommendations on LinkedIn <Arrow /></a>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow">07 / GET IN TOUCH</p>
            <h2>Have a data challenge<br />in mind? <em>Let's talk.</em></h2>
            <p>I'm always happy to connect with people building thoughtful data products, solving engineering challenges or exploring new ideas.</p>
            <div className="contact-actions"><a className="button button-primary" href={LINKEDIN} target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow /></a><a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">GitHub <Arrow /></a></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home">VM<span>.</span></a><span>© {new Date().getFullYear()} Vrushabh Mohane</span><span>Built with curiosity and clean code.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)