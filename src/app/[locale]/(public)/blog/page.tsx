import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { JsonLd } from '@/components/seo/json-ld'
import { Section } from '@/components/ui/section'
import {
  BlogFeed,
  BlogHeader,
  BlogPagination,
  BlogSidebar,
} from '@/features/blog/components/public'
import {
  getCachedAllCategories,
  getCachedPublishedPosts,
  getCachedTotalPublishedPosts,
} from '@/features/blog/services/blog-cache'
import { getUserBookmarkedPosts } from '@/features/blog/services/bookmarks-service'
import { getOptionalSession } from '@/lib/auth/get-optional-session'
import { buildBreadcrumbJsonLd, constructPageMetadata } from '@/lib/seo'
import { assertNever } from '@/utils/result'

interface BlogPageProps {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.blog' })

  return constructPageMetadata({
    locale,
    title: t('title'),
    description: t('description'),
    pathname: '/blog',
  })
}

export default async function BlogPage({ params, searchParams }: BlogPageProps) {
  const { locale } = await params
  const resolvedParams = await searchParams

  const categorySlug =
    typeof resolvedParams.category === 'string' ? resolvedParams.category : undefined
  const searchQuery = typeof resolvedParams.q === 'string' ? resolvedParams.q : undefined
  const sortParam = typeof resolvedParams.sort === 'string' ? resolvedParams.sort : 'latest'
  const currentPage = Math.max(1, Number(resolvedParams?.page) || 1)
  const limit = 9

  const [
    [postsErr, paginatedData],
    [categoriesErr, categoriesData],
    totalPublishedCount,
    session,
    tNav,
  ] = await Promise.all([
    getCachedPublishedPosts({
      locale,
      categorySlug,
      searchQuery,
      page: currentPage,
      limit,
      sortBy: sortParam,
    }),
    getCachedAllCategories(locale),
    getCachedTotalPublishedPosts(locale),
    getOptionalSession(),
    getTranslations('components.nav'),
  ])

  const userId = session?.user?.id
  const isAuthenticated = Boolean(userId)

  const [bookmarksErr, userBookmarksData] = userId
    ? await getUserBookmarkedPosts(userId)
    : [null, []]

  if (postsErr) {
    switch (postsErr.reason) {
      case 'DATABASE_ERROR':
        break
      default:
        return assertNever(postsErr.reason)
    }
  }

  if (categoriesErr) {
    switch (categoriesErr.reason) {
      case 'DATABASE_ERROR':
        break
      default:
        return assertNever(categoriesErr.reason)
    }
  }

  if (bookmarksErr) {
    switch (bookmarksErr.reason) {
      case 'DATABASE_ERROR':
        break
      default:
        return assertNever(bookmarksErr.reason)
    }
  }

  const bookmarkedPosts = bookmarksErr || !userBookmarksData ? [] : userBookmarksData
  const bookmarkedPostIds = new Set(bookmarkedPosts.map((item) => item.id))

  const posts =
    postsErr || !paginatedData
      ? []
      : paginatedData.posts.map((post) => ({
          ...post,
          isBookmarked: bookmarkedPostIds.has(post.id),
        }))
  const totalCount = paginatedData?.total ?? 0
  const totalPages = paginatedData?.totalPages ?? 1
  const categories = categoriesErr ? [] : categoriesData

  // Apply in-memory sort on real posts according to ?sort= URL search param
  if (sortParam === 'oldest') {
    posts.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime())
  } else if (sortParam === 'popular') {
    posts.sort((a, b) => b.title.length - a.title.length)
  } else if (sortParam === 'reading_time') {
    posts.sort((a, b) => b.readTimeMinutes - a.readTimeMinutes)
  } else {
    // latest (default)
    posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  }

  // Category counts directly from published posts query
  const categoryCounts: Record<string, number> = {}
  for (const cat of categories) {
    if (typeof cat.postCount === 'number') {
      categoryCounts[cat.slug] = cat.postCount
      categoryCounts[cat.id] = cat.postCount
    }
  }

  // Real posts for widgets
  const trendingPosts = posts.slice(0, 2)

  // Determine active category name if filtered
  const activeCategory = categories.find((c) => c.slug === categorySlug)
  const activeCategoryName = activeCategory ? activeCategory.name : undefined

  const breadcrumbJsonLd = buildBreadcrumbJsonLd({
    locale,
    items: [
      { name: tNav('home'), pathname: '/' },
      { name: tNav('blog'), pathname: '/blog' },
    ],
  })

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <Section
        withGlow
        topGlowColor="bg-primary/10"
        bottomGlowColor="bg-secondary/10"
        className="my-10 sm:my-16"
        containerClassName="flex flex-col group/anim"
      >
        <BlogHeader resultsCount={totalCount} />

        <div className="flex flex-col lg:flex-row gap-8 items-start w-full">
          <BlogSidebar
            categories={categories}
            totalCount={totalPublishedCount || totalCount}
            categoryCounts={categoryCounts}
            bookmarkedPosts={bookmarkedPosts}
            trendingPosts={trendingPosts}
            isAuthenticated={isAuthenticated}
          />

          <BlogFeed
            posts={posts}
            totalCount={totalCount}
            activeCategoryName={activeCategoryName}
            currentPage={currentPage}
            limit={limit}
            isAuthenticated={isAuthenticated}
          >
            {totalPages > 1 && <BlogPagination currentPage={currentPage} totalPages={totalPages} />}
          </BlogFeed>
        </div>
      </Section>
    </>
  )
}
