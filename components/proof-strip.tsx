import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { stats } from "@/lib/content";

export function ProofStrip() {
  return (
    <section className="proof" aria-label="Mindora in numbers">
      <div className="shell proof-inner">
        <div className="proof-grid">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              className="proof-item"
              delay={index * 0.07}
              y={18}
              blur={false}
            >
              <p className="proof-value">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  delay={0.1 + index * 0.08}
                />
              </p>
              <p className="proof-label">{stat.label}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="proof-note" delay={0.2} y={12} blur={false}>
          <span className="proof-line" aria-hidden="true" />
          Guiding a clinical advisory board and 40+ care partners
        </Reveal>
      </div>
    </section>
  );
}
