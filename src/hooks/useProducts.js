import { useState, useEffect, useCallback } from 'react';

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(data.map(product => product.category))];
        setCategories(uniqueCategories);
        
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getProductById = async (id) => {
    try {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch product');
      }
      return await response.json();
    } catch (err) {
      console.error('Error fetching product:', err);
      throw err;
    }
  };

  const searchProducts = useCallback((query) => {
    return products.filter(product => 
      product.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [products]);

  const filterProducts = useCallback((category, priceRange) => {
    let filtered = [...products];
    if (category) {
      filtered = filtered.filter(product => product.category === category);
    }
    if (priceRange) {
      filtered = filtered.filter(product => 
        product.price >= priceRange[0] && product.price <= priceRange[1]
      );
    }
    return filtered;
  }, [products]);

  const sortProducts = useCallback((productsToSort, sortOption) => {
    const sorted = [...productsToSort];
    switch (sortOption) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }
    return sorted;
  }, []);

  return {
    products,
    loading,
    error,
    categories,
    getProductById,
    searchProducts,
    filterProducts,
    sortProducts,
  };
};

export default useProducts;