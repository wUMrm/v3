import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

/*
 * Posts live as Markdown files in /content/posts.
 * The filename becomes the URL: content/posts/my-writeup.md -> /posts/my-writeup
 * Files starting with "_" (e.g. _template.md) are ignored.
 * See content/README.md for the full guide.
 */
const POSTS_DIR = path.join(process.cwd(), 'content', 'posts')

/*
 * Each post declares `category:` in its frontmatter using one of these ids.
 * To add a new area, add an entry here — /posts and /posts/category/<id> pick it up automatically.
 */
export const CATEGORIES = [
  {
    id: 'writeups',
    name: 'Write-ups',
    description: 'Challenge solutions from the CTFs we play.',
  },
  {
    id: 'team-log',
    name: 'Team Log',
    description: 'News about the team, events and competitions.',
  },
  {
    id: 'guides',
    name: 'Guides',
    description: 'Tutorials, tooling and resources for getting better.',
  },
  {
    id: 'archive',
    name: 'Archive',
    description: 'Older posts and reference documents.',
  },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']
export type Category = (typeof CATEGORIES)[number]

const DEFAULT_CATEGORY: CategoryId = 'team-log'

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((category) => category.id === id)
}

function toCategoryId(value: unknown): CategoryId {
  return getCategory(String(value ?? ''))?.id ?? DEFAULT_CATEGORY
}

export type Post = {
  slug: string
  title: string
  category: CategoryId
  date: string
  displayDate: string
  excerpt: string
  tags: string[]
  author?: string
}

export type PostWithContent = Post & { content: string }

function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value ?? '')
}

function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function readPost(fileName: string): PostWithContent | null {
  const slug = fileName.replace(/\.mdx?$/, '')
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), 'utf8')
  const { data, content } = matter(raw)

  if (data.draft === true) return null

  const date = toDateString(data.date)
  return {
    slug,
    title: String(data.title ?? slug),
    category: toCategoryId(data.category),
    date,
    displayDate: formatDate(date),
    excerpt: String(data.excerpt ?? ''),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: data.author ? String(data.author) : undefined,
    content,
  }
}

function postFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith('_'))
}

export function getAllPosts(): Post[] {
  return postFiles()
    .map(readPost)
    .filter((post): post is PostWithContent => post !== null)
    .map(({ content: _content, ...meta }) => meta)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPostsByCategory(id: CategoryId): Post[] {
  return getAllPosts().filter((post) => post.category === id)
}

export function getPost(slug: string): PostWithContent | null {
  const file = postFiles().find((f) => f.replace(/\.mdx?$/, '') === slug)
  return file ? readPost(file) : null
}
