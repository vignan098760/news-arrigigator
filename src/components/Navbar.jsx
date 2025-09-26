import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo + Heading */}
        <Link to="/" className="flex items-center space-x-3">
          <img
            src="/logo.png"   // 👉 put your logo in public/logo.png
            alt="News Aggregator Logo"
            className="h-10 w-10 rounded-full shadow"
          />
          <span className="text-xl font-bold text-blue-600 tracking-wide">
            News Aggregator
          </span>
        </Link>

        {/* Right side actions */}
        <nav className="flex space-x-6">
          <Link
            to="/login"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}
