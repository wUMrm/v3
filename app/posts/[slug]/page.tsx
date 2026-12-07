import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { getAllPosts, getCategory, getPost } from '@/lib/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const byline = [`Written on ${post.displayDate}`, post.author && `by ${post.author}`]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <PageHeader path={`~/posts/${post.category}`} command={`cat ${slug}.md`} title={post.title} description={byline} />
      <article className="mx-auto max-w-5xl px-4 py-12">
        <div className="max-w-2xl">
          {post.tags.length > 0 && (
            <ul className="mb-8 flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="border-2 border-border bg-card px-2 py-0.5 text-xs font-bold uppercase tracking-[0.15em] text-accent"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          )}
          <Markdown content={post.content} />
          <Link
            href={`/posts/category/${post.category}`}
            className="mt-12 inline-block font-bold text-primary underline underline-offset-4 hover:text-accent"
          >
            <span aria-hidden="true">{'<-- '}</span>back to {getCategory(post.category)?.name ?? 'posts'}
          </Link>
        </div>
      </article>
    </>
  )
}
