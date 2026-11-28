import 'server-only'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import { mainOrigin } from './urls'

export const getCMS = cache(() => getPayload({ config }))
export const siteURL = mainOrigin
export const absoluteURL = (url: string) => new URL(url, siteURL()).href

export const getSettings = cache(async () => {
  const cms = await getCMS()
  return cms.findGlobal({ slug: 'site-settings', depth: 1, overrideAccess: false })
})

export const getPost = cache(async (slug: string) => {
  const cms = await getCMS()
  const result = await cms.find({ collection: 'posts', overrideAccess: false, draft: false, depth: 2, limit: 1,
    where: { and: [{ _status: { equals: 'published' } }, { or: [{ slug: { equals: slug } }, { 'slugHistory.slug': { equals: slug } }, { legacyId: { equals: slug } }] }] },
  })
  return result.docs[0] || null
})
