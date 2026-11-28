import type { CollectionConfig } from 'payload'
import { adminOnly } from './access'

export const Subscribers: CollectionConfig = {
  slug: 'subscribers', labels: { singular: 'Abone', plural: 'Aboneler' },
  admin: { useAsTitle: 'email', group: 'Bülten', defaultColumns: ['email', 'status', 'consentedAt'], description: 'Subscribe sayfasından gelen izinli kayıtlar. Bu liste otomatik e-posta göndermez. Silme talebinde kaydı kaldırın; abonelikten ayrılanları gönderim listelerine dahil etmeyin.' },
  access: { read: adminOnly, create: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, label: 'E-posta', hooks: { beforeValidate: [({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value] } },
    { name: 'status', type: 'select', required: true, defaultValue: 'subscribed', label: 'Durum', options: [{ label: 'Abone', value: 'subscribed' }, { label: 'Abonelikten ayrıldı', value: 'unsubscribed' }] },
    { name: 'consentedAt', type: 'date', required: true, label: 'İzin tarihi', admin: { readOnly: true } },
    { name: 'consentVersion', type: 'text', required: true, label: 'İzin metni sürümü', defaultValue: 'product-notes-v1', admin: { readOnly: true } },
    { name: 'source', type: 'text', required: true, defaultValue: 'subscribe-page', label: 'Kaynak', admin: { readOnly: true } },
  ],
}
