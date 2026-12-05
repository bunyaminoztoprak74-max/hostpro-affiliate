import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/posts'
import {
  generateArticleSchema,
  generateReviewSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
  SITE_URL,
  SITE_NAME,
} from '@/lib/seo'
import { getAuthorBySlug } from '@/lib/authors'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import TableOfContents from '@/components/TableOfContents'
import FAQSection from '@/components/FAQSection'
import RelatedPosts from '@/components/RelatedPosts'
import BreadcrumbNav from '@/components/BreadcrumbNav'
import EmailCapture from '@/components/EmailCapture'
import AuthorBox from '@/components/AuthorBox'
import ReviewMethodology from '@/components/ReviewMethodology'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { slug } = await params
    const post = await getPostBySlug(slug)
    return {
      title: post.title,
      description: post.excerpt,
      ...(post.noindex ? { robots: { index: false, follow: false } } : {}),
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: 'article',
        publishedTime: post.date,
        modifiedTime: post.lastModified ?? post.date,
        url: `${SITE_URL}/blog/${slug}`,
        siteName: SITE_NAME,
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt,
      },
      alternates: {
        canonical: `${SITE_URL}/blog/${slug}`,
      },
    }
  } catch {
    return { title: 'Post Not Found' }
  }
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

interface SidebarOffer {
  emoji: string
  heading: string
  description: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
  mobileLabel: string
}

