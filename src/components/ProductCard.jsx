import { Check, ShoppingBag, ShoppingCart } from 'lucide-react';
import { formatCurrency, shouldShowMsrp } from '../utils/product';

const ProductCard = ({ product, isInCart, onCartToggle }) => {
  const imageUrl = product.thumbnailImageUrl || product.imageUrl;

  return (
    <article className={isInCart ? 'product-card in-cart' : 'product-card'}>
      <a className="product-image" href={product.url || '#'} target="_blank" rel="noreferrer">
        {imageUrl ? (
          <img src={imageUrl} alt={product.name || 'Product'} loading="lazy" />
        ) : (
          <ShoppingBag size={42} />
        )}
      </a>

      <div className="product-info">
        <h3>{product.name || 'Untitled product'}</h3>
        <div className="product-footer">
          <div className="price-row">
            <strong>{formatCurrency(product.price)}</strong>
            {shouldShowMsrp(product) && <span>{formatCurrency(product.msrp)}</span>}
          </div>

          <button
            className={isInCart ? 'cart-toggle active' : 'cart-toggle'}
            type="button"
            onClick={() => onCartToggle(product)}
            aria-label={isInCart ? `Remove ${product.name} from cart` : `Add ${product.name} to cart`}
            title={isInCart ? 'Remove from cart' : 'Add to cart'}
          >
            {isInCart ? <Check size={18} /> : <ShoppingCart size={18} />}
          </button>
        </div>
      </div>
    </article>
  );
}
export default ProductCard
