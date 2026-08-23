import { useState } from "react";
import { useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../Features/auth/authSlice";


export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch=useDispatch();

  const handleSubmit = async(e) => {
    e.preventDefault();

    if(!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
  
   try {
      setIsLoading(true);

      const RAW_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://e-commerce-production-f275.up.railway.app';
      const BACKEND_URL = RAW_BACKEND_URL.replace(/\/+$/, '');
      const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Login failed");
        return;
      }

      // ← check role is admin
      if (data.user?.role !== "admin") {
        toast.error("Access denied. Admins only.");
        return;
      }

       localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ sync Redux state so ProtectedAdminRoute sees the token
      dispatch(loginUser.fulfilled(data, "", { email, password })); 

      // ← save token + user to localStorage
      // localStorage.setItem("token", data.token);
      // localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Welcome Admin!");
      navigate("/admin-dashboard");

    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white w-[400px] rounded-xl shadow-md p-8">
        <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg text-lg font-medium hover:opacity-90 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}