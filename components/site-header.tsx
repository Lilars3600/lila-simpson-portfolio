const nav = [
  { href: '#work', label: 'Work' },
  { href: '#how', label: 'How I build' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Say hi' },
]

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-6">
      <a
        href="#top"
        className="font-display text-2xl tracking-wide text-foreground"
        aria-label="Lila Simpson, back to top"
      >
        LS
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
