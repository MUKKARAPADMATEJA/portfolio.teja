import { profile } from '../data/portfolio.js';
import { ArrowUp } from './Icons.jsx';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {year} {profile.name}
        </span>

        <div className="footer-links">
          {profile.socials
            .filter((social) => social.url)
            .slice(0, 3)
            .map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
        </div>

        <a href="#top" className="back-top">
          <span>Back to top</span>
          <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}
