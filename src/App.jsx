import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Saved from "./pages/Saved";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useState } from "react";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard (protected) */}
        <Route
          path="/*"
          element={
            isLoggedIn ? (
              <div className="flex min-h-screen bg-gray-100 text-gray-900">
                {/* Sidebar */}
                <Sidebar setIsLoggedIn={setIsLoggedIn} />

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                  <main className="flex-1 container mx-auto px-6 py-6">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/category/:name" element={<Category />} />
                      <Route path="/saved" element={<Saved />} />
                    </Routes>
                  </main>
                </div>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}
