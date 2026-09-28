import uuid
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict

from src.models.listing import ListingCondition


class ListingSellerBrief(BaseModel):
    """Minimal seller identity shown on a listing card — never contact details."""
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    full_name: str
    profile_image_url: Optional[str] = None
    is_verified: bool


class ListingSummaryOut(BaseModel):
    """Compact listing representation used on cards (dashboard, saved items).
    Deliberately excludes description/view internals — this is a summary, not
    the full listing-details payload."""
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    title: str
    price: float
    condition: ListingCondition
    primary_image_url: Optional[str] = None
    seller: ListingSellerBrief
    created_at: datetime
    is_favorited: bool = False

    @classmethod
    def from_listing(cls, listing, favorited_listing_ids: Optional[set] = None) -> "ListingSummaryOut":
        """Build the summary from an ORM Listing. Expects `media` and `seller`
        to already be loaded (selectinload) — this does not issue queries.
        `favorited_listing_ids`, when given, marks whether *this* viewer has
        already favorited the listing (never another user's favorite state)."""
        primary = next((m for m in listing.media if m.is_primary), listing.media[0] if listing.media else None)
        return cls(
            id=listing.id,
            title=listing.title,
            price=float(listing.price),
            condition=listing.condition,
            primary_image_url=primary.media_url if primary else None,
            seller=ListingSellerBrief.model_validate(listing.seller),
            created_at=listing.created_at,
            is_favorited=bool(favorited_listing_ids and listing.id in favorited_listing_ids),
        )
