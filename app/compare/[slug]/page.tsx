import { getComparisonBySlug, getAllComparisonSlugs, isIndexableComparison } from '@/lib/comparisons'

// Maps a host slug to its dedicated full-review blog post slug, when one exists.
// Used to cross-link comparison pages (well-crawled) into individual review posts
// (many of which are under-linked and stuck in "discovered, not indexed").
const HOST_REVIEW_SLUGS: Record<string, string> = {
  hostinger: 'hostinger-review-2026',
  bluehost: 'bluehost-review-2026',
  cloudways: 'cloudways-review-2026',
  wpengine: 'wp-engine-review-2026',
  siteground: 'siteground-review-2026',
  dreamhost: 'dreamhost-review-2026',
  godaddy: 'godaddy-hosting-review-2026',
  hostgator: 'hostgator-review-2026',
  kinsta: 'kinsta-review-2026',
  namecheap: 'namecheap-hosting-review-2026',
  a2hosting: 'a2-hosting-review-2026',
  servebolt: 'servebolt-review-2026',
}
// Extra internal links for the Servebolt cluster (compare pages <-> reviews/comparison posts).
const RELATED_LINKS: Record<string, { href: string; label: string }[]> = {
  'servebolt-vs-kinsta': [
    { href: '/blog/servebolt-vs-kinsta-2026', label: 'Servebolt vs Kinsta for WooCommerce: uncached performance deep dive' },
    { href: '/blog/servebolt-review-2026', label: 'Servebolt review: pricing, benchmarks and who it suits' },
    { href: '/compare/servebolt-vs-wpengine', label: 'Servebolt vs WP Engine' },
    { href: '/compare/servebolt-vs-cloudways', label: 'Servebolt vs Cloudways' },
  ],
  'servebolt-vs-wpengine': [
    { href: '/blog/servebolt-review-2026', label: 'Servebolt review: pricing, benchmarks and who it suits' },
    { href: '/compare/servebolt-vs-kinsta', label: 'Servebolt vs Kinsta' },
    { href: '/blog/servebolt-vs-kinsta-2026', label: 'Servebolt vs Kinsta for WooCommerce' },
    { href: '/blog/wp-engine-review-2026', label: 'WP Engine review' },
  ],
  'servebolt-vs-cloudways': [
    { href: '/blog/servebolt-review-2026', label: 'Servebolt review: pricing, benchmarks and who it suits' },
    { href: '/compare/servebolt-vs-kinsta', label: 'Servebolt vs Kinsta' },
    { href: '/compare/servebolt-vs-wpengine', label: 'Servebolt vs WP Engine' },
    { href: '/blog/cloudways-review-2026', label: 'Cloudways review' },
  ],
  'hostinger-vs-bluehost': [
    { href: '/blog/hostinger-vs-bluehost', label: 'Hostinger vs Bluehost 2026: Full editorial breakdown' },
    { href: '/blog/hostinger-review-2026', label: 'Hostinger review 2026: pricing, hPanel & renewals' },
    { href: '/blog/bluehost-review-2026', label: 'Bluehost review 2026: pros, cons & alternatives' },
    { href: '/blog/cheap-wordpress-hosting-review', label: 'Cheap WordPress hosting review 2026 (under $5/mo)' },
    { href: '/blog/siteground-review-2026', label: 'SiteGround review 2026: staging, support & renewal price' },
    { href: '/blog/best-wordpress-hosting-2026', label: 'Best WordPress Hosting 2026: 7 hosts compared' },
  ],
  'cloudways-vs-wpengine': [
    { href: '/blog/cloudways-vs-wpengine-2026', label: 'Cloudways vs WP Engine 2026: Deep-dive comparison' },
    { href: '/blog/wordpress-cloud-hosting-review', label: 'WordPress cloud hosting review 2026' },
    { href: '/compare/servebolt-vs-wpengine', label: 'WP Engine vs Servebolt 2026' },
    { href: '/compare/servebolt-vs-cloudways', label: 'Cloudways vs Servebolt 2026' },
    { href: '/blog/kinsta-vs-wpengine-2026', label: 'Kinsta vs WP Engine 2026' },
  ],
}
import { generateFAQSchema, generateBreadcrumbSchema, SITE_URL, SITE_NAME, LEAD_AUTHOR } from '@/lib/seo'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import ComparisonHero from '@/components/ComparisonHero'
import PricingBlock from '@/components/PricingBlock'
import HostingComparisonTable from '@/components/HostingComparisonTable'
import ProsConsCard from '@/components/ProsConsCard'
import AffiliateCTA from '@/components/AffiliateCTA'
import FAQSection from '@/components/FAQSection'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllComparisonSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const comparison = getComparisonBySlug(slug)
  if (!comparison) return { title: 'Comparison Not Found' }

  return {
    title: comparison.metaTitle,
    description: comparison.metaDescription,
    ...(!isIndexableComparison(slug) && { robots: { index: false, follow: true } }),
    openGraph: {
      title: comparison.metaTitle,
      description: comparison.metaDescription,
      type: 'article',
      publishedTime: comparison.lastUpdated,
      url: `${SITE_URL}/compare/${slug}`,
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary_large_image',
      title: comparison.metaTitle,
      description: comparison.metaDescription,
    },
    alternates: {
      canonical: `${SITE_URL}/compare/${slug}`,
    },
  }
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params
  const comparison = getComparisonBySlug(slug)
  if (!comparison) notFound()

  const { host1, host2, winner, winnerReason, faqs } = comparison

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: comparison.title,
    description: comparison.metaDescription,
    itemListElement: [host1, host2].map((host, i) => {
      const numericPrice = host.introPrice.replace(/[^0-9.]/g, '')
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: `${host.name} Web Hosting`,
          description: host.tagline,
          url: `${SITE_URL}/compare/${slug}`,
          ...(numericPrice && {
            offers: {
              '@type': 'Offer',
              price: numericPrice,
              priceCurrency: 'USD',
              availability: 'https://schema.org/OnlineOnly',
              url: `${SITE_URL}/compare/${slug}`,
            },
          }),
          review: {
            '@type': 'Review',
            author: LEAD_AUTHOR,
            datePublished: comparison.lastUpdated,
            reviewRating: {
              '@type': 'Rating',
              ratingValue: host.rating,
              bestRating: 5,
              worstRating: 1,
            },
          },
        },
      }
    }),
  }

  const faqSchema = generateFAQSchema(faqs)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Compare', url: `${SITE_URL}/compare` },
    { name: comparison.title, url: `${SITE_URL}/compare/${slug}` },
  ])

  const schemas: object[] = [itemListSchema, faqSchema, breadcrumbSchema]

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          id={`schema-compare-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Breadcrumb + Disclosure */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-400 flex-wrap">
          <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/compare" className="hover:text-indigo-600 transition-colors">Comparisons</Link>
          <span>/</span>
          <span className="text-gray-600 truncate">{comparison.title}</span>
        </nav>
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-800">
          <strong>Affiliate Disclosure:</strong> This page contains affiliate links. We may earn a commission if you purchase through our links, at no extra cost to you. Our comparisons summarise vendor and third-party information and are editorial opinion, not lab testing.{' '}
          <Link href="/disclosure" className="underline hover:text-amber-900">Learn more →</Link>
        </div>
      </div>

      <ComparisonHero comparison={comparison} />

      <PricingBlock host1={host1} host2={host2} winner={winner} />

      <HostingComparisonTable
        rows={comparison.tableRows}
        host1Name={host1.name}
        host2Name={host2.name}
        winner={winner}
      />

      {/* Pros & Cons */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">
            Pros &amp; Cons
          </h2>
          <div className="space-y-6">
            <ProsConsCard host={host1} />
            {HOST_REVIEW_SLUGS[host1.slug] && (
              <p className="text-sm text-center -mt-3">
                <Link href={`/blog/${HOST_REVIEW_SLUGS[host1.slug]}`} className="font-medium text-indigo-600 hover:underline">
                  Read the full {host1.name} review →
                </Link>
              </p>
            )}
            <ProsConsCard host={host2} />
            {HOST_REVIEW_SLUGS[host2.slug] && (
              <p className="text-sm text-center -mt-3">
                <Link href={`/blog/${HOST_REVIEW_SLUGS[host2.slug]}`} className="font-medium text-indigo-600 hover:underline">
                  Read the full {host2.name} review →
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Verdict */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-5">Our Verdict</h2>
          <p className="text-gray-600 leading-relaxed text-lg">{comparison.verdict}</p>
          <p className="text-xs text-gray-400 mt-6">
            Last updated:{' '}
            {new Date(comparison.lastUpdated).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </section>

      {RELATED_LINKS[slug] && (
        <section className="py-8 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Related hosting guides</h2>
            <ul className="space-y-2 text-sm">
              {RELATED_LINKS[slug].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-medium text-indigo-600 hover:underline">
                    {item.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <AffiliateCTA host1={host1} host2={host2} winner={winner} winnerReason={winnerReason} />

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQSection faqs={faqs} />
        </div>
      </section>

      {/* Back to comparisons */}
      <div className="py-10 bg-gray-50 text-center border-t border-gray-100">
        <Link href="/compare" className="btn-secondary">
          ← View All Comparisons
        </Link>
      </div>
    </>
  )
}
