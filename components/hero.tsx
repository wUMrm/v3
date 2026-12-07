import Image from 'next/image'
import Link from 'next/link'
import { TopoField } from './topo-field'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b-2 border-border">
      <TopoField
        variant="hero"
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
      />
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-4 pb-16 pt-12 md:grid-cols-[1fr_auto] md:pb-20 md:pt-20">
        <div>
          <div className="max-w-md border-2 border-border bg-foreground p-4 text-sm text-background shadow-[6px_6px_0_0_var(--primary)]">
            <p>
              <span className="text-glow">$</span> ssh guest@wumrm.github.io
            </p>
            <p className="mt-1 text-background/70">
              [ <span className="font-bold text-glow">ok</span> ] connected · worm
              propagating through the network
            </p>
          </div>

          <h1 id="hero-title" className="mt-10 text-6xl font-bold leading-none tracking-tighter md:text-8xl">
            w<span className="text-primary">UM</span>rm
          </h1>
          <p className="mt-4 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Capture The Flag team · University of Minho
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link
              href="/joinus"
              className="border-2 border-border bg-primary px-4 py-2 font-bold text-primary-foreground transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--foreground)]"
            >
              ./join_us
            </Link>
            <Link
              href="/about"
              className="border-2 border-border bg-card px-4 py-2 font-bold transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--accent)]"
            >
              cat about.txt
            </Link>
          </div>
        </div>

        <figure className="mx-auto w-52 md:w-64">
          <div className="border-2 border-border bg-card p-4 shadow-[8px_8px_0_0_var(--primary)]">
            <Image
              src="/images/wumrm-logo.png"
              alt="wUMrm logo: a worm coiled around a crimson and white shield bearing a laptop with a skull and crossbones"
              width={1427}
              height={1577}
              priority
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-5 text-center text-xs text-muted-foreground">
            fig. 01 - worm.exe
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
