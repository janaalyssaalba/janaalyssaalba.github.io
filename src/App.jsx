const testingSkills = ["Manual Testing","Functional Testing","Regression Testing","Test Cases","Test Scenarios","Bug / Defect Reporting","Defect Retesting","Test Documentation","UAT"];
const techGroups = [
  { label:"Programming & Web", items:["PHP","JavaScript","HTML","CSS","SQL"] },
  { label:"Database", items:["MySQL","phpMyAdmin","MySQL Workbench"] },
  { label:"Development Tools", items:["Visual Studio Code","Laragon","Git","Bitbucket","Sourcetree"] },
  { label:"Team & QA Tools", items:["OpenProject","Jitsi","Mattermost"] },
  { label:"Documentation & Design", items:["Microsoft Word","Microsoft PowerPoint","DFD","ERD","Requirements Documentation","Technical Documentation"] },
];
const lexmeetTasks = [
  "Assisted in manual testing of software features and system functionalities.",
  "Created and executed test cases based on requirements and expected results.",
  "Performed functional and regression testing to identify defects and unexpected behavior.",
  "Documented and reported software issues and communicated testing findings to team members.",
  "Retested reported defects after fixes to verify successful resolution.",
  "Validated user workflows, system inputs, outputs, and application behavior.",
  "Assisted in maintaining QA documentation and testing records.",
  "Collaborated with developers and team members during testing and issue resolution.",
];
const projects = [
  {
    number:"01",
    title:"Project GRID",
    subtitle:"Geolocation-Enabled Incident Report Database and Situation Monitoring Dashboard",
    role:"QA Tester / Lead Documentator",
    meta:"Academic Thesis Project · Best in Computer Project Awardee",
    bullets:[
      "Performed manual, functional, and regression testing of system modules and user workflows.",
      "Created and executed test cases and documented defects, testing results, and corrective actions.",
      "Validated system inputs, outputs, database records, and generated reports.",
      "Retested corrected issues and verified system functionality against project requirements.",
      "Led technical and thesis documentation, system documentation, and defense materials.",
    ],
  },
  {
    number:"02",
    title:"Gumaca Local Hub",
    subtitle:"Digital Marketplace for Local Businesses",
    role:"Solo Developer / System Designer / Documentation",
    meta:"Academic Thesis Project",
    bullets:[
      "Independently planned and designed the system based on identified requirements.",
      "Prepared system workflows, functional specifications, and technical documentation.",
      "Designed system components and database structures based on project requirements.",
      "Created system diagrams to communicate functionality and architecture.",
    ],
  },
];

function SectionTitle({number,title,eyebrow}){
  return <header className="section-title"><span>{number}</span><div><p>{eyebrow}</p><h2>{title}</h2></div></header>;
}

