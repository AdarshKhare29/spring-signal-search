import EmptyState from './EmptyState';
import Pagination from './Pagination';
import ProductCard from './ProductCard';
import { getProductKey } from '../utils/product';

const ResultsSection = ({
  cartProductIds,
  error,
  isLoading,
  onCartToggle,
  onPageChange,
  pagination,
  products,
  query,
  resultSummary,
  resultsRef,
}) => {
  return (
    <section className="results-shell" ref={resultsRef} aria-live="polite">
      <div className="results-header">
        <div>
          <span className="section-kicker">{query ? `Results for "${query}"` : 'Start searching'}</span>
          <h2>{query ? 'Product Results' : 'Curated Search'}</h2>
        </div>
        <div className="results-actions">{resultSummary && <p>{resultSummary}</p>}</div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <Pagination pagination={pagination} onPageChange={onPageChange} isLoading={isLoading} />

      {isLoading ? (
        <div className="loading-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <div className="skeleton-card" key={index} />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="product-grid">
          {products.map((product, index) => {
            const productKey = getProductKey(product);

            return (
              <ProductCard
                product={product}
                key={`${productKey}-${index}`}
                isInCart={cartProductIds.has(productKey)}
                onCartToggle={onCartToggle}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState hasSearched={Boolean(query || error)} />
      )}

      <Pagination pagination={pagination} onPageChange={onPageChange} isLoading={isLoading} />
    </section>
  );
}
export default ResultsSection