import { Link, useNavigate } from "react-router-dom";
import { Home, Bookmark, Cpu, LogOut } from "lucide-react";

export default function Sidebar({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-white border-r shadow-lg flex flex-col items-center py-8 space-y-6">
      {/* Logo + Title */}
      <div className="flex flex-col items-center space-y-2">
        <img
          src="/logo.png"
          alt="Logo"
          className="h-14 w-14 rounded-full shadow"
        />
        <h1 className="text-xl font-bold text-blue-600">News Aggregator</h1>
      </div>

      {/* Menu */}
      <nav className="w-full flex flex-col gap-4 px-6">
        <Link
          to="/"
          className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg shadow hover:bg-blue-50 hover:text-blue-600 transition"
        >
          <Home className="w-5 h-5" />
          <span className="font-medium">Today</span>
        </Link>

        <Link
          to="/saved"
          className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg shadow hover:bg-blue-50 hover:text-blue-600 transition"
        >
          <Bookmark className="w-5 h-5" />
          <span className="font-medium">Read Later</span>
        </Link>

        <Link
          to="/category/tech"
          className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg shadow hover:bg-blue-50 hover:text-blue-600 transition"
        >
          <Cpu className="w-5 h-5" />
          <span className="font-medium">Tech</span>
        </Link>
      </nav>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 mt-auto mb-6 p-4 w-[80%] bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </button>
    </aside>
  );
}
