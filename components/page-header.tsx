import { TopoField } from './topo-field'

type PageHeaderProps = {
  path: string
  command: string
  title: string
  description: string
}

export function PageHeader({ path, command, title, description }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b-2 border-border">
      <TopoField
        variant="hero"
        className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-70 [mask-image:linear-gradient(to_left,black_30%,transparent)] md:w-2/3"
      />
      <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-12 md:pb-14 md:pt-16">
        <p className="text-sm text-muted-foreground">
          <span className="text-primary">wumrm@minho</span>:{path}$ {command}
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-tighter md:text-7xl">{title}</h1>
        <p className="mt-3 max-w-xl text-sm uppercase tracking-[0.2em] text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  )
}
