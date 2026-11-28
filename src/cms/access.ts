import type { Access, PayloadRequest } from 'payload'

export const adminOnly = ({ req }: { req: PayloadRequest }): boolean => Boolean(req.user)
export const publicRead: Access = () => true
export const publishedOnly: Access = ({ req }) => {
  if (req.user) return true
  // A draft query must never return unpublished edits to a published document.
  if (req.query?.draft === 'true' || req.query?.draft === true) return false
  return { _status: { equals: 'published' } }
}