export default function Home(){
  return <main>
    <nav>
      <a className="logo" href="#top">JA.</a>
      <div className="nav-links">
        <a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a>
      </div>
      <a className="nav-contact" href="mailto:janaalyssaalba@gmail.com">Contact me</a>
    </nav>

    <section id="top" className="hero">
      <div className="hero-overlay"/>
      <div className="shell hero-content">
        <p className="eyebrow">Software quality assurance · Philippines</p>
        <h1>Jana Alyssa<br/><em>L. Alba</em></h1>
        <h2>QA Tester <span>/</span> Manual Testing</h2>
        <p className="intro">I help build reliable, user-focused software through structured testing, careful defect identification, and clear documentation.</p>
        <div className="hero-actions">
          <a className="primary" href="#experience">View experience</a>
          <a href="mailto:janaalyssaalba@gmail.com">Email me</a>
        </div>
      </div>
      <div className="hero-contact">
        <span>Philippines</span>
        <a href="mailto:janaalyssaalba@gmail.com">janaalyssaalba@gmail.com</a>
        <a href="https://linkedin.com/in/jana-alyssa-alba-248baa250" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </section>

    <section id="about" className="section about-section">
      <div className="shell">
        <SectionTitle number="01" title="Professional Summary" eyebrow="Who I am"/>
        <div className="summary-grid">
          <p className="summary-lead">Detail-oriented QA professional focused on making software dependable, intuitive, and ready for real users.</p>
          <div>
            <p>Bachelor of Science in Computer Science graduate with hands-on experience as a Software Quality Assurance Intern at Lexmeet Inc.</p>
            <p>Experienced in manual testing, test case execution, functional testing, defect identification, regression testing, and test documentation. I gained additional QA, system design, and technical documentation experience through academic thesis projects.</p>
          </div>
        </div>
        <div className="strengths">
          {[
            ["⌕","Manual Testing","Careful validation of features, workflows, inputs, outputs, and expected behavior."],
            ["✓","Quality Assurance","Structured functional and regression testing with reliable defect retesting."],
            ["≡","Documentation","Clear test cases, defect reports, technical documents, diagrams, and records."],
          ].map(([icon,title,text])=><article key={title}><i>{icon}</i><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>

    <section className="stats">
      <div className="shell">
        <div><strong>2026</strong><span>BS Computer Science</span></div>
        <div><strong>6 mos.</strong><span>QA Internship</span></div>
        <div><strong>2</strong><span>Academic Systems</span></div>
        <div><strong>1</strong><span>Best Project Award</span></div>
      </div>
    </section>

    <section id="experience" className="section dark-alt">
      <div className="shell">
        <SectionTitle number="02" title="Work Experience" eyebrow="Hands-on quality assurance"/>
        <article className="experience">
          <aside><span>January 2026</span><i>—</i><span>June 2026</span></aside>
          <div className="experience-main">
            <div className="role-head">
              <div><p>Lexmeet Inc.</p><h3>Software Quality Assurance Intern</h3></div>
              <span>QA / Manual Testing</span>
            </div>
            <ul>{lexmeetTasks.map(task=><li key={task}>{task}</li>)}</ul>
          </div>
        </article>
      </div>
    </section>

    <section id="projects" className="section projects-section">
      <div className="shell">
        <SectionTitle number="03" title="Academic Projects" eyebrow="Testing, systems & documentation"/>
        <div className="project-list">
          {projects.map(project=><article className="project" key={project.title}>
            <div className="project-number">{project.number}</div>
            <div className="project-info">
              <p>{project.meta}</p><h3>{project.title}</h3><h4>{project.subtitle}</h4>
              <span>{project.role}</span>
            </div>
            <ul>{project.bullets.map(b=><li key={b}>{b}</li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>

    <section className="award">
      <div className="award-overlay"/>
      <div className="shell">
        <span>Academic recognition</span>
        <h2>Best in Computer<br/>Project Awardee</h2>
        <p>Project GRID · QA Tester & Lead Documentator</p>
      </div>
    </section>

    <section id="education" className="section dark-alt">
      <div className="shell">
        <SectionTitle number="04" title="Education" eyebrow="Academic foundation"/>
        <div className="education-card">
          <div><span>Graduate 2026</span><strong>BSCS</strong></div>
          <div><p>Quezonian Educational College, Inc.</p><h3>Bachelor of Science in Computer Science</h3><span>Atimonan, Quezon</span></div>
        </div>
      </div>
    </section>

    <section id="skills" className="section skills-section">
      <div className="shell">
        <SectionTitle number="05" title="Technical Skills" eyebrow="My working toolkit"/>
        <div className="qa-skills">
          <h3>QA & Testing</h3>
          <div>{testingSkills.map(skill=><span key={skill}>{skill}</span>)}</div>
        </div>
        <div className="skill-groups">
          {techGroups.map(group=><article key={group.label}><h3>{group.label}</h3><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></article>)}
        </div>
      </div>
    </section>

    <section className="contact-band">
      <div className="shell">
        <div><p>Open to QA opportunities</p><h2>Let&apos;s build software<br/>people can trust.</h2></div>
        <div>
          <a href="mailto:janaalyssaalba@gmail.com">janaalyssaalba@gmail.com <span>↗</span></a>
          <a href="https://linkedin.com/in/jana-alyssa-alba-248baa250" target="_blank" rel="noreferrer">Connect on LinkedIn <span>↗</span></a>
        </div>
      </div>
    </section>

    <footer>
      <div className="shell footer-main">
        <a className="logo" href="#top">JA.</a>
        <p>Software Quality Assurance<br/>QA Tester · Manual Testing</p>
        <div><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a></div>
      </div>
      <div className="shell footer-bottom"><span>© 2026 Jana Alyssa L. Alba</span><span>Philippines</span><a href="#top">Back to top ↑</a></div>
    </footer>
  </main>
}
