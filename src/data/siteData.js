// Central store URLs — replace `#` with live App Store & Google Play URLs once published.
export const CODSYNC_LINKS = {
  appStoreUrl: '#',
  playStoreUrl: '#',
  supportEmail: 'mohitxdev@gmail.com',
};

export const PLATFORMS = [
  { name: 'LeetCode', bg: 'rgba(255,161,22,0.14)', key: 'leetcode' },
  { name: 'Codeforces', bg: 'rgba(96,165,250,0.14)', key: 'codeforces' },
  { name: 'CodeChef', bg: 'rgba(212,165,126,0.14)', key: 'codechef' },
  { name: 'GeeksforGeeks', bg: 'rgba(0,184,163,0.14)', key: 'gfg' },
  { name: 'HackerRank', bg: 'rgba(52,211,153,0.14)', key: 'hackerrank' },
  { name: 'AtCoder', bg: 'rgba(229,231,235,0.12)', key: 'atcoder' },
];

export const FEATURES = [
  {
    key: 'pulse',
    tone: 'brand',
    title: 'Unified Pulse Score',
    description:
      'Combine solved counts, difficulty weights, streaks, and contest ratings across all six platforms into one clear score.',
  },
  {
    key: 'analytics',
    tone: 'success',
    title: 'Rating Curves & Heatmap',
    description:
      'Switch smoothly between LeetCode, Codeforces, CodeChef, and AtCoder rating histories alongside your 6-month submission heatmap.',
  },
  {
    key: 'contests',
    tone: 'brand',
    title: 'Contest Radar & Alerts',
    description:
      'Browse upcoming rounds in List or Calendar view, set 5m / 10m / 30m push reminders, and jump straight to contest registration.',
  },
  {
    key: 'verify',
    tone: 'success',
    title: 'One-Time Verification',
    description:
      'Only verified accounts appear on dashboards and leaderboards, keeping rankings authentic and spam-free.',
  },
  {
    key: 'leaderboard',
    tone: 'brand',
    title: 'Global & College Ranks',
    description:
      'Pick from 1,200+ Indian colleges with offline-fast search and see where you rank globally or inside your campus.',
  },
  {
    key: 'sync',
    tone: 'success',
    title: 'Smart Sync & Themes',
    description:
      'Refresh every verified platform on demand with a live 10-minute cooldown timer, plus automatic 6-hour sync in light or dark mode.',
  },
];

export const SCREENSHOTS = [
  { src: '/assets/screens/home.png', alt: 'CodSync Home Dashboard', caption: 'Pulse Dashboard' },
  { src: '/assets/screens/analytics.png', alt: 'CodSync Rating Curves and Heatmap', caption: 'Rating Curves' },
  { src: '/assets/screens/contests.png', alt: 'CodSync Upcoming Contests', caption: 'Contest Radar' },
  { src: '/assets/screens/leaderboards.png', alt: 'CodSync Global and College Leaderboards', caption: 'Leaderboards' },
  { src: '/assets/screens/verify.png', alt: 'CodSync One-Time Handle Verification', caption: 'Verify Handle' },
];

export const VERIFICATION_STEPS = [
  {
    step: 1,
    title: 'Sign in & pick your college',
    description:
      'Authenticate with Google, enter your name, and select or type your college name to join your campus leaderboard.',
  },
  {
    step: 2,
    title: 'Paste your one-time code',
    description:
      'Copy the clean lowercase code into your public profile Name or First name field (never your password).',
    code: 'cs7k4q2m',
  },
  {
    step: 3,
    title: 'Check & restore your name',
    description:
      'Tap Check now. Once your handle shows the Verified badge, you can restore your original profile name right away.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How do I verify my coding platform handle?',
    answer:
      'Open the Coding Profiles tab, add your username, and tap Verify to get a lowercase code (e.g. cs7k4q2m).',
    bullets: [
      { label: 'LeetCode, CodeChef, GeeksforGeeks:', text: 'Set your profile Name to the code and save.' },
      { label: 'Codeforces:', text: 'Go to Profile → Settings → Social, set your First name to the code, and save.' },
      { label: 'HackerRank:', text: 'Set your profile First name to the code and save.' },
      { label: 'AtCoder:', text: 'Set your Affiliation in General Settings to the code and save.' },
    ],
    closing: 'Come back to CodSync and tap Check now. You can restore your original name immediately afterward.',
  },
  {
    question: 'Why are stats hidden until a platform is verified?',
    answer:
      "To keep leaderboards authentic and prevent anyone from claiming someone else's competitive programming handle, CodSync only displays stats, rating curves, and scores for verified platforms.",
  },
  {
    question: 'It says "handle not found" when linking my profile — why?',
    answer:
      'Double-check your exact username spelling (without @ or full URLs), and make sure your coding profile visibility is set to Public rather than Private on that platform.',
  },
  {
    question: 'How does the Sync cooldown timer work?',
    answer:
      'Tapping Sync on Home or Coding Profiles refreshes every verified platform simultaneously and starts a 10-minute cooldown timer before the next manual refresh. Background sync also refreshes stats automatically every 6 hours.',
  },
  {
    question: 'My college is missing from the dropdown — what should I do?',
    answer:
      'Simply type your full college name into the College field and tap Use "...". You can also update your college anytime from Profile → Edit Profile.',
  },
  {
    question: 'How do I permanently delete my CodSync account and data?',
    answer:
      'Open Profile → Settings (⚙) → Delete account inside the app to permanently remove your profile, verified handles, stats, and notification tokens immediately. You can also email mohitxdev@gmail.com.',
  },
];
