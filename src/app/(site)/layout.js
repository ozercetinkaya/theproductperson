import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import '@fontsource/inter/900.css'
import '../globals.css'
import '../site.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SiteMotionProvider } from '@/components/SiteMotion'
import { headers } from 'next/headers'
import { blogOrigin, blogURL, mainURL } from '@/lib/urls'
import { getSettings, siteURL, absoluteURL } from '@/lib/cms'

export const dynamic = 'force-dynamic'
export async function generateMetadata() {
  const settings = await getSettings()
  const title = settings.siteName || 'The Product Person'
  const image = typeof settings.defaultImage === 'object' && settings.defaultImage?.url
  return {
    metadataBase: new URL(siteURL()), title: { default: title, template: `%s | ${title}` },
    description: settings.description,
    openGraph: { siteName: title, type: 'website', ...(image ? { images: [absoluteURL(image)] } : {}) },
  }
}

export default async function RootLayout({ children }) {
  const host = (await headers()).get('host')
  const blogHost = Boolean(blogOrigin() && host === new URL(blogOrigin()).host)
  return <html lang="en"><body id="top" tabIndex={-1} className="flex flex-col min-h-screen">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteMotionProvider><Navbar blogHost={blogHost} blogHref={blogURL()} subscribeHref={blogURL('/subscribe')} mainHref={mainURL('/')} /><main id="main-content" className="flex-grow">{children}</main><Footer /></SiteMotionProvider>
  </body></html>
}
