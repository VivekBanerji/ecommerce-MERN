import { useDispatch } from "react-redux";
import { FaTrash } from "react-icons/fa";
import { updateCartQty, removeFromCart } from "../redux/slices/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center gap-4">
        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
        <div>
          <h3 className="font-semibold text-slate-800">{item.name}</h3>
          <p className="text-sm text-slate-500">${item.price.toFixed(2)} each</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="number"
          min="1"
          max={item.stock || 99}
          value={item.qty}
          onChange={(e) =>
            dispatch(updateCartQty({ id: item._id, qty: Number(e.target.value) }))
          }
          className="w-16 border border-slate-300 rounded-md px-2 py-1 text-center text-sm"
        />
        <span className="font-bold text-slate-900 w-20 text-right">
          ${(item.price * item.qty).toFixed(2)}
        </span>
        <button
          onClick={() => dispatch(removeFromCart(item._id))}
          className="text-rose-500 hover:text-rose-700 p-2 cursor-pointer"
          title="Remove item"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}