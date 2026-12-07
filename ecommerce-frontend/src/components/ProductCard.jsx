import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaStar, FaCartPlus } from "react-icons/fa";
import { addToCart } from "../redux/slices/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition">
      <Link to={`/product/${product._id}`} className="block h-52 overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
          <span className="uppercase font-semibold text-indigo-600">{product.category}</span>
          <span className="flex items-center gap-1 text-amber-500 font-medium">
            <FaStar /> {product.rating}
          </span>
        </div>
        <Link to={`/product/${product._id}`} className="font-semibold text-slate-800 hover:text-indigo-600 line-clamp-1">
          {product.name}
        </Link>
        <p className="text-xs text-slate-500 mt-1 line-clamp-2 flex-1">{product.description}</p>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition cursor-pointer"
          >
            <FaCartPlus /> Add
          </button>
        </div>
      </div>
    </div>
  );
}