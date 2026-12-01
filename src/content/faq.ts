/** FAQ copy. Filipino lines need a native speaker's pass (// REVIEW). */
const en = {
  meta: 'FAQ · LearnShift',
  hero: {
    overline: 'FAQ',
    title: 'Questions, answered plainly.',
    summary: 'What LearnShift does, what it does not do, and who can see what.',
  },
  groups: [
    {
      title: 'Privacy',
      items: [
        {
          q: 'Does LearnShift read messages or see what my child watches?',
          a: 'No for standard monitoring—LearnShift only counts how long apps are open, never messages, keystrokes, or browsing history. On Android, an optional Smart Study Guard (off by default) briefly checks one small frame in device memory to avoid interrupting active study, then discards it immediately.',
        },
        {
          q: 'Who can see quiz answers and grades?',
          a: 'The student and the teachers of their classes. Guardians see a qualitative learning profile (learning style and strong/growing skill names), never quiz answers, grades, or numeric mastery scores.',
        },
        { q: 'Can teachers see screen time?', a: 'No. Teachers see learning data only. Screen time, bedtime and app usage never reach a teacher.' },
        {
          q: 'How do I download or delete my data?',
          a: 'Students can export their data from the app’s privacy screen, and any user can delete their account. For a linked student, both sign-out and account deletion require the guardian’s confirmation.',
        },
      ],
    },
    {
      title: 'Using the app',
      items: [
        {
          q: 'Can students skip a break?',
          a: 'Check-in nudges can be dismissed. Once a 45-second concept break or an Android 5-question swipe-up quiz overlay opens, there is no skip button—students finish the short break and swipe up to return to their app.',
        },
        {
          q: 'Which phones are supported?',
          a: 'Android phones get the full experience (live per-app stats, scroll overlays, Attention Mirror, and classroom LAN sync). iPhone support is partial (Screen Time thresholds, bedtime and shields) and waiting on Apple’s Family Controls approval.',
        },
        {
          q: 'Does it work offline?',
          a: 'Yes. All 3,000 practice questions across 5 subjects (Grades 1–10) are bundled inside the app and work offline. Progress syncs when the connection returns.',
        },
        { q: 'How does a guardian link to a student?', a: 'The student shares a 6-digit code from their app. The guardian enters it and confirms consent under the Data Privacy Act (RA 10173).' },
      ],
    },
    {
      title: 'Learning and AI',
      items: [
        {
          q: 'How do you make sure AI answers are correct?',
          a: 'Known math misconceptions load from a vetted bank; AI explanations are checked by code against the answer and flagged for teacher review if confidence is low. Students can also ask follow-up questions in bilingual chat, and teacher modules stay private until assigned.',
        },
        { q: 'Which languages are supported?', a: 'Student and guardian screens are in English and Filipino. The teacher app is in English.' },
        {
          q: 'Is there a store or anything to buy inside the app?',
          a: 'No. Coins are earned through healthy habits (up to 600 coins per day on a server-checked ledger) and never spent. There is no store and nothing is pay-to-win.',
        },
      ],
    },
  ],
  more: {
    title: 'Still have a question?',
    summary: 'Write to us and we will reply by email.',
    cta: 'Contact us',
  },
};

export type FaqCopy = typeof en;

const fil: FaqCopy = {
  meta: 'FAQ · LearnShift',
  hero: {
    overline: 'FAQ',
    // REVIEW
    title: 'Mga tanong, sinagot nang diretso.',
    // REVIEW
    summary: 'Ang ginagawa ng LearnShift, ang hindi nito ginagawa, at kung sino ang nakakakita ng ano.',
  },
  groups: [
    {
      title: 'Privacy',
      items: [
        // REVIEW: all answers in this group
        {
          q: 'Binabasa ba ng LearnShift ang mga mensahe o nakikita ang pinapanood ng anak ko?',
          a: 'Hindi sa karaniwang monitoring—binibilang lang nito kung gaano katagal bukas ang app, hindi kailanman ang mensahe, tina-type o browsing history. Sa Android, ang opsyonal na Smart Study Guard (naka-off bilang default) ay saglit na sumusuri ng isang maliit na frame sa memory ng device para hindi makaabala sa pag-aaral at agad itong binubura.',
        },
        {
          q: 'Sino ang nakakakita ng sagot sa quiz at grades?',
          a: 'Ang estudyante at ang mga guro ng klase niya. Simpleng learning profile (istilo ng pag-aaral at mga skill na malakas o lumalago) lang ang nakikita ng magulang—hindi kailanman grades, sagot o numerong score.',
        },
        { q: 'Nakikita ba ng guro ang screen time?', a: 'Hindi. Data sa pag-aaral lang ang nakikita ng guro. Hindi umaabot sa guro ang screen time, bedtime at paggamit ng app.' },
        {
          q: 'Paano ko ida-download o buburahin ang data ko?',
          a: 'Puwedeng mag-export ng data ang estudyante mula sa privacy screen, at puwedeng burahin ang account sa app. Para sa naka-link na estudyante, kailangan ng kumpirmasyon ng magulang para sa sign-out at pagbura ng account.',
        },
      ],
    },
    {
      title: 'Paggamit ng app',
      items: [
        // REVIEW: all answers in this group
        {
          q: 'Puwede bang laktawan ng estudyante ang break?',
          a: 'Puwedeng isara ang check-in nudge. Kapag bumukas na ang 45-segundong concept break o ang 5-tanong na swipe-up quiz overlay sa Android, walang skip button—tinatapos muna ito bago bumalik sa app.',
        },
        {
          q: 'Anong mga phone ang suportado?',
          a: 'Buong karanasan sa Android (live per-app stats, scroll overlay, Attention Mirror at classroom LAN sync). Bahagyang suporta sa iPhone (Screen Time threshold, bedtime at shield) habang hinihintay ang pag-apruba ng Apple.',
        },
        {
          q: 'Gumagana ba ito offline?',
          a: 'Oo. Nakapaloob sa app ang lahat ng 3,000 tanong sa 5 asignatura (Grade 1–10) at gumagana offline. Nagsi-sync ang progreso pagbalik ng koneksyon.',
        },
        { q: 'Paano nagli-link ang magulang sa estudyante?', a: 'Ibinabahagi ng estudyante ang 6-digit na code mula sa app niya. Ilalagay ito ng magulang at kukumpirmahin ang pahintulot ayon sa Data Privacy Act (RA 10173).' },
      ],
    },
    {
      title: 'Pag-aaral at AI',
      items: [
        // REVIEW: all answers in this group
        {
          q: 'Paano ninyo natitiyak na tama ang sagot ng AI?',
          a: 'Galing sa sinuring bank ang karaniwang maling akala; sinusuri ng code ang sagot ng AI at ipinapasa sa guro kapag mababa ang kumpiyansa. May live follow-up chat din sa English at Filipino, at pribado ang module ng guro hanggang italaga.',
        },
        { q: 'Anong mga wika ang suportado?', a: 'English at Filipino ang screen ng estudyante at magulang. English ang app ng guro.' },
        {
          q: 'May store ba o may bibilhin sa loob ng app?',
          a: 'Wala. Kinikita ang barya sa magagandang ugali (hanggang 600 barya bawat araw sa server-checked ledger) at hindi ginagastos. Walang store at walang pay-to-win.',
        },
      ],
    },
  ],
  more: {
    // REVIEW
    title: 'May tanong ka pa?',
    // REVIEW
    summary: 'Sumulat sa amin at sasagot kami sa email.',
    cta: 'Makipag-ugnayan',
  },
};

export default { en, fil };
