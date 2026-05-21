// pages/product/index.tsx
// Product listing page with search, filters, and sort
//
// KEY DIFFERENCES from App Router:
//   1. No "use client" directive needed — all pages/components in Pages Router
//      are client-side by default (hooks work everywhere)
//   2. API URL changed: /ApiGeneration/data  →  /api/products
//   3. useRouter from "next/router" (NOT "next/navigation")
//      But this page only uses Link so no router import needed here

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import useStore from "@/store/store";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: { rate: number; count: number };
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ data }: { data: Product }) {
  return (
    <Link href={`/product/${data.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-3 cursor-pointer border border-gray-100 hover:border-blue-200 h-full flex flex-col">
        <div className="flex justify-center items-center h-44 bg-gray-50 rounded-lg mb-3">
          <img src={data.image} alt={data.title} className="h-40 w-40 object-contain" />
        </div>
        <div className="flex flex-col flex-grow gap-1">
          <span className="text-xs text-blue-500 font-medium capitalize">{data.category}</span>
          <h3 className="font-semibold text-gray-800 text-sm leading-tight">
            {data.title.length > 50 ? `${data.title.slice(0, 50)}...` : data.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span className="text-yellow-400">★</span>
            <span>{data.rating.rate}</span>
            <span>({data.rating.count})</span>
          </div>
          <div className="mt-auto pt-2">
            <span className="text-lg font-bold text-green-600">${data.price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ProductPage() {
  const [allProducts,      setAllProducts]      = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories,       setCategories]       = useState<string[]>([]);
  const [loading,          setLoading]          = useState(true);
  const [error,            setError]            = useState("");
  const [minInput,         setMinInput]         = useState("");
  const [maxInput,         setMaxInput]         = useState("");

  const filters        = useStore((s) => s.filters);
  const setSearchQuery = useStore((s) => s.setSearchQuery);
  const setCategory    = useStore((s) => s.setCategory);
  const setPriceRange  = useStore((s) => s.setPriceRange);
  const setSortBy      = useStore((s) => s.setSortBy);
  const resetFilters   = useStore((s) => s.resetFilters);

  // Fetch all products from our API route
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        // Pages Router API path is /api/products (not /ApiGeneration/data)
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch");
        const data: Product[] = await res.json();
        setAllProducts(data);
        setCategories([...new Set(data.map((p) => p.category))]);
      } catch (err) {
        setError("Could not load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Re-apply filters whenever products or filter state changes
  const applyFilters = useCallback(() => {
    let result = [...allProducts];

    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (filters.selectedCategory) {
      result = result.filter((p) => p.category === filters.selectedCategory);
    }
    if (filters.minPrice > 0) result = result.filter((p) => p.price >= filters.minPrice);
    if (filters.maxPrice > 0) result = result.filter((p) => p.price <= filters.maxPrice);

    if (filters.sortBy === "price-low")  result.sort((a, b) => a.price - b.price);
    if (filters.sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (filters.sortBy === "rating")     result.sort((a, b) => b.rating.rate - a.rating.rate);

    setFilteredProducts(result);
  }, [allProducts, filters]);

  useEffect(() => { applyFilters(); }, [applyFilters]);

  const handleApplyPrice = () => {
    setPriceRange(
      minInput ? parseFloat(minInput) : 0,
      maxInput ? parseFloat(maxInput) : 0
    );
  };

  const handleReset = () => {
    resetFilters();
    setMinInput("");
    setMaxInput("");
  };

  const hasActiveFilters =
    filters.searchQuery || filters.selectedCategory ||
    filters.minPrice > 0 || filters.maxPrice > 0 || filters.sortBy !== "default";

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
    </div>
  );

  if (error) return (
    <div className="flex justify-center items-center h-64">
      <p className="text-red-500 text-lg">{error}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header + Search */}
      <div className="bg-white shadow-sm py-6 px-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Products</h1>
        <div className="relative max-w-2xl">
          <input
            type="text"
            placeholder="Search products by name, category..."
            value={filters.searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
          />
          <span className="absolute left-3 top-3.5 text-gray-400 text-lg">🔍</span>
          {filters.searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 text-xl">✕</button>
          )}
        </div>
      </div>

      <div className="px-4 flex flex-col md:flex-row gap-6">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm p-4 sticky top-20">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-gray-800 text-lg">Filters</h2>
              {hasActiveFilters && (
                <button onClick={handleReset} className="text-sm text-red-500 hover:text-red-700 font-medium">Reset All</button>
              )}
            </div>

            {/* Category */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">Category</h3>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="category" value="" checked={filters.selectedCategory === ""} onChange={() => setCategory("")} className="accent-blue-500" />
                  <span className="text-sm text-gray-700">All Categories</span>
                </label>
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="category" value={cat} checked={filters.selectedCategory === cat} onChange={() => setCategory(cat)} className="accent-blue-500" />
                    <span className="text-sm text-gray-700 capitalize">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">Price Range</h3>
              <div className="flex gap-2 mb-2">
                <input type="number" placeholder="Min $" value={minInput} onChange={(e) => setMinInput(e.target.value)} min="0" className="w-1/2 border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400" />
                <input type="number" placeholder="Max $" value={maxInput} onChange={(e) => setMaxInput(e.target.value)} min="0" className="w-1/2 border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400" />
              </div>
              <button onClick={handleApplyPrice} className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 rounded-lg">Apply Price</button>
              {(filters.minPrice > 0 || filters.maxPrice > 0) && (
                <p className="text-xs text-blue-600 mt-1">Active: ${filters.minPrice || "0"} – ${filters.maxPrice || "∞"}</p>
              )}
            </div>

            {/* Sort */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Sort By</h3>
              <select value={filters.sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Best Rating</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          <p className="text-gray-500 text-sm mb-4">
            Showing {filteredProducts.length} of {allProducts.length} products
          </p>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-xl mb-2">No products found</p>
              <p className="text-gray-400 text-sm">Try changing your search or filters</p>
              <button onClick={handleReset} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">Clear Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} data={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
