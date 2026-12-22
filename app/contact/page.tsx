import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import Photo from '@/components/site/Photo'
import { pageMeta } from '@/lib/meta'
import { CONTACT_FORM_URL } from '@/lib/site'
import ContactGuide from './ContactGuide'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Contact',
  path: '/contact',
  description:
    'Join AeroServe, request kits for your school or nonprofit, or ask a question. Student-run in Frisco, TX. We reply within a few days.',
})

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="wrap pb-20 pt-10 md:pb-28 md:pt-16">
        <h1 className="shout-xl">Write to us.</h1>

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ContactGuide />
            <p className="mt-8 border-t border-line pt-6 text-ink-soft">
              We reply within a few days. We are based at Wakeland High School in Frisco, Texas.
            </p>
            <Photo name="group" className="mt-10 hidden aspect-[3/2] lg:block" sizes="42vw" />
          </div>

          <section id="form" aria-labelledby="form-title" className="scroll-mt-24">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-line pb-3">
              <h2 id="form-title" className="title-lg">Send a message</h2>
              <a href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer" className="tlink inline-flex min-h-11 items-center">
                Open the form in a new tab
              </a>
            </div>
            <iframe
              src={`${CONTACT_FORM_URL}?embedded=true`}
              title="AeroServe contact form (Google Forms)"
              className="mt-5 block h-[1180px] w-full rounded border border-line bg-white"
            >
              Loading...
            </iframe>
            <p className="caption">
              This is a Google Form titled WHSAEC Contact, our club&rsquo;s other name. You are in the right place.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
