// Everything the site says lives here, so it's easy to edit in one place.

export const profile = {
  name: 'Kyle Yuen',
  location: 'San Francisco, CA',
  roles: ['Software Engineer', 'Full-Stack Developer', 'Data Analyst', 'AI Enthusiast'],
  tagline:
    'I build full-stack apps and data tools that are fast, useful and a little bit fun, from the database all the way to the last animation.',
  email: 'kyleyuen3@gmail.com',
  github: 'https://github.com/kyleyuen3',
  linkedin: 'https://www.linkedin.com/in/kyleyuen3/',
  portrait: '/photos/hk9.jpg',
}

export const about = [
  "I'm Kyle, a Computer Science graduate (with a minor in Math) from San Francisco State University who loves turning ideas into products people actually use. I work across the stack, from React interfaces to Node and Python back ends, and I'm especially into AI and data-driven tools.",
  "I care about clean code, solving real problems and always learning something new. Outside of work you'll find me traveling, hunting down great restaurants and spending time with friends and family.",
]

export const highlights = [
  { label: 'Education', value: 'B.S. Computer Science, minor in Math, SFSU' },
  { label: 'Focus', value: 'Full-stack, data and AI' },
  { label: 'Based in', value: 'San Francisco' },
]

export const skills = [
  { title: 'Languages', icon: 'code', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C++'] },
  { title: 'Frontend', icon: 'layout', items: ['React', 'Next.js', 'Vite', 'HTML', 'CSS', 'Tailwind'] },
  { title: 'Backend', icon: 'server', items: ['Node.js', 'Express', 'MySQL', 'REST APIs', 'JWT auth'] },
  { title: 'AI & Data', icon: 'spark', items: ['Anthropic (Claude) API', 'Data pipelines', 'Regression models', 'GitHub Actions'] },
] as const

export type Project = {
  title: string
  blurb: string
  points: string[]
  stack: string[]
  github?: string
  live?: string
  gradient: string
}

export const projects: Project[] = [
  {
    title: 'Pins',
    blurb: 'Save and share restaurants and things to do, organized by city, so recommendations come from real people.',
    points: ['Accounts with hashed passwords and JWT sessions', 'Photo uploads, bookmarks and category filters', 'Search by city with autocomplete'],
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Vercel Blob'],
    github: 'https://github.com/kyleyuen3/travel',
    gradient: 'linear-gradient(135deg, #ff5f6d, #ffc371)',
  },
  {
    title: 'Pokémon Card Valuations',
    blurb: 'Tracks the market price of every card in every official set and flags cards that look under- or overvalued.',
    points: ['Daily GitHub Actions job snapshots prices', 'Fair-value regression model', '7 and 30-day trends with sparklines'],
    stack: ['React', 'Python', 'GitHub Actions', 'Data pipeline'],
    github: 'https://github.com/kyleyuen3/Pokemon-Card-Tracker',
    live: 'https://pokemon-card-tracker-three.vercel.app',
    gradient: 'linear-gradient(135deg, #7f5af0, #2cb1ff)',
  },
  {
    title: 'Gator Market',
    blurb: 'A marketplace where SFSU students buy and sell with each other, built with a team for our software engineering course.',
    points: ['Student accounts and listings', 'Wishlist and account management', 'Containerized with Docker and nginx'],
    stack: ['React', 'Vite', 'Tailwind', 'Docker'],
    github: 'https://github.com/kyleyuen3/GatorWebsite',
    gradient: 'linear-gradient(135deg, #8e2de2, #f72585)',
  },
]

// Photos for the scrolling strips on the home page and the /photos gallery.
export const photos = [
  { src: '/photos/hk9.jpg', width: 3024, height: 4032, alt: 'Kyle at night with the Hong Kong skyline' },
  { src: '/photos/IMG_9344.jpg', width: 6048, height: 8064, alt: 'A drink with a view over Hong Kong at sunset' },
  { src: '/photos/kyleSeattle.jpg', width: 1536, height: 2048, alt: 'Kyle in front of a snowy mountain near Seattle' },
  { src: '/photos/hk1.jpg', width: 3024, height: 4032, alt: 'Roast meat with scrambled egg over rice' },
  { src: '/photos/kyleVancouver.jpg', width: 3024, height: 4032, alt: 'Kyle on a suspension bridge in a Vancouver forest' },
  { src: '/photos/tw7.jpg', width: 6048, height: 8064, alt: 'A street lit with string lights in Taiwan' },
  { src: '/photos/hk10.jpg', width: 3024, height: 4032, alt: 'A bowl of creamy ramen with eggs' },
  { src: '/photos/kyleHawaii2022.jpg', width: 3024, height: 4032, alt: 'Kyle standing in the water on a Hawaii beach' },
  { src: '/photos/mukdao.jpg', width: 6048, height: 8064, alt: 'A golden pig statue by Victoria Harbour, Hong Kong' },
  { src: '/photos/tw4.jpg', width: 6048, height: 8064, alt: 'A night market food stall in Taiwan' },
  { src: '/photos/sunsetSF.jpg', width: 4032, height: 3024, alt: 'Sunset over Ocean Beach, San Francisco' },
  { src: '/photos/hk4.jpg', width: 4284, height: 5712, alt: 'A platter of garlic prawns' },
  { src: '/photos/kyleCollegeGrad.jpg', width: 3024, height: 4032, alt: 'Kyle in his graduation gown at the ballpark' },
  { src: '/photos/tw2.jpg', width: 3024, height: 4032, alt: 'Skewers grilling at a Taiwan night market' },
  { src: '/photos/hk8.jpg', width: 3024, height: 4032, alt: 'A cocktail at a moody Hong Kong bar' },
  { src: '/photos/IMG_3235.jpg', width: 4284, height: 5712, alt: 'A pan of chili prawns' },
  { src: '/photos/valentines2026.jpg', width: 3024, height: 4032, alt: 'Kyle at dinner' },
  { src: '/photos/tw5.jpg', width: 6048, height: 8064, alt: 'A bright neon food stand in Taiwan' },
  { src: '/photos/hk7.jpg', width: 4284, height: 5712, alt: 'Claypot rice' },
  { src: '/photos/terrance.jpg', width: 8044, height: 6034, alt: 'Sharing plates with friends' },
  { src: '/photos/hk2.jpg', width: 4284, height: 5712, alt: 'Crispy fried crab' },
  { src: '/photos/tw6.jpg', width: 6048, height: 8064, alt: 'Takoyaki cooking at a night market' },
  { src: '/photos/IMG_9225.jpg', width: 4284, height: 5712, alt: 'Claypot noodles' },
  { src: '/photos/tw1.jpg', width: 4284, height: 5712, alt: 'Beef noodle soup' },
  { src: '/photos/hk3.jpg', width: 4284, height: 5712, alt: 'Stir-fried clams' },
  { src: '/photos/tw3.jpg', width: 3024, height: 4032, alt: 'A plate of crispy scallion pancakes' },
  { src: '/photos/IMG_9226.jpg', width: 4284, height: 5712, alt: 'Stir-fried eggplant' },
  { src: '/photos/hk5.jpg', width: 4284, height: 5712, alt: 'Stir-fried greens' },
  { src: '/photos/IMG_9227.jpg', width: 4284, height: 5712, alt: 'Crispy pan-fried noodles' },
  { src: '/photos/hk6.jpg', width: 4284, height: 5712, alt: 'Steamed fish with scallions' },
  { src: '/photos/IMG_9126.jpg', width: 6048, height: 8064, alt: 'A Cantonese lunch spread' },
]
