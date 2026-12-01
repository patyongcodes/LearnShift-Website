import { Link } from 'react-router-dom';

import { links } from '../../config/links';
import { useT } from '../../i18n/useT';
import { Paty } from '../Paty/Paty';
import './Footer.css';

/** Formal footer: brand, four link columns, and a legal row. */
export function Footer() {
  const { t } = useT();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__brandrow">
              <Paty size={50} pose="still" />
              <span className="footer__word">LearnShift</span>
            </div>
            <p className="t-subhead muted footer__tag">{t.footer.tagline}</p>
          </div>

          <nav className="footer__cols" aria-label="Footer">
            <div>
              <h2 className="t-overline footer__h">{t.footer.product}</h2>
              <ul role="list">
                <li><Link to="/students">{t.nav.students}</Link></li>
                <li><Link to="/parents">{t.nav.parents}</Link></li>
                <li><Link to="/teachers">{t.nav.teachers}</Link></li>
                <li><Link to="/how-it-works">{t.nav.how}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="t-overline footer__h">{t.footer.company}</h2>
              <ul role="list">
                <li><Link to="/why-learnshift">{t.nav.why}</Link></li>
                <li>
                  {/* TODO: real contact inbox (src/config/links.ts) */}
                  <a href={`mailto:${links.contactEmail}`}>{t.footer.contact}</a>
                </li>
                <li><Link to="/faq">{t.nav.faq}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="t-overline footer__h">{t.footer.trust}</h2>
              <ul role="list">
                <li><Link to="/privacy">{t.nav.privacy}</Link></li>
                <li><Link to="/privacy-policy">{t.footer.privacyPolicy}</Link></li>
                <li><Link to="/terms">{t.footer.terms}</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="t-overline footer__h">{t.footer.getIt}</h2>
              <ul role="list">
                <li><Link to="/download">{t.nav.download}</Link></li>
                <li>
                  <a href={links.teacherWebApp} target="_blank" rel="noopener noreferrer">
                    {t.common.teacherWebApp}
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__bottom t-caption">
          <span>
            © {year} LearnShift. {t.footer.rights}
          </span>
          <span className="footer__legal">
            <Link to="/privacy-policy">{t.footer.privacyPolicy}</Link>
            <Link to="/terms">{t.footer.terms}</Link>
          </span>
          <span>{t.footer.builtFor}</span>
        </div>
      </div>
    </footer>
  );
}
