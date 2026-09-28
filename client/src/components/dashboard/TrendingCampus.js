import { BookmarkIcon, ClockIcon, BoltIcon, TagIcon } from '../icons';

const TILES = [
  { key: 'most_saved', Icon: BookmarkIcon, defaultLabel: 'Most Saved' },
  { key: 'recently_added', Icon: ClockIcon, defaultLabel: 'Recently Added' },
  { key: 'selling_fast', Icon: BoltIcon, defaultLabel: 'Selling Fast' },
  { key: 'best_deals', Icon: TagIcon, defaultLabel: 'Best Deals' },
];

export default function TrendingCampus({ trending }) {
  return (
    <section className="cc-panel">
      <div className="cc-panel-header">
        <div>
          <h2>Trending on Campus</h2>
          <p className="cc-panel-subtitle">What&rsquo;s hot right now in your community.</p>
        </div>
      </div>
      <div className="cc-trending-grid">
        {TILES.map(({ key, Icon, defaultLabel }) => {
          const metric = trending[key];
          return (
            <div className="cc-trending-tile" key={key}>
              <span className="cc-trending-tile-icon">
                <Icon width={18} height={18} />
              </span>
              <strong>{metric?.label || defaultLabel}</strong>
              <span className="cc-trending-tile-value">
                {metric?.available ? `${metric.value} items` : 'Not enough data yet'}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
