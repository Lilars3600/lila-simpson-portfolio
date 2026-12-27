import Image from 'next/image'

const nav = [
  { href: '#work', label: 'My Projects' },
  { href: '#how', label: 'My Process' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Connect' },
]

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-6">
      <a
        href="#top"
        className="focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50 rounded-lg inline-block"
        aria-label="Lila Simpson, back to top"
      >
        <Image
          src="/assets/aistudio/LRS_Demo_Logo_36f68bf7.png"
          alt="LRS Logo"
          width={80}
          height={80}
          className="size-20 object-contain"
        />
      </a>
      <nav aria-label="Main">
        <ul className="flex flex-wrap items-center justify-end gap-x-5 gap-y-1 text-sm font-medium">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="underline-offset-4 decoration-2 decoration-primary hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
