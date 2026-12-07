import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'

export const metadata: Metadata = {
  title: 'About',
  description: 'wUMrm is a Capture The Flag (CTF) team from the University of Minho, Portugal.',
}

const thanks = [
  {
    name: 'University of Minho',
    note: 'especially the (staff from the) Information Systems Department and the (staff from the) Informatics Department',
    href: 'https://www.uminho.pt',
  },
  { name: 'Professor David Brumley' },
  { name: 'STT', note: 'CTF team' },
  { name: 'xSTF', note: 'CTF team' },
  { name: 'And those we inadvertently may be forgetting to mention.' },
]

const linkClass = 'font-bold text-primary underline underline-offset-4 hover:text-accent'

export default function AboutPage() {
  return (
    <>
      <PageHeader
        path="~/about"
        command="man wumrm"
        title="About"
        description="wumrm(7) · who we are"
      />

      <Section id="name-title" index="0x01" label="name" title="wUMrm — CTF team">
        <div className="max-w-2xl space-y-4 border-l-2 border-primary pl-5 leading-relaxed">
          <p>
            We are <strong>wUMrm</strong>, a Capture The Flag (CTF) team, from University of
            Minho. Our team was created in 2018, but only in 2019 it really started
            participating in CTFs.
          </p>
          <p>
            You can find us here too:{' '}
            <a
              href="https://ctftime.org/team/83433"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              ctftime.org
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          <p>
            If you are interested in security, ctfs, and you want to learn and get involved, you
            can{' '}
            <Link href="/joinus" className={linkClass}>
              Join us
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section id="thanks-title" index="0x02" label="thanks" title={'"Last but not least"'}>
        <p className="mb-6 max-w-2xl leading-relaxed text-muted-foreground">
          {"we'd like to thank to everyone who has helped us along the way - and still does:"}
        </p>
        <ol className="max-w-2xl space-y-5">
          {thanks.map((t, i) => (
            <li key={t.name} className="grid grid-cols-[3.5rem_1fr] gap-3">
              <span className="pt-0.5 text-sm font-bold text-accent">
                0x{(i + 1).toString(16).padStart(2, '0')}
              </span>
              <div>
                <p className="font-bold">
                  {t.href ? (
                    <a href={t.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {t.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    t.name
                  )}
                </p>
                {t.note && <p className="mt-1 text-sm text-muted-foreground">: {t.note}</p>}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-lg font-bold">Thank you all!</p>
      </Section>

      <Section id="contact-title" index="0x03" label="contact" title="Get in touch">
        <p className="max-w-2xl leading-relaxed">
          For more information, feel free to contact us:{' '}
          <a href="mailto:wumrmteam@pm.me" className={linkClass}>
            wumrmteam@pm.me
          </a>
        </p>
      </Section>
    </>
  )
}
