import { useCallback } from 'react';
import { useDashboardData } from '../../context/DashboardContext';
import DashboardSkeleton from '../../components/dashboard/DashboardSkeleton';
import WelcomeHero from '../../components/dashboard/WelcomeHero';
import QuickCategories from '../../components/dashboard/QuickCategories';
import FeaturedListings from '../../components/dashboard/FeaturedListings';
import ProfileCompletionCard from '../../components/dashboard/ProfileCompletionCard';
import RecentActivity from '../../components/dashboard/RecentActivity';
import SavedItems from '../../components/dashboard/SavedItems';
import CampusStats from '../../components/dashboard/CampusStats';
import TrendingCampus from '../../components/dashboard/TrendingCampus';
import { AlertTriangleIcon } from '../../components/icons';
import '../../components/dashboard/dashboard.css';

export default function Dashboard() {
  const { data, loading, error, refresh } = useDashboardData();

  // A favorite mutation anywhere on the page can affect both the Featured
  // Listings heart state and the Saved Items panel — resync from the server
  // rather than trying to hand-patch two independent lists in sync.
  const handleFavoriteChanged = useCallback(() => {
    refresh().catch(() => {});
  }, [refresh]);

  if (loading && !data) {
    return <DashboardSkeleton />;
  }

  if (error && !data) {
    return (
      <div className="cc-dashboard cc-dashboard-error">
        <AlertTriangleIcon width={28} height={28} />
        <p>Unable to load your dashboard.</p>
        <button type="button" className="cc-dash-btn-primary" onClick={() => refresh()}>
          Retry
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="cc-dashboard">
      <div className="cc-dashboard-main">
        <WelcomeHero userName={data.user.full_name} />
        <QuickCategories categories={data.categories} />
        <FeaturedListings listings={data.featured_listings} onFavoriteChanged={handleFavoriteChanged} />
        <TrendingCampus trending={data.trending} />
      </div>
      <div className="cc-dashboard-side">
        <ProfileCompletionCard completion={data.profile_completion} />
        <RecentActivity activity={data.recent_activity} />
        <SavedItems items={data.saved_items} total={data.saved_items_total} onChanged={handleFavoriteChanged} />
        <CampusStats stats={data.campus_stats} />
      </div>
    </div>
  );
}
