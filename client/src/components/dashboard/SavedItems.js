import { Link, useNavigate } from 'react-router-dom';
import { HeartIcon, ImageIcon } from '../icons';
import DashboardEmptyState from './DashboardEmptyState';
import FavoriteButton from './FavoriteButton';
import { formatPrice } from '../../utils/formatters';

const CONDITION_LABELS = {
  NEW: 'New',
  LIKE_NEW: 'Like New',
  GOOD: 'Good Condition',
  FAIR: 'Fair Condition',
  POOR: 'Poor Condition',
};

export default function SavedItems({ items, total, onChanged }) {
  const navigate = useNavigate();

  return (
    <section className="cc-panel cc-saved-items">
      <div className="cc-panel-header">
        <h2>Saved Items</h2>
        {total > 0 && (
          <button type="button" className="cc-panel-link" onClick={() => navigate('/favorites')}>
            View All ({total})
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <DashboardEmptyState
          icon={<HeartIcon width={20} height={20} />}
          title="You haven't saved any items yet."
          action={
            <button type="button" className="cc-dash-btn-secondary cc-dash-btn-sm" onClick={() => navigate('/marketplace')}>
              Browse Marketplace
            </button>
          }
        />
      ) : (
        <ul className="cc-saved-list">
          {items.map((item) => (
            <li key={item.id}>
              <Link to={`/listings/${item.id}`} className="cc-saved-item-media">
                {item.primary_image_url ? (
                  <img src={item.primary_image_url} alt={item.title} />
                ) : (
                  <ImageIcon width={18} height={18} />
                )}
              </Link>
              <Link to={`/listings/${item.id}`} className="cc-saved-item-info">
                <strong>{item.title}</strong>
                <span>
                  {formatPrice(item.price)} • {CONDITION_LABELS[item.condition] || item.condition}
                </span>
              </Link>
              <FavoriteButton
                listingId={item.id}
                initialFavorited
                onChanged={(favorited) => onChanged?.(item.id, favorited)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
