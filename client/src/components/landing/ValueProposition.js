import useInViewReveal from '../../hooks/useInViewReveal';
import { DollarIcon, RepeatIcon, ShoppingBagIcon, SwapIcon } from '../icons';

const CARDS = [
  {
    key: 'buy',
    icon: ShoppingBagIcon,
    color: 'var(--cc-buy)',
    pill: 'Save Money',
    title: 'BUY',
    desc: 'Find affordable textbooks, calculators, lab coats, and hostel equipment from fellow students.',
  },
  {
    key: 'sell',
    icon: DollarIcon,
    color: 'var(--cc-sell)',
    pill: 'Earn Cash',
    title: 'SELL',
    desc: 'Turn unused college items, project materials, and books into extra value quickly.',
  },
  {
    key: 'rent',
    icon: RepeatIcon,
    color: 'var(--cc-rent)',
    pill: 'Flexible',
    title: 'RENT',
    desc: 'Get temporary access to scientific tools, drawing boards, or cycles for a semester.',
  },
  {
    key: 'exchange',
    icon: SwapIcon,
    color: 'var(--cc-exchange)',
    pill: 'Peer-to-Peer',
    title: 'EXCHANGE',
    desc: 'Swap textbooks, notes, and hostel supplies directly with peers within your college community.',
  },
];

export default function ValueProposition() {
  const [ref, inView] = useInViewReveal();
  return (
    <section id="features" className="cc-section">
      <div className="cc-container">
        <span className="cc-section-eyebrow">Campus Capabilities</span>
        <h2 className="cc-section-title">Everything You Need, Right on Campus</h2>
        <p className="cc-section-subtitle">
          Designed specifically for college student buying, selling, renting, and exchanging.
        </p>
        <div className="cc-value-grid" ref={ref}>
          {CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.key}
                className={`cc-value-card${inView ? ' cc-reveal-visible' : ' cc-reveal-hidden'}`}
                style={{ animationDelay: inView ? `${i * 90}ms` : undefined }}
              >
                <div className="cc-value-top">
                  <span className="cc-value-icon" style={{ background: card.color }}>
                    <Icon />
                  </span>
                  <span className="cc-value-pill">{card.pill}</span>
                </div>
                <h3 className="cc-value-title">{card.title}</h3>
                <p className="cc-value-desc">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
