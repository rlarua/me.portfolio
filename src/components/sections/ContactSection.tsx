import { ArrowUpRight } from 'lucide-react'

import Container from '@/components/layout/Container'
import SegmentedText from '@/components/ui/SegmentedText'
import { useLanguage } from '@/lib/i18n'
import { getPortfolioData } from '@/lib/portfolioData'

const linkClassName =
  'group mt-3 inline-flex max-w-full items-center gap-2 text-subheading font-semibold underline decoration-border decoration-1 underline-offset-8 transition-colors duration-200 hover:text-accent-text hover:decoration-accent focus-visible:text-accent-text'

/** 연락처: 큰 CTA 문구와 GitHub·Email 링크. */
const ContactSection = () => {
  const { locale } = useLanguage()
  const { contact } = getPortfolioData(locale).profile

  return (
    <section id="contact" className="border-t border-border py-section">
      <Container>
        <h2 className="max-w-5xl text-display font-bold">
          <SegmentedText segments={contact.headline} />
        </h2>
        <p className="mt-8 max-w-2xl text-lead text-muted">{contact.description}</p>

        <dl className="mt-16 grid gap-10 md:grid-cols-2 md:gap-8">
          <div className="border-t border-border pt-5">
            <dt className="text-caption font-semibold text-muted uppercase">{contact.github.label}</dt>
            <dd>
              <a href={contact.github.url} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                <span className="break-all">{contact.github.url.replace(/^https?:\/\//, '')}</span>
                <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div className="border-t border-border pt-5">
            <dt className="text-caption font-semibold text-muted uppercase">{contact.email.label}</dt>
            <dd>
              <a href={`mailto:${contact.email.address}`} className={linkClassName}>
                <span className="break-all">{contact.email.address}</span>
              </a>
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  )
}

export default ContactSection
