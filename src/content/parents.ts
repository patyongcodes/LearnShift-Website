/** Parents and guardians page copy. Filipino lines need a native speaker's pass (// REVIEW). */
const en = {
  meta: 'For parents and guardians · LearnShift',
  hero: {
    overline: 'For parents and guardians',
    title: 'Healthy screen habits, without reading your child’s messages.',
    summary:
      'See live per-app habits and a qualitative learning profile, set bedtime or instant lockdown, and approve extra time or sign-out requests—while grades and conversations stay private.',
  },
  nav: ['The problem', 'How it helps', 'Features', 'What you see', 'Trust'],
  problem: {
    overline: 'The problem',
    title: 'Most controls are all or nothing.',
    summary: 'Blocking apps often creates conflict, while monitoring tools can expose far more than a parent needs to see.',
    items: [
      { title: 'Blocking creates conflict', body: 'A hard block arrives without warning or explanation, and children learn to work around it.' },
      { title: 'Monitoring overreaches', body: 'Reading messages or browsing history breaks trust and is rarely necessary to support good habits.' },
      { title: 'Habits stay invisible', body: 'Without a simple weekly view, it is hard to tell whether things are improving.' },
    ],
  },
  solution: {
    overline: 'How LearnShift helps',
    title: 'Clear habits, calm rules, real privacy.',
    summary: 'Link to your child’s app with their 6-digit code and consent, then guide routines from your own phone.',
    points: [
      { title: 'Link with a 6-digit code (multi-child ready)', body: 'Your child shares a code from their app and you confirm consent under RA 10173. Link multiple children and switch between them in one tap.' },
      { title: 'A qualitative learning profile, never grades', body: 'See your child’s learning style plus strong and growing skill names—alongside their weekly habit summary—without exposing quiz scores.' },
      { title: 'Requests instead of arguments', body: 'Your child can ask for 15 more minutes, or request sign-out or account deletion. You approve or decline from your phone.' },
    ],
    lockTitle: 'Scheduled bedtime or instant lockdown',
    lockBody:
      'Turn on scheduled bedtime lock or trigger “Total lockdown now” for dinner or homework. Emergency calls (911) always work, and your child can ask for 15 more minutes right from the lock screen.',
  },
  features: {
    overline: 'See what you control',
    title: 'Walk through every screen you get as a guardian.',
    summary: 'Scroll or click any control to see the exact screen on your phone—built for calm routines, never surveillance.',
    steps: [
      {
        id: 'weekly',
        title: 'Weekly dashboard & live per-app breakdown',
        body: 'See which app is open right now (or when your child is studying in LearnShift), compare Today, Yesterday, and 7 days per app, and track daily screen-time trends.',
        caption: 'Guardian weekly dashboard showing live activity, Today/Yesterday/7 days per-app breakdown, and 7-day trend.',
        badge: 'Live stats: Android only',
        callouts: [
          { label: 'Live Android activity', side: 'right', top: '28%' },
          { label: 'Today / Yesterday / 7 days', side: 'left', top: '54%' },
        ],
      },
      {
        id: 'profile',
        title: 'Qualitative learning profile, never grades',
        body: 'See your child’s learner style (such as Steady daily builder), what they understand very well, and what they are building next—without ever showing quiz answers or numeric scores.',
        caption: 'Guardian learning summary showing learner style and strong/growing skills, with no grades or quiz answers.',
        callouts: [
          { label: 'Learner style', side: 'right', top: '30%' },
          { label: 'Never shows grades', side: 'left', top: '82%' },
        ],
      },
      {
        id: 'bedtime',
        title: 'Bedtime lock by day type',
        body: 'Schedule wind-down and wake-up hours for school nights, weekends, or every night. After bedtime, quizzes stop and the lock screen keeps emergency calls open.',
        caption: 'Bedtime schedule by day type alongside the student lock screen with emergency calls available.',
        callouts: [
          { label: 'School nights / Weekends', side: 'left', top: '30%' },
          { label: 'Emergency calls always work', side: 'right', top: '80%' },
        ],
      },
      {
        id: 'lockdown',
        title: 'Instant “Total lockdown now”',
        body: 'Need an immediate pause for dinner or homework? Flip one switch to lock the phone offline right away until you turn it off. Emergency calls always work.',
        caption: 'Instant Total lockdown now toggle active, locking apps offline while keeping emergency calls available.',
        callouts: [
          { label: 'Locks offline immediately', side: 'right', top: '32%' },
          { label: 'Emergency calls only', side: 'left', top: '72%' },
        ],
      },
      {
        id: 'request',
        title: '“15 more minutes” request flow',
        body: 'Instead of arguing over the phone, your child taps once from the lock screen to ask for 15 more minutes. You approve or decline on your phone and they see the answer immediately.',
        caption: 'Two-step animation: student requests 15 more minutes from the lock screen, then guardian approves in one tap.',
        callouts: [{ label: 'Two-step approval', side: 'right', top: '44%' }],
      },
      {
        id: 'limits',
        title: 'Separate scroll & game limits + break pacing',
        body: 'Set distinct non-stop limits for videos & social apps versus games, pick the break card timer (45s, 3m, 9m, or 15m), and choose Adaptive or Fixed daily limits.',
        caption: 'Guardian limits screen with separate Videos & social and Games caps, break card timer, and Adaptive/Fixed toggle.',
        callouts: [
          { label: 'Scroll vs. games', side: 'right', top: '36%' },
          { label: 'Break pacing (45s–15m)', side: 'left', top: '62%' },
        ],
      },
      {
        id: 'alerts',
        title: 'Late-night alerts & social/chat switches',
        body: 'Get a push alert if your child is active past bedtime, and toggle Kapuluan social or chat on or off anytime. Friend lists are visible for safety; private chat messages stay private.',
        caption: 'Late-night alerts toggle, Kapuluan social and chat switches, and connected friend list without chat contents.',
        callouts: [{ label: 'Friend list only, never messages', side: 'right', top: '76%' }],
      },
      {
        id: 'account',
        title: 'Guardian approval for sign-out & deletion',
        body: 'Linked students cannot quietly sign out or delete their account to bypass rules. Both requests come to your phone for explicit confirmation.',
        caption: 'Guardian account requests screen showing Sign-out request and Remove-account request with approve/decline controls.',
        callouts: [{ label: 'Cannot bypass by signing out', side: 'right', top: '36%' }],
      },
      {
        id: 'multichild',
        title: 'Multi-child switcher',
        body: 'Link more than one child using a deliberate press-and-hold flow and switch between their weekly summaries and controls at the top of your dashboard.',
        caption: 'Guardian dashboard switched to a second child (Nico) with the press-and-hold Add another child control.',
        callouts: [{ label: 'Switch children in one tap', side: 'right', top: '32%' }],
      },
    ],
  },
  see: {
    overline: 'What you see',
    title: 'Habits and learning style, never content or grades.',
    summary: 'The guardian view is limited to the information needed to support healthy routines.',
    seeTitle: 'What you see',
    neverTitle: 'What you never see',
    see: [
      'Screen-time minutes per app (Today / Yesterday / Week on Android) and daily totals',
      'Qualitative learning profile (learning style, strong skills and growing skills)',
      'Late nights, bedtime, learning breaks taken, and live LearnShift study status',
      'Requests for extra time, sign-out, or account deletion',
      'Your child’s friend list',
    ],
    never: [
      'Quiz answers, grades or numeric mastery scores',
      'Chat message contents',
      'What your child watches, types or browses',
      'Anything from the teacher’s view',
    ],
  },
  trust: {
    overline: 'Trust',
    title: 'Consent first, and the same view for everyone.',
    summary: 'LearnShift is designed around the Data Privacy Act of 2012 and conservative defaults for minors.',
    items: [
      { title: 'Consent built into linking', body: 'Linking starts with a code your child shares, and you confirm consent under RA 10173.' },
      { title: 'Mutual transparency', body: 'The weekly habit summary you read is the same one your child can open. There are no hidden dashboards.' },
      { title: 'Conservative defaults', body: 'Caps and bedtime wind-down are on by default, and social features stay closed to strangers.' },
      { title: 'Account control in your hands', body: 'Unlink a child or delete your guardian account anytime from account settings; students can export their data from their privacy screen.' },
    ],
  },
  cta: {
    title: 'Support the routine, not the conflict.',
    summary: 'Install LearnShift on your child’s Android phone, then link from your own phone with their 6-digit code.',
  },
};

