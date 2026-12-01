import type { Strings } from './en';

/**
 * Filipino. Conversational, the way students and parents actually talk:
 * everyday loanwords (break, quiz, feed, screen time) stay in English, like
 * in the app's own src/i18n/fil.ts.
 *
 * Lines marked // REVIEW need a native speaker's pass before launch.
 */
const fil: Strings = {
  meta: {
    langName: 'Filipino',
    langShort: 'FIL',
  },
  common: {
    skip: 'Lumaktaw sa nilalaman',
    learnMore: 'Alamin pa',
    downloadAndroid: 'I-download para sa Android',
    teacherWebApp: 'Buksan ang web app ng guro',
    iphoneSoon: 'Malapit na sa iPhone',
    canSee: 'Nakikita',
    neverSees: 'Hindi kailanman nakikita',
    back: 'Bumalik',
    paty: 'Si Paty, ang mascot ng LearnShift: isang pixel-art na estudyanteng may bilog na asul na salamin, puting polo at pulang suspenders',
    todoScreen: 'Ang Home screen ng estudyante sa LearnShift, may halimbawang datos',
  },
  nav: {
    label: 'Pangunahin',
    home: 'Home ng LearnShift',
    homeLink: 'Home',
    students: 'Estudyante',
    parents: 'Magulang',
    teachers: 'Guro',
    privacy: 'Privacy',
    how: 'Paano gumagana',
    why: 'Bakit LearnShift',
    faq: 'FAQ',
    download: 'I-download',
    menu: 'Menu',
    openMenu: 'Buksan ang menu',
    closeMenu: 'Isara ang menu',
    language: 'Wika',
    theme: 'Tema',
    toNight: 'Gawing pang-gabi ang tema',
    toDay: 'Gawing pang-araw ang tema',
    day: 'Araw',
    night: 'Gabi',
  },
  footer: {
    // REVIEW
    tagline: 'Ginagawang 45-segundong learning break ang oras ng doomscrolling, para sa mga estudyanteng Pilipino.',
    product: 'Produkto',
    company: 'Kompanya',
    trust: 'Tiwala',
    getIt: 'Kunin ang app',
    privacyPolicy: 'Privacy policy',
    terms: 'Mga tuntunin',
    contact: 'Makipag-ugnayan',
    builtFor: 'Ginawa para sa AIdeathon: Tech Connect SYNC',
    rights: 'Lahat ng karapatan ay nakalaan.',
  },
  home: {
    hero: {
      overline: 'Para sa mga estudyanteng Pilipino',
      // REVIEW: tagline translation; keep short so it fits the display size.
      headline: 'Mas sulit na minuto sa pag-scroll.',
      // REVIEW
      sub: 'Napapansin ng LearnShift kapag nagiging doomscrolling na ang screen time, at ginagawa nitong maikling aralin ang sandaling iyon, tungkol mismo sa skill na kulang pa sa estudyante.',
      ctaSecondary: 'Tingnan kung paano',
      chips: ['Walang ads', 'Walang store, walang pay-to-win', 'Hindi nakikita ng magulang ang grades'],
      phoneToday: 'Ngayon',
      phoneUsed: '1h 12m',
      phoneOf: 'sa 2h · may pasok',
      phoneReady: 'Handa sa 45 segundo?',
      phoneGap: 'Fractions, ugat ng hirap mo',
      phoneStart: 'Simulan',
      phoneWeek: 'Ngayong linggo',
      // Lunes → Linggo, same letters as the app's days.narrow
      phoneDays: ['L', 'M', 'M', 'H', 'B', 'S', 'L'],
      phoneIsla: 'Ang munting isla mo',
      phoneIslaSub: 'Lumalago bawat magandang araw',
      ringDone: 'Tapos',
      ringCaption: '45s na break',
      ringLabel: 'Timer ng 45-segundong break',
    },
    steps: {
      overline: 'Paano gumagana ang break',
      // REVIEW: avoid "walang hiya" (means shameless); this should read "no shaming".
      title: 'Tatlong maliit na hakbang, walang panghihiya.',
      items: [
        {
          title: 'Napapansin ang scroll',
          // REVIEW
          body: 'Minuto ang binabantayan ni Paty, hindi ang pinapanood mo. Puwedeng isara ang paalala; kapag tuloy-tuloy pa rin, papasok ang maikling break.',
        },
        {
          // REVIEW
          title: 'Maikling learning break',
          // REVIEW
          body: 'Tapusin ang 45-segundong concept break—o 5-tanong na swipe-up quiz overlay sa Android—tapos balik ka na agad sa app mo.',
        },
        {
          title: 'Ayusin ang ugat',
          // REVIEW
          body: 'Nahihirapan sa ratios dahil sa fractions? Binabalikan ng LearnShift ang skill sa ilalim nito gamit ang 3,000 offline na tanong.',
        },
      ],
      gapFrom: 'Ratios',
      gapTo: 'Fractions',
      gapNote: 'ugat ng hirap',
      minutes: 'min',
    },
    demo: {
      overline: 'Ang shift',
      // REVIEW
      title: 'Mula doomscroll, tungo sa isang maliit na panalo.',
      stages: [
        { k: 'Minuto 1', title: 'Sumisilip lang', body: 'Ilang video lang. Normal lang iyan.' },
        {
          k: 'Minuto 25',
          title: 'Tuloy pa rin',
          body: 'Tuloy-tuloy ang feed. Napapansin ni Paty kung gaano ka na katagal nag-i-scroll, hindi kung ano ang pinapanood mo.',
        },
        {
          k: '45 segundo',
          // REVIEW
          title: 'Maikling break',
          // REVIEW
          body: 'Lalabas ang kalmadong break tungkol mismo sa skill na kulang mo—45-segundong aralin, o 5-tanong na swipe-up quiz sa Android.',
        },
        {
          k: 'Tapos',
          title: 'Balik sa feed',
          // REVIEW
          body: 'Isang maliit na panalo, barya para sa isla mo, tapos balik ka na. Walang sermon.',
        },
      ],
      cardLabel: '45-segundong break',
      question: 'Ano ang 2/3 + 1/6?',
      // REVIEW
      skip: 'Mag-swipe pataas pagkatapos',
      correct: 'Tama!',
      // REVIEW
      coins: '+20 barya para sa isla mo',
      backToFeed: 'Balik sa feed mo',
      liveTitle: 'Saglit na break?',
      // REVIEW
      liveMin: 'min nang nag-i-scroll',
      rootGap: 'Fractions · ugat ng hirap',
      // REVIEW
      explain: 'Pagparehuhin muna ang ibaba: 4/6 + 1/6 = 5/6.',
      feedTabs: ['Following', 'For You'],
      minutes: 'min',
      phoneLabel: 'Gumagalaw na phone: huminto ang social feed para sa maikling tanong sa fractions, at tama ang sagot.',
    },
    roles: {
      overline: 'Tatlong papel',
      // REVIEW
      title: 'Isang app, tatlong magkaibang view.',
      student: {
        name: 'Estudyante',
        // REVIEW
        body: '3,000 offline na tanong sa 5 asignatura (Grade 1–10), skill map, aralin ng guro, 22-linggong insights, at lumalagong isla mo.',
      },
      guardian: {
        name: 'Magulang at guardian',
        // REVIEW
        body: 'Minuto bawat app, learning profile, nakatakda o agarang lock, at pag-apruba sa dagdag oras o sign-out. Walang grades o mensahe.',
      },
      teacher: {
        name: 'Guro',
        // REVIEW
        body: 'Join code, live mastery heatmap, forecast bawat estudyante, Teacher Studio, at mai-install na laptop app na may Shared Laptop Mode.',
      },
    },
    isla: {
      overline: 'Isla at Kapuluan',
      title: 'Ang munting isla mo, at ang barkada mo.',
      // REVIEW
      body: 'Bawat magandang araw, may nadadagdag sa isla mo: bahay kubo, puno ng mangga, sari-sari store. Makipag-pact sa hanggang apat na kaibigan at palakasin ang mga Tulay mula lubid hanggang lantern stone.',
      fogOn: 'Ipakita ang mabagal na linggo',
      fogOff: 'Balik sa agos',
      // REVIEW
      fogNote: 'Kapag mabagal ang linggo, may papasok na hamog. Hindi mawawala ang mga gusali mo, at aalis ang hamog pagbalik mo.',
      cta: 'Silipin ang isla',
      // REVIEW: all three tiles
      tiles: [
        { k: 'Tulay', title: 'Tumitibay na tulay', body: 'Mag-aral nang sabay para umakyat ang tulay mula lubid patungong kawayan, kahoy, at lantern stone.' },
        { k: 'Sagwan', title: 'Magpalakas-loob gamit ang sagwan', body: 'Magpadala ng Sagwan, Paty sticker, o imbitasyong “Study together” sa kaibigang naaanod—hindi panunumbat.' },
        { k: 'Anod', title: 'Hamog, hindi nawawalang gusali', body: 'Kapag mabagal ang linggo, may mahinang hamog. Hindi mawawala ang lahat ng naitayo mo.' },
      ],
      sceneLabel: 'Isang isometric na isla na nagkakaroon ng bahay, puno ng mangga at tindahan, tapos sumasali ang isla ng tatlong kaibigan gamit ang mga tulay.',
      fogLabelOn: 'May hamog sa paligid ng isla ng isang kaibigan. Walang nawala.',
      you: 'Ikaw',
    },
    privacy: {
      overline: 'Pader ng privacy',
      // REVIEW
      title: 'Kanya-kanyang bahagi lang ang nakikita ng bawat isa.',
      // REVIEW
      body: 'Ugali at simpleng learning profile ang nakikita ng magulang. Pag-aaral ang nakikita ng guro. Hindi nila nakikita ang bahagi ng isa’t isa, at walang nagbabasa ng mga mensahe mo.',
      cta: 'Paano namin pinoprotektahan ang privacy',
      // REVIEW
      points: [
        { who: 'Magulang', what: 'Ugali sa screen time, bedtime, listahan ng kaibigan at istilo ng pag-aaral—hindi kailanman grades.' },
        { who: 'Guro', what: 'Mastery sa skill at mga sagot sa quiz, para sa klase lang nila.' },
        { who: 'Wala sa kanila', what: 'Ang mga mensahe mo sa chat. Hindi ang magulang, hindi ang guro.' },
      ],
    },
    bilingual: {
      overline: 'English + Filipino',
      title: 'Tutor na marunong sa dalawang wika.',
      // REVIEW
      body: 'May sunod-sunod na paliwanag at live na follow-up chat sa English o Filipino, sinusuri ng code ang math at ipinapasa sa guro ang kailangang suriin.',
      question: '2/3 + 1/6 = ?',
      enLabel: 'English',
      filLabel: 'Filipino',
    },
    final: {
      // REVIEW
      title: 'Gawing sulit ang susunod na scroll.',
      // REVIEW
      body: 'Buong karanasan sa Android ngayon. Bahagyang suporta sa iPhone ang naghihintay sa pag-apruba ng Apple.',
    },
  },
  wall: {
    student: 'Estudyante',
    guardian: 'Magulang',
    teacher: 'Guro',
    rows: {
      minutes: 'Minuto bawat app at kabuuan bawat araw',
      bedtime: 'Bedtime, nudge at hiling na dagdag oras',
      friends: 'Listahan ng kaibigan',
      // REVIEW
      profile: 'Istilo ng pag-aaral at mga skill na malakas o lumalago',
      mastery: 'Mastery sa skill at ugat ng hirap',
      // REVIEW
      answers: 'Mga sagot sa quiz at numerong grades',
      messages: 'Mga mensahe sa chat',
    },
    srAllowed: (who: string, what: string) => `Nakikita ng ${who} ang ${what}.`,
    srBlocked: (who: string, what: string) => `Hindi kailanman nakikita ng ${who} ang ${what}.`,
  },
};

export default fil;
