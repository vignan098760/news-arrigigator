import { Newspaper, Bookmark, Cpu, Globe, Trophy, Film, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login"); // redirect back to login
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          {/* App Logo */}
          <img
            src="/logo.png"
            alt="App Logo"
            className="h-10 w-10 rounded-full shadow"
          />

          {/* Logout Button (Right) */}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Dashboard Navigation */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
          {/* Today’s News */}
          <Link
            to="/today"
            className="flex flex-col items-center justify-center bg-blue-100 p-8 rounded-xl shadow-lg hover:scale-105 transition transform text-center"
          >
            <Newspaper className="w-12 h-12 text-blue-600 mb-3" />
            <h2 className="text-lg font-semibold text-blue-800">Today’s News</h2>
            <p className="text-gray-600 text-sm">Latest headlines</p>
          </Link>

          {/* Read Later */}
          <Link
            to="/saved"
            className="flex flex-col items-center justify-center bg-yellow-100 p-8 rounded-xl shadow-lg hover:scale-105 transition transform text-center"
          >
            <Bookmark className="w-12 h-12 text-yellow-600 mb-3" />
            <h2 className="text-lg font-semibold text-yellow-800">Read Later</h2>
            <p className="text-gray-600 text-sm">Saved articles</p>
          </Link>

          {/* Tech News */}
          <Link
            to="/tech"
            className="flex flex-col items-center justify-center bg-green-100 p-8 rounded-xl shadow-lg hover:scale-105 transition transform text-center"
          >
            <Cpu className="w-12 h-12 text-green-600 mb-3" />
            <h2 className="text-lg font-semibold text-green-800">Tech News</h2>
            <p className="text-gray-600 text-sm">Technology updates</p>
          </Link>

          {/* World News */}
          <Link
            to="/world"
            className="flex flex-col items-center justify-center bg-purple-100 p-8 rounded-xl shadow-lg hover:scale-105 transition transform text-center"
          >
            <Globe className="w-12 h-12 text-purple-600 mb-3" />
            <h2 className="text-lg font-semibold text-purple-800">World News</h2>
            <p className="text-gray-600 text-sm">Global headlines</p>
          </Link>

          {/* Sports */}
          <Link
            to="/sports"
            className="flex flex-col items-center justify-center bg-red-100 p-8 rounded-xl shadow-lg hover:scale-105 transition transform text-center"
          >
            <Trophy className="w-12 h-12 text-red-600 mb-3" />
            <h2 className="text-lg font-semibold text-red-800">Sports</h2>
            <p className="text-gray-600 text-sm">Latest sports updates</p>
          </Link>

          {/* Entertainment */}
          <Link
            to="/entertainment"
            className="flex flex-col items-center justify-center bg-pink-100 p-8 rounded-xl shadow-lg hover:scale-105 transition transform text-center"
          >
            <Film className="w-12 h-12 text-pink-600 mb-3" />
            <h2 className="text-lg font-semibold text-pink-800">Entertainment</h2>
            <p className="text-gray-600 text-sm">Movies, music & more</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
