/** How it works page copy. Filipino lines need a native speaker's pass (// REVIEW). */
const en = {
  meta: 'How it works · LearnShift',
  hero: {
    overline: 'How it works',
    title: 'From a long scroll to a short lesson.',
    summary: 'What LearnShift notices, when it steps in, and how every lesson is made and checked, in plain language.',
  },
  nav: ['Walkthrough', 'Three roles', 'Detection', 'Mastery', 'Content', 'Platforms'],
  walkthrough: {
    overline: 'From scroll to lesson',
    title: 'Follow one break from start to finish.',
    summary:
      'Scroll or click any step to watch the screen change. Android has the full flow; iPhone support is partial (Screen Time thresholds, bedtime, and shields) and waiting on Apple’s approval.',
    steps: [
      {
        id: 'scroll',
        title: 'The student scrolls—LearnShift sees timing, not content',
        body: 'After continuous minutes in a chosen app, Paty sends a gentle, dismissible check-in nudge. Standard monitoring counts minutes and unlocks only—never what is on the screen.',
        caption: 'Simulated social feed showing a 25-minute timer and a gentle, dismissible LearnShift check-in nudge.',
        badge: 'Live tracking: Android only',
      },
      {
        id: 'break',
        title: 'Two short break formats, then right back to the app',
        body: 'Students take an in-app 45-second concept break (for core Math skills) or an Android 5-question swipe-up quiz overlay from the 3,000-question offline bank. Neither has a skip button once opened—finish and swipe up to return to the previous app.',
        caption: 'Android 5-question swipe-up quiz overlay with a fraction visual, explanation, and Swipe up when finished pill.',
        badge: 'Overlay: Android only',
      },
      {
        id: 'tutor',
        title: 'Bilingual AI tutor + teacher review queue',
        body: 'Missed a question? Step-by-step help and live follow-up chat work in English or Filipino. Known misconceptions load offline; AI explanations are checked by code and low-confidence answers go to the teacher’s review queue.',
        caption: 'Bilingual AI tutor comparing the student answer against the correct answer with step-by-step cards and follow-up chat.',
      },
      {
        id: 'skills',
        title: 'Interactive skill map & mastery forecast',
        body: 'Every answer updates a careful mastery model. The prerequisite graph highlights the pulsing root gap (such as fractions underneath ratios) and estimates when the student will reach mastery.',
        caption: 'Interactive skill graph highlighting Fractions as the pulsing root gap with a 2-week mastery forecast.',
      },
      {
        id: 'progress',
        title: 'Progress grows on the student’s isla and insights',
        body: 'Good days add coins on a server-checked ledger (up to 600/day, never spent), keep barkada Tulay bridges standing, and fill the 22-week learning heatmap and weekly report card.',
        caption: 'Student Isla coins and Tulay streak paired with the 22-week learning heatmap and weekly grade ring.',
      },
      {
        id: 'teacher',
        title: 'The teacher’s class view & modules close the loop',
        body: 'Teachers see class mastery heatmaps, top shared root gaps, single-student forecasts, and flagged tutor replies—and turn PDF/Word lessons into flashcards and quizzes that appear right in the student’s Learn tab.',
        caption: 'Teacher desktop dashboard showing the class mastery heatmap, top root gap, needs-support list, and review queue.',
        badge: 'Web, mobile & installable desktop app',
      },
      {
        id: 'privacy',
        title: 'Built-in privacy center & Scroll Receipt',
        body: 'Students can open Privacy anytime to see what LearnShift sees vs. never sees, check or clear today’s in-memory Scroll Receipt, pause monitoring, or export their data.',
        caption: 'Student Privacy screen showing Sees vs. Never sees, the in-memory Scroll Receipt with No screen reading badge, and Pause monitoring.',
        badge: 'Scroll Receipt: Android only',
      },
    ],
  },
  rolesWall: {
    overline: 'Three roles, one picture',
    title: 'Each role sees only its own slice of the data.',
    summary: 'Database row-level security enforces the same privacy wall across student, guardian, and teacher views.',
  },
  overview: {
    overline: 'Overview',
    title: 'Four steps, in order.',
    summary: 'Each step uses only the data it needs—check-in nudges are dismissible, and active breaks finish in under a minute.',
    flow: [
      { title: 'Notice', body: 'Minutes in the apps the student chose' },
      { title: 'Offer', body: 'A gentle, dismissible check-in nudge' },
      { title: 'Learn', body: 'A 45-second concept break or 5-question Android swipe-up quiz' },
      { title: 'Adapt', body: 'Mastery updates for the next session' },
    ],
  },
  detection: {
    overline: 'Detection',
    title: 'Time and context, never content.',
    summary:
      'For standard monitoring on Android, LearnShift sees which app is in front and for how long—never what is on the screen. An optional Smart Study Guard (off by default) can check one small frame in device memory to avoid interrupting active study, then discards it immediately.',
    items: [
      { title: 'Continuous minutes', body: 'How long the current session has run without a break.' },
      { title: 'Context', body: 'Whether it is a school day, how often the phone was unlocked, and how close it is to bedtime.' },
      { title: 'Scored on the phone', body: 'The risk score is calculated on the device. Only minutes and nudges are synced.' },
    ],
  },
  break: {
    overline: 'The break',
    title: 'A ladder of gentle steps, not a wall.',
    summary: 'LearnShift starts small and only escalates when a session keeps going.',
    levels: [
      { title: 'Check-in', body: 'A short, dismissible nudge that the session has run long.' },
      {
        title: 'Learning break & ScrollShift overlay',
        body: 'In-app 45-second concept breaks (for core Math skills) or an Android 5-question swipe-up quiz overlay. Neither has a skip button once opened—finish the short break and swipe up to return to your app.',
      },
      { title: 'Wind-down', body: 'After bedtime, quizzes stop and a calm 60-second guided breathing wind-down takes their place.' },
      { title: 'Guardian lock', body: 'Scheduled after bedtime or triggered immediately (“Total lockdown now”). Emergency calls always work.' },
    ],
  },
  mastery: {
    overline: 'Mastery',
    title: 'Practice goes to the root of the problem.',
    summary: 'Every answer updates a skill model, so the next card targets the earliest skill that is still weak.',
    items: [
      { title: 'Misconception-tagged answers', body: 'Each wrong choice maps to a named misconception, which tells the system why an answer was wrong.' },
      { title: 'Prerequisite tracing', body: 'Skills are linked to the skills they depend on. A gap in ratios is traced back to fractions.' },
      { title: 'Careful updates', body: 'Mastery moves in small steps, so one lucky answer does not mark a skill as learned.' },
    ],
  },
  content: {
    overline: 'Content',
    title: '3,000 bundled questions, plus teacher-checked AI.',
    summary: 'Five subjects for Grades 1–10 work offline out of the box, and AI explanations are checked before students rely on them.',
    items: [
      {
        title: 'Bundled offline bank',
        body: '3,000 practice questions across Math, English, Filipino, Science, and Araling Panlipunan (Grades 1–10; Grades 11–12 practice with Grade 10 items) live inside the app.',
      },
      {
        title: 'Bilingual AI + code check',
        body: 'Step-by-step explanations and live follow-up chat work in English and Filipino. Code checks math answers, and low-confidence explanations go to a teacher review queue.',
      },
      {
        title: 'Approved by teachers',
        body: 'Teacher-made modules stay private versioned drafts until assigned, and can sync over local Android classroom Wi-Fi.',
      },
    ],
  },
  platforms: {
    overline: 'Platforms',
    title: 'Where LearnShift runs today.',
    summary: 'Android has the full experience. iPhone support is partial and waiting on Apple’s approval.',
    items: [
      {
        title: 'Android (full experience)',
        body: 'Live per-app usage, scroll detection and 5-question overlays, optional Attention Mirror / Smart Study Guard, and classroom LAN module sync.',
      },
      {
        title: 'iPhone (partial, coming soon)',
        body: 'Screen Time thresholds, bedtime alerts and shields are built and waiting on Apple’s Family Controls approval. Live per-app stats, scroll overlays, Attention Mirror and LAN sync are Android-only.',
      },
      {
        title: 'Teacher app',
        body: 'Runs in any modern browser on laptop, tablet, or phone, and can be installed as a desktop app (PWA / Microsoft Store) with offline cache and Shared Laptop Mode.',
      },
    ],
  },
  cta: {
    title: 'See it on your own phone.',
    summary: 'Install the Android app and set it up in a few minutes.',
  },
};

