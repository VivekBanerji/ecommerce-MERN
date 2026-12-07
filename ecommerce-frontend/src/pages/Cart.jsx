import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { clearCart } from "../redux/slices/cartSlice";
import { placeOrder } from "../redux/thunks/orderThunks";

export default function Cart() {
  const { items } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const { loading, error } = useSelector((state) => state.orders);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const totalPrice = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!userInfo) {
      navigate("/login");
      return;
    }

    const orderPayload = {
      orderItems: items.map((i) => ({
        product: i._id,
        name: i.name,
        qty: i.qty,
        price: i.price,
        image: i.image,
      })),
      shippingAddress: { address, city, postalCode },
      totalPrice: Number(totalPrice.toFixed(2)),
    };

    const result = await dispatch(placeOrder(orderPayload));
    if (placeOrder.fulfilled.match(result)) {
      dispatch(clearCart());
      navigate("/orders");
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">Your cart is empty</h2>
        <Link to="/" className="text-indigo-600 font-semibold hover:underline">
          Browse products →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Shopping Cart</h1>
        {items.map((item) => (
          <CartItem key={item._id} item={item} />
        ))}
      </div>

      <form
        onSubmit={handleCheckout}
        className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit space-y-4"
      >
        <h2 className="text-lg font-bold text-slate-800 border-b pb-2">Order Summary</h2>
        <div className="flex justify-between text-base font-bold text-slate-900">
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>

        <div className="space-y-3 pt-2">
          <input
            type="text"
            required
            placeholder="Street Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Postal Code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        {error && <p className="text-xs text-rose-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
        >
          {userInfo ? (loading ? "Placing Order..." : "Place Order") : "Login to Checkout"}
        </button>
      </form>
    </div>
  );
}