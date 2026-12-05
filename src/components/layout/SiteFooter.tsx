import Container from '@/components/layout/Container'
import { useLanguage } from '@/lib/i18n'
import { getPortfolioData } from '@/lib/portfolioData'

const SiteFooter = () => {
  const { locale } = useLanguage()
  const { profile, contact } = getPortfolioData(locale).profile

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col justify-between gap-2 py-8 text-caption font-semibold text-muted uppercase sm:flex-row">
        <p>
          © {contact.copyrightYear} {profile.name}
        </p>
        <p>{contact.location}</p>
      </Container>
    </footer>
  )
}

export default SiteFooter
