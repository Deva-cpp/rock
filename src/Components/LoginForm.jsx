import React from "react";
import { User, Lock, UserCheck, Mountain } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const LoginForm = () => {
  const { loginData, loginError, setLoginData, handleLogin } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-20"></div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-full p-4">
              <Mountain className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">RockShield AI</h1>
          <p className="text-blue-200">Rockfall Prediction & Alert System</p>
        </div>

        {/* Login Form */}
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white border-opacity-20">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username Field */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) =>
                    setLoginData((prev) => ({
                      ...prev,
                      username: e.target.value,
                    }))
                  }
                  className="w-full pl-10 pr-4 py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                  style={{ color: "black", textShadow: "0 0 0 #000" }}
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  className="w-full pl-10 pr-4 py-3 bg-white bg-opacity-20 border border-white border-opacity-30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                  style={{ color: "black", textShadow: "0 0 0 #000" }}
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {loginError && (
              <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-200 px-4 py-3 rounded-lg text-sm animate-pulse">
                {loginError}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center space-x-2 transform hover:scale-105"
            >
              <UserCheck className="w-5 h-5" />
              <span>Sign In</span>
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-white border-opacity-20">
            <h3 className="text-white text-sm font-medium mb-3">
              Demo Credentials:
            </h3>
            <div className="space-y-2 text-xs text-blue-200">
              <div className="flex justify-between">
                <span>System Admin:</span>
                <span>admin / admin123</span>
              </div>
              <div className="flex justify-between">
                <span>Mine Operator:</span>
                <span>operator / operator123</span>
              </div>
              <div className="flex justify-between">
                <span>Cave Miner:</span>
                <span>miner / miner123</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-8">
          <p className="text-blue-300 text-sm">Smart India Hackathon 2025</p>
          <p className="text-blue-400 text-xs">
            Problem ID: SIH25071 - Team RockShield
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
