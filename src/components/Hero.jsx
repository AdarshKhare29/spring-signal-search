import { Sparkles, Star } from 'lucide-react';

const Hero = ({ onQuickSearch }) => {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">
          <Sparkles size={16} />
          Searchspring live catalog
        </div>
        <h1>Search that feels like a boutique edit.</h1>
        <p>
          Type a style, tap a trend, or browse page by page through live Searchspring results with
          product cards that feel ready for a modern storefront.
        </p>
        <div className="hero-actions">
          <button type="button" onClick={() => onQuickSearch('jeans')}>
            Shop denim
          </button>
          <button type="button" onClick={() => onQuickSearch('dress')}>
            Explore dresses
          </button>
        </div>
      </div>

      <div className="hero-tools">
        <div className="style-board" aria-hidden="true">
          <div className="spotlight-card">
            <Star size={18} />
            <span>Live catalog</span>
            <strong>123 denim finds</strong>
          </div>
          <div className="mini-look large">
            <img
              src="/images/hero-editorial.jpg"
              alt=""
            />
          </div>
          <div className="mini-look small">
            <img
              src="/images/hero-rack.jpg"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero
