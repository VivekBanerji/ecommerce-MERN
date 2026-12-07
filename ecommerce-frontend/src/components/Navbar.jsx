import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaShoppingCart, FaUser, FaSignOutAlt, FaStore } from "react-icons/fa";
import { logout } from "../redux/slices/authSlice";

export default function Navbar() {
  const { items } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalQty = items.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-indigo-400">
          <FaStore />
          <span>ShopMERN</span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-300 transition">Products</Link>
          <Link to="/contact" className="hover:text-indigo-300 transition">Contact</Link>
          {userInfo && (
            <Link to="/orders" className="hover:text-indigo-300 transition">My Orders</Link>
          )}
          <Link to="/cart" className="relative flex items-center gap-1 hover:text-indigo-300 transition">
            <FaShoppingCart className="text-lg" />
            <span>Cart</span>
            {totalQty > 0 && (
              <span className="ml-1 bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {totalQty}
              </span>
            )}
          </Link>

          {userInfo ? (
            <div className="flex items-center gap-3 border-l border-slate-700 pl-4">
              <span className="text-slate-300 flex items-center gap-1">
                <FaUser className="text-indigo-400" />
                {userInfo.name}
                {userInfo.role === "admin" && (
                  <span className="text-[10px] uppercase bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded">
                    Admin
                  </span>
                )}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer"
              >
                <FaSignOutAlt /> Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-indigo-600 hover:bg-indigo-700 px-4 py-1.5 rounded-md font-semibold transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}