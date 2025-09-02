import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("usertoken");
      if (!token) {
        navigate("/login");
        return;
      }
      try {
        const res = await axios.get(
          "https://api.freeapi.app/api/v1/users/current-user",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
            },
          }
        );
        setUser(res.data.data);
      } catch (error) {
        console.error("Error:", error);
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);


  const handleLogout = async () => {
    try {
      await axios.post(
        "https://api.freeapi.app/api/v1/users/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
          },
        }
      );

      localStorage.removeItem("usertoken");
      toast.success("Loggedout successfully!");
      setTimeout(()=>navigate("/login"),1000);
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("failed logout, try again!");
    }
  };

  return (
    <div className="min-h-screen bg-[#012b28] flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-96">
        <h1 className="text-3xl font-bold text-gray-800 text-center">
          Dashboard
        </h1>
        <div className="space-y-3 text-left mt-3">
          <p className="w-full border rounded-2xl px-2 py-4">
            <span className="font-semibold">Username:</span> {user.username}
          </p>
          <p className="w-full border rounded-2xl px-2 py-4">
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <p className="w-full border rounded-2xl px-2 py-4">
            <span className="font-semibold">Role:</span> {user.role}
          </p>
        </div>

        
        <button
          onClick={handleLogout}
          className="mt-6 w-full bg-rose-600 py-3 text-white rounded-lg hover:bg-rose-700 cursor-pointer transition-colors"
        >
          Logout
        </button>
      </div>
            <ToastContainer position="top-right" autoClose={3000} />

    </div>
  );
};

export default Dashboard;