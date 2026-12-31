// Static portfolio data. Replaces the former Vuex store — the data never
// changes at runtime, so a plain module is the simplest SSR/SSG-safe source.
//
// Adding a quest is one object here plus its images in /public/img. Only `id`,
// `company`, `title`, `overview` and `projectType` are required:
// - `headline`: the short line under the title on the homepage card — broad
//   and punchy; the specifics belong in `stats` and `wins` on the quest page.
// - `stats` (0–3, real and sourced numbers only).
// - `wins`: one-liners, shown as "Key wins" on main quests and "Highlights" on
//   side quests.
// - `clients` ({ name, logo }): a "Notable clients" row of small white logos —
//   for quests about the work rather than one company.
// - `logo` / `backgroundImage`: without a logo the company name is set as a
//   wordmark; without a banner the card shows its loading dots and the page
//   drops its hero.
// - `imageFocus`: where to hold the banner on phones, as a horizontal
//   background-position ('0%' left edge, '100%' right edge). Phone cards show
//   only the middle ~40% of a 1744x512 banner, so set this when the subject
//   sits off-center. Leave it out and phones center the banner like desktop.
// - `overview` can hold several paragraphs, split by a blank line ('\n\n').
// - `figure` ({ src, alt, caption }): one tall image, like a phone screen,
//   shown after the highlights.

