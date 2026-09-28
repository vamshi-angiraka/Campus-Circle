import { useNavigate } from 'react-router-dom';
import categoryIcon from './categoryIcon';
import DashboardEmptyState from './DashboardEmptyState';
import { GridIcon } from '../icons';

export default function QuickCategories({ categories }) {
  const navigate = useNavigate();

  return (
    <section className="cc-panel cc-quick-categories">
      <div className="cc-panel-header">
        <div>
          <h2>Quick Categories</h2>
          <p className="cc-panel-subtitle">Find what you need, or list what you don&rsquo;t.</p>
        </div>
        <button type="button" className="cc-panel-link" onClick={() => navigate('/marketplace')}>
          View All Categories →
        </button>
      </div>

      {categories.length === 0 ? (
        <DashboardEmptyState icon={<GridIcon width={22} height={22} />} title="No categories available yet." />
      ) : (
        <div className="cc-category-grid">
          {categories.map((category) => {
            const Icon = categoryIcon(category.name);
            return (
              <button
                type="button"
                key={category.id}
                className="cc-category-chip"
                onClick={() => navigate(`/marketplace?category=${category.id}`)}
              >
                <span className="cc-category-chip-icon">
                  <Icon width={20} height={20} />
                </span>
                <span className="cc-category-chip-name">{category.name}</span>
                <span className="cc-category-chip-count">
                  {category.listing_count} listing{category.listing_count === 1 ? '' : 's'}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
