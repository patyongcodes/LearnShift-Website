import { useEffect } from 'react';

import { useT } from '../i18n/useT';
import { Bilingual } from './home/Bilingual';
import { DoomscrollDemo } from './home/DoomscrollDemo';
import { FinalCta } from './home/FinalCta';
import { Hero } from './home/Hero';
import { IslaTeaser } from './home/IslaTeaser';
import { PrivacyStrip } from './home/PrivacyStrip';
import { Roles } from './home/Roles';
import { Steps } from './home/Steps';
import './home/Home.css';

export default function Home() {
  const { t } = useT();
  useEffect(() => {
    document.title = `LearnShift: ${t.home.hero.headline.replace(/\.$/, '')}`;
  }, [t]);
  return (
    <>
      <Hero />
      <Steps />
      <DoomscrollDemo />
      <Roles />
      <IslaTeaser />
      <PrivacyStrip />
      <Bilingual />
      <FinalCta />
    </>
  );
}
