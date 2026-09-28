import { Link } from 'react-router-dom';
import { ShieldCheckIcon, ImageIcon } from '../icons';
import FavoriteButton from './FavoriteButton';
import { formatPrice } from '../../utils/formatters';

const CONDITION_LABELS = {
  NEW: 'New',
  LIKE_NEW: 'Like New',
  GOOD: 'Good Condition',
  FAIR: 'Fair Condition',
  POOR: 'Poor Condition',
};

function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || name[0].toUpperCase();
}

export default function ListingCard({ listing, onFavoriteChanged, compact = false }) {
  return (
    <Link to={`/listings/${listing.id}`} className={`cc-listing-card${compact ? ' cc-listing-card-compact' : ''}`}>
      <div className="cc-listing-card-media">
        {listing.primary_image_url ? (
          <img src={listing.primary_image_url} alt={listing.title} />
        ) : (
          <div className="cc-listing-card-placeholder">
            <ImageIcon width={28} height={28} />
          </div>
        )}
        {listing.seller?.is_verified && (
          <span className="cc-listing-card-verified">
            <ShieldCheckIcon width={13} height={13} />
            Verified
          </span>
        )}
        <FavoriteButton
          listingId={listing.id}
          initialFavorited={listing.is_favorited}
          onChanged={(favorited) => onFavoriteChanged?.(listing.id, favorited)}
          className="cc-listing-card-heart"
        />
      </div>
      <div className="cc-listing-card-body">
        <p className="cc-listing-card-title">{listing.title}</p>
        <p className="cc-listing-card-price">{formatPrice(listing.price)}</p>
        <p className="cc-listing-card-condition">{CONDITION_LABELS[listing.condition] || listing.condition}</p>
        <div className="cc-listing-card-seller">
          <span className="cc-listing-card-seller-avatar">
            {listing.seller?.profile_image_url ? (
              <img src={listing.seller.profile_image_url} alt="" />
            ) : (
              initials(listing.seller?.full_name)
            )}
          </span>
          <span>{listing.seller?.full_name}</span>
        </div>
      </div>
    </Link>
  );
}
