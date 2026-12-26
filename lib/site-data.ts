export const links = {
  github: 'https://github.com/lilars3600',
  linkedin: 'https://www.linkedin.com/in/lila-simpson',
  // Set to '/resume.pdf' once the PDF is added to /public.
  resume: null as string | null,
}

export type Project = {
  name: string
  kind: 'Website' | 'App'
  url: string
  displayUrl: string
  description: string
  builtWith: string
  image: string
  imageAlt: string
}

export const projects: Project[] = [
  {
    // Zero-width spaces let the long single-word name wrap cleanly in narrow cards.
    name: 'Spiders\u200Bscrambled\u200Bweb',
    kind: 'Website',
    url: 'https://spidersscrambledweb.com',
    displayUrl: 'spidersscrambledweb.com',
    description:
      'My online shop for handmade tie dye and bleached t-shirts, cyanotypes, prints, zines, and buttons, with custom orders and new drops every third Thursday.',
    builtWith: 'Shopify + Sidekick',
    image: '/images/project-spiders.png',
    imageAlt: 'Cartoon spider holding up a tie dye t-shirt in front of a web',
  },
  {
    name: 'Wrap It Up',
    kind: 'App',
    url: 'https://wrap-it-up.ai.studio',
    displayUrl: 'wrap-it-up.ai.studio',
    description:
      'A virtual gift studio. Pick a box shape, wrapping paper, ribbon, and bow, then choose a cozy winter scene for the unwrapping.',
    builtWith: 'Google AI Studio',
    image: '/images/project-wrap.png',
    imageAlt: 'Cartoon gift box with a big ribbon bow and falling snowflakes',
  },
  {
    name: 'Nourish Your Soul',
    kind: 'App',
    url: 'https://nourish-your-soul.ai.studio',
    displayUrl: 'nourish-your-soul.ai.studio',
    description:
      'A gentle daily check-in for goals across nutrition, movement, and nature, with a mood and energy scale, an optional cycle tracker, and space for reflection.',
    builtWith: 'Google AI Studio',
    image: '/images/project-nourish.png',
    imageAlt: 'Cartoon sprout in a pot holding a small journal',
  },
]
