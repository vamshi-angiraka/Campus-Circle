import { MessageIcon, EyeIcon, HeartIcon, UserPlusIcon, ShoppingBagIcon } from '../icons';
import DashboardEmptyState from './DashboardEmptyState';
import { formatRelativeTime } from '../../utils/formatters';

const ICONS = {
  listing_favorited: HeartIcon,
  listing_created: ShoppingBagIcon,
  listing_removed: ShoppingBagIcon,
  listing_viewed: EyeIcon,
  message_received: MessageIcon,
  user_followed: UserPlusIcon,
};

export default function RecentActivity({ activity }) {
  return (
    <section className="cc-panel cc-recent-activity">
      <div className="cc-panel-header">
        <h2>Recent Activity</h2>
        {activity.length > 0 && (
          <span className="cc-panel-link cc-panel-link-static">View All</span>
        )}
      </div>

      {activity.length === 0 ? (
        <DashboardEmptyState icon={<EyeIcon width={20} height={20} />} title="No recent activity." />
      ) : (
        <ul className="cc-activity-list">
          {activity.map((item) => {
            const Icon = ICONS[item.activity_type] || EyeIcon;
            return (
              <li key={item.id}>
                <span className="cc-activity-icon">
                  <Icon width={16} height={16} />
                </span>
                <span>
                  <p>{item.message}</p>
                  <time>{formatRelativeTime(item.created_at)}</time>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
