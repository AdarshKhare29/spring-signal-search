import { TrendingUp } from 'lucide-react';
import { homepagePicks } from '../data/homepage';

const HomeShowcase = ({ onQuickSearch }) => {
  return (
    <section className="home-showcase">
      <div className="showcase-header">
        <span className="section-kicker">
          <TrendingUp size={16} />
          Shoppable starting points
        </span>
        <h2>Launch into a styled search.</h2>
      </div>

      <div className="pick-grid">
        {homepagePicks.map((pick) => (
          <button
            className="pick-card"
            key={pick.query}
            type="button"
            onClick={() => onQuickSearch(pick.query)}
          >
            <img src={pick.image} alt="" loading="lazy" />
            <span>{pick.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
export default HomeShowcase
