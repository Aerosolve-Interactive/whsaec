import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import { pageMeta } from '@/lib/meta'
import { CONTACT_FORM_URL } from '@/lib/site'
import ContactGuide from './ContactGuide'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Contact',
  path: '/contact',
  description:
    'Join AeroServe, request glider kits for your school or nonprofit, or ask a question. Student-run in Frisco, TX. We reply within a few days.',
})

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="overflow-x-clip">
        <section className="wrap pb-20 pt-28 md:pb-28 md:pt-40">
          <h1 className="display-xl">Tell us what you need.</h1>

          <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <ContactGuide />
              <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <dt className="font-semibold">When we reply</dt>
                  <dd className="text-ink-soft">Within a few days. We check regularly.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Where we are</dt>
                  <dd className="text-ink-soft">Wakeland High School, Frisco, TX</dd>
                </div>
              </dl>
            </div>

            <section id="form" aria-labelledby="form-title" className="scroll-mt-24">
              <div className="overflow-hidden rounded-[1.25rem] border-[1.5px] border-ink bg-white">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b-[1.5px] border-ink bg-paper-hi px-5 py-4 md:px-7">
                  <h2 id="form-title" className="display-sm">Send a message</h2>
                  <a href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer" className="tlink inline-flex min-h-11 items-center text-[0.9375rem]">
                    Open in a new tab
                  </a>
                </div>
                <iframe
                  src={`${CONTACT_FORM_URL}?embedded=true`}
                  title="AeroServe contact form (Google Forms)"
                  className="block h-[1180px] w-full bg-white"
                >
                  Loading...
                </iframe>
              </div>
              <p className="mt-4 text-sm text-ink-soft">
                The form is hosted by Google Forms and titled WHSAEC Contact, our club&rsquo;s other
                name. You are in the right place.
              </p>
            </section>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
