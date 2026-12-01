import { useEffect } from 'react';

import { Button } from '../components/Button/Button';
import { Paty } from '../components/Paty/Paty';
import { useT } from '../i18n/useT';
import './NotFound.css';

export default function NotFound() {
  const { t, lang } = useT();
  useEffect(() => {
    document.title = lang === 'fil' ? 'Hindi makita ang page · LearnShift' : 'Page not found · LearnShift';
  }, [lang]);
  return (
    <section className="nf container" aria-labelledby="nf-title">
      <Paty size={150} pose="wave" label={t.common.paty} />
      <p className="t-display nf__code">404</p>
      <h1 id="nf-title" className="t-title">
        {lang === 'fil' ? 'Naligaw tayo nang kaunti.' : 'This page drifted off.'}
      </h1>
      <p className="t-lead nf__body">
        {/* REVIEW */}
        {lang === 'fil'
          ? 'Walang page sa address na ito. Balik tayo sa home.'
          : 'There is no page at this address. Let’s head back home.'}
      </p>
      <Button to="/" size="lg">
        {lang === 'fil' ? 'Bumalik sa home' : 'Back to home'}
      </Button>
    </section>
  );
}
