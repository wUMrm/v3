import Link from 'next/link'

const entries = [
  { href: '/about', name: 'about/', description: 'who we are & who helped us' },
  { href: '/members', name: 'members/', description: 'active and "retired" members' },
  { href: '/posts', name: 'posts/', description: 'news and announcements' },
  { href: '/joinus', name: 'joinus/', description: 'how to join the team' },
]

export function DirectoryListing() {
  return (
    <ul className="max-w-2xl border-2 border-border bg-card text-sm">
      {entries.map((entry) => (
        <li key={entry.href} className="border-b border-border/20 last:border-b-0">
          <Link
            href={entry.href}
            className="group flex items-baseline gap-4 px-4 py-3 transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <span className="hidden text-muted-foreground group-hover:text-primary-foreground/70 sm:inline">
              drwxr-xr-x
            </span>
            <span className="w-24 shrink-0 font-bold text-primary group-hover:text-primary-foreground">
              {entry.name}
            </span>
            <span className="text-muted-foreground group-hover:text-primary-foreground">
              {entry.description}
            </span>
            <span aria-hidden="true" className="ml-auto">
              {'-->'}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
