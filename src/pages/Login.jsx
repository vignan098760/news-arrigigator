import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo credentials
    if (username === "admin" && password === "1234") {
      onLogin();
      navigate("/"); // redirect to dashboard
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-2xl w-96 space-y-6"
      >
        {/* Branding */}
        <div className="text-center space-y-2">
          <img
            src="/logo.png"
            alt="News Aggregator Logo"
            className="h-14 w-14 mx-auto rounded-full shadow"
          />
          <h1 className="text-2xl font-bold text-blue-600">News Aggregator</h1>
        </div>

        {/* Username */}
        <div>
          <label className="block text-gray-700 font-medium">Username</label>
          <input
            type="text"
            className="w-full p-3 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 font-medium">Password</label>
          <input
            type="password"
            className="w-full p-3 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        {/* Links */}
        <div className="flex flex-col items-center space-y-2 text-sm">
          <Link to="#" className="text-blue-600 hover:underline">
            Forgot Password?
          </Link>
          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
