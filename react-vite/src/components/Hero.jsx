import { profile, projects } from '../data/portfolio.js';
import { ArrowDown, ArrowUpRight } from './Icons.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="reveal is-visible">
            <div className="hero-meta-bar mono">
              <span>{profile.indexLabel}</span>
              <span aria-hidden="true">/</span>
              <span>{profile.role}</span>
            </div>

            <h1 className="hero-title">
              {profile.headlineStart} <em>{profile.headlineEmphasis}</em> {profile.headlineEnd}
            </h1>

            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                <span>View film credits</span>
                <ArrowDown size={15} />
              </a>
              <a href={profile.resumeUrl} className="btn btn-secondary">
                <span>{profile.resumeLabel}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <aside className="hero-card reveal is-visible" aria-label="Profile overview">
            <div className="hero-plate" aria-hidden="true">
              <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="300" fill="#ECE8DE" />
                <g stroke="#171614" strokeOpacity="0.08" strokeWidth="1">
                  <line x1="133" y1="0" x2="133" y2="300" />
                  <line x1="267" y1="0" x2="267" y2="300" />
                  <line x1="0" y1="100" x2="400" y2="100" />
                  <line x1="0" y1="200" x2="400" y2="200" />
                </g>

                <g stroke="#171614" strokeOpacity="0.45" strokeWidth="1.5">
                  <path d="M36 68 V44 H60" />
                  <path d="M340 44 H364 V68" />
                  <path d="M364 232 V256 H340" />
                  <path d="M60 256 H36 V232" />
                </g>

                <circle cx="200" cy="144" r="68" stroke="#171614" strokeOpacity="0.22" strokeWidth="1" />
                <circle cx="200" cy="144" r="44" fill="#171614" />
                <circle cx="200" cy="144" r="24" fill="#F6F4EF" />
                <circle cx="200" cy="144" r="8" fill="#8F472D" />

                <rect x="78" y="232" width="76" height="6" rx="2" fill="#171614" fillOpacity="0.72" />
                <rect x="160" y="232" width="54" height="6" rx="2" fill="#8F472D" />
                <rect x="220" y="232" width="102" height="6" rx="2" fill="#2B6248" fillOpacity="0.75" />
                <line x1="184" y1="226" x2="184" y2="244" stroke="#8F472D" strokeWidth="1.5" />

                <circle cx="54" cy="60" r="3.5" fill="#8F472D" />
                <text
                  x="64"
                  y="64"
                  fill="#5D5950"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  letterSpacing="1.2"
                >
                  REEL 2020 — 2026
                </text>
                <text
                  x="50"
                  y="278"
                  fill="#5D5950"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  letterSpacing="1.2"
                >
                  EDIT · FRAME · STORY
                </text>
              </svg>
            </div>

            <div className="hero-facts">
              {profile.facts.map((fact) => (
                <div className="hero-fact" key={fact.label}>
                  <span className="hero-fact-label">{fact.label}</span>
                  <span className="hero-fact-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="hero-scroll-row mono">
          <span>Scroll to explore film credits &amp; toolkit</span>
          <span>01 — {String(projects.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  );
}
