import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Eye, EyeOff } from "lucide-react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false)

  const handelLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://api.freeapi.app/api/v1/users/login",
        { email, password }
      );

  
      toast.success("Login successful!");

      localStorage.setItem("usertoken", res.data.data.accessToken);

setTimeout(()=>navigate("/dashboard"),1000)
    } catch (error) {
  toast.error("Something went wrong, please try again.");
}

  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#012b28]">
      <div className="w-96 p-8 shadow-lg bg-white rounded-2xl border">
        <h1 className="text-3xl font-bold mb-6 text-center">LOGIN</h1>

        <form className="space-y-4" onSubmit={handelLogin}>
          <div>
            <label className="text-sm font-medium mb-1" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email.."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-transparent focus:ring-rose-500"
             autoComplete="email"
             required
            />
          </div>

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
               
          <button
            type="submit"
            className="bg-rose-600 w-full py-3 text-white rounded-lg hover:bg-rose-700 cursor-pointer transition-colors"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Not have the account?{" "}
          <Link
            to="/register"
            className="font-medium text-rose-600 hover:text-rose-700"
          >
            Register here
          </Link>
        </p>
      </div>

    
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default LoginPage;
