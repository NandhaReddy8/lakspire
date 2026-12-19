import { FadeIn } from '@/components/motion/FadeIn'
import { SectionLabel } from '@/components/blocks/SectionLabel'

const pillars = [
  { title: 'Precision-first', label: 'Multi-layer quality assurance built into every workflow from day one — not added at the end' },
  { title: 'Specialist teams', label: 'Domain experts matched to your data type, not generalist annotators working off a brief' },
  { title: 'Fully traceable', label: 'Every decision auditable from raw input to final labelled output, available on demand' },
  { title: 'Built to scale', label: 'Tooling and processes engineered for high-volume pipelines without quality trade-offs' },
]

export function TechHumanExpertise() {
  return (
    <section className="py-section border-t border-white/[0.05]" data-scroll-anchor="tech-human">
      <div className="mx-auto max-w-container container-pad">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <FadeIn>
            <SectionLabel className="mb-4">Technology + Human Expertise</SectionLabel>
            <h2
              className="mb-5 text-white/90"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 1.4rem + 2vw, 2.75rem)',
                fontWeight: 350,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
              }}
            >
              Neither alone
              <br />
              <span className="text-white/40">is sufficient.</span>
            </h2>
            <p className="text-[15.5px] leading-relaxed text-white/50" style={{ fontFamily: 'var(--font-body)' }}>
              Automation handles volume. Expert humans handle judgement. The Lakspire model combines proprietary processing technology with specialist teams — so you benefit from scale without sacrificing quality.
            </p>

            <div className="mt-8 space-y-3">
              {[
                'Proprietary QA tooling built for data operations',
                'Specialist domain experts across 20+ verticals',
                'Automated validation with human exception review',
                'Continuous model improvement through feedback loops',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E9C46A] opacity-70" />
                  <p className="text-[14.5px] text-white/60" style={{ fontFamily: 'var(--font-body)' }}>{point}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-6"
                >
                  <p
                    className="mb-2 text-[1.2rem] font-[400] text-white/85"
                    style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', lineHeight: 1.2 }}
                  >
                    {pillar.title}
                  </p>
                  <p className="text-[13px] leading-snug text-white/50" style={{ fontFamily: 'var(--font-body)' }}>
                    {pillar.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
