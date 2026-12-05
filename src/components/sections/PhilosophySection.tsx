import Container from '@/components/layout/Container'
import SectionHeader from '@/components/layout/SectionHeader'
import SegmentedText from '@/components/ui/SegmentedText'
import { useLanguage } from '@/lib/i18n'
import { getPortfolioData } from '@/lib/portfolioData'

interface PhilosophySectionProps {
  index: number
}

/** 엔지니어링 철학: 핵심 메시지 → 순서가 있는 3대 원칙 → 인용문. */
const PhilosophySection = ({ index }: PhilosophySectionProps) => {
  const { locale } = useLanguage()
  const { philosophy } = getPortfolioData(locale).profile

  return (
    <section id="philosophy" className="py-section">
      <Container>
        <SectionHeader index={index} title={philosophy.title} eyebrow={philosophy.label} />

        {/* 얇은 글자 속에서 강조 구절만 굵게 — 서체를 바꾸지 않고 굵기 대비로 강조한다. */}
        <p className="mt-12 max-w-4xl text-heading font-light md:mt-16">
          {philosophy.lead.map((line, lineIndex) => (
            <span key={lineIndex} className="block">
              <SegmentedText segments={line} />
            </span>
          ))}
        </p>

        <ol className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-8">
          {philosophy.principles.map((principle, principleIndex) => (
            <li key={principle.title} className="border-t border-border pt-5">
              <span aria-hidden="true" className="tabular text-small font-semibold text-accent-text">
                {String(principleIndex + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-subheading font-bold">{principle.title}</h3>
              <p className="mt-3 text-body text-muted">{principle.desc}</p>
            </li>
          ))}
        </ol>

        <figure className="mt-16 border-t border-border pt-6 md:mt-24">
          <figcaption className="text-caption font-semibold text-muted uppercase">{philosophy.quoteLabel}</figcaption>
          <blockquote className="mt-6 max-w-4xl text-heading font-light">
            <p>“{philosophy.quote}”</p>
          </blockquote>
        </figure>
      </Container>
    </section>
  )
}

export default PhilosophySection
