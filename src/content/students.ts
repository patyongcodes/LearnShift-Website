/** Students page copy. Filipino lines need a native speaker's pass (// REVIEW). */
const en = {
  meta: 'For students · LearnShift',
  hero: {
    overline: 'For students',
    title: 'Short breaks that fix the skill you are missing.',
    summary:
      'LearnShift notices long scrolling sessions and turns them into quick, targeted practice—backed by 3,000 offline questions across 5 subjects for Grades 1–10.',
  },
  nav: ['The problem', 'How it helps', 'Inside the app', 'Features', 'Your data', 'Safety'],
  problem: {
    overline: 'The problem',
    title: 'Feeds are built to keep you watching.',
    summary: 'Minutes add up without a natural stopping point, and the skills that slip behind in class rarely get practised.',
    items: [
      { title: 'No natural stopping point', body: 'Short videos follow one another without an end, so a quick check can quietly become an hour.' },
      { title: 'Small gaps compound', body: 'A shaky foundation, such as fractions, makes the next topic, such as ratios, harder than it needs to be.' },
      { title: 'Hard blocks backfire', body: 'Strict limits often end in workarounds. A short, useful pause is easier to accept than a locked screen.' },
    ],
  },
  solution: {
    overline: 'How LearnShift helps',
    title: 'Two short break formats, zero fluff.',
    summary:
      'Check-in nudges can be dismissed. Once an active break opens, you finish it in under a minute and swipe right back to your app.',
    points: [
      {
        title: '45-second breaks & 5-question overlays',
        body: 'Take a 45-second concept break in the app, or complete a 5-question swipe-up quiz overlay over watched apps on Android. Neither has a skip button once opened—finish and swipe up.',
      },
      {
        title: '3,000 bundled offline questions',
        body: 'Math, English, Filipino, Science, and Araling Panlipunan for Grades 1–10 (Grades 11–12 practice with Grade 10 items) live right inside the app—no connection needed.',
      },
      {
        title: 'Minutes, not content',
        body: 'Standard monitoring only checks how long you have been scrolling, never what you watch.',
      },
    ],
  },
  highlights: {
    overline: 'Inside the app',
    title: 'Tools that turn small breaks into real progress.',
    summary: 'See where you are stuck, study your teacher’s lessons, ask a bilingual tutor, and track your consistency over 22 weeks.',
    rows: [
      {
        title: 'Interactive skill map & mastery forecast',
        body: 'Explore how skills connect across subjects. LearnShift highlights your pulsing root gap—like fractions underneath ratios—and estimates when you will reach mastery.',
        points: [
          { title: 'Root-gap tracing', body: 'Practice automatically goes back to the earliest skill that is still weak.' },
          { title: 'Mastery forecast', body: 'See your projected target date as you answer each break.' },
        ],
      },
      {
        title: 'Teacher class modules (“From your teacher”)',
        body: 'Join your class with a 6-character code or QR. Teacher-assigned lessons appear right on your Learn tab as interactive flashcards, a class quiz (+25 coins), and shared handouts.',
        points: [
          { title: 'Flip flashcards & take the quiz', body: 'Study your teacher’s exact lesson without switching apps.' },
          { title: 'Classroom LAN sync (Android)', body: 'Receive class modules over local classroom Wi-Fi even when internet is weak.' },
        ],
      },
      {
        title: 'Bilingual AI tutor with live follow-up chat',
        body: 'Missed a question? Switch between English and Filipino for step-by-step help using your own numbers, or ask a follow-up question in chat. Code verifies math answers, and low-confidence replies go to your teacher.',
        points: [
          { title: 'Known misconceptions load offline', body: 'Common mistakes open instantly from a teacher-vetted bank.' },
          { title: 'Simpler or another example', body: 'One-tap follow-up chips help you work through tricky steps.' },
        ],
      },
      {
        title: '22-week learning heatmap & weekly report card',
        body: 'Watch your study days fill a 22-week heatmap alongside your 7-day screen-time trend, weekly letter grade, and a summary you can share with family.',
        points: [
          { title: 'Tap any day', body: 'Inspect minutes studied, questions answered, and breaks taken.' },
          { title: 'Scroll Receipt & nudge history', body: 'Check why any break appeared, clear your swipe counter, or pause monitoring anytime.' },
        ],
      },
    ],
  },
  features: {
    overline: 'More built in',
    title: 'Built for steady progress, not pressure.',
    summary: 'Progress is visible, shared only with friends you choose, and never taken away.',
    items: [
      {
        title: 'Your isla (no store, 600 coins/day cap)',
        body: 'Good days add buildings to your island. Coins are earned on a server-checked ledger (up to 600/day) and never spent—no store and nothing to buy.',
      },
      {
        title: 'Kapuluan pacts & Tulay bridge tiers',
        body: 'Team up with up to five islands per barkada. Studying together upgrades your bridges from rope to bamboo, wood, and lantern stone, unlocking shared landmarks.',
      },
      {
        title: 'Sagwan cheers, Paty stickers & “Study together”',
        body: 'Send a paddle nudge, Paty sticker, or one-tap “Study together” invite in pact chat. Slow weeks bring reversible Anod fog—never lost buildings.',
      },
      {
        title: 'Kapuluan Friend Pass (QR)',
        body: 'Customize a collectible QR pass (Sunrise, Lagoon, or Parola) to add classmates in person—no public search or directory.',
      },
      {
        title: 'Shift button & Focus timer',
        body: 'Tap the center + Shift button to jump straight into a break, tutor, Focus timer (5–60 min, nudges paused), or your isla.',
      },
      {
        title: '60-second bedtime breathing',
        body: 'After bedtime, quizzes stop automatically and LearnShift switches to a calm 60-second guided breathing wind-down.',
      },
    ],
  },
  data: {
    overline: 'Your data',
    title: 'Who sees what.',
    summary: 'Your guardian sees habits and a qualitative learning profile, your teacher sees learning, and your friends see only your island.',
    seeTitle: 'What others can see',
    neverTitle: 'What they never see',
    see: [
      'Guardian: minutes per app (Android), bedtime, friend list, and qualitative learning style',
      'Teacher: skill mastery and quiz answers, for their class only',
      'Friends: your island, tide, bridge streak and shared pact chat',
    ],
    never: [
      'Guardians never see grades, quiz answers, numeric mastery scores or chat messages',
      'Teachers never see screen time or private chats',
      'Friends never see grades, mastery or app usage',
      'Standard monitoring never reads what you watch, type or browse',
    ],
  },
  safety: {
    overline: 'Safety & transparency',
    title: 'Friends you choose, and full visibility into your own data.',
    summary: 'Social features are closed to strangers and designed for minors.',
    items: [
      { title: 'Friend codes and QR only', body: 'Add friends with a 6-character code, a Kapuluan QR pass or a shared class roster—never a public search.' },
      { title: 'Scroll Receipt & pause monitoring', body: 'Check today’s swipe count and full nudge history in your Privacy screen, clear it, or pause monitoring when needed.' },
      { title: 'Language filter', body: 'Chat is filtered for profanity in English and Filipino, on the phone and on the server.' },
      { title: 'Block and report', body: 'Block or report anyone instantly from the chat.' },
      { title: 'Quiet hours', body: 'Social notifications respect your bedtime wind-down.' },
      { title: 'Guardian switches', body: 'A guardian can turn social features or chat off without reading messages.' },
    ],
  },
  cta: {
    title: 'Start with one break.',
    summary: 'Full experience on Android today. Partial iPhone support is waiting on Apple’s approval.',
  },
};

