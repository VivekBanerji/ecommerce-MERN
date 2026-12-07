import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/thunks/productThunks";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(fetchProducts({ search, category, sort }));
    }, 250);
    return () => clearTimeout(timer);
  }, [dispatch, search, category, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-2xl p-8 mb-8 shadow-sm">
        <h1 className="text-3xl font-bold mb-2">Explore Next-Gen Essentials</h1>
        <p className="text-indigo-100 text-sm">
          Filtered dynamically from MongoDB with RapidMiner-powered smart product recommendations.
        </p>
      </div>

      {/* Filter, Search, Sort Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <input
          type="text"
          placeholder="Search products by name, brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-indigo-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-indigo-500"
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Footwear">Footwear</option>
          <option value="Fashion">Fashion</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-indigo-500"
        >
          <option value="">Sort By: Latest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {loading && <p className="text-center py-12 text-slate-500">Loading catalog...</p>}
      {error && <p className="text-center py-12 text-rose-600">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.length > 0 ? (
            items.map((product) => <ProductCard key={product._id} product={product} />)
          ) : (
            <p className="col-span-full text-center text-slate-500 py-8">
              No products matched your filter criteria.
            </p>
          )}
        </div>
      )}
    </div>
  );
}