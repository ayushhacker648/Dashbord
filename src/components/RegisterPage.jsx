import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Eye, EyeOff } from "lucide-react";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handelRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://api.freeapi.app/api/v1/users/register",
        { email, username, password }
      );

      localStorage.setItem("usertoken", res.data.data.accessToken);

      toast.success("Registration successful! Please login");
      setTimeout(() => navigate("/login"), 1000);
    } catch (error) {
      const msg =
        error.response?.data?.message || "Something wrong. Try again!";
      toast.error(msg);
    }
  };

  return (
    <div>
      <div className="flex justify-center items-center min-h-screen bg-[#012b28]">
        <div className="w-96 p-8 shadow-lg bg-white rounded-2xl border relative">
          <h1 className="text-3xl font-bold mb-6 text-center">REGISTER NOW</h1>

          <form className="space-y-4" onSubmit={handelRegister}>
            {/* Username */}
            <div>
              <label className="text-sm font-medium mb-1" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                placeholder="Enter username.."
                type="text"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent focus:ring-rose-500"
                autoComplete="username"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium mb-1" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email.."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent focus:ring-rose-500"
                autoComplete="email"
                required
              />
            </div>

            {/* Password with Eye Toggle */}
            <div className="relative">
              <label className="text-sm font-medium mb-1" htmlFor="password">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password.."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent focus:ring-rose-500 pr-10"
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="bg-rose-600 w-full py-3 text-white rounded-lg hover:bg-rose-700 cursor-pointer transition-colors"
            >
              Register
            </button>
          </form>

          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-rose-600 hover:text-rose-700"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default RegisterPage;
