import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../Features/auth/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const result = await dispatch(loginUser(Object.fromEntries(formData)));
    if (loginUser.fulfilled.match(result)) {
      toast.success("Logged in!");
      navigate("/");
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-[450px] space-y-8">
        <div className="text-center">
          <h1 className="font-serif text-[42px] font-light text-[#1a1a1a]">
            Login —
          </h1>
        </div>

        {/* ✅ onSubmit added */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <input
              type="email"
              name="email"          
              placeholder="Email"
              className="w-full border border-gray-400 px-4 py-3 text-gray-500 outline-none focus:border-black transition-colors"
              required
            />
          </div>

          <div>
            <input
              type="password"
              name="password"          
              placeholder="Password"
              className="w-full border border-gray-400 px-4 py-3 text-gray-500 outline-none focus:border-black transition-colors"
              required
            />
          </div>

          <div className="flex justify-between text-sm">
            <a href="#" className="text-black hover:underline">
              Forgot your password?
            </a>
            <Link to="/register" className="text-black hover:underline">
              Register
            </Link>
          </div>

          <div className="flex justify-center pt-6">
            <button
              type="submit"
              className="bg-black px-12 py-3 text-sm font-normal tracking-wide text-white transition-opacity hover:opacity-90 active:scale-95"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;