import { useMemo, useRef, useState } from 'react';
import { searchProducts } from './api/searchspring';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeShowcase from './components/HomeShowcase';
import ResultsSection from './components/ResultsSection';
import { getProductKey } from './utils/product';

const App = () => {
  const resultsRef = useRef(null);
  const [inputValue, setInputValue] = useState('');
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [cartProductIds, setCartProductIds] = useState(() => new Set());

  const resultSummary = useMemo(() => {
    if (!pagination || !query) {
      return '';
    }

    const total = Number(pagination.totalResults || 0).toLocaleString('en-US');
    return `${pagination.begin}-${pagination.end} of ${total} results`;
  }, [pagination, query]);

  const fetchProducts = async (searchQuery, page = 1) => {
    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      setError('Please enter a search term.');
      setProducts([]);
      setPagination(null);
      return;
    }

    setQuery(trimmedQuery);
    setInputValue(trimmedQuery);
    setIsLoading(true);
    setProducts([]);
    setError('');

    try {
      const data = await searchProducts(trimmedQuery, page);
      setProducts(Array.isArray(data.results) ? data.results : []);
      setPagination(data.pagination || null);
      window.requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong while searching.');
      setProducts([]);
      setPagination(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchProducts(inputValue, 1);
  };

  const handleQuickSearch = (term) => {
    setInputValue(term);
    fetchProducts(term, 1);
  };

  const handleReset = () => {
    setInputValue('');
    setQuery('');
    setProducts([]);
    setPagination(null);
    setError('');
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  };

  const handleCartToggle = (product) => {
    const productKey = getProductKey(product);

    setCartProductIds((currentCart) => {
      const nextCart = new Set(currentCart);

      if (nextCart.has(productKey)) {
        nextCart.delete(productKey);
      } else {
        nextCart.add(productKey);
      }

      return nextCart;
    });
  };

  const shouldShowHomepage = !query && !error && products.length === 0;

  return (
    <>
      <Header
        cartCount={cartProductIds.size}
        inputValue={inputValue}
        isLoading={isLoading}
        onInputChange={setInputValue}
        onQuickSearch={handleQuickSearch}
        onReset={handleReset}
        onSubmit={handleSubmit}
      />

      <main>
        {shouldShowHomepage ? (
          <>
            <Hero onQuickSearch={handleQuickSearch} />
            <HomeShowcase onQuickSearch={handleQuickSearch} />
          </>
        ) : (
          <ResultsSection
            cartProductIds={cartProductIds}
            error={error}
            isLoading={isLoading}
            onCartToggle={handleCartToggle}
            onPageChange={(page) => fetchProducts(query, page)}
            pagination={pagination}
            products={products}
            query={query}
            resultSummary={resultSummary}
            resultsRef={resultsRef}
          />
        )}
      </main>
      <Footer />
    </>
  );
};

export default App;
