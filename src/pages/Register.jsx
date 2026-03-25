import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../Features/auth/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();   

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser(formData));
    if (registerUser.fulfilled.match(result)) {
      toast.success("Registered!");
      navigate("/login");
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-lg px-10 py-12">

      
        <div className="flex items-center justify-center mb-10">
          <h1 className="text-5xl font-serif text-[#1a2340] tracking-wide">
            Sign Up
          </h1>
          <span className="ml-4 text-3xl text-gray-400 font-light">—</span>
        </div>

        
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

        
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-sm px-4 py-4 text-gray-400 placeholder-gray-400 text-base focus:outline-none focus:border-gray-500"
          />


          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-sm px-4 py-4 text-gray-400 placeholder-gray-400 text-base focus:outline-none focus:border-gray-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-sm px-4 py-4 text-gray-400 placeholder-gray-400 text-base focus:outline-none focus:border-gray-500"
          />

         
          <div className="flex justify-between text-sm text-[#1a2340] mt-1">
            <a href="#" className="hover:underline">
              Forgot your password?
            </a>
            <a href="/login" className="hover:underline">
              Login Here
            </a>
          </div>

       
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="bg-black text-white text-base font-medium px-16 py-4 hover:bg-gray-800 transition-colors duration-200"
            >
              Sign Up
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Register;