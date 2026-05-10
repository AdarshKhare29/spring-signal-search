import { Loader2, Search, ShoppingCart } from 'lucide-react';
import { featuredSearches } from '../data/homepage';

const Header = ({
  cartCount,
  inputValue,
  isLoading,
  onInputChange,
  onQuickSearch,
  onReset,
  onSubmit,
}) => {
  return (
    <header className="topbar">
      <button className="brand-mark" type="button" onClick={onReset}>
        <span>Spring</span>
        <strong>Signal</strong>
      </button>

      <div className="nav-pills" aria-label="Popular categories">
        {featuredSearches.map((term) => (
          <button type="button" key={term} onClick={() => onQuickSearch(term)}>
            {term}
          </button>
        ))}
      </div>

      <form className="top-search" onSubmit={onSubmit}>
        <Search size={22} />
        <input
          aria-label="Product search"
          value={inputValue}
          onChange={(event) => onInputChange(event.target.value)}
          placeholder="Find your new favorite..."
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? <Loader2 className="spin" size={20} /> : <Search size={20} />}
        </button>
      </form>

      <div className="cart-count" aria-label={`${cartCount} cart items`}>
        <ShoppingCart size={22} />
        <span>{cartCount}</span>
      </div>
    </header>
  );
}
export default Header