/** Download page copy. Filipino lines need a native speaker's pass (// REVIEW). */
const en = {
  meta: 'Download · LearnShift',
  hero: {
    overline: 'Download',
    title: 'Get LearnShift.',
    summary: 'Install the Android app for students and guardians, or open the teacher web app in a laptop browser.',
  },
  options: {
    overline: 'Choose your version',
    title: 'One app for families, one web app for teachers.',
    summary: 'Students and guardians use the same app and choose their role when they sign up.',
    android: {
      title: 'Android app',
      body: 'Full experience for students and guardians: live per-app stats, scroll overlays, Attention Mirror, and classroom LAN sync.',
      cta: 'Download the APK',
      pending: 'The download link will be published here soon.',
      qr: 'QR code for the Android download',
    },
    ios: {
      title: 'iPhone',
      body: 'Coming soon (partial support). Screen Time thresholds, bedtime and shields await Apple’s Family Controls approval; live per-app stats and scroll overlays are Android-only.',
      cta: 'Coming soon',
    },
    teacher: {
      title: 'Teacher app',
      body: 'Runs in any browser on laptop, tablet, or phone—or install it as a desktop app (PWA / Microsoft Store) with offline cache and Shared Laptop Mode.',
      cta: 'Open the teacher app',
      qr: 'QR code for the teacher app',
    },
    qrPending: 'Link coming soon',
  },
  setup: {
    overline: 'Setup',
    title: 'Ready in three steps.',
    summary: 'Each step explains what it needs before it asks.',
    items: [
      { title: 'Install and choose your role', body: 'Open LearnShift and pick Student or Guardian.' },
      { title: 'Allow usage access', body: 'On Android, switch LearnShift on in Usage Access so it can count minutes. It never sees what is on the screen.' },
      { title: 'Link with a code', body: 'Students share a 6-digit code with a guardian, or join a class with the teacher’s code.' },
    ],
  },
};

export type DownloadCopy = typeof en;

const fil: DownloadCopy = {
  meta: 'I-download · LearnShift',
  hero: {
    overline: 'I-download',
    // REVIEW
    title: 'Kunin ang LearnShift.',
    // REVIEW
    summary: 'I-install ang Android app para sa estudyante at magulang, o buksan ang web app ng guro sa browser ng laptop.',
  },
  options: {
    overline: 'Piliin ang bersyon',
    // REVIEW
    title: 'Isang app para sa pamilya, isang web app para sa guro.',
    // REVIEW
    summary: 'Iisang app ang gamit ng estudyante at magulang, at pinipili nila ang papel nila pag-sign up.',
    android: {
      title: 'Android app',
      // REVIEW
      body: 'Buong karanasan para sa estudyante at magulang: live per-app stats, scroll overlay, Attention Mirror, at classroom LAN sync.',
      cta: 'I-download ang APK',
      // REVIEW
      pending: 'Ilalagay dito ang download link sa lalong madaling panahon.',
      qr: 'QR code para sa Android download',
    },
    ios: {
      title: 'iPhone',
      // REVIEW
      body: 'Malapit na (bahagyang suporta). Hinihintay pa ang pag-apruba ng Apple sa Screen Time; pang-Android lang ang live per-app stats at scroll overlay.',
      cta: 'Malapit na',
    },
    teacher: {
      // REVIEW
      title: 'App ng guro',
      // REVIEW
      body: 'Gumagana sa browser sa laptop, tablet, o phone—o i-install bilang desktop app (PWA / Microsoft Store) na may offline cache at Shared Laptop Mode.',
      // REVIEW
      cta: 'Buksan ang app ng guro',
      qr: 'QR code para sa app ng guro',
    },
    qrPending: 'Malapit na ang link',
  },
  setup: {
    overline: 'Setup',
    // REVIEW
    title: 'Handa sa tatlong hakbang.',
    // REVIEW
    summary: 'Ipinapaliwanag ng bawat hakbang ang kailangan nito bago ito humingi.',
    items: [
      // REVIEW: all three
      { title: 'I-install at piliin ang papel mo', body: 'Buksan ang LearnShift at piliin ang Student o Guardian.' },
      { title: 'Payagan ang usage access', body: 'Sa Android, i-on ang LearnShift sa Usage Access para mabilang nito ang minuto. Hindi nito nakikita ang laman ng screen.' },
      { title: 'Mag-link gamit ang code', body: 'Ibinabahagi ng estudyante ang 6-digit na code sa magulang, o sumasali sa klase gamit ang code ng guro.' },
    ],
  },
};

export default { en, fil };
