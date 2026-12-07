import { TopoField } from './topo-field'

const socials = [
  { href: 'https://github.com/wUMrm', label: 'github' },
  { href: 'https://www.twitter.com/wumrm_', label: 'twitter' },
  { href: 'https://ctftime.org/team/83433', label: 'ctftime' },
]

export function SiteFooter() {
  return (
    <footer className="mt-16">
      <TopoField variant="band" className="h-24 md:h-32" />
      <div className="bg-foreground text-background">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p className="text-background/70">
            © {new Date().getFullYear()} wUMrm · University of Minho ·{' '}
            <span className="text-glow">propagating since 2018</span>
          </p>
          <ul className="flex flex-wrap gap-4">
            {socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-glow hover:underline"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:wumrmteam@pm.me"
                className="underline-offset-4 hover:text-glow hover:underline"
              >
                wumrmteam@pm.me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
