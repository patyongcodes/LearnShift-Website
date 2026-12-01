/**
 * Legal pages. TODO: replace every placeholder body with the final, reviewed
 * policy and terms text. Section headings are a proposed outline only.
 */
type Doc = { meta: string; overline: string; title: string; summary: string; updated: string; toc: string; sections: string[]; placeholder: string; draft: string };

const en: { privacy: Doc; terms: Doc } = {
  privacy: {
    meta: 'Privacy policy · LearnShift',
    overline: 'Legal',
    title: 'Privacy policy',
    summary: 'How LearnShift collects, uses and protects personal data.',
    updated: 'Last updated: to be confirmed',
    toc: 'On this page',
    sections: [
      'Who we are',
      'Data we collect',
      'How we use data',
      'Who can see data',
      'Children, consent and the Data Privacy Act (RA 10173)',
      'Retention and deletion',
      'Your rights',
      'Contact',
    ],
    placeholder: 'This section will contain the final policy text. It is being prepared and reviewed, and will replace this notice before launch.',
    draft: 'Draft outline. The full policy text will be published here.',
  },
  terms: {
    meta: 'Terms of use · LearnShift',
    overline: 'Legal',
    title: 'Terms of use',
    summary: 'The rules for using LearnShift as a student, guardian or teacher.',
    updated: 'Last updated: to be confirmed',
    toc: 'On this page',
    sections: [
      'Acceptance of these terms',
      'Accounts and roles',
      'Acceptable use',
      'Content and AI-generated material',
      'Availability and changes',
      'Limitation of liability',
      'Contact',
    ],
    placeholder: 'This section will contain the final terms. They are being prepared and reviewed, and will replace this notice before launch.',
    draft: 'Draft outline. The full terms will be published here.',
  },
};

const fil: typeof en = {
  privacy: {
    meta: 'Privacy policy · LearnShift',
    overline: 'Legal',
    title: 'Privacy policy',
    // REVIEW
    summary: 'Paano kinukuha, ginagamit at pinoprotektahan ng LearnShift ang personal na data.',
    updated: 'Huling update: kukumpirmahin pa',
    toc: 'Sa pahinang ito',
    sections: [
      // REVIEW: all headings
      'Sino kami',
      'Ang data na kinukuha namin',
      'Paano namin ginagamit ang data',
      'Sino ang nakakakita ng data',
      'Mga bata, pahintulot at ang Data Privacy Act (RA 10173)',
      'Pagtatago at pagbura',
      'Ang mga karapatan mo',
      'Makipag-ugnayan',
    ],
    // REVIEW
    placeholder: 'Ilalagay dito ang pinal na teksto ng policy. Inihahanda at sinusuri pa ito, at papalitan nito ang paunawang ito bago ang launch.',
    draft: 'Draft na balangkas. Ilalathala rito ang buong policy.',
  },
  terms: {
    meta: 'Mga tuntunin · LearnShift',
    overline: 'Legal',
    title: 'Mga tuntunin sa paggamit',
    // REVIEW
    summary: 'Ang mga tuntunin sa paggamit ng LearnShift bilang estudyante, magulang o guro.',
    updated: 'Huling update: kukumpirmahin pa',
    toc: 'Sa pahinang ito',
    sections: [
      // REVIEW: all headings
      'Pagtanggap sa mga tuntuning ito',
      'Mga account at papel',
      'Tamang paggamit',
      'Nilalaman at materyal na gawa ng AI',
      'Availability at mga pagbabago',
      'Limitasyon ng pananagutan',
      'Makipag-ugnayan',
    ],
    // REVIEW
    placeholder: 'Ilalagay dito ang pinal na mga tuntunin. Inihahanda at sinusuri pa ang mga ito, at papalitan nito ang paunawang ito bago ang launch.',
    draft: 'Draft na balangkas. Ilalathala rito ang buong mga tuntunin.',
  },
};

export default { en, fil };
