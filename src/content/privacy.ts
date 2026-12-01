/** Privacy page copy. Filipino lines need a native speaker's pass (// REVIEW). */
const en = {
  meta: 'Privacy · LearnShift',
  hero: {
    overline: 'Privacy',
    title: 'Collect as little as possible. Show each person only their part.',
    summary: 'LearnShift uploads minutes, not content, and database rules decide who can see each piece of data.',
  },
  nav: ['The wall', 'What we collect', 'Enforcement', 'Consent', 'Your controls'],
  wall: {
    overline: 'The privacy wall',
    title: 'Three roles, three separate views.',
    summary: 'Guardians see habits, teachers see learning, and neither can see the other’s side.',
  },
  collect: {
    overline: 'What we collect',
    title: 'Minutes, not content.',
    summary:
      'Only the data needed for breaks, habits and learning leaves the phone. Standard monitoring never reads the screen; Android’s optional Attention Mirror / Smart Study Guard (off by default) briefly checks one small frame in device memory to detect active study and discards it immediately.',
    seeTitle: 'What we collect',
    neverTitle: 'What we never collect',
    see: [
      'Minutes per app and daily totals (Android)',
      'Nudges, learning breaks and time or account requests',
      'Quiz answers and skill mastery, to support learning',
      'Account details needed to sign in and link roles',
    ],
    never: [
      'Saved screenshots, videos or images',
      'Messages in other apps, or keystrokes',
      'Browsing history',
    ],
  },
  enforce: {
    overline: 'Enforcement',
    title: 'Rules in the database, not just in the interface.',
    summary: 'Access is enforced by row-level security policies on the server, and automated checks verify those policies.',
    head: ['Data', 'Who can see it'],
    rows: [
      ['Screen-time habits, nudges and time/account requests', 'The student and linked guardians'],
      ['Qualitative learning profile (learning style, strong/growing skills)', 'The student and linked guardians (never numeric scores or grades)'],
      ['Quiz answers, mastery scores and tutor answers', 'The student and their teachers'],
      ['Friend list', 'The student and linked guardians'],
      ['Pact chat messages', 'Members of that pact only'],
      ['Teacher drafts and uploaded lesson files', 'The teacher who created them (or students if shared)'],
    ],
    items: [
      { title: 'Row-level security', body: 'Each table has explicit policies. A request without the right relationship returns nothing.' },
      { title: 'Automated policy checks', body: 'An end-to-end test suite signs in as each role and confirms what it can and cannot read.' },
      { title: 'Server-checked actions', body: 'Linking, joining classes and approving requests run through checked server functions.' },
      {
        title: 'Calculated on the phone',
        body: 'The scrolling risk score runs on-device. If a student opts into Android’s Smart Study Guard, one small frame is checked in RAM and discarded without ever leaving the phone.',
      },
    ],
  },
  consent: {
    overline: 'Consent',
    title: 'Designed around the Data Privacy Act of 2012.',
    summary: 'LearnShift follows the principles of RA 10173: transparency, legitimate purpose and proportionality.',
    items: [
      { title: 'Guardian consent, student involvement', body: 'Linking starts with a code the student shares, and the guardian confirms consent under RA 10173.' },
      { title: 'Plain-language setup', body: 'During setup the app explains what it uses: which apps are open and for how long, never what is inside them.' },
      { title: 'Conservative defaults for minors', body: 'Daily caps and bedtime wind-down are on, and social features are closed to strangers.' },
      { title: 'School permission for pilots', body: 'Any in-school pilot requires the school’s permission and its data protection officer’s review.' },
    ],
  },
  controls: {
    overline: 'Your controls',
    title: 'Your data stays in your hands.',
    summary: 'Students can inspect their Scroll Receipt, pause monitoring, download their data, or request account removal.',
    items: [
      { title: 'Download my data & Scroll Receipt', body: 'Students can export their data as JSON, check their Scroll Receipt, or pause monitoring from the app’s privacy screen.' },
      { title: 'Guardian-approved sign-out & deletion', body: 'For a linked student, sign-out and account deletion require the guardian’s confirmation from their phone.' },
      { title: 'Social and chat switches', body: 'Guardians can turn social features or chat off at any time without reading messages.' },
      { title: 'Same view for everyone', body: 'The weekly summary a guardian reads is the one the student can open too.' },
    ],
  },
  cta: {
    title: 'Read the full privacy policy.',
    summary: 'The policy sets out every category of data, how long it is kept and how to contact us.',
    policy: 'Privacy policy',
  },
};

export type PrivacyCopy = typeof en;

