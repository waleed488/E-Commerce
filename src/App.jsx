import { useSelector } from 'react-redux'; // ← add this
import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Additem from './Admin/Additem';
import AdminLogin from './Admin/AdminLogin';
import Dashboard from './Admin/Dashboard';
import Listitem from './Admin/Listitem';
import OrderAdmin from './Admin/OrderAdmin';
import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Orders from './pages/Orders';
import ProductsPage from './pages/ProductsPage';
import Register from './pages/Register';
import Shop from './pages/Shop';

function App() {

  // reads from Redux (reactive — updates when login happens)
  const token = useSelector((state) => state.auth.token);

  // const ProtectedRoute = ({ children }) => {
  //   if (!token) return <Navigate to="/login" replace />;
  //   return children;
  // };

  const ProtectedRoute = ({ children }) => {
    const user = useSelector((state) => state.auth.user);
    if (!token) return <Navigate to="/login" replace />;
    if (user?.role === "admin") return <Navigate to="/admin-dashboard" replace />; // ← add this
    return children;
};

  const ProtectedAdminRoute = ({ children }) => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!token || user?.role !== "admin") {
      return <Navigate to="/admin-login" replace />;
    }
    return children;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <ToastContainer />

      <main className="flex-1 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] min-h-[80vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductsPage />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/admin-login' element={<AdminLogin />} />
          <Route path="*" element={<NotFound />} />

          {/*  protected user routes */}
          <Route path='/checkout' element={
            <ProtectedRoute><Checkout /></ProtectedRoute>
          } />
          <Route path='/order' element={
            <ProtectedRoute><Orders /></ProtectedRoute>
          } />

          {/*  protected admin routes */}
          <Route path='/admin-dashboard' element={
            <ProtectedAdminRoute><Dashboard /></ProtectedAdminRoute>
          }>
            <Route path="add-items" element={<Additem />} />
            <Route path="list-items" element={<Listitem />} />
            <Route path="orders" element={<OrderAdmin />} />
          </Route>

        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App