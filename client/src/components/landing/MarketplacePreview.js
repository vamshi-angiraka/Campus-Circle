import useInViewReveal from '../../hooks/useInViewReveal';
import { IdCardIcon, ImageIcon, ShoppingBagIcon } from '../icons';

// Static marketing illustrations only — deliberately NOT wired to the real
// marketplace database (see design spec: sample listings must never be
// favoritable/buyable/messageable, and must read as illustrative, not real).
const SAMPLE_ITEMS = [
  { name: 'Scientific Calculator', tag: 'Sample', priceHint: '~ ₹400–600', icon: ShoppingBagIcon, color: '#2e63eb' },
  { name: 'Engineering Textbook', tag: 'Sample', priceHint: '~ ₹200–450', icon: ImageIcon, color: '#16a673' },
  { name: 'Lab Coat', tag: 'Sample', priceHint: '~ ₹150–300', icon: IdCardIcon, color: '#7c5cfc' },
  { name: 'Microcontroller Kit', tag: 'Sample', priceHint: '~ ₹500–900', icon: ShoppingBagIcon, color: '#f0883e' },
  { name: 'Drawing Board', tag: 'Sample', priceHint: '~ ₹250–400', icon: ImageIcon, color: '#2e63eb' },
  { name: 'Laptop Stand', tag: 'Sample', priceHint: '~ ₹300–500', icon: IdCardIcon, color: '#16a673' },
];

export default function MarketplacePreview() {
  const [ref, inView] = useInViewReveal();
  return (
    <section className="cc-section cc-section-alt">
      <div className="cc-container">
        <span className="cc-section-eyebrow">A Glimpse Inside</span>
        <h2 className="cc-section-title">What Students Trade on CampusCircle</h2>
        <p className="cc-preview-note">
          Illustrative examples of the kinds of items students share here — real listings appear
          once you create a verified account.
        </p>
        <div className="cc-preview-grid" ref={ref}>
          {SAMPLE_ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className={`cc-preview-card${inView ? ' cc-reveal-visible' : ' cc-reveal-hidden'}`}
                style={{ animationDelay: inView ? `${i * 70}ms` : undefined }}
              >
                <div className="cc-preview-thumb" style={{ background: item.color }}>
                  <Icon />
                </div>
                <div className="cc-preview-body">
                  <span className="cc-preview-tag">{item.tag}</span>
                  <h3 className="cc-preview-name">{item.name}</h3>
                  <div className="cc-preview-price">{item.priceHint}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
