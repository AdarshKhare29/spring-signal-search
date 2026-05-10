import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getVisiblePages } from '../utils/pagination';

const Pagination = ({ pagination, onPageChange, isLoading }) => {
  if (!pagination || pagination.totalPages <= 1) {
    return null;
  }

  const currentPage = Number(pagination.currentPage) || 1;
  const totalPages = Number(pagination.totalPages) || 1;
  const pages = getVisiblePages(currentPage, totalPages);
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  return (
    <nav className="pagination" aria-label="Product result pages">
      <button
        className="page-edge"
        type="button"
        disabled={!canGoPrevious || isLoading}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ArrowLeft size={17} />
        Previous
      </button>

      <div className="page-numbers" aria-label={`Page ${currentPage} of ${totalPages}`}>
        {pages.map((page) =>
          typeof page === 'string' ? (
            <span className="page-ellipsis" key={page}>
              ...
            </span>
          ) : (
            <button
              className={page === currentPage ? 'active' : ''}
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              disabled={page === currentPage || isLoading}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          ),
        )}
      </div>

      <button
        className="page-edge"
        type="button"
        disabled={!canGoNext || isLoading}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
        <ArrowRight size={17} />
      </button>
    </nav>
  );
}
export default Pagination