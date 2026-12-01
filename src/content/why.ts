/**
 * Why LearnShift — 6-slide investor pitch deck copy (English only).
 * Every claim is verified against README.md, PRODUCT.md, LearnShift_Blueprint_v2.md,
 * DECISIONS.md, scripts/backend-test.mjs, supabase/functions/, and src/.
 */
const en = {
  meta: 'Why LearnShift · Pitch Deck',
  pageTitle: 'Why LearnShift',
  slides: [
    {
      num: '01 / 06',
      title: 'The problem being addressed',
      points: [
        'Students lose study focus to endless short-form video, social feeds, and games.',
        'Hard screen blockers trigger arguments and workarounds instead of teaching.',
        'Guardians and teachers lack a respectful, privacy-safe way to support habits and root gaps.',
      ],
    },
    {
      num: '02 / 06',
      title: 'The target users',
      personas: [
        {
          id: 'student',
          label: 'Student',
          role: 'Grades 1–12 (core Grades 7–12)',
          struggle: 'Long feeds steal study time while earlier prerequisite gaps stay hidden.',
          gets: '45-second concept breaks, 5-question Android swipe-up quizzes, 3,000 offline questions, bilingual tutor, and Isla/Kapuluan.',
          never: 'Never ranked publicly; friends never see grades or app usage.',
          caption: 'Student Home screen showing entertainment vs. learning time and offline practice.',
        },
        {
          id: 'guardian',
          label: 'Guardian',
          role: 'Parent or carer',
          struggle: 'Wants healthy routines and bedtime boundaries without spying on private chats or fighting over blocks.',
          gets: 'Live per-app habits (Android), qualitative learning style, scheduled or instant lockdown, and 15-minute / sign-out approvals.',
          never: 'Never sees quiz answers, numeric grades, mastery scores, or chat messages.',
          caption: 'Guardian dashboard showing live habits, qualitative learning style, and lockdown controls.',
        },
        {
          id: 'teacher',
          label: 'Teacher',
          role: 'Classroom educator',
          struggle: 'Quiz scores hide which earlier skill is missing, and building practice materials takes too long.',
          gets: 'Class join codes, live mastery heatmap, single-student forecasts, Teacher Studio, and AI review queue.',
          never: 'Never sees student screen time, bedtime, app usage, or private chats.',
          caption: 'Teacher desktop dashboard showing class mastery heatmap, root gap, and review queue.',
        },
      ],
    },
    {
      num: '03 / 06',
      title: 'The proposed solution',
      points: [
        'Turn long scroll sessions into short, root-gap lessons using 3,000 bundled offline questions.',
        'Gentle accountability: Kapuluan pacts (up to 5 islands) and reversible Anod fog—no streak guilt, nothing lost.',
        'One connected loop linking student breaks, guardian routines, and teacher remediation.',
      ],
      steps: [
        { id: 'nudge', label: '1. Scroll nudge', caption: 'Dismissible check-in nudge after continuous minutes—timing only, never screen content.' },
        { id: 'break', label: '2. Short break', caption: '45-second concept break or 5-question Android swipe-up quiz that hands back when finished.' },
        { id: 'gap', label: '3. Root gap', caption: 'Prerequisite skill map traces mistakes back to the earliest weak skill and forecasts mastery.' },
        { id: 'isla', label: '4. Isla & Insights', caption: 'Coins on a 600/day server ledger grow your Isla and fill the 22-week learning heatmap.' },
      ],
    },
    {
      num: '04 / 06',
      title: 'AI integration',
      points: [
        'Generative AI (Gemini 3.5 Flash / Lite): powers bilingual EN/FIL tutor explanations, follow-up chat, and Teacher Studio module drafts.',
        'Rule-based & statistical (on-device): damped Bayesian Knowledge Tracing, prerequisite root-gap tracing, logistic risk scoring, and Thompson sampling.',
        'Code verification & teacher gate: a code solver checks AI tutor answers and routes low confidence (< 0.7) to the teacher review queue.',
      ],
      pipeline: ['Student miss / Lesson', 'Gemini AI draft', 'Code check (verify)', 'Teacher review queue', 'Student view'],
      guardrails: [
        'Known math misconceptions load offline from a vetted bank.',
        'Low-confidence (< 0.7) AI tutor explanations flag automatically for teachers.',
        'Teacher Studio outputs stay private drafts until assigned.',
      ],
      caption: 'Bilingual AI tutor comparing student answer vs. correct answer with code-checked steps.',
    },
    {
      num: '05 / 06',
      title: 'Key features',
      features: [
        { id: 'break', label: '45s & 5-Q swipe-up break', line: 'Non-skippable micro-breaks (Android overlay + in-app) hand back when done.' },
        { id: 'skills', label: 'Root-gap skill map', line: 'Prerequisite graph highlights the earliest weak skill and mastery forecast.' },
        { id: 'tutor', label: 'Bilingual AI tutor', line: 'English & Filipino step-by-step help with code-checked math and chat.' },
        { id: 'module', label: 'Teacher modules in-app', line: 'Flashcards, class quizzes (+25 coins), and Android classroom LAN sync.' },
        { id: 'isla', label: 'Isla, Kapuluan & Insights', line: 'No store (600/day cap), 5-island pacts, Tulay bridges, 22-week heatmap.' },
        { id: 'guardian', label: 'Guardian controls', line: 'Per-app limits, qualitative style, instant lockdown, sign-out approvals.' },
        { id: 'teacher', label: 'Teacher Studio & PWA', line: 'Mastery heatmap, PDF/Word to quiz, Shared Laptop Mode (20m idle sign-out).' },
      ],
    },
    {
      num: '06 / 06',
      title: 'Technical implementation',
      specs: [
        { term: 'Client & offline store', detail: 'Expo / React Native + Zustand/AsyncStorage outbox + 3,000 bundled questions (5 subjects, Grades 1–10).' },
        { term: 'Supabase backend', detail: 'Auth, Postgres with Row-Level Security (18 migrations), Realtime, and Edge Functions (tutor, generate-module, ingest, notify, delete-account).' },
        { term: 'Native monitors', detail: 'Android Kotlin service (UsageStats, metadata-only Accessibility, overlay, LAN PeerModuleServer). iPhone Screen Time is partial, waiting on Apple approval.' },
        { term: 'Push & Manila clock', detail: 'Expo Push notifications (respecting quiet hours) + UTC+8 Manila-timezone scoring for iOS Screen Time & daily caps.' },
        { term: 'Verified policy checks', detail: 'README documents 59 automated checks; scripts/backend-test.mjs runs 143 assertions across all roles.' },
        { term: 'Engineering targets', detail: 'Targets to measure on 2–4 GB phones (not results): ≤ 40 MB RAM, < 2% daily battery, ≤ 100 ms overlay frame, < 5% jank.' },
      ],
    },
  ],
};

export default { en };
