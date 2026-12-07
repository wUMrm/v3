import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/page-header'
import { PostList } from '@/components/post-list'
import { Section } from '@/components/section'
import { CATEGORIES, getCategory, getPostsByCategory } from '@/lib/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.id }))
}

type Props = { params: Promise<{ category: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category)
  if (!category) return {}
  return { title: category.name, description: category.description }
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category)
  if (!category) notFound()

  const posts = getPostsByCategory(category.id)

  return (
    <>
      <PageHeader
        path={`~/posts/${category.id}`}
        command="ls -t"
        title={category.name}
        description={category.description}
      />
      <Section id="category-posts-title" index="0x01" label="newest first" title={`All ${category.name}`}>
        <div className="max-w-2xl">
          {posts.length > 0 ? (
            <PostList posts={posts} />
          ) : (
            <p className="border-2 border-dashed border-border p-5 text-sm text-muted-foreground">
              {'> nothing here yet_'}
            </p>
          )}
          <Link
            href="/posts"
            className="mt-10 inline-block font-bold text-primary underline underline-offset-4 hover:text-accent"
          >
            <span aria-hidden="true">{'<-- '}</span>back to posts
          </Link>
        </div>
      </Section>
    </>
  )
}
