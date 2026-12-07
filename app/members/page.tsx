import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { Section } from '@/components/section'
import { activeMembers, type Member, retiredMembers } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Members',
  description: 'Active and retired members of the wUMrm CTF team.',
}

function MemberList({ dir, members }: { dir: string; members: Member[] }) {
  if (members.length === 0) {
    return (
      <div className="max-w-2xl border-2 border-border bg-foreground p-4 text-sm text-background">
        <p>
          <span className="text-glow">$</span> ls -l {dir}/
        </p>
        <p className="mt-1 text-background/70">total 0 · roster being compiled, stay tuned</p>
      </div>
    )
  }

  return (
    <ul className="grid max-w-2xl gap-3 sm:grid-cols-2">
      {members.map((m) => (
        <li key={m.handle} className="border-2 border-border bg-card px-4 py-3">
          <p className="font-bold text-primary">{m.handle}</p>
          {m.role && <p className="text-sm text-muted-foreground">{m.role}</p>}
        </li>
      ))}
    </ul>
  )
}

export default function MembersPage() {
  return (
    <>
      <PageHeader
        path="~/members"
        command="who"
        title="Members"
        description="the hosts we have infected"
      />
      <Section id="active-title" index="0x01" label="active" title="Active Members">
        <MemberList dir="active" members={activeMembers} />
      </Section>
      <Section id="retired-title" index="0x02" label="retired" title={'"Retired" Members'}>
        <MemberList dir="retired" members={retiredMembers} />
      </Section>
    </>
  )
}
