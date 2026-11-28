# Blog address and launch plan

The requested public address is `https://blog.theproductperson.com`. The application supports it through the **runtime** `BLOG_URL` variable. It is deliberately blank in the current local site. Railway deployment and DNS changes remain paused by the owner.

## SEO assessment

Google's SEO Starter Guide treats subdomains versus subdirectories as a business/organisation choice, not a universal ranking preference: https://developers.google.com/search/docs/fundamentals/seo-starter-guide#things-we-believe-you-shouldnt-focus-on

Moving existing URLs can temporarily affect rankings while Google recrawls them. Permanent redirects, correct self-referencing canonicals, internal links, and sitemaps reduce migration mistakes; no zero-impact guarantee is possible. Source: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes

For this site, a separate editorial identity is a reasonable reason to use the blog subdomain. It is not an SEO upgrade by itself. The same Next.js/Payload service serves both hosts so articles and subscribers stay in one admin.

## URL mapping

| Current | With BLOG_URL enabled |
| --- | --- |
| `theproductperson.com/blog` | `blog.theproductperson.com/` |
| `theproductperson.com/blog/the-art-of-software-development` | `blog.theproductperson.com/p/the-art-of-software-development` |
| `theproductperson.com/subscribe` | `blog.theproductperson.com/subscribe` |
| Legacy `/blog/detail?name=...` | Resolves the saved slug/legacy ID, then permanently redirects to `/p/...` |

The proxy uses 308 permanent redirects. Search/pagination query strings are retained. The article page resolves historical slugs before redirecting. Existing auto-generated canonicals on the main `/blog` URL become the new blog URL; deliberate external canonical overrides remain respected. Filtered search results retain noindex. Each host has its own sitemap and robots sitemap URL; blog article JSON-LD uses the blog URL.

## When deployment resumes

1. Deploy the tested image to Railway with existing database and media volumes; keep `BLOG_URL` blank initially.
2. Attach **both** `theproductperson.com` and `blog.theproductperson.com` to that service. Create the DNS entries Railway supplies and verify HTTPS for both. Do not guess CNAME targets.
3. Set `SITE_URL=https://theproductperson.com` and `BLOG_URL=https://blog.theproductperson.com`; restart/redeploy the service. No separate CMS is needed.
4. Verify root, article, old-slug/legacy links, search, CV/home links, newsletter POST, canonical metadata, JSON-LD, and the two sitemaps on real HTTPS hosts.
5. Verify Search Console ownership and submit each host's sitemap. Monitor indexing and old URLs. Keep permanent redirects for at least a year, preferably indefinitely for existing external links.
6. Do not publish the same article as separately indexable content at both addresses. Do not enable BLOG_URL before the destination is reachable.

## Local verification

Normal local site: `http://localhost:3000/blog` and `/subscribe`.

The isolated test stack uses `SITE_URL=http://localhost:3200` and `BLOG_URL=http://blog.localhost:3200`, both pointing to the same Docker service. It verifies the actual proxy, canonicals, redirects and browser navigation without changing public DNS.