const fil: PrivacyCopy = {
  meta: 'Privacy · LearnShift',
  hero: {
    overline: 'Privacy',
    // REVIEW
    title: 'Kunin ang pinakakaunting data. Ipakita sa bawat isa ang bahagi lang nila.',
    // REVIEW
    summary: 'Minuto ang ina-upload ng LearnShift, hindi nilalaman, at mga tuntunin sa database ang nagpapasya kung sino ang makakakita ng bawat data.',
  },
  nav: ['Ang pader', 'Ang kinukuha namin', 'Pagpapatupad', 'Pahintulot', 'Ang kontrol mo'],
  wall: {
    overline: 'Pader ng privacy',
    // REVIEW
    title: 'Tatlong papel, tatlong magkahiwalay na view.',
    // REVIEW
    summary: 'Ugali ang nakikita ng magulang, pag-aaral ang nakikita ng guro, at hindi nila nakikita ang bahagi ng isa’t isa.',
  },
  collect: {
    overline: 'Ang kinukuha namin',
    // REVIEW
    title: 'Minuto, hindi nilalaman.',
    // REVIEW
    summary:
      'Ang data lang na kailangan para sa break, gawi at pag-aaral ang lumalabas sa phone. Hindi binabasa ng karaniwang monitoring ang screen; ang opsyonal na Smart Study Guard sa Android (naka-off bilang default) ay saglit na sumusuri ng isang maliit na frame sa memory ng device para hindi makaabala sa pag-aaral at agad itong binubura.',
    seeTitle: 'Ang kinukuha namin',
    neverTitle: 'Ang hindi namin kailanman kinukuha',
    see: [
      // REVIEW
      'Minuto bawat app at kabuuan kada araw (Android)',
      'Mga nudge, learning break at hiling na oras o account',
      'Mga sagot sa quiz at mastery sa skill, para sa pag-aaral',
      'Detalye ng account na kailangan para mag-sign in at mag-link',
    ],
    never: [
      // REVIEW
      'Naka-save na screenshot, video o larawan',
      'Mga mensahe sa ibang app, o mga tina-type',
      'Browsing history',
    ],
  },
  enforce: {
    overline: 'Pagpapatupad',
    // REVIEW
    title: 'Tuntunin sa database, hindi lang sa screen.',
    // REVIEW
    summary: 'Ipinapatupad ang access gamit ang row-level security sa server, at sinusuri ito ng mga automated check.',
    head: ['Data', 'Sino ang nakakakita'],
    rows: [
      // REVIEW
      ['Gawi sa screen time, nudge at hiling na oras o account', 'Ang estudyante at naka-link na magulang'],
      ['Simpleng learning profile (istilo ng pag-aaral, malakas/lumalagong skill)', 'Ang estudyante at naka-link na magulang (walang numerong score o grade)'],
      ['Sagot sa quiz, mastery score at sagot ng tutor', 'Ang estudyante at mga guro niya'],
      ['Listahan ng kaibigan', 'Ang estudyante at naka-link na magulang'],
      ['Mga mensahe sa chat ng pact', 'Mga miyembro lang ng pact na iyon'],
      ['Draft at in-upload na aralin ng guro', 'Ang gurong gumawa nito (o estudyante kung ibinahagi)'],
    ],
    items: [
      // REVIEW: all four
      { title: 'Row-level security', body: 'May malinaw na policy ang bawat table. Walang ibabalik kung wala ang tamang ugnayan.' },
      { title: 'Automated na policy check', body: 'Nagsa-sign in ang test suite bilang bawat papel at kinukumpirma kung ano ang mababasa nito at hindi.' },
      { title: 'Sinusuring aksyon sa server', body: 'Dumadaan sa sinusuring server function ang pag-link, pagsali sa klase at pag-apruba ng hiling.' },
      {
        title: 'Kinakalkula sa phone',
        body: 'Sa device kinakalkula ang risk score. Kung i-on ng estudyante ang Smart Study Guard sa Android, isang maliit na frame lang ang sinusuri sa RAM at agad binubura nang hindi umaalis sa phone.',
      },
    ],
  },
  consent: {
    overline: 'Pahintulot',
    // REVIEW
    title: 'Ginawa ayon sa Data Privacy Act of 2012.',
    // REVIEW
    summary: 'Sinusunod ng LearnShift ang mga prinsipyo ng RA 10173: transparency, lehitimong layunin at proporsyonalidad.',
    items: [
      // REVIEW: all four
      { title: 'Pahintulot ng magulang, kasali ang estudyante', body: 'Nagsisimula ang pag-link sa code na ibinabahagi ng estudyante, at kinukumpirma ng magulang ang pahintulot ayon sa RA 10173.' },
      { title: 'Simpleng paliwanag sa setup', body: 'Sa setup, ipinapaliwanag ng app ang ginagamit nito: kung anong app ang bukas at gaano katagal, hindi kailanman ang laman nito.' },
      { title: 'Maingat na default para sa menor de edad', body: 'Naka-on ang daily cap at bedtime wind-down, at sarado ang social features sa mga hindi kilala.' },
      { title: 'Pahintulot ng paaralan sa pilot', body: 'Kailangan ng pahintulot ng paaralan at pagsusuri ng data protection officer nito bago ang anumang pilot sa paaralan.' },
    ],
  },
  controls: {
    overline: 'Ang kontrol mo',
    // REVIEW
    title: 'Nasa iyo ang data mo.',
    // REVIEW
    summary: 'Makikita ng estudyante ang Scroll Receipt niya, mai-pause ang monitoring, mada-download ang data, o makakahiling ng pagbura ng account.',
    items: [
      // REVIEW: all four
      { title: 'I-download ang data ko at Scroll Receipt', body: 'Puwedeng mag-export ng JSON data, tingnan ang Scroll Receipt, o i-pause ang monitoring mula sa privacy screen ng estudyante.' },
      { title: 'Aprubado ng magulang ang sign-out at pagbura', body: 'Para sa naka-link na estudyante, kailangan ng kumpirmasyon ng magulang para sa sign-out at pagbura ng account.' },
      { title: 'Switch ng social at chat', body: 'Puwedeng patayin ng magulang ang social o chat anumang oras nang hindi binabasa ang mensahe.' },
      { title: 'Iisang view para sa lahat', body: 'Ang lingguhang buod na binabasa ng magulang ay siya ring mabubuksan ng estudyante.' },
    ],
  },
  cta: {
    // REVIEW
    title: 'Basahin ang buong privacy policy.',
    // REVIEW
    summary: 'Nakasaad sa policy ang bawat uri ng data, gaano ito katagal itinatago at paano kami makokontak.',
    policy: 'Privacy policy',
  },
};

export default { en, fil };
