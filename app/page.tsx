import { DirectoryListing } from '@/components/directory-listing'
import { Hero } from '@/components/hero'
import { PostList } from '@/components/post-list'
import { Section } from '@/components/section'
import { getAllPosts } from '@/lib/posts'

export default function Home() {
  return (
    <>
      <Hero />

      <Section id="welcome-title" index="0x01" label="welcome" title="Welcome to our webpage!">
        <div className="max-w-2xl border-2 border-border bg-foreground text-background">
          <div className="border-b border-background/20 px-4 py-2 text-xs text-background/60">
            tail -f status.log
          </div>
          <div className="space-y-2 p-4 text-sm">
            <p>
              [ <span className="text-glow">ok</span> ] team from University of Minho · est. 2018
            </p>
            <p>
              [ <span className="text-glow">ok</span> ] playing CTFs since 2019
            </p>
            <p className="text-lg font-bold">Stay tuned!</p>
            <p aria-hidden="true">
              <span className="text-glow">$</span>{' '}
              <span className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-background" />
            </p>
          </div>
        </div>
      </Section>

      <Section id="index-title" index="0x02" label="index" title="ls -l ~/">
        <DirectoryListing />
      </Section>

      <Section id="latest-title" index="0x03" label="latest" title="Latest post">
        <div className="max-w-2xl">
          <PostList posts={getAllPosts().slice(0, 3)} showCategory />
        </div>
      </Section>
    </>
  )
}
