import { Search } from 'lucide-react';

const EmptyState = ({ hasSearched }) => {
  return (
    <section className="empty-state">
      <div className="empty-icon">
        <Search size={34} />
      </div>
      <h2>{hasSearched ? 'No products found' : 'Find your next wardrobe win'}</h2>
      <p>
        {hasSearched
          ? 'Try a broader keyword or one of the quick searches above.'
          : 'Search the Searchspring catalog and browse polished product cards with live pagination.'}
      </p>
    </section>
  );
}
export default EmptyState