export type HowCopy = typeof en;

const fil: HowCopy = {
  meta: 'Paano ito gumagana · LearnShift',
  hero: {
    overline: 'Paano ito gumagana',
    // REVIEW
    title: 'Mula sa matagal na scroll tungo sa maikling aralin.',
    // REVIEW
    summary: 'Ang napapansin ng LearnShift, kailan ito pumapasok, at paano ginagawa at sinusuri ang bawat aralin, sa simpleng salita.',
  },
  // REVIEW
  nav: ['Hakbang-hakbang', 'Tatlong papel', 'Pagpansin', 'Mastery', 'Nilalaman', 'Mga platform'],
  walkthrough: {
    // REVIEW
    overline: 'Mula scroll hanggang aralin',
    // REVIEW
    title: 'Sundan ang isang break mula simula hanggang dulo.',
    // REVIEW
    summary:
      'Mag-scroll o i-click ang bawat hakbang para makita ang screen. Buo ang daloy sa Android; bahagya pa ang suporta sa iPhone at naghihintay sa pag-apruba ng Apple.',
    steps: [
      // REVIEW: all seven steps
      {
        id: 'scroll',
        title: 'Nag-i-scroll ang estudyante—oras ang nakikita, hindi nilalaman',
        body: 'Kapag tuloy-tuloy na ang minuto sa piling app, nagpapadala si Paty ng mahinahong check-in nudge na puwedeng isara. Oras lang ang binibilang—hindi kailanman ang laman ng screen.',
        caption: 'Social feed na may 25-minutong timer at mahinahong check-in nudge ng LearnShift.',
        badge: 'Live tracking: Android lang',
      },
      {
        id: 'break',
        title: 'Dalawang maikling break, tapos balik agad sa app',
        body: 'Kumuha ng 45-segundong concept break sa app o 5-tanong na swipe-up quiz overlay sa Android mula sa 3,000 offline na tanong. Walang skip button kapag bukas na—tapusin at mag-swipe pataas para bumalik sa app.',
        caption: '5-tanong na swipe-up quiz overlay sa Android na may paliwanag at Swipe up when finished.',
        badge: 'Overlay: Android lang',
      },
      {
        id: 'tutor',
        title: 'Bilingual AI tutor + review queue ng guro',
        body: 'Nagkamali sa tanong? May sunod-sunod na paliwanag at live follow-up chat sa English o Filipino. Sinusuri ng code ang math at ipinapasa sa guro ang may mababang kumpiyansa.',
        caption: 'Bilingual AI tutor na naghahambing ng sagot ng estudyante sa tamang sagot at may follow-up chat.',
      },
      {
        id: 'skills',
        title: 'Interactive na skill map at mastery forecast',
        body: 'Ina-update ng bawat sagot ang modelo ng mastery. Ipinapakita ng graph ang ugat ng hirap (tulad ng fractions sa ilalim ng ratios) at ang tinatayang petsa ng mastery.',
        caption: 'Interactive na skill graph na nagpapakita ng Fractions bilang ugat ng hirap at mastery forecast.',
      },
      {
        id: 'progress',
        title: 'Makikita ang progreso sa isla at insights',
        body: 'Nagdadagdag ng barya ang magagandang araw (hanggang 600/araw sa server-checked ledger), pinatitibay ang Tulay ng barkada, at pinupuno ang 22-linggong heatmap at report card.',
        caption: 'Barya sa Isla at Tulay kasama ang 22-linggong heatmap ng pag-aaral at lingguhang report card.',
      },
      {
        id: 'teacher',
        title: 'Sinasara ng view at modules ng guro ang ikot',
        body: 'Nakikita ng guro ang class mastery heatmap, ugat ng hirap, forecast bawat estudyante, at review queue—at ginagawang flashcards at quiz ang mga PDF/Word na aralin.',
        caption: 'Desktop dashboard ng guro na nagpapakita ng class mastery heatmap, ugat ng hirap, at review queue.',
        badge: 'Web, mobile at mai-install na desktop app',
      },
      {
        id: 'privacy',
        title: 'Built-in na privacy center at Scroll Receipt',
        body: 'Mabubuksan ng estudyante ang Privacy anumang oras para makita ang nakikita vs. hindi kailanman nakikita, i-clear ang Scroll Receipt, i-pause ang monitoring, o i-export ang data.',
        caption: 'Privacy screen ng estudyante na may Sees vs. Never sees, Scroll Receipt, at Pause monitoring.',
        badge: 'Scroll Receipt: Android lang',
      },
    ],
  },
  rolesWall: {
    // REVIEW
    overline: 'Tatlong papel, iisang larawan',
    // REVIEW
    title: 'Sariling bahagi lang ng data ang nakikita ng bawat papel.',
    // REVIEW
    summary: 'Ipinapatupad ng row-level security sa database ang parehong pader ng privacy sa view ng estudyante, magulang, at guro.',
  },
  overview: {
    overline: 'Buod',
    // REVIEW
    title: 'Apat na hakbang, sunod-sunod.',
    // REVIEW
    summary: 'Ang data lang na kailangan ang ginagamit—puwedeng isara ang check-in, at mabilis lang matapos ang aktibong break.',
    flow: [
      // REVIEW
      { title: 'Pansin', body: 'Minuto sa mga app na pinili ng estudyante' },
      { title: 'Alok', body: 'Mahinahong check-in nudge na puwedeng isara' },
      { title: 'Aral', body: '45-segundong concept break o 5-tanong na swipe-up quiz sa Android' },
      { title: 'Angkop', body: 'Ina-update ang mastery para sa susunod na session' },
    ],
  },
  detection: {
    overline: 'Pagpansin',
    // REVIEW
    title: 'Oras at konteksto, hindi nilalaman.',
    // REVIEW
    summary:
      'Sa karaniwang monitoring sa Android, nakikita ng LearnShift kung anong app ang nasa harap at gaano katagal—hindi kailanman ang laman ng screen. Ang opsyonal na Smart Study Guard (naka-off bilang default) ay saglit na sumusuri ng isang maliit na frame sa memory ng device para hindi makaabala sa pag-aaral, at agad itong binubura.',
    items: [
      // REVIEW: all three
      { title: 'Tuloy-tuloy na minuto', body: 'Gaano katagal na ang kasalukuyang session nang walang pahinga.' },
      { title: 'Konteksto', body: 'Kung may pasok, ilang beses na-unlock ang phone, at gaano kalapit sa oras ng tulog.' },
      { title: 'Kinakalkula sa phone', body: 'Sa device kinakalkula ang risk score. Minuto at nudge lang ang sini-sync.' },
    ],
  },
  break: {
    overline: 'Ang break',
    // REVIEW
    title: 'Hagdan ng mahinahong hakbang, hindi pader.',
    // REVIEW
    summary: 'Nagsisimula sa maliit ang LearnShift at tumataas lang kapag nagpapatuloy ang session.',
    levels: [
      // REVIEW: all four
      { title: 'Check-in', body: 'Maikling paalala na puwedeng isara kapag matagal na ang session.' },
      {
        title: 'Learning break at ScrollShift overlay',
        body: 'In-app na 45-segundong concept break o 5-tanong na swipe-up quiz overlay sa Android. Walang skip button kapag bukas na—tapusin ang maikling break at mag-swipe pataas para bumalik sa app.',
      },
      { title: 'Wind-down', body: 'Pagkalampas ng bedtime, tumitigil ang quiz at kalmadong 60-segundong paghinga ang kapalit.' },
      { title: 'Lock ni Guardian', body: 'Nakatakda pagkalampas ng bedtime o agaran (“Total lockdown now”). Laging gumagana ang emergency calls.' },
    ],
  },
  mastery: {
    overline: 'Mastery',
    // REVIEW
    title: 'Napupunta ang praktis sa ugat ng problema.',
    // REVIEW
    summary: 'Ina-update ng bawat sagot ang modelo ng skill, kaya ang susunod na card ay para sa pinakaunang skill na mahina pa.',
    items: [
      // REVIEW: all three
      { title: 'Sagot na may tag ng maling akala', body: 'Bawat maling sagot ay may katumbas na maling akala, kaya alam ng sistema kung bakit ito mali.' },
      { title: 'Pagsunod sa pinagmulang skill', body: 'Nakakabit ang bawat skill sa mga skill na pinagbabatayan nito. Ang hirap sa ratios ay sinusundan pabalik sa fractions.' },
      { title: 'Maingat na pag-update', body: 'Paunti-unti ang galaw ng mastery, kaya hindi agad ituturing na natutunan ang skill dahil sa isang suwerteng sagot.' },
    ],
  },
  content: {
    overline: 'Nilalaman',
    // REVIEW
    title: '3,000 nakapaloob na tanong, at AI na sinusuri ng guro.',
    // REVIEW
    summary: 'Gumagana offline ang limang asignatura para sa Grade 1–10, at sinusuri ang paliwanag ng AI bago pagkatiwalaan.',
    items: [
      // REVIEW: all three
      {
        title: 'Nakapaloob na offline bank',
        body: '3,000 tanong sa Math, English, Filipino, Science, at Araling Panlipunan (Grade 1–10; Grade 10 ang gamit ng Grade 11–12) ang nasa loob na mismo ng app.',
      },
      {
        title: 'Bilingual AI + pagsusuri ng code',
        body: 'May paliwanag at live na follow-up chat sa English at Filipino. Sinusuri ng code ang math, at napupunta sa guro ang may mababang kumpiyansa.',
      },
      {
        title: 'Inaprubahan ng guro',
        body: 'Pribadong draft ang mga module ng guro hanggang italaga sa klase, at puwedeng mag-sync sa lokal na Wi-Fi sa silid-aralan sa Android.',
      },
    ],
  },
  platforms: {
    overline: 'Mga platform',
    // REVIEW
    title: 'Kung saan gumagana ang LearnShift ngayon.',
    // REVIEW
    summary: 'Buo ang karanasan sa Android. Bahagyang suporta sa iPhone ang naghihintay sa pag-apruba ng Apple.',
    items: [
      // REVIEW: all three
      {
        title: 'Android (buong karanasan)',
        body: 'Live na minuto bawat app, pagpansin sa scroll at 5-tanong na overlay, opsyonal na Attention Mirror / Smart Study Guard, at classroom LAN module sync.',
      },
      {
        title: 'iPhone (bahagya, malapit na)',
        body: 'Handa ang Screen Time threshold, bedtime alert at shield habang hinihintay ang pag-apruba ng Apple. Pang-Android lang ang live per-app stats, scroll overlay, Attention Mirror at LAN sync.',
      },
      {
        title: 'App ng guro',
        body: 'Gumagana sa modernong browser sa laptop, tablet, o phone, at puwedeng i-install bilang desktop app (PWA / Microsoft Store) na may offline cache at Shared Laptop Mode.',
      },
    ],
  },
  cta: {
    // REVIEW
    title: 'Subukan sa sarili mong phone.',
    // REVIEW
    summary: 'I-install ang Android app at i-set up ito sa loob ng ilang minuto.',
  },
};

export default { en, fil };
