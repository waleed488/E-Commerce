
import { LogOut, Package, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../Features/auth/authSlice';

export default function Header() {
  const cartItems = useSelector(state => state.cart.cartItems);
  const user = useSelector(state => state.auth.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  // ✅ close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex items-center justify-between py-5 font-medium px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">

      <Link to="/">
        <h1 className="text-3xl font-bold tracking-tight text-gray-800">
        NexCart<span className="text-pink-500">.</span>
        </h1>
      </Link>

      <nav className="hidden sm:flex gap-5 text-sm text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1 group">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-hover:block" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center gap-1 group">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-hover:block" />
        </NavLink>
        <NavLink to="/about" className="flex flex-col items-center gap-1 group">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-hover:block" />
        </NavLink>
        <NavLink to="/contact" className="flex flex-col items-center gap-1 group">
          <p>CONTACT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden group-hover:block" />
        </NavLink>
        <Link to='/admin-login' className="border px-5 py-1 rounded-full text-gray-600 hover:bg-gray-50 transition-colors -mt-1 ml-4 text-xs font-normal flex items-center">
          Admin Panel
        </Link>
      </nav>

      <div className="flex items-center gap-6">

        {/* ✅ Profile icon with dropdown (logged in) OR link to login (not logged in) */}
        {user ? (
          <div className="relative" ref={dropdownRef}>
            <User
              className="w-5 h-5 cursor-pointer text-gray-700 hover:text-black"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />
            {dropdownOpen && (
              <div className="absolute right-0 top-8 w-44 bg-white border border-gray-200 rounded shadow-lg z-50 py-2">
                
                {/* Name */}
                <p className="px-4 py-2 text-sm font-semibold text-gray-800 border-b">
                  Hi, {user.name} 👋
                </p>

                {/* My Orders — only for non-admin */}
                {user.role !== "admin" && (
                  <Link
                    to="/order"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Package className="w-4 h-4" />
                    My Orders
                  </Link>
                )}

                {/* Admin Dashboard link — only for admin */}
                {user.role === "admin" && (
                  <Link
                    to="/admin-dashboard"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Package className="w-4 h-4" />
                    Dashboard
                  </Link>
                )}

                {/* Logout */}
                <button
                  onClick={() => { handleLogout(); setDropdownOpen(false); }}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">
            <User className="w-5 h-5 cursor-pointer text-gray-700 hover:text-black" />
          </Link>
        )}

        {/* ✅ Cart — hidden for admin */}
        {user?.role !== "admin" && (
          <Link to="/cart" className="relative">
            <ShoppingBag className="w-5 h-5 min-w-5 text-gray-700 hover:text-black" />
            <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">
              {cartItems.length}
            </p>
          </Link>
        )}

        <Menu onClick={() => setMenuOpen(true)} className="w-5 h-5 cursor-pointer sm:hidden text-gray-700 hover:text-black" />

      </div>

      {/* Mobile Menu Backdrop */}
      {menuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 sm:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div className={`fixed top-0 right-0 bottom-0 bg-white z-50 shadow-2xl transition-all duration-300 flex flex-col sm:hidden ${menuOpen ? 'w-[280px]' : 'w-0 overflow-hidden'}`}>
        <div className="flex flex-col text-gray-600 h-full">
          {/* Header of Mobile Menu */}
          <div className="flex items-center justify-between p-5 border-b">
            <span className="font-bold text-gray-800 text-lg">Menu</span>
            <X onClick={() => setMenuOpen(false)} className="w-5 h-5 cursor-pointer text-gray-700 hover:text-black" />
          </div>
          
          {/* Navigation Links */}
          <div className="flex flex-col py-4">
            <NavLink 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 pl-6 border-b text-sm font-medium transition-colors ${isActive ? 'text-black bg-gray-50 border-r-4 border-black' : 'hover:text-black hover:bg-gray-50'}`} 
              to="/"
            >
              HOME
            </NavLink>
            <NavLink 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 pl-6 border-b text-sm font-medium transition-colors ${isActive ? 'text-black bg-gray-50 border-r-4 border-black' : 'hover:text-black hover:bg-gray-50'}`} 
              to="/collection"
            >
              COLLECTION
            </NavLink>
            <NavLink 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 pl-6 border-b text-sm font-medium transition-colors ${isActive ? 'text-black bg-gray-50 border-r-4 border-black' : 'hover:text-black hover:bg-gray-50'}`} 
              to="/about"
            >
              ABOUT
            </NavLink>
            <NavLink 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 pl-6 border-b text-sm font-medium transition-colors ${isActive ? 'text-black bg-gray-50 border-r-4 border-black' : 'hover:text-black hover:bg-gray-50'}`} 
              to="/contact"
            >
              CONTACT
            </NavLink>
            <NavLink 
              onClick={() => setMenuOpen(false)} 
              className={({ isActive }) => `py-3 pl-6 border-b text-sm font-medium transition-colors ${isActive ? 'text-black bg-gray-50 border-r-4 border-black' : 'hover:text-black hover:bg-gray-50'}`} 
              to="/admin-login"
            >
              Admin Panel
            </NavLink>
          </div>
        </div>
      </div>

    </header>
  );
}

