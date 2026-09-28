import { useNavigate } from 'react-router-dom';
import ListingCard from './ListingCard';
import DashboardEmptyState from './DashboardEmptyState';
import { ShoppingBagIcon } from '../icons';

export default function FeaturedListings({ listings, onFavoriteChanged }) {
  const navigate = useNavigate();

  return (
    <section className="cc-panel">
      <div className="cc-panel-header">
        <div>
          <h2>Featured Listings</h2>
          <p className="cc-panel-subtitle">Popular items from verified students near you.</p>
        </div>
        <button type="button" className="cc-panel-link" onClick={() => navigate('/marketplace')}>
          View All Listings →
        </button>
      </div>

      {listings.length === 0 ? (
        <DashboardEmptyState
          icon={<ShoppingBagIcon width={22} height={22} />}
          title="No listings available yet."
          action={
            <button type="button" className="cc-dash-btn-primary cc-dash-btn-sm" onClick={() => navigate('/sell')}>
              Sell an Item
            </button>
          }
        />
      ) : (
        <div className="cc-listing-grid">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} onFavoriteChanged={onFavoriteChanged} />
          ))}
        </div>
      )}
    </section>
  );
}
