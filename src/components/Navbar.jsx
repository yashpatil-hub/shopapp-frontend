import logo from "../logo.png";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { cart } = useSelector((state) => state);
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 shadow-lg sticky top-0 z-50">
      <div className="flex flex-row justify-between items-center h-20 max-w-6xl mx-auto px-6">
        <NavLink to="/">
          <div className="flex items-center gap-3 group">
            <img
              src={logo}
              className="h-14 transform group-hover:scale-110 transition-transform duration-300"
              alt="Logo"
            />
            <span className="text-white font-bold text-2xl hidden sm:block">
              ShopHub
            </span>
          </div>
        </NavLink>

        <div className="flex flex-row items-center gap-6 text-white font-medium">
          <NavLink to="/">
            {({ isActive }) => (
              <div className={`relative group ${isActive ? "text-yellow-300" : ""}`}>
                <p className="hover:text-yellow-300 cursor-pointer duration-300 transition-all ease-in text-lg">
                  Home
                </p>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-300 group-hover:w-full transition-all duration-300"></span>
              </div>
            )}
          </NavLink>

          {isAuthenticated ? (
            <>
              {/* User Info Dropdown */}
              <div className="relative group">
                <div className="flex items-center gap-2 cursor-pointer hover:text-yellow-300 transition-colors">
                  <FaUser className="text-lg" />
                  <span className="text-sm">{user?.name}</span>
                </div>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="py-2">
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">
                      {user?.email}
                    </div>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <NavLink to="/login">
              {({ isActive }) => (
                <div className={`relative group ${isActive ? "text-yellow-300" : ""}`}>
                  <p className="hover:text-yellow-300 cursor-pointer duration-300 transition-all ease-in text-lg">
                    Login
                  </p>
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-300 group-hover:w-full transition-all duration-300"></span>
                </div>
              )}
            </NavLink>
          )}

          <NavLink to="/cart">
            <div className="relative">
              <FaShoppingCart className="text-2xl hover:text-yellow-300 transition-colors duration-300 cursor-pointer" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-yellow-400 text-purple-900 rounded-full text-xs w-6 h-6 flex items-center justify-center font-bold animate-bounce shadow-lg">
                  {cart.length}
                </span>
              )}
            </div>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;