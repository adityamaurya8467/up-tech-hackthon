import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaCheck } from "react-icons/fa";
import DarkModeToggle from "../components/DarkModeToggle";
import { DarkModeContext } from "../context/DarkModeContext";

const VerificationPage = () => {
  const { darkMode } = useContext(DarkModeContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setVerificationSuccess(true);
      setTimeout(() => {
        navigate("/emotion-detector");
      }, 1500);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative">
      <div className="absolute top-4 right-4">
        <DarkModeToggle />
      </div>

      <div
        className={`w-full max-w-md p-8 rounded-2xl shadow-xl ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
            <FaUser className="text-white text-3xl" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        {verificationSuccess ? (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="p-4 rounded-full bg-green-500 mb-4">
              <FaCheck className="text-white text-3xl" />
            </div>
            <p className="text-lg font-medium">Verification Successful!</p>
            <p className="text-sm opacity-75 mt-2">Redirecting to Myra...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border ${
                  darkMode
                    ? "bg-gray-700 border-gray-600"
                    : "bg-gray-50 border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border ${
                  darkMode
                    ? "bg-gray-700 border-gray-600"
                    : "bg-gray-50 border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-lg hover:scale-105 transition-all"
            >
              {isLogin ? "Sign In" : "Sign Up"}
            </button>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-purple-500 hover:text-purple-600"
              >
                {isLogin
                  ? "Don't have an account? Sign up"
                  : "Already have an account? Sign in"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default VerificationPage;
