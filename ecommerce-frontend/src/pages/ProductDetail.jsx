import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaStar, FaArrowLeft, FaCartPlus, FaRobot } from "react-icons/fa";
import { fetchProductDetails } from "../redux/thunks/productThunks";
import { addToCart } from "../redux/slices/cartSlice";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct, recommendations, recommendationModel, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  if (loading) return <p className="text-center py-16 text-slate-500">Loading product...</p>;
  if (error) return <p className="text-center py-16 text-rose-600">{error}</p>;
  if (!selectedProduct) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline mb-6">
        <FaArrowLeft /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <img
          src={selectedProduct.image}
          alt={selectedProduct.name}
          className="w-full h-96 object-cover rounded-xl bg-slate-100"
        />
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {selectedProduct.category} • {selectedProduct.brand}
            </span>
            <h1 className="text-3xl font-bold text-slate-900 mt-1">{selectedProduct.name}</h1>
            <div className="flex items-center gap-2 mt-2 text-amber-500 font-semibold">
              <FaStar /> <span>{selectedProduct.rating} / 5.0</span>
              <span className="text-slate-400 text-sm font-normal">
                ({selectedProduct.stock} in stock)
              </span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-6">
              ${selectedProduct.price.toFixed(2)}
            </p>
            <p className="text-slate-600 mt-4 leading-relaxed">{selectedProduct.description}</p>
          </div>

          <button
            onClick={() => dispatch(addToCart(selectedProduct))}
            className="mt-8 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
          >
            <FaCartPlus /> Add to Cart
          </button>
        </div>
      </div>

      {/* RapidMiner Recommendation Section */}
      {recommendations.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-4">
            <FaRobot className="text-indigo-600 text-xl" />
            <h2 className="text-xl font-bold text-slate-800">Frequently Bought Together</h2>
            <span className="text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full">
              {recommendationModel}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendations.map((rec) => (
              <ProductCard key={rec._id} product={rec} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}