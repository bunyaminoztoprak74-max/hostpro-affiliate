import { getAllPosts } from '@/lib/posts'
import { getIndexableComparisonSlugs, getComparisonBySlug } from '@/lib/comparisons'
import { getAllHostSlugs } from '@/lib/hosts'
import { SITE_URL } from '@/lib/seo'

export function GET() {
  const posts = getAllPosts()
  const hostSlugs = getAllHostSlugs()
  const comparisonSlugs = getIndexableComparisonSlugs()

  const topGuides = [
    `- [Best Cheap VPS Hosting (Dec 2026): 6 Budget Servers From $4.49/mo](${SITE_URL}/blog/best-cheap-vps-hosting-2026)`,
    `- [Best VPS Hosting 2026: 8 Managed & Budget Picks](${SITE_URL}/blog/best-vps-hosting-2026)`,
    `- [GearUP Booster vs ExitLag 2026: Ping & Route Comparison](${SITE_URL}/blog/gearup-vs-exitlag-2026)`,
    `- [Best Password Managers (Dec 2026): 7 Tested — Free & Paid](${SITE_URL}/blog/best-password-manager-2026)`,
    `- [Best Web Hosting Australia (Dec 2026): Sydney Servers vs Global CDN](${SITE_URL}/blog/hosting-australia-review)`,
    `- [Best Hosting Deals & Coupons](${SITE_URL}/deals)`,
  ]

  const reviewLinks = hostSlugs.map(
    (slug) => `- [${slug.replace(/-/g, ' ')} Review](${SITE_URL}/review/${slug})`
  )

  const compareLinks = comparisonSlugs.slice(0, 30).map((slug) => {
    const cmp = getComparisonBySlug(slug)
    const label = cmp?.title ?? slug.replace(/-/g, ' ')
    return `- [${label}](${SITE_URL}/compare/${slug})`
  })

  const postLinks = posts
    .slice(0, 45)
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})`)

  const lines = [
    '# HostProReviews',
    '',
    '> Independent reviews, benchmarks, and pricing comparisons for web hosting, KVM VPS, cloud servers, VPNs, password managers, and PC utilities.',
    '',
    '## Core hubs & policies',
    `- [Home](${SITE_URL}/)`,
    `- [Hosting Reviews](${SITE_URL}/review)`,
    `- [Side-by-Side Comparisons](${SITE_URL}/compare)`,
    `- [Current Deals](${SITE_URL}/deals)`,
    `- [Benchmarks](${SITE_URL}/benchmarks)`,
    `- [Hosting Tutorials](${SITE_URL}/tutorials)`,
    `- [About](${SITE_URL}/about)`,
    `- [Affiliate Disclosure](${SITE_URL}/disclosure)`,
    '',
    '## Featured 2026 guides',
    ...topGuides,
    '',
    '## Host reviews',
    ...reviewLinks,
    '',
    '## Hosting comparisons',
    ...compareLinks,
    '',
    '## Guides & articles',
    ...postLinks,
    '',
    'Hosting and software promotional pricing varies by billing term. Verify renewal rates directly with the provider before checkout.',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
