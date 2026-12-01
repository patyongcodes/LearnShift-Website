/** Teachers page copy. English only, matching the app's teacher UI (DepEd working language). */
const en = {
  meta: 'For teachers · LearnShift',
  hero: {
    overline: 'For teachers',
    title: 'See which skill is really holding your class back.',
    summary:
      'Class join codes, a live mastery heatmap with single-student forecasts, Teacher Studio, and an installable laptop app with Shared Laptop Mode. Learning data only, never screen time.',
  },
  nav: ['The problem', 'How it helps', 'Features', 'What you see', 'Trust'],
  problem: {
    overline: 'The problem',
    title: 'Scores show who is behind, not why.',
    summary: 'A low quiz score rarely says which earlier skill is missing, and building practice material takes time teachers do not have.',
    items: [
      { title: 'Root causes stay hidden', body: 'Students who struggle with ratios are often missing fractions. A single score cannot show that.' },
      { title: 'Practice takes time to make', body: 'Turning a lesson into varied quiz items and flashcards is slow, repetitive work.' },
      { title: 'AI help needs checking', body: 'Generated explanations can be wrong, and teachers need a clear way to review them.' },
    ],
  },
  solution: {
    overline: 'How LearnShift helps',
    title: 'From a join code to a clear picture of your class.',
    summary: 'Students join with a code, practise in short breaks, and your dashboard updates as they answer.',
    shots: [
      {
        src: '/assets/screenshots/invite.png',
        alt: 'Invite dialog showing a class join code, a QR code and options to copy the code, copy a link or show it on the classroom screen.',
        title: 'Full-screen classroom invite with live ticker',
        body: 'Share a six-character join code, copy a link, download the QR as a PNG, or project it full-screen at the front of the room and watch students appear live as they join.',
      },
      {
        src: '/assets/screenshots/classes.png',
        alt: 'Class dashboard with student count, class average, top root gap, review queue, the class mastery heatmap and the join code.',
        title: 'Class heatmap, search & single-student drill-down',
        body: 'Scan class average, top shared root gap, and needs-support students side by side. Search with Ctrl+K, filter or sort by any skill, click any student for their forecast and printable summary, or export the matrix to CSV.',
      },
      {
        src: '/assets/screenshots/studio.png',
        alt: 'Upload a lesson dialog with a drop area for PDF, Word, text, Markdown, CSV or HTML files, a module title, subject choices and the lesson content.',
        title: 'Teacher Studio with versioned drafts',
        body: 'Upload a PDF, Word, text, Markdown, CSV, or HTML lesson and get editable flashcards and quizzes (with offline local fallback). Assigned classes get immutable snapshots—edit drafts safely and push updates only when ready.',
      },
    ],
  },
  features: {
    overline: 'Features',
    title: 'Tools for the way classes actually run.',
    summary: 'Runs in any modern browser on laptop, tablet, or phone—and installs as a desktop app.',
    primary: [
      {
        title: 'Installable laptop app + offline cache',
        body: 'Use LearnShift in any browser on laptop, tablet, or phone, or install it as a lightweight desktop app (PWA / Microsoft Store) that caches your classes for offline reading.',
      },
      {
        title: 'Shared Laptop Mode (20-min auto sign-out)',
        body: 'Built for faculty-room computers: skips local caching and automatically signs out after 20 minutes of inactivity, with a 1-minute warning.',
      },
      {
        title: 'Single-student drill-down & printable summary',
        body: 'Click any student to see their mastery ring, root gap, forecast date, weekly trend, and flagged tutor replies—or print a clean summary for conferences.',
      },
      {
        title: 'Classroom LAN module sync (Android)',
        body: 'On Android, share class modules directly with students over local classroom Wi-Fi or hotspot, with automatic cloud fallback.',
      },
    ],
    moreTitle: 'Everyday classroom tools',
    more: [
      {
        title: 'Live mastery heatmap & CSV export',
        body: 'Skill-by-skill mastery with misconception tags, quick search (Ctrl+K), Needs Support / Never Answered filters, column sorting, and one-click CSV export.',
      },
      {
        title: 'Versioned drafts & immutable snapshots',
        body: 'Drafts autosave privately. Assigned modules stay stable for students until you choose to push a newer version or share the original handout.',
      },
      {
        title: 'Review queue workbench',
        body: 'AI tutor explanations that fail the automatic math check or have low confidence wait in a two-pane review queue for you to approve or edit.',
      },
      {
        title: 'Projector invite & QR download',
        body: 'Create and manage sections, project a full-screen join screen with a live joined counter, or download a printable QR code.',
      },
    ],
  },
  see: {
    overline: 'What you see',
    title: 'Learning data, and nothing else.',
    summary: 'The teacher view is limited to what supports teaching.',
    seeTitle: 'What you see',
    neverTitle: 'What you never see',
    see: [
      'Skill mastery, root gaps and mastery forecasts for students in your classes',
      'Quiz answers and the misconception behind each wrong answer',
      'Tutor answers waiting for review',
      'Your own private drafts and assigned class modules',
    ],
    never: [
      'Screen time, app usage or bedtime',
      'Private chats between students',
      'Guardian controls or requests',
      'Students outside your classes',
    ],
  },
  trust: {
    overline: 'Trust',
    title: 'Drafted by AI, approved by teachers, verified by code.',
    summary: 'The model never has the final word on a number, and teachers decide what students see.',
    items: [
      { title: 'Solver-checked math', body: 'Code checks math answers. Explanations that fail or score low confidence go to your review queue.' },
      { title: 'Teacher approval & version control', body: 'Generated quizzes stay private drafts until assigned, and live class snapshots stay immutable until you push an update.' },
      { title: 'Shared Laptop Mode & RLS', body: 'Row-level security scopes every teacher to their own classes, and Shared Laptop Mode protects faculty computers with 20-minute idle sign-out.' },
      { title: 'Originals stay private', body: 'Uploaded lesson files are stored privately and opened through 10-minute signed links—shared with students only if you toggle it on.' },
    ],
  },
  cta: {
    title: 'Set up your first class.',
    summary: 'Open the teacher app in your browser or install it on your laptop, create a class, and share the join code.',
  },
};

export default { en };
