import Link from 'next/link'
import type { Post } from '@/lib/posts'

export function PostList({ posts, showCategory = false }: { posts: Post[]; showCategory?: boolean }) {
  return (
    <ul className="space-y-4">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/posts/${post.slug}`}
            className="group block border-2 border-border bg-card p-5 transition-transform hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--primary)]"
          >
            <p className="flex flex-wrap gap-x-3 text-xs uppercase tracking-[0.2em]">
              <time dateTime={post.date} className="text-accent">
                {post.date}
              </time>
              {showCategory && <span className="text-muted-foreground">./{post.category}</span>}
            </p>
            <h3 className="mt-1 text-xl font-bold group-hover:text-primary">{post.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
            <p className="mt-4 text-sm font-bold text-primary">
              read more <span aria-hidden="true">{'-->'}</span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
