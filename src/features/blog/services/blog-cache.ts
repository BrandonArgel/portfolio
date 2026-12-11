import { revalidateTag, unstable_cache } from 'next/cache'
import { cache } from 'react'
import { revalidateLocalizedPaths } from '@/lib/actions/revalidate-localized-paths'
import { okay, type Result } from '@/utils/result'
import type { BlogCategory, BlogPost, DatabaseError, PostQueryError } from '../types'
import {
  countTotalPublishedPosts,
  getAllCategories,
  getAllPublishedPostsForSitemap,
  getPostTranslationsByGroupId,
  getPublishedPostBySlug,
  getPublishedPosts,
  type PaginatedPosts,
  type PublishedPostsOptions,
  type SitemapPost,
} from './posts-query-service'

/** Fallback TTL (seconds) for cached blog queries; invalidated immediately on mutation. */
const BLOG_CACHE_REVALIDATE_SECONDS = 3600

export const BLOG_CACHE_TAGS = {
  posts: 'blog:posts',
  categories: 'blog:categories',
  post: (slug: string) => `blog:post:${slug}`,
  localePosts: (locale: string) => `blog:posts:${locale}`,
} as const

function reviveDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value)
}

function reviveBlogPostDates(post: BlogPost): BlogPost {
  return {
    ...post,
    createdAt: reviveDate(post.createdAt),
    updatedAt: reviveDate(post.updatedAt),
  }
}

export async function getCachedPublishedPosts(
  options: PublishedPostsOptions & { locale?: string } = {},
): Promise<Result<PaginatedPosts, DatabaseError>> {
  const { categorySlug, searchQuery, page = 1, limit = 9, sortBy = 'latest', locale } = options

  // Avoid caching arbitrary user search queries so they don't bloat the cache key space.
  if (searchQuery?.trim()) {
    return getPublishedPosts({ categorySlug, searchQuery, page, limit, sortBy })
  }

  const tags: string[] = [BLOG_CACHE_TAGS.posts]
  if (locale) {
    tags.push(BLOG_CACHE_TAGS.localePosts(locale))
  }

  const fetchCached = unstable_cache(
    () => getPublishedPosts({ categorySlug, page, limit, sortBy }),
    [
      'blog',
      'published-posts',
      locale ?? 'all',
      categorySlug ?? '',
      String(page),
      String(limit),
      sortBy,
    ],
    {
      revalidate: BLOG_CACHE_REVALIDATE_SECONDS,
      tags,
    },
  )

  return fetchCached()
}

export async function getCachedAllCategories(
  locale: string,
): Promise<Result<BlogCategory[], DatabaseError>> {
  const fetchCached = unstable_cache(
    () => getAllCategories(locale),
    ['blog', 'categories', locale],
    {
      revalidate: BLOG_CACHE_REVALIDATE_SECONDS,
      tags: [
        BLOG_CACHE_TAGS.categories,
        BLOG_CACHE_TAGS.posts,
        BLOG_CACHE_TAGS.localePosts(locale),
      ],
    },
  )

  return fetchCached()
}

export async function getCachedTotalPublishedPosts(locale: string): Promise<number> {
  const fetchCached = unstable_cache(
    () => countTotalPublishedPosts(locale),
    ['blog', 'post-count', locale],
    {
      revalidate: BLOG_CACHE_REVALIDATE_SECONDS,
      tags: [BLOG_CACHE_TAGS.posts, BLOG_CACHE_TAGS.localePosts(locale)],
    },
  )

  return fetchCached()
}

/**
 * Cached published post lookup by `(locale, slug)`, deduplicated per request via React `cache`
 * so `generateMetadata` and `BlogPostPage` share a single lookup while reusing the Data Cache
 * across requests.
 */
export const getCachedPublishedPostBySlug = cache(
  async (slug: string, locale: string): Promise<Result<BlogPost, PostQueryError>> => {
    const fetchCached = unstable_cache(
      () => getPublishedPostBySlug(slug, locale),
      ['blog', 'post', locale, slug],
      {
        revalidate: BLOG_CACHE_REVALIDATE_SECONDS,
        tags: [
          BLOG_CACHE_TAGS.posts,
          BLOG_CACHE_TAGS.post(slug),
          BLOG_CACHE_TAGS.localePosts(locale),
        ],
      },
    )

    const [err, post] = await fetchCached()
    if (err) return [err, null]

    return okay(reviveBlogPostDates(post))
  },
)

export async function getCachedPostTranslationsByGroupId(translationGroupId: string) {
  const fetchCached = unstable_cache(
    () => getPostTranslationsByGroupId(translationGroupId),
    ['blog', 'translations', translationGroupId],
    {
      revalidate: BLOG_CACHE_REVALIDATE_SECONDS,
      tags: [BLOG_CACHE_TAGS.posts],
    },
  )

  return fetchCached()
}

export async function getCachedSitemapPosts(): Promise<SitemapPost[]> {
  const fetchCached = unstable_cache(() => getAllPublishedPostsForSitemap(), ['blog', 'sitemap'], {
    revalidate: BLOG_CACHE_REVALIDATE_SECONDS,
    tags: [BLOG_CACHE_TAGS.posts],
  })

  const entries = await fetchCached()
  return entries.map((entry) => ({
    ...entry,
    createdAt: reviveDate(entry.createdAt),
    updatedAt: reviveDate(entry.updatedAt),
  }))
}

export interface RevalidateBlogCacheOptions {
  slug?: string
  previousSlug?: string | null
  includeCategories?: boolean
  extraPaths?: readonly string[]
}

/**
 * Invalidates tagged blog data caches and revalidates localized public & admin paths.
 * Uses Next.js 16's two-argument `revalidateTag(tag, 'max')` signature.
 */
export function revalidateBlogCache({
  slug,
  previousSlug,
  includeCategories = false,
  extraPaths = [],
}: RevalidateBlogCacheOptions = {}): void {
  revalidateTag(BLOG_CACHE_TAGS.posts, 'max')

  if (includeCategories) {
    revalidateTag(BLOG_CACHE_TAGS.categories, 'max')
  }

  if (slug) {
    revalidateTag(BLOG_CACHE_TAGS.post(slug), 'max')
  }

  if (previousSlug && previousSlug !== slug) {
    revalidateTag(BLOG_CACHE_TAGS.post(previousSlug), 'max')
  }

  const paths = ['/', '/blog', '/dashboard/posts', ...extraPaths]
  if (slug) {
    paths.push(`/blog/${slug}`)
  }
  if (previousSlug && previousSlug !== slug) {
    paths.push(`/blog/${previousSlug}`)
  }

  revalidateLocalizedPaths(paths)
}
