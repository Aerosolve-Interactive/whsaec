import Link from 'next/link'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main id="main" className="on-sky bg-sky-field">
        <div className="wrap pb-28 pt-20 md:pb-40 md:pt-32">
        <h1 className="shout-xl">Page not found.</h1>
        <p className="lede mt-6 max-w-lg">The address may be mistyped, or the page may have moved.</p>
        <Link href="/" className="btn btn-ink mt-9">Back to the home page</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
