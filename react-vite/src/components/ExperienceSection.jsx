import { education, experience } from '../data/portfolio.js';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker mono">03 / Journey</span>
            <h2 className="section-title">
              Credits &amp; <em>education</em>
            </h2>
          </div>
        </div>

        <div className="timeline reveal">
          {experience.map((item) => (
            <article className="timeline-row" key={`${item.period}-${item.organization}`}>
              <div className="timeline-period mono">
                <div>{item.period}</div>
                <div style={{ marginTop: '0.35rem' }}>{item.location}</div>
              </div>

              <div>
                <div className="timeline-role-line">
                  <h3 className="timeline-role">{item.role}</h3>
                  <span className="timeline-org">{item.organization}</span>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                <ul className="timeline-bullets">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="edu-strip reveal">
          <div className="mono faint" style={{ paddingTop: '0.35rem' }}>
            Education
          </div>
          <div className="edu-grid">
            {education.map((edu) => (
              <div className="edu-card" key={edu.title}>
                <div className="mono faint" style={{ marginBottom: '0.4rem' }}>
                  {edu.period}
                </div>
                <h3 className="edu-title">{edu.title}</h3>
                <p className="edu-sub">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
