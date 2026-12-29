import { capabilities, profile } from '../data/portfolio.js';

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker mono">02 / About &amp; Toolkit</span>
            <h2 className="section-title">
              Skills &amp; <em>craft</em>
            </h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="reveal">
            <blockquote className="about-quote">
              “{profile.about.pullQuoteStart}{' '}
              <em>{profile.about.pullQuoteEmphasis}</em>{' '}
              {profile.about.pullQuoteEnd}”
            </blockquote>

            <div className="about-copy">
              {profile.about.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </div>

          <div className="capabilities-list reveal" aria-label="Skills and tools">
            {capabilities.map((item) => (
              <div className="capability-row" key={item.name}>
                <div>
                  <div className="capability-name">{item.name}</div>
                  {item.level && <div className="capability-level mono">{item.level}</div>}
                </div>
                <div>
                  <p className="capability-detail">{item.description}</p>
                  <div className="tag-row">
                    {item.skills.map((skill) => (
                      <span className="tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
