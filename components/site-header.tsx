'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/about', label: 'about' },
  { href: '/members', label: 'members' },
  { href: '/posts', label: 'posts' },
  { href: '/joinus', label: 'joinus' },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-20 border-b-2 border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 text-sm">
        <Link href="/" className="shrink-0 font-bold">
          <span className="text-primary">wumrm</span>
          <span className="hidden text-muted-foreground sm:inline">@minho</span>
          <span className="hidden sm:inline">:~$</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-3 text-xs sm:text-sm md:gap-6">
            {links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={
                      active
                        ? 'bg-primary px-1 text-primary-foreground'
                        : 'px-1 underline-offset-4 hover:text-primary hover:underline'
                    }
                  >
                    <span className="hidden sm:inline">./</span>
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
