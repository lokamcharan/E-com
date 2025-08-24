import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useProducts from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import LoadingSpinner from '../components/LoadingSpinner';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const PRODUCTS_PER_PAGE = 6;

const HomePage = () => {
  const { 
    products, 
    loading, 
    error, 
    categories, 
    searchProducts, 
    filterProducts, 
    sortProducts 
  } = useProducts();
  
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortOption, setSortOption] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rating, setRating] = useState(0);
  const navigate = useNavigate();
  const query = useQuery();

  // Sync searchQuery with URL param
  useEffect(() => {
    const q = query.get('q') || '';
    setSearchQuery(q);
  }, [query]);

  useEffect(() => {
    if (products.length > 0) {
      let filtered = [...products];
      // Apply search first
      if (searchQuery) {
        filtered = filtered.filter(product =>
          product.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      // Apply filters on the already searched products
      if (selectedCategory) {
        filtered = filtered.filter(
          product => product.category.trim().toLowerCase() === selectedCategory.trim().toLowerCase()
        );
      }
      if (priceRange) {
        filtered = filtered.filter(product =>
          product.price >= priceRange[0] && product.price <= priceRange[1]
        );
      }
      if (rating > 0) {
        filtered = filtered.filter(product => Math.round(product.rating.rate) >= rating);
      }
      
      // Apply sorting
      filtered = sortProducts(filtered, sortOption);
      
      setDisplayedProducts(filtered);
    }
  }, [products, searchQuery, selectedCategory, priceRange, sortOption, searchProducts, filterProducts, sortProducts, rating]);

  // Reset to page 1 when filters/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange, sortOption]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    navigate(`/?q=${encodeURIComponent(e.target.value)}`);
  };

  const handleSort = (option) => {
    setSortOption(option);
  };

  // Pagination logic
  const totalPages = Math.ceil(displayedProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = displayedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="home-page">
      <div className="container home-layout">
        <div className="sidebar-wrapper">
          <FilterSidebar 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            onSort={handleSort}
            rating={rating}
            setRating={setRating}
          />
        </div>
        <div className="main-content">
          <div className="products-grid">
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="no-products">
                <p>No products found matching your criteria.</p>
              </div>
            )}
          </div>
          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => handlePageChange(idx + 1)}
                  className={currentPage === idx + 1 ? 'active' : ''}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;