export type ParentsCopy = typeof en;

const fil: ParentsCopy = {
  meta: 'Para sa magulang · LearnShift',
  hero: {
    overline: 'Para sa magulang at guardian',
    // REVIEW
    title: 'Malusog na gawi sa screen, nang hindi binabasa ang mga mensahe ng anak mo.',
    // REVIEW
    summary:
      'Tingnan ang live na minuto bawat app at simpleng learning profile, magtakda ng bedtime o agarang lock, at aprubahan ang dagdag oras o sign-out—habang pribado ang grades at mga usapan.',
  },
  nav: ['Ang problema', 'Paano nakakatulong', 'Mga feature', 'Ang nakikita mo', 'Tiwala'],
  problem: {
    overline: 'Ang problema',
    // REVIEW
    title: 'Kadalasan, lahat o wala ang mga kontrol.',
    // REVIEW
    summary: 'Madalas nagdudulot ng away ang pag-block ng app, habang ang monitoring tools ay naglalantad ng higit sa kailangang makita ng magulang.',
    items: [
      // REVIEW: all three
      { title: 'Nagdudulot ng away ang pag-block', body: 'Biglang dumarating ang block nang walang paliwanag, at natututo ang bata na lusutan ito.' },
      { title: 'Sobra ang monitoring', body: 'Nasisira ang tiwala kapag binabasa ang mensahe o browsing history, at bihirang kailangan ito.' },
      { title: 'Hindi nakikita ang gawi', body: 'Kung walang simpleng lingguhang buod, mahirap malaman kung umaayos ang mga bagay.' },
    ],
  },
  solution: {
    overline: 'Paano nakakatulong',
    // REVIEW
    title: 'Malinaw na gawi, kalmadong tuntunin, tunay na privacy.',
    // REVIEW
    summary: 'I-link ang app ng anak mo gamit ang 6-digit na code at pahintulot, tapos gabayan ang routine mula sa sarili mong phone.',
    points: [
      // REVIEW: all three
      { title: 'I-link gamit ang 6-digit na code (puwede sa maraming anak)', body: 'Ibabahagi ng anak mo ang code at kukumpirmahin mo ang pahintulot ayon sa RA 10173. Puwedeng mag-link ng higit sa isang anak at magpalit-palit sa isang tap.' },
      { title: 'Simpleng learning profile, hindi kailanman grades', body: 'Makikita ang istilo ng pag-aaral at mga skill na malakas o lumalago kasama ang lingguhang buod—nang hindi nakikita ang score sa quiz.' },
      { title: 'Hiling sa halip na pagtatalo', body: 'Puwedeng humingi ang anak mo ng 15 minuto pa, o humiling ng sign-out o pagbura ng account. Ikaw ang magpapasya mula sa phone mo.' },
    ],
    // REVIEW
    lockTitle: 'Nakatakdang bedtime o agarang lock',
    // REVIEW
    lockBody:
      'I-on ang nakatakdang bedtime lock o gamitin ang “Total lockdown now” kapag oras ng kainan o takdang-aralin. Laging gumagana ang emergency call (911), at puwedeng humingi ng 15 minuto pa mula sa lock screen.',
  },
  features: {
    // REVIEW
    overline: 'Tingnan ang mga kontrol mo',
    // REVIEW
    title: 'Silipin ang bawat screen na hawak mo bilang magulang.',
    // REVIEW
    summary: 'Mag-scroll o i-click ang bawat kontrol para makita ang eksaktong screen sa phone mo—ginawa para sa kalmadong routine, hindi paniniktik.',
    steps: [
      // REVIEW: all nine steps
      {
        id: 'weekly',
        title: 'Lingguhang dashboard at minuto bawat app',
        body: 'Tingnan kung anong app ang bukas ngayon (o kung nag-aaral sa LearnShift), ihambing ang Ngayon, Kahapon at 7 araw bawat app, at sundan ang lingguhang trend.',
        caption: 'Dashboard ng magulang na nagpapakita ng live activity, Ngayon/Kahapon/7 araw bawat app, at lingguhang bar chart.',
        badge: 'Live stats: Android lang',
        callouts: [
          { label: 'Live na aktibidad sa Android', side: 'right', top: '28%' },
          { label: 'Ngayon / Kahapon / 7 araw', side: 'left', top: '54%' },
        ],
      },
      {
        id: 'profile',
        title: 'Simpleng learning profile, hindi kailanman grades',
        body: 'Makikita ang istilo ng pag-aaral ng anak mo, aling skill ang nauunawaan nang mabuti, at alin ang susunod na pinapatibay—nang walang grades o sagot sa quiz.',
        caption: 'Learning summary ng magulang na nagpapakita ng istilo at mga skill nang walang grades o sagot.',
        callouts: [
          { label: 'Istilo ng pag-aaral', side: 'right', top: '30%' },
          { label: 'Walang grades kailanman', side: 'left', top: '82%' },
        ],
      },
      {
        id: 'bedtime',
        title: 'Bedtime lock ayon sa araw',
        body: 'Itakda ang oras ng tulog at gising para sa may pasok, weekend, o gabi-gabi. Pagkalampas ng bedtime, tumitigil ang quiz at bukas lagi ang emergency calls.',
        caption: 'Bedtime schedule ayon sa araw kasama ang lock screen ng estudyante na may emergency calls.',
        callouts: [
          { label: 'May pasok / Weekend', side: 'left', top: '30%' },
          { label: 'Bukas lagi ang emergency calls', side: 'right', top: '80%' },
        ],
      },
      {
        id: 'lockdown',
        title: 'Agarang “Total lockdown now”',
        body: 'Kailangan ng agarang pahinga para sa kainan o takdang-aralin? I-on ang isang switch para agad ma-lock offline ang phone hanggang i-off mo. Bukas lagi ang emergency calls.',
        caption: 'Aktibong Total lockdown now switch na nagla-lock offline habang bukas ang emergency calls.',
        callouts: [
          { label: 'Agarang offline lock', side: 'right', top: '32%' },
          { label: 'Emergency calls lang', side: 'left', top: '72%' },
        ],
      },
      {
        id: 'request',
        title: 'Daloy ng hiling na “15 minuto pa”',
        body: 'Sa halip na pagtatalo, isang tap lang ng anak mo mula sa lock screen para humingi ng 15 minuto pa. Ikaw ang magpapasya sa phone mo at agad niya itong makikita.',
        caption: 'Dalawang-hakbang na animasyon: humihingi ang estudyante ng 15 minuto pa, tapos pinapayagan ng magulang.',
        callouts: [{ label: 'Dalawang-hakbang na pag-apruba', side: 'right', top: '44%' }],
      },
      {
        id: 'limits',
        title: 'Hiwalay na limit sa scroll at games + dalas ng break',
        body: 'Magtakda ng magkahiwalay na limit para sa videos & social at sa games, piliin ang break card timer (45s, 3m, 9m, o 15m), at pumili ng Adaptive o Fixed daily limit.',
        caption: 'Screen ng mga limit na may hiwalay na cap sa Videos & social at Games, break timer, at Adaptive/Fixed.',
        callouts: [
          { label: 'Scroll vs. games', side: 'right', top: '36%' },
          { label: 'Dalas ng break (45s–15m)', side: 'left', top: '62%' },
        ],
      },
      {
        id: 'alerts',
        title: 'Alerto sa puyat at switch ng social/chat',
        body: 'Makatanggap ng alerto kapag gising pa pagkalampas ng bedtime, at i-on o i-off ang Kapuluan social o chat. Nakikita ang listahan ng kaibigan; pribado ang mensahe.',
        caption: 'Alerto sa puyat, switch ng social at chat, at listahan ng kaibigan nang walang nilalaman ng chat.',
        callouts: [{ label: 'Listahan ng kaibigan lang, walang mensahe', side: 'right', top: '76%' }],
      },
      {
        id: 'account',
        title: 'Aprubado ng magulang ang sign-out at pagbura',
        body: 'Hindi basta makakapag-sign out o makakapagbura ng account ang naka-link na estudyante para lusutan ang tuntunin. Dumadaan muna ito sa kumpirmasyon mo.',
        caption: 'Mga hiling sa account para sa sign-out at pagbura na nangangailangan ng pag-apruba ng magulang.',
        callouts: [{ label: 'Hindi malulusutan sa sign-out', side: 'right', top: '36%' }],
      },
      {
        id: 'multichild',
        title: 'Multi-child switcher',
        body: 'Mag-link ng higit sa isang anak gamit ang press-and-hold na daloy at magpalit-palit ng lingguhang buod sa itaas ng dashboard mo.',
        caption: 'Dashboard ng magulang na nakalipat sa pangalawang anak (Nico) at may Add another child.',
        callouts: [{ label: 'Lumipat ng anak sa isang tap', side: 'right', top: '32%' }],
      },
    ],
  },
  see: {
    overline: 'Ang nakikita mo',
    // REVIEW
    title: 'Gawi at istilo ng pag-aaral, hindi nilalaman o grades.',
    // REVIEW
    summary: 'Limitado ang view ng magulang sa impormasyong kailangan para suportahan ang malusog na routine.',
    seeTitle: 'Ang nakikita mo',
    neverTitle: 'Ang hindi mo kailanman nakikita',
    see: [
      // REVIEW: all five
      'Minuto ng screen time bawat app (Ngayon / Kahapon / Linggo sa Android) at kabuuan kada araw',
      'Simpleng learning profile (istilo ng pag-aaral, malakas at lumalagong skill)',
      'Puyat, bedtime, mga learning break, at kung nag-aaral sa LearnShift ngayon',
      'Mga hiling para sa dagdag oras, sign-out, o pagbura ng account',
      'Listahan ng kaibigan ng anak mo',
    ],
    never: [
      // REVIEW: all four
      'Mga sagot sa quiz, grades o numerong mastery score',
      'Nilalaman ng mga mensahe sa chat',
      'Ang pinapanood, tina-type o bina-browse ng anak mo',
      'Anumang nasa view ng guro',
    ],
  },
  trust: {
    overline: 'Tiwala',
    // REVIEW
    title: 'Pahintulot muna, at iisang view para sa lahat.',
    // REVIEW
    summary: 'Ginawa ang LearnShift ayon sa Data Privacy Act of 2012 at maingat na default para sa mga menor de edad.',
    items: [
      // REVIEW: all four
      { title: 'Pahintulot sa mismong pag-link', body: 'Nagsisimula ang pag-link sa code na ibinabahagi ng anak mo, at kinukumpirma mo ang pahintulot ayon sa RA 10173.' },
      { title: 'Pareho ang nakikita', body: 'Ang lingguhang buod ng gawi na binabasa mo ay siya ring mabubuksan ng anak mo. Walang nakatagong dashboard.' },
      { title: 'Maingat na default', body: 'Naka-on bilang default ang limit at bedtime wind-down, at sarado ang social features sa mga hindi kilala.' },
      { title: 'Nasa iyo ang kontrol sa account', body: 'I-unlink ang anak o burahin ang guardian account anumang oras; puwedeng mag-export ng data ang estudyante sa privacy screen niya.' },
    ],
  },
  cta: {
    // REVIEW
    title: 'Suportahan ang routine, hindi ang away.',
    // REVIEW
    summary: 'I-install ang LearnShift sa Android phone ng anak mo, tapos mag-link mula sa sarili mong phone gamit ang 6-digit na code niya.',
  },
};

export default { en, fil };
