import type { Post } from '@/payload-types'

const idOf = (value: Post['category'] | Post['service']) => (value && typeof value === 'object' ? value.id : (value ?? null))

/** Up to three other articles: the same category first, then the same service. */
export function relatedPosts(post: Post, all: Post[]) {
  const others = all.filter((p) => p.id !== post.id)
  const same = (key: 'category' | 'service') => others.filter((p) => idOf(post[key]) !== null && idOf(p[key]) === idOf(post[key]))
  return [...new Set([...same('category'), ...same('service')])].slice(0, 3)
}

export const postsAbout = (serviceId: number, all: Post[]) => all.filter((p) => idOf(p.service) === serviceId).slice(0, 3)
