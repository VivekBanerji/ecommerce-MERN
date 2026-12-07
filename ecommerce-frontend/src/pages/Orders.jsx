import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyOrders } from "../redux/thunks/orderThunks";

export default function Orders() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">My Order History</h1>

      {loading && <p className="text-slate-500">Loading orders...</p>}
      {error && <p className="text-rose-600">{error}</p>}

      {!loading && list.length === 0 && (
        <p className="text-slate-500">You have not placed any orders yet.</p>
      )}

      <div className="space-y-4">
        {list.map((order) => (
          <div key={order._id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex flex-wrap justify-between items-center border-b pb-3 mb-3 gap-2">
              <div>
                <span className="text-xs text-slate-400">ORDER ID: {order._id}</span>
                <p className="text-sm text-slate-600">
                  Placed on {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                  {order.status}
                </span>
                <span className="font-bold text-slate-900">${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <div className="space-y-2">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm text-slate-700">
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}