import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'
import { JOIN_FORM_URL } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Join us',
  description: 'Join wUMrm, the CTF team of the University of Minho. No technical prerequisites.',
}

const conditions = [
  'to be a student or an alumni of the University of Minho',
  'must respect our Code of Conduct [Ethics]',
  'the will and the commitment to learn and to participate!',
]

export default function JoinUsPage() {
  return (
    <>
      <PageHeader
        path="~/joinus"
        command="./join.sh"
        title="Join us"
        description="no technical prerequisites"
      />

      <Section id="requirements-title" index="0x01" label="requires" title="There is no technical prerequisite to join our team.">
        <p className="mb-5 max-w-2xl leading-relaxed text-muted-foreground">
          The only necessary conditions are:
        </p>
        <ul className="max-w-2xl space-y-3">
          {conditions.map((c, i) => (
            <li key={c} className="flex gap-3 border-2 border-border bg-card px-4 py-3">
              <span className="font-bold text-accent">[{i + 1}]</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="apply-title" index="0x02" label="apply" title="Fill the form, we take care of the rest.">
        <a
          href={JOIN_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-full max-w-md items-center justify-between gap-6 border-2 border-border bg-primary px-6 py-5 text-lg font-bold text-primary-foreground shadow-[6px_6px_0_0_var(--foreground)] transition-transform hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_0_var(--accent)]"
        >
          <span>Open the join form</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            {'-->'}
          </span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <p className="mt-4 text-xs text-muted-foreground">opens forms.app in a new tab</p>
      </Section>
    </>
  )
}
