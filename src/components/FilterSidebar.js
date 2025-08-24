import { useState } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import './FilterSidebar.css';

const goldStar = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const grayStar = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const FilterSidebar = ({ categories, selectedCategory, setSelectedCategory, priceRange, setPriceRange, onSort, rating, setRating }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Histogram data (dummy for now)
  const histogram = [2, 4, 7, 10, 12, 8, 6, 4, 3, 2];
  const minPrice = 0;
  const maxPrice = 1000;

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSliderChange = (range) => {
    setPriceRange(range);
  };

  const handleSortChange = (e) => {
    onSort(e.target.value);
  };

  const handleRatingClick = (stars) => {
    setRating(stars);
  };

  return (
    <>
      {/* Mobile Filters Button */}
      <button className="mobile-filters-btn" onClick={() => setMobileOpen(true)}>
        Show Filters
      </button>
      {/* Sidebar: modal on mobile, static on desktop */}
      <div className={`filter-sidebar${mobileOpen ? ' open' : ''}`}>
        {/* Close button for mobile */}
        <button className="close-filters-btn" onClick={() => setMobileOpen(false)}>&times;</button>
        <h3>Filters</h3>
        <div className="filter-section">
          <h4>Categories</h4>
          <ul className="category-list">
            <li>
              <button 
                className={!selectedCategory ? 'active' : ''}
                onClick={() => handleCategoryChange('')}
              >
                All Categories
              </button>
            </li>
            {categories.map(category => (
              <li key={category}>
                <button
                  className={selectedCategory === category ? 'active' : ''}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="filter-section">
          <h4>Price</h4>
          {/* Histogram */}
          <div style={{ display: 'flex', alignItems: 'flex-end', height: 40, marginBottom: 8, gap: 2 }}>
            {histogram.map((val, idx) => (
              <div key={idx} style={{ width: 12, height: val * 3, background: '#e0e0e0', borderRadius: 2 }} />
            ))}
          </div>
          {/* Slider */}
          <Slider
            range
            min={minPrice}
            max={maxPrice}
            value={priceRange}
            onChange={handleSliderChange}
            allowCross={false}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <div style={{ fontSize: 13 }}>{priceRange[0]} INR</div>
            <div style={{ fontSize: 13 }}>{priceRange[1]} INR</div>
          </div>
        </div>
        <div className="filter-section">
          <h4>Rating</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[5, 4, 3, 2, 1].map(stars => (
              <button
                key={stars}
                onClick={() => handleRatingClick(stars)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2, padding: 0, color: rating === stars ? '#FFD700' : '#333' }}
              >
                {Array.from({ length: stars }).map((_, i) => goldStar)}
                {Array.from({ length: 5 - stars }).map((_, i) => grayStar)}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-section">
          <h4>Sort By</h4>
          <select onChange={handleSortChange} className="sort-select">
            <option value="">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
      </div>
      {/* Overlay for mobile modal */}
      {mobileOpen && <div className="filters-overlay" onClick={() => setMobileOpen(false)}></div>}
    </>
  );
};

export default FilterSidebar;