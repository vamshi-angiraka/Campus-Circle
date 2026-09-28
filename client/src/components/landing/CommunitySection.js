import useInViewReveal from '../../hooks/useInViewReveal';
import { ArrowRightIcon, HandshakeIcon, MessageIcon, ShoppingBagIcon, UserPlusIcon } from '../icons';

const NODES = [
  { label: 'Student', icon: UserPlusIcon, color: 'var(--cc-buy)' },
  { label: 'Listing', icon: ShoppingBagIcon, color: 'var(--cc-sell)' },
  { label: 'Connection', icon: MessageIcon, color: 'var(--cc-rent)' },
  { label: 'Exchange', icon: HandshakeIcon, color: 'var(--cc-exchange)' },
];

export default function CommunitySection() {
  const [ref, inView] = useInViewReveal();
  return (
    <section className="cc-section">
      <div className="cc-container">
        <span className="cc-section-eyebrow">One Connected Campus</span>
        <h2 className="cc-section-title">Your Campus. Your Community. Your Marketplace.</h2>
        <p className="cc-section-subtitle">
          Every listing connects two verified students — building a trusted exchange network,
          one transaction at a time.
        </p>
        <div className={`cc-community-flow${inView ? ' cc-reveal-visible' : ' cc-reveal-hidden'}`} ref={ref}>
          {NODES.map((node, i) => {
            const Icon = node.icon;
            return (
              <div key={node.label} style={{ display: 'contents' }}>
                {i > 0 && (
                  <span className="cc-community-arrow"><ArrowRightIcon /></span>
                )}
                <div className="cc-community-node">
                  <span className="cc-community-icon" style={{ background: node.color }}>
                    <Icon />
                  </span>
                  <span className="cc-community-label">{node.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
