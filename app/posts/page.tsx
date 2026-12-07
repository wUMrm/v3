import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { PostList } from '@/components/post-list'
import { Section } from '@/components/section'
import { CATEGORIES, getPostsByCategory } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Posts',
  description: 'Write-ups, team news, guides and archive from the wUMrm CTF team.',
}

const PREVIEW_COUNT = 3

export default function PostsPage() {
  return (
    <>
      <PageHeader
        path="~/posts"
        command="ls"
        title="Posts"
        description={CATEGORIES.map((c) => `${c.id}/`).join('  ')}
      />
      <nav aria-label="Post categories" className="mx-auto max-w-5xl px-4 pt-10">
        <ul className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <li key={category.id}>
              <a
                href={`#${category.id}`}
                className="block border-2 border-border bg-card px-3 py-1 text-sm font-bold hover:border-primary hover:text-primary"
              >
                ./{category.id}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {CATEGORIES.map((category, i) => {
        const posts = getPostsByCategory(category.id)
        return (
          <div key={category.id} id={category.id} className="scroll-mt-20">
            <Section
              id={`${category.id}-title`}
              index={`0x0${i + 1}`}
              label={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`}
              title={category.name}
            >
              <div className="max-w-2xl">
                <p className="mb-5 text-sm text-muted-foreground">{category.description}</p>
                {posts.length > 0 ? (
                  <PostList posts={posts.slice(0, PREVIEW_COUNT)} />
                ) : (
                  <p className="border-2 border-dashed border-border p-5 text-sm text-muted-foreground">
                    {'> nothing here yet_'}
                  </p>
                )}
                {posts.length > PREVIEW_COUNT && (
                  <Link
                    href={`/posts/category/${category.id}`}
                    className="mt-5 inline-block font-bold text-primary underline underline-offset-4 hover:text-accent"
                  >
                    view all {posts.length} {category.name.toLowerCase()}{' '}
                    <span aria-hidden="true">{'-->'}</span>
                  </Link>
                )}
              </div>
            </Section>
          </div>
        )
      })}
    </>
  )
}