export const projects = [
  {
    id: 'certifid',
    company: 'CertifID',
    role: 'Director of Product',
    stage: 'Series C',
    timeline: '2019 – now',
    title: 'Designing a future safe from wire fraud.',
    headline: 'Seed to Series C',
    backgroundImage: '/img/certifid.jpg',
    logo: '/img/certifid-logo.svg',
    stats: [
      { value: '~60%', label: 'of billable volume from new products beyond our core' },
      { value: '7-figure', label: 'ARR in year one for a new product launch' },
    ],
    overview: 'At CertifID, I collaborate with some of the most talented and driven individuals I know. Joining early in its journey felt like a continuation of my entrepreneurial path, and working with such a talented team on a powerful mission has been the magic I\'ve been looking for.',
    wins: [
      'Built the product design function and design system from scratch.',
      'Led our first major redesign early on, which set the foundation for the product as it scaled.',
      'Helped launch our biggest product at the time, which has been our highest-volume product ever since.',
      'Partnered with the team to take several new products from concept to launch, each growing into a meaningful share of our volume.',
      'Led our second redesign more recently, a company-wide effort that rebuilt our platform on a modern foundation. Every request now runs on it, and about 90% of customers have the new experience turned on.',
    ],
    links: [
      { label: 'Website', url: 'https://certifid.com' },
      { label: 'Series C', url: 'https://www.businesswire.com/news/home/20250715516305/en/CertifID-Raises-%2447.5-Million-Series-C-Led-by-Centana-Growth-Partners' },
      { label: 'Client Experience launch', url: 'https://www.certifid.com/article/the-new-client-experience' },
    ],
    projectType: 'main',
  },
  {
    id: 'inhouse',
    company: 'InHouse',
    role: 'Co-founder & CEO',
    stage: 'Seed',
    timeline: '2014 – 2019',
    title: 'Collaborating with transparency in the home buying process.',
    headline: 'Co-founded and scaled to 27 states',
    backgroundImage: '/img/inhouse.jpg',
    imageFocus: '60%',
    logo: '/img/inhouse-logo.svg',
    stats: [
      { value: '27', label: 'states' },
      { value: '2,000+', label: 'users' },
      { value: '1/3', label: 'lower co-marketing costs' },
    ],
    overview: 'At InHouse, I co-founded and scaled a college side-gig into a national provider for top mortgage brands in the US. Although we eventually closed the business, the invaluable lessons learned continue to shape my career and decision-making.',
    wins: [
      'Raised a seed round led by the Arizona Founders Fund, its first Tucson investment.',
      'Partnered with Top 20 national mortgage brands, plus customers like Long Realty.',
      'Built NLIST, a white-label platform for NOVA Home Loans that automated co-branded, RESPA-compliant marketing for its loan officers.',
    ],
    links: [
      { label: 'Website (archived)', url: 'https://web.archive.org/web/20180525031450/https://getinhouse.io/' },
      { label: 'Tucson.com', url: 'https://tucson.com/business/article_cf74558c-5f18-552b-81a0-cf60679257cf.html' },
    ],
    projectType: 'main',
  },
  {
    id: 'fractional',
    company: 'Fractional Product',
    role: 'Product & Design Advisor',
    stage: 'Fractional',
    timeline: 'Ongoing',
    title: 'Product, design, and frontend for teams that need a builder.',
    headline: 'From napkin sketch to shipped product',
    backgroundImage: '/img/fractional.jpg',
    overview: 'Selected advisory work helping early-stage companies turn napkin sketch ideas into products people use, from product strategy and design through functional frontends.',
    clients: [
      { name: 'Nova Credit', logo: '/img/novacredit-logo.svg' },
      { name: 'Homeward', logo: '/img/homeward-logo.svg' },
      { name: 'GivingData', logo: '/img/givingdata-logo.svg' },
    ],
    links: [
      { label: 'Work with me', url: 'mailto:luis@luispalomares.com' },
      { label: 'Dribbble', url: 'https://dribbble.com/luispalomares' },
    ],
    projectType: 'main',
  },
  {
    id: 'homeservices',
    company: 'HomeServices of America',
    role: 'Product Designer',
    stage: 'Innovation Lab',
    timeline: '2019',
    title: 'Agent websites and a CRM for a family of brokerage brands.',
    headline: 'Built for 42,000+ agents',
    backgroundImage: '/img/homeservices.jpg',
    logo: '/img/homeservices-logo.svg',
    stats: [
      { value: '42,000+', label: 'agents across its brands' },
      { value: '7', label: 'pilot brokerages in the beta roll-out' },
    ],
    overview: 'Merlin Labs is an innovation lab formed by HomeServices of America to design and build digital products for its 42,000+ real estate agents. I joined its product design team, bringing years of real estate experience to help create a platform that empowers agents with modern technology and makes buying and selling a home delightful and simple for consumers.',
    wins: [
      'Key contributor to the platform\'s custom agent websites and CMS, and its Salesforce-powered CRM, transaction management, and accounting.',
    ],
    links: [
      { label: 'Website', url: 'https://www.homeservices.com' },
    ],
    projectType: 'main',
  },
  {
    id: 'llu',
    company: 'llü',
    role: 'Producer',
    stage: 'Music',
    timeline: '2007 – now',
    title: 'Dance music, written and produced as llü.',
    headline: 'Three singles out, Buena Suerte up next',
    backgroundImage: '/img/llu.jpg',
    logo: '/img/llu-logo.svg',
    stats: [
      { value: '3', label: 'singles out' },
    ],
    overview: 'llü is my music project. I\'ve made music and beats since 2007 under a few artist names, with 7th Street Records as the constant. I write and produce dance music and illustrate the artwork. La Luna, El Diablito and El Cotorro open Buena Suerte, a nine-song record where every song is a card, with the rest due in early 2027.',
    wins: [
      'Singles: La Luna (2024), El Diablito (2025), and El Cotorro (2025).',
      'Arreglo started here, as a tool to finish these songs.',
    ],
    links: [
      { label: '7thst.music', url: 'https://7thst.music' },
      { label: 'Spotify', url: 'https://open.spotify.com/artist/1t00W56dAWaTPJ7YcRwY91' },
      { label: 'SoundCloud', url: 'https://soundcloud.com/llu-official' },
    ],
    projectType: 'side',
  },
  {
    id: 'reflip',
    company: 'reflip',
    role: 'Founder & Developer',
    stage: 'Side Project',
    timeline: '2026 – now',
    title: 'An iPhone app that turns a video you film into a beat you can play.',
    headline: 'Remix anything with Reflip',
    backgroundImage: '/img/reflip.jpg',
    logo: '/img/reflip-logo.svg',
    stats: [
      { value: '4 weeks', label: 'from idea to beta' },
    ],
    overview: 'Reflip is an iPhone app that turns a video you film into a beat you can play. It cuts the video into eight pads and adds eight drums. Tap them until you like what you hear, then post it.\n\nThe idea behind it is that everything is a remix. Other people on Reflip can flip your beat into their own, and your name stays on the original.\n\nIt\'s invite only for now, by request, and I\'m inviting artists and creators first.',
    wins: [
      'Add up to four of your own clips when you flip someone else\'s beat.',
      'Every flip names the one it came from, so credit stays with the original.',
      'A Reflip drum kit for every genre, from lo-fi to drum and bass.',
      'Profiles with a picture, a bio and a link, and a search to find people to follow.',
      'A notification when someone flips your flip.',
      'The first 100 people to post a flip become founding creators, with a mark on their profile and every flip they post.',
      'Share a flip as a link that plays in any browser, or save it as a video for Instagram or TikTok.',
    ],
    links: [
      { label: 'reflip.me', url: 'https://reflip.me' },
      { label: 'Request iOS invite', url: 'https://reflip.me/#join' },
      { label: 'Design system', url: 'https://reflip.me/design' },
    ],
    projectType: 'side',
  },
  {
    id: 'hearth',
    company: 'hearth',
    role: 'Product & Design',
    stage: 'Side Project',
    timeline: '2026',
    title: 'An AI agent that runs our home from iMessage.',
    headline: 'Lives in our messages and sends cards to act on',
    backgroundImage: '/img/hearth.jpg',
    logo: '/img/hearth-logo.svg',
    overview: 'hearth is an AI agent that runs our home from our messages. It texts us cards in iMessage, like a grocery order to approve or a repair to handle, and each card opens a screen made for that task.\n\nIt keeps our lists, groceries, pet care and house records in one place, plans meals and tracks maintenance. It syncs with Apple Reminders and builds and maintains its own app.\n\nIt buys only what one of us approves, and it can\'t read our passwords or add a payment card.',
    wins: [
      'Sends cards in iMessage: an order to approve, a decision to make, a task to mark done.',
      'Each card opens a screen built for that task, so the app changes with what needs doing.',
      'Tracks the house, appliances, paint colors, pets and family plans.',
      'Plans meals, keeps the pantry and saves the recipes we share with it.',
      'Before it places a grocery order, it texts us the items, total, pickup time and which card it will use, and orders only after one of us says yes. If the order changes, it asks again.',
      'It can\'t read our passwords or saved keys, and it can\'t add or change a payment card.',
      'Each of us signs in with a passkey, and the app shows nothing to anyone who isn\'t signed in.',
      'Syncs with Apple Reminders, and builds and maintains its own app.',
    ],
    links: [
      { label: 'Design system', url: 'https://ztfo-mo.github.io/hearth-design/' },
    ],
    projectType: 'side',
  },
  {
    id: 'arreglo',
    company: 'Arreglo.ai',
    role: 'Founder & Developer',
    stage: 'Side Project',
    timeline: '2024 – now',
    title: 'AI-powered music arrangement generator for Figma.',
    headline: 'Live on Figma, with a VST beta waitlist',
    backgroundImage: '/img/arreglo-ai.jpg',
    imageFocus: '95%',
    logo: '/img/arreglo-ai-logo.svg',
    stats: [
      { value: 'Live', label: 'on Figma Community' },
    ],
    overview: 'Arreglo started as a personal tool I built to help me finish songs. I was getting stuck on arrangements and decided to create an AI-powered tool that could take my track ideas and turn them into complete arrangement concepts in minutes. What began as a solution for my own workflow became polished enough to share as a Figma plugin, helping other musicians overcome the same creative blocks I was facing.',
    wins: [
      'A working beta of a VST plugin that brings Arreglo into the DAW.',
    ],
    links: [
      { label: 'Website', url: 'https://arreglo.ai' },
      { label: 'Figma Community', url: 'https://www.figma.com/community/plugin/1473434918581718662/arreglo' },
    ],
    projectType: 'side',
  },
  {
    id: 'archipelago',
    company: 'Archipelago',
    role: 'Co-founder & Developer',
    stage: 'Side Project',
    timeline: '2025 – now',
    title: 'Helping craft vendors find their next great market.',
    headline: 'AI agents mapping craft markets',
    backgroundImage: '/img/archipelago.jpg',
    imageFocus: '5%',
    overview: 'Archipelago is a vendor-first craft market directory. We help vendors discover markets, read honest reviews from other sellers, and make data-driven decisions about where to sell their products. It\'s in closed alpha, gathering market data across states and major cities.',
    wins: [
      'An agent pipeline that discovers and enriches markets, with a hard monthly cost cap.',
      'A review queue, so nothing publishes unchecked.',
    ],
    projectType: 'side',
  },
]

export function useProjects() {
  const getProject = (id) => projects.find((project) => project.id === id)

  return { projects, getProject }
}
