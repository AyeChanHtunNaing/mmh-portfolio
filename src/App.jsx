import React from 'react';

const summary =
  'Backend-focused software engineer with 4+ years of experience building APIs, business systems, and scalable applications across e-commerce, insurance, social platforms, and internal operations.';

const highlights = [
  { label: 'Experience', value: '4+ years' },
  { label: 'Current Role', value: 'Software Engineer' },
  { label: 'Primary Focus', value: 'Backend Development' },
];

const experience = [
  {
    years: '2024 - Present',
    role: 'Software Engineer',
    company: 'PI EIS Insurance Technology Inc. | Singapore',
    points: [
      'Implemented Python Lambda functions in AWS for serverless applications.',
      'Used SQS-triggered batch processing to migrate large datasets from S3 to DynamoDB.',
      'Contributed to Vue.js, TypeScript, and Java Spring application development.',
    ],
  },
  {
    years: '2023 - Sep 2024',
    role: 'Software Development Team Leader',
    company: 'Binary Lab Company | Myanmar / Thailand',
    points: [
      'Led development of a decentralized social networking platform and news aggregation application.',
      'Managed developers and helped maintain scalable, efficient systems.',
      'Focused on product delivery, architecture, performance, and user experience.',
    ],
  },
  {
    years: '2022 - Present',
    role: 'Software Volunteer / Software Donor',
    company: 'Theinngu 32 Dhamma Center | Myanmar',
    points: [
      'Built and maintain a class management system and mobile enrollment app with Ruby on Rails.',
      'Implemented import, validation, policy, and migration workflows for PostgreSQL-backed data.',
      'Currently working on international registration and reporting features.',
    ],
  },
  {
    years: '2022 - 2023',
    role: 'Java Developer',
    company: 'Blue Stone Solution | Myanmar',
    points: [
      'Developed insurance applications with J2EE Spring MVC.',
      'Worked across health, motor, travel, and property insurance systems.',
      'Supported performance, security, and reliability goals.',
    ],
  },
  {
    years: '2021 - 2022',
    role: 'Junior Web Engineer',
    company: 'Rebbiz Company | Myanmar',
    points: [
      'Built backend features for the CarDB platform using Ruby on Rails.',
      'Worked on authentication, authorization, Algolia search, Sidekiq, and mail services.',
      'Contributed to testing and quality assurance.',
    ],
  },
  {
    years: '2020 - 2021',
    role: 'Junior Backend Developer',
    company: 'Dr.99 Company | Myanmar',
    points: [
      'Built JavaEE Spring APIs with Swagger for an e-commerce platform.',
      'Developed shopping features, payment integrations, and admin dashboard functionality.',
    ],
  },
];

const skills = {
  Languages: ['Java', 'Python', 'Ruby', 'PHP', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#'],
  Frameworks: ['Spring Boot', 'J2EE', 'Ruby on Rails', 'Microservices', 'Vue.js', 'AWS Lambda'],
  Databases: ['PostgreSQL', 'MySQL', 'Redis', 'DynamoDB', 'MongoDB', 'OracleDB'],
  Tools: ['Git', 'GitHub', 'GitLab', 'REST APIs', 'Authentication / Authorization', 'Testing', 'Search'],
};

const awards = [
  'ICPC Programming Contest 2020: Second Prize',
  'ICPC Programming Contest 2019: First Solved and Winner Prize',
  'ICPC Programming Contest 2018: First Solved and Winner Prize',
  'ICPC Programming Contest 2017: First Solved and Winner Prize',
  'ICPC Programming Contest 2016: First Solved and Second Prize',
  'Myanmar Collegiate Programming Contest 2019: Solved 4 problems',
  'ACM-ICPC Asia-Yangon Regional 2018: Solved 3 problems',
  'Web Application Winner Prize, University Product Show 2020',
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-main">
          <p className="role">Min Maung Hein</p>
          <h1>Software Engineer</h1>
          <p className="summary">{summary}</p>

          <div className="actions">
            <a className="button primary" href="mailto:minmaunghein1999@gmail.com">
              Contact
            </a>
            <a className="button secondary" href="/resume.pdf" target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
        </div>

        <aside className="contact-panel">
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:minmaunghein1999@gmail.com">minmaunghein1999@gmail.com</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+66942588570">+66 942588570</a>
              </dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>Bachelor of Computer Science</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>Burmese, English, Japanese (N5)</dd>
            </div>
          </dl>
        </aside>
      </header>

      <main>
        <section className="highlights">
          {highlights.map((item) => (
            <article key={item.label} className="highlight-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </article>
          ))}
        </section>

        <Section id="about" title="About">
          <p>
            I build dependable backend systems and work comfortably across APIs, databases, cloud services, and
            application architecture. My background includes hands-on engineering, team leadership, and delivery across
            multiple product domains.
          </p>
        </Section>

        <Section id="experience" title="Experience">
          <div className="experience-list">
            {experience.map((item) => (
              <article key={`${item.years}-${item.role}`} className="experience-item">
                <div className="experience-head">
                  <p className="years">{item.years}</p>
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                </div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <article key={group} className="skill-group">
                <h3>{group}</h3>
                <p>{items.join(' • ')}</p>
              </article>
            ))}
          </div>
        </Section>

        <section className="two-column">
          <Section id="education" title="Education">
            <div className="simple-block">
              <h3>University of Computer Studies, Dawei</h3>
              <p>Bachelor of Computer Science</p>
            </div>
          </Section>

          <Section id="awards" title="Awards">
            <ul className="award-list">
              {awards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </Section>
        </section>
      </main>
    </div>
  );
}