export type StudentsCopy = typeof en;

const fil: StudentsCopy = {
  meta: 'Para sa estudyante · LearnShift',
  hero: {
    overline: 'Para sa estudyante',
    // REVIEW
    title: 'Maiikling break na umaayos sa skill na kulang mo.',
    // REVIEW
    summary:
      'Napapansin ng LearnShift kapag matagal ka nang nag-i-scroll at ginagawa itong maikling praktis—may 3,000 offline na tanong sa 5 asignatura para sa Grade 1–10.',
  },
  // REVIEW
  nav: ['Ang problema', 'Paano nakakatulong', 'Sa loob ng app', 'Mga feature', 'Ang data mo', 'Kaligtasan'],
  problem: {
    overline: 'Ang problema',
    // REVIEW
    title: 'Ginawa ang feed para hindi ka tumigil.',
    // REVIEW
    summary: 'Naiipon ang mga minuto nang walang natural na tigil, at bihirang mapraktis ang mga skill na napag-iiwanan sa klase.',
    items: [
      // REVIEW: all three
      { title: 'Walang natural na tigil', body: 'Sunod-sunod ang maiikling video nang walang katapusan, kaya ang saglit na silip ay nagiging isang oras.' },
      { title: 'Lumalaki ang maliliit na puwang', body: 'Kapag mahina ang pundasyon tulad ng fractions, mas nagiging mahirap ang kasunod na aralin tulad ng ratios.' },
      { title: 'Hindi epektibo ang biglaang block', body: 'Madalas nalulusutan ang mahigpit na limit. Mas madaling tanggapin ang maikling pahinga kaysa naka-lock na screen.' },
    ],
  },
  solution: {
    overline: 'Paano nakakatulong',
    // REVIEW
    title: 'Dalawang maikling break, walang paligoy-ligoy.',
    // REVIEW
    summary:
      'Puwedeng isara ang check-in nudge. Kapag bumukas na ang aktibong break, tatapusin mo ito sa wala pang isang minuto at mag-swipe pabalik sa app.',
    points: [
      // REVIEW: all three
      {
        title: '45-segundong break at 5-tanong na overlay',
        body: 'Kumuha ng 45-segundong concept break sa loob ng app, o tapusin ang 5-tanong na swipe-up quiz overlay sa Android. Walang skip button kapag bukas na—tapusin at mag-swipe pataas.',
      },
      {
        title: '3,000 nakapaloob na offline na tanong',
        body: 'Math, English, Filipino, Science, at Araling Panlipunan para sa Grade 1–10 (Grade 10 ang gamit ng Grade 11–12) na nasa loob na ng app—hindi kailangan ng internet.',
      },
      {
        title: 'Minuto, hindi nilalaman',
        body: 'Binibilang lang ng karaniwang monitoring kung gaano ka na katagal nag-i-scroll, hindi kailanman ang pinapanood mo.',
      },
    ],
  },
  highlights: {
    // REVIEW
    overline: 'Sa loob ng app',
    // REVIEW
    title: 'Mga tool na ginagawang tunay na pag-usad ang maliliit na break.',
    // REVIEW
    summary: 'Tingnan kung saan ka nahihirapan, aralin ang module ng guro, magtanong sa bilingual tutor, at subaybayan ang 22 linggo mong pag-aaral.',
    rows: [
      // REVIEW: all four rows
      {
        title: 'Interactive na skill map at mastery forecast',
        body: 'Tingnan kung paano magkakabit ang mga skill. Ipinapakita ng LearnShift ang ugat ng hirap mo—tulad ng fractions sa ilalim ng ratios—at tinataya kung kailan mo ito makakabisado.',
        points: [
          { title: 'Pagsunod sa ugat ng hirap', body: 'Kusang bumabalik ang praktis sa pinakaunang skill na mahina pa.' },
          { title: 'Mastery forecast', body: 'Makikita ang tinatayang petsa ng mastery habang sumasagot ka.' },
        ],
      },
      {
        title: 'Mga module ng klase (“Mula sa guro mo”)',
        body: 'Sumali sa klase gamit ang 6-character code o QR. Lalabas sa Learn tab ang flashcards, class quiz (+25 barya), at handouts na ibinahagi ng guro mo.',
        points: [
          { title: 'Flashcards at quiz sa iisang lugar', body: 'Aralin ang mismong aralin ng guro nang hindi lumilipat ng app.' },
          { title: 'Classroom LAN sync (Android)', body: 'Tumanggap ng class module gamit ang lokal na Wi-Fi sa silid-aralan kahit mahina ang internet.' },
        ],
      },
      {
        title: 'Bilingual AI tutor na may live follow-up chat',
        body: 'Nagkamali sa tanong? Lumipat sa English o Filipino para sa sunod-sunod na paliwanag, o magtanong pa sa chat. Sinusuri ng code ang math at ipinapasa sa guro ang kailangang i-check.',
        points: [
          { title: 'Gumagana offline ang karaniwang maling akala', body: 'Agad lumalabas ang paliwanag mula sa bank na sinuri ng guro.' },
          { title: 'Mas simple o ibang halimbawa', body: 'Isang tap lang para makita ang mas madaling paliwanag.' },
        ],
      },
      {
        title: '22-linggong heatmap at lingguhang report card',
        body: 'Panoorin ang pagpuno ng 22-linggong heatmap ng pag-aaral kasama ang 7-araw na screen time, lingguhang marka, at buod na puwedeng ibahagi sa pamilya.',
        points: [
          { title: 'I-tap ang anumang araw', body: 'Tingnan ang minutong inaral, tanong na nasagot, at mga break.' },
          { title: 'Scroll Receipt at nudge history', body: 'Tingnan kung bakit lumabas ang break, i-clear ang swipe counter, o i-pause ang monitoring kahit kailan.' },
        ],
      },
    ],
  },
  features: {
    // REVIEW
    overline: 'Iba pang nasa app',
    // REVIEW
    title: 'Ginawa para sa tuloy-tuloy na pag-usad, hindi pressure.',
    // REVIEW
    summary: 'Nakikita ang progreso, ibinabahagi lang sa mga kaibigang pinili mo, at hindi kailanman binabawi.',
    items: [
      // REVIEW: all six items
      {
        title: 'Ang isla mo (walang store, 600 barya/araw cap)',
        body: 'Bawat magandang araw ay nagdadagdag ng gusali sa isla mo. Kinikita ang barya sa server-checked ledger (hanggang 600/araw) at hindi ginagastos—walang store at walang bibilhin.',
      },
      {
        title: 'Kapuluan pact at mga antas ng Tulay',
        body: 'Makipag-barkada sa hanggang limang isla. Kapag sabay kayong nag-aaral, umaakyat ang tulay mula lubid patungong kawayan, kahoy, at lantern stone.',
      },
      {
        title: 'Sagwan cheer, Paty sticker at “Study together”',
        body: 'Magpadala ng Sagwan, Paty sticker, o isang tap na imbitasyong “Study together” sa chat. Mahinang hamog lang sa mabagal na linggo—walang nawawalang gusali.',
      },
      {
        title: 'Kapuluan Friend Pass (QR)',
        body: 'I-customize ang QR pass mo (Sunrise, Lagoon, o Parola) para magdagdag ng kaklase nang harapan—walang pampublikong search.',
      },
      {
        title: 'Shift button at Focus timer',
        body: 'Pindutin ang gitnang + Shift button para agad magbukas ng break, tutor, Focus timer (5–60 min, naka-pause ang nudge), o ang isla mo.',
      },
      {
        title: '60-segundong paghinga sa bedtime',
        body: 'Pagkalampas ng bedtime, kusang tumitigil ang quiz at lumilipat sa kalmadong 60-segundong gabay sa paghinga.',
      },
    ],
  },
  data: {
    overline: 'Ang data mo',
    // REVIEW
    title: 'Sino ang nakakakita ng ano.',
    // REVIEW
    summary: 'Ugali at simpleng learning profile ang nakikita ng magulang, pag-aaral ang nakikita ng guro, at isla mo lang ang nakikita ng kaibigan.',
    seeTitle: 'Ang nakikita ng iba',
    neverTitle: 'Ang hindi nila kailanman nakikita',
    see: [
      // REVIEW: all three
      'Magulang: minuto bawat app (Android), bedtime, listahan ng kaibigan, at istilo ng pag-aaral',
      'Guro: mastery sa skill at mga sagot sa quiz, para sa klase lang nila',
      'Kaibigan: isla mo, agos, tulay at chat ng pact',
    ],
    never: [
      // REVIEW: all four
      'Hindi kailanman nakikita ng magulang ang grades, sagot sa quiz, numerong mastery o mensahe sa chat',
      'Hindi kailanman nakikita ng guro ang screen time o pribadong chat',
      'Hindi kailanman nakikita ng kaibigan ang grades, mastery o paggamit ng app',
      'Hindi kailanman binabasa ng karaniwang monitoring ang pinapanood, tina-type o bina-browse mo',
    ],
  },
  safety: {
    // REVIEW
    overline: 'Kaligtasan at linaw',
    // REVIEW
    title: 'Mga kaibigang pinili mo, at buong linaw sa sarili mong data.',
    // REVIEW
    summary: 'Sarado ang social features sa mga hindi kilala at ginawa para sa menor de edad.',
    items: [
      // REVIEW: all six
      { title: 'Friend code at QR lang', body: 'Magdagdag ng kaibigan gamit ang 6-character code, Kapuluan QR pass o roster ng klase—walang pampublikong search.' },
      { title: 'Scroll Receipt at pag-pause ng monitoring', body: 'Tingnan ang bilang ng swipe at nudge history sa Privacy screen, i-clear ito, o i-pause ang monitoring kung kailangan.' },
      { title: 'Filter sa wika', body: 'Sinasala ang masasamang salita sa English at Filipino sa phone at sa server.' },
      { title: 'I-block at i-report', body: 'I-block o i-report ang sinuman agad mula sa chat.' },
      { title: 'Oras ng katahimikan', body: 'Gumagalang sa bedtime wind-down ang mga social notification.' },
      { title: 'Switch ng magulang', body: 'Puwedeng patayin ng magulang ang social o chat nang hindi binabasa ang mensahe.' },
    ],
  },
  cta: {
    // REVIEW
    title: 'Magsimula sa isang break.',
    // REVIEW
    summary: 'Buong karanasan sa Android ngayon. Bahagyang suporta sa iPhone ang naghihintay sa pag-apruba ng Apple.',
  },
};

export default { en, fil };
