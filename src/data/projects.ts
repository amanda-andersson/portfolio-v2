export type ProjectData = {
  id: string
  title: string
  category?: string
  description?: string
  technologies?: string[]
  image?: string
  imageAlt?: string
  liveUrl?: string
  githubUrl?: string
}

export const projects: ProjectData[] = [
  {
    id: 'korka-upp',
    title: 'Korka Upp',
    category: 'E-commerce website · Group project',
    description: 'An online wine shop developed as part of a collaborative school project. I was responsible for the order flow, including the shopping cart, checkout, Stripe integration and order confirmation.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Stripe', 'Algolia', 'Resend'],
    image: '/images/projects/korka-upp.webp',
    imageAlt: 'Homepage of the Korka Upp online wine shop',
    liveUrl: 'https://e-shop-gruppuppgift.vercel.app/',
    githubUrl: 'https://github.com/xAlexCode/E-shop-Gruppuppgift',
  },
  {
    id: 'scare-me',
    title: 'Scare Me',
    category: 'Movie discovery app · Personal project',
    description: 'An interactive horror movie picker that helps users decide what to watch. Built around the TMDB API, with animated movie reveals and a custom interface inspired by 90s slasher movies and analog horror.',
    technologies: ['TypeScript', 'Vite', 'HTML', 'CSS', 'TMDB API'],
    image: '/images/projects/scare-me.webp',
    imageAlt: 'Horror-inspired movie picker interface',
    liveUrl: 'https://scare-me.vercel.app/',
    githubUrl: 'https://github.com/amanda-andersson/scare-me',
  },
  {
    id: 'show-tracker',
    title: 'Previously On...',
    category: 'TV show tracker · Individual school project',
    description: 'A personal TV show diary for tracking watchlists, viewing progress and ratings. Built with React and TypeScript, with end-to-end testing using Cypress to ensure reliable user flows.',
    technologies: ['React', 'TypeScript', 'Vite', 'React Router', 'CSS', 'Shelf API', 'Cypress'],
    image: '/images/projects/show-tracker.webp',
    imageAlt: 'Previously On TV show diary displaying a collection of TV shows',
    liveUrl: 'https://show-tracker-wheat.vercel.app/',
    githubUrl: 'https://github.com/amanda-andersson/show-tracker',
  },
]
