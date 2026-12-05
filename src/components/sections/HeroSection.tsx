import Container from '@/components/layout/Container'
import CountUp from '@/components/ui/CountUp'
import RevealText from '@/components/ui/RevealText'
import { useLanguage } from '@/lib/i18n'
import { getPortfolioData } from '@/lib/portfolioData'

/** 첫 화면: 모토를 가장 큰 글자로, 성과 지표를 얇고 큰 숫자로 보여 준다. */
const HeroSection = () => {
  const { locale } = useLanguage()
  const { profile, stats } = getPortfolioData(locale).profile

  return (
    <section id="about" className="pt-32 pb-section md:pt-44">
      <Container>
        <div className="flex items-end justify-between gap-6 border-b border-border pb-6">
          <p className="text-caption font-semibold text-muted uppercase">
            {profile.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          {/* 경력 연수는 페이지에서 여기 한 번만 강조한다. */}
          <p className="flex items-baseline gap-2 text-accent-text">
            <span className="tabular text-numeral font-light">{profile.experience.value}</span>
            <span className="text-caption font-semibold uppercase">{profile.experience.label}</span>
          </p>
        </div>

        <h1 className="mt-10 max-w-5xl text-display font-bold md:mt-14">
          <RevealText text={profile.motto} />
        </h1>

        <p className="mt-8 max-w-2xl text-lead text-muted md:mt-10">{profile.description}</p>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-24 lg:grid-cols-4">
          {stats.map((stat) => (
            // dl 안에서는 값(dd)보다 이름(dt)이 먼저 와야 해서, 보이는 순서만 뒤집는다.
            <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-border pt-5">
              <dt>
                <span className="mt-3 block text-body font-semibold">{stat.label}</span>
                <span className="mt-1 block text-small text-muted">{stat.desc}</span>
              </dt>
              <dd>
                <CountUp value={stat.value} className="tabular block text-numeral font-light" />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

export default HeroSection