function getSidebarOffer(slug: string): SidebarOffer {
  const s = slug.toLowerCase()
  if (s.includes('vpn')) {
    return {
      emoji: '🛡️',
      heading: 'Top VPN Pick',
      description: 'NordVPN leads our remote-work & privacy picks with fast WireGuard speeds on 10 devices.',
      primaryLabel: 'Claim NordVPN Deal →',
      primaryHref: `https://www.jdoqocy.com/click-101761537-13795051?sid=${slug}-sidebar`,
      secondaryLabel: 'Surfshark Unlimited Devices →',
      secondaryHref: `https://www.jdoqocy.com/click-101761537-15438547?sid=${slug}-sidebar`,
      mobileLabel: 'NordVPN Deal →',
    }
  }
  if (s.includes('pass')) {
    return {
      emoji: '🔐',
      heading: 'Top Password Vault',
      description: 'NordPass offers zero-knowledge XChaCha20 encryption, passkeys, and clean vault migration.',
      primaryLabel: 'Check NordPass Offer →',
      primaryHref: `https://www.jdoqocy.com/click-101761537-17262576?sid=${slug}-sidebar`,
      mobileLabel: 'NordPass Offer →',
    }
  }
  if (s.includes('domain')) {
    return {
      emoji: '🌐',
      heading: 'Top Domain Registrar',
      description: 'Dynadot combines transparent renewal rates, free WHOIS privacy, and zero checkout bloat.',
      primaryLabel: 'Search Domains on Dynadot →',
      primaryHref: `https://www.jdoqocy.com/click-101761537-15734853?sid=${slug}-sidebar`,
      secondaryLabel: 'Free Domain w/ Hostinger →',
      secondaryHref: `https://www.dpbolvw.net/click-101761537-17112430?sid=${slug}-sidebar`,
      mobileLabel: 'Dynadot Domains →',
    }
  }
  if (s.includes('gearup') || s.includes('exitlag')) {
    return {
      emoji: '🎮',
      heading: 'Test Both Free Trials',
      description: 'Compare ExitLag (PC route control) and GearUP Booster (PC, mobile & console) on your ISP.',
      primaryLabel: 'Try ExitLag Free Trial →',
      primaryHref: `https://www.jdoqocy.com/click-101761537-17273877?sid=${slug}-sidebar`,
      secondaryLabel: 'Try GearUP Free Trial →',
      secondaryHref: `https://www.jdoqocy.com/click-101761537-17235979?sid=${slug}-sidebar`,
      mobileLabel: 'ExitLag Free Trial →',
    }
  }
  if (s.includes('iolo') || s.includes('ccleaner') || s.includes('pc-cleaner')) {
    return {
      emoji: '⚡',
      heading: '50% Off PC Optimizer',
      description: 'Iolo System Mechanic covers unlimited Windows PCs with code af50iolo ($19.98 first year).',
      primaryLabel: 'Get 50% Off System Mechanic →',
      primaryHref: `https://www.jdoqocy.com/click-101761537-15733311?sid=${slug}-sidebar`,
      mobileLabel: '50% Off Iolo →',
    }
  }
  if (s.includes('security') || s.includes('malware') || s.includes('sucuri')) {
    return {
      emoji: '🔒',
      heading: 'Managed Site Security',
      description: 'Sucuri combines an edge cloud WAF with human-assisted malware removal for WordPress.',
      primaryLabel: 'Check Sucuri Plans →',
      primaryHref: `https://www.anrdoezrs.net/click-101761537-13942202?sid=${slug}-sidebar`,
      mobileLabel: 'Sucuri Security →',
    }
  }
  if (s.includes('vps') || s.includes('cloudways') || s.includes('servebolt') || s.includes('kinsta') || s.includes('wp-engine') || s.includes('cloud-hosting')) {
    return {
      emoji: '☁️',
      heading: 'Top Managed & KVM Pick',
      description: 'Start risk-free on Cloudways (3-day free trial) or launch budget NVMe KVM VPS on Hostinger.',
      primaryLabel: 'Try Cloudways Free (3 Days) →',
      primaryHref: 'https://www.cloudways.com/en/?id=2170350',
      secondaryLabel: 'Hostinger KVM VPS Deals →',
      secondaryHref: `https://www.dpbolvw.net/click-101761537-17112430?sid=${slug}-sidebar`,
      mobileLabel: 'Cloudways Free Trial →',
    }
  }
  return {
    emoji: '🏆',
    heading: 'Our #1 Hosting Pick',
    description: 'Start with a free AI Website Builder trial or lock Hostinger NVMe hosting at up to 75% off.',
    primaryLabel: 'Try Hostinger AI Builder Free →',
    primaryHref: `https://www.anrdoezrs.net/click-101761537-17061251?sid=${slug}-sidebar-trial`,
    secondaryLabel: 'Check Hostinger 75% Off →',
    secondaryHref: `https://www.dpbolvw.net/click-101761537-17112430?sid=${slug}-sidebar`,
    mobileLabel: 'Try Hostinger Free →',
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  let post
  try {
    post = await getPostBySlug(slug)
  } catch {
    notFound()
  }

  const isReview = post.category === 'Review'
  // Review/Rating schema only for single-product reviews, where the visible page shows the same editorial rating.
  const isSingleProductReview =
    isReview && /\breview\b/i.test(post.title) && !/\b(best|vs\.?|top|compared|comparison|reviews|ratings)\b/i.test(post.title)
  const faqs = post.faq ?? []
  const relatedPosts = getRelatedPosts(post.slug, post.tags ?? [])
  const sidebarOffer = getSidebarOffer(post.slug)

  // Resolve full author data from slug stored in frontmatter
  const authorSlug = post.author ?? 'hostpro-team'
  const authorData = getAuthorBySlug(authorSlug)

  const mainSchema = isSingleProductReview
    ? generateReviewSchema({ ...post, rating: post.rating })
    : generateArticleSchema(post)

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
    { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
  ])

  const schemas: object[] = [mainSchema, breadcrumbSchema]
  if (faqs.length > 0) schemas.push(generateFAQSchema(faqs))

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          id={`schema-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-10">
          {/* Main Content */}
          <article className="flex-1 min-w-0">
            <BreadcrumbNav
              items={[
                { label: 'Home', href: '/' },
                { label: 'Blog', href: '/blog' },
                { label: post.title },
              ]}
            />

            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${post.categoryColor}`}
                >
                  {post.category}
                </span>
                <span className="text-gray-400 text-sm">{post.readTime}</span>
                {isSingleProductReview && post.rating != null && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600">
                    ★ {post.rating}/5 editorial rating
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
                {post.title}
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed">{post.excerpt}</p>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 text-sm text-gray-400">
                <time dateTime={post.date}>
                  Published:{' '}
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                {post.lastModified && post.lastModified !== post.date && (
                  <time dateTime={post.lastModified}>
                    Updated:{' '}
                    {new Date(post.lastModified).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                )}
              </div>
            </header>

            {/* Affiliate Disclosure */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-sm text-amber-800">
              <strong>Affiliate Disclosure:</strong> This article contains affiliate links. If you
              purchase through our links, we may earn a commission at no extra cost to you. This
              doesn&apos;t affect our reviews or ratings.
            </div>

            {/* Mobile TOC */}
            {post.toc.length > 0 && (
              <div className="lg:hidden mb-8">
                <TableOfContents items={post.toc} />
              </div>
            )}

            {/* Review methodology for Review category */}
            {isReview && <ReviewMethodology />}

            {/* Content */}
            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />

            {/* FAQ */}
            <FAQSection faqs={faqs} />

            {/* Author box — resolved from authors.ts by slug */}
            <AuthorBox
              name={authorData?.name ?? 'HostPro Reviews Editorial Team'}
              slug={authorSlug}
              bio={authorData?.bio}
              role={authorData?.role ?? (isReview ? 'Hosting Analyst' : 'Content Writer')}
            />

            {/* Email capture */}
            <EmailCapture variant="inline" />

            {/* Related Posts */}
            <RelatedPosts posts={relatedPosts} />
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Top Pick CTA (Intent-Matched) */}
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
                <div className="text-3xl mb-3">{sidebarOffer.emoji}</div>
                <h3 className="font-bold text-lg mb-2">{sidebarOffer.heading}</h3>
                <p className="text-indigo-200 text-sm mb-4">
                  {sidebarOffer.description}
                </p>
                <p className="text-xs text-indigo-300 mb-4">Promotional and renewal prices change — check the current offer.</p>
                <div className="space-y-2.5">
                  <a
                    href={sidebarOffer.primaryHref}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="block w-full text-center bg-white text-indigo-700 font-bold py-3 rounded-xl hover:bg-yellow-50 transition-colors"
                  >
                    {sidebarOffer.primaryLabel}
                  </a>
                  {sidebarOffer.secondaryLabel && sidebarOffer.secondaryHref && (
                    <a
                      href={sidebarOffer.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="block w-full text-center bg-indigo-500/40 text-white border border-white/25 font-semibold py-2.5 rounded-xl hover:bg-indigo-500/60 transition-colors text-sm"
                    >
                      {sidebarOffer.secondaryLabel}
                    </a>
                  )}
                </div>
              </div>

              {/* Table of Contents */}
              {post.toc.length > 0 && <TableOfContents items={post.toc} />}

              {/* Email capture */}
              <EmailCapture variant="compact" />

              {/* Quick Links */}
              <div className="card p-5">
                <h4 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                  More Reviews
                </h4>
                <ul className="space-y-2.5">
                  {[
                    { href: '/blog/best-web-hosting-2026', label: 'Best Hosting 2026' },
                    { href: '/blog/best-wordpress-hosting-2026', label: 'Best WordPress Hosting' },
                    { href: '/blog/best-cheap-hosting-2026', label: 'Best Cheap Hosting' },
                    { href: '/blog/hostinger-review-2026', label: 'Hostinger Review 2026' },
                    { href: '/blog/hostinger-vs-bluehost', label: 'Hostinger vs Bluehost' },
                    { href: '/blog/cloudways-review-2026', label: 'Cloudways Review' },
                    { href: '/blog/cloudways-vs-wpengine-2026', label: 'Cloudways vs WP Engine' },
                  ]
                    .filter((l) => l.href !== `/blog/${post.slug}`)
                    .map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                        >
                          → {link.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-gray-950/95 backdrop-blur border-t border-white/10 px-4 py-3 shadow-2xl">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">{sidebarOffer.emoji} {sidebarOffer.heading}</p>
            <p className="text-[11px] text-gray-300 truncate">Check current verified 2026 offer</p>
          </div>
          <a
            href={sidebarOffer.primaryHref}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex-shrink-0 bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
          >
            {sidebarOffer.mobileLabel}
          </a>
        </div>
      </div>
    </>
  )
}
