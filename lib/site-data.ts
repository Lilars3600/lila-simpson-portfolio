export const links = {
  github: 'https://github.com/lilars3600',
  linkedin: 'https://www.linkedin.com/in/lila-simpson',
  resume: '/Lila_Simpson_Resume.pdf' as string | null,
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
  logo: string
}

export const projects: Project[] = [
  {
    name: 'Nourish Your Soul',
    kind: 'App',
    url: 'https://nourish-your-soul.ai.studio',
    displayUrl: 'nourish-your-soul.ai.studio',
    description:
      'A customizable daily habit tracking app designed to support mental and physical wellbeing. Set goals across nutrition, movement, connection and learning, celebrate your progress and view your stats. Complete with mood and energy scales, an optional cycle tracker and space for daily reflection.',
    builtWith: 'Google AI Studio',
    image: '/images/shot-nourish-your-soul.png',
    imageAlt:
      'Nourish Your Soul daily check-in screen with a date picker, goals area, and mood and energy section',
    logo: '/images/logo-nourish-your-soul.png',
  },
  {
    name: 'Wrap It Up',
    kind: 'App',
    url: 'https://wrap-it-up.ai.studio',
    displayUrl: 'wrap-it-up.ai.studio',
    description:
      "A virtual gift wrapping studio. Choose your theme and then pick a box, wrapping paper, ribbon style and a fun background scene. Upload your gift and email the full interactive unwrapping experience to your loved one. Great for giving digital gifts or when your physical gift won't arrive in time.",
    builtWith: 'Google AI Studio',
    image: '/images/shot-wrap-it-up.png',
    imageAlt:
      'Wrap It Up gift wrap customizer with box shapes, paper patterns, and a live preview under a Christmas tree',
    logo: '/images/logo-wrap-it-up.png',
  },
  {
    // Zero-width spaces let the long single-word name wrap cleanly in narrow cards.
    name: 'Spiders\u200Bscrambled\u200Bweb',
    kind: 'Website',
    url: 'https://spidersscrambledweb.com',
    displayUrl: 'spidersscrambledweb.com',
    description:
      'My online shop specializing in one-of-a-kind handmade tie dye, bleach painted and reverse dyed t-shirts. Add ons include fine art prints, zines and buttons. Custom orders welcome. New products drop every third Thursday.',
    builtWith: 'Shopify + Sidekick',
    image: '/images/shot-spidersscrambledweb.png',
    imageAlt:
      'Spidersscrambledweb homepage with a row of colorful tie dye shirts and collection thumbnails',
    logo: '/images/logo-spidersscrambledweb.png',
  },
]
