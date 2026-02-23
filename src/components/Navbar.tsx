import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="bg-white text-black shadow-sm">
      <nav className="max-w-6xl mx-auto h-20 px-6 flex items-center justify-between">
        {/* Left */}
        <Link
          to="/"
          className="flex items-center gap-4"
        >
          <img
            src="/Logo.svg"
            alt="Logo"
            className="w-10 h-10"
          />
          <h1 className="text-xl font-bold">Booky</h1>
        </Link>

        {/* Right */}
        <div className="relative flex items-center gap-4">
          {!user ? (
            <>
              <Link
                to="/login"
                className="border border-black px-4 py-2 rounded font-bold hover:bg-gray-100 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-[#1C65DA] text-white px-4 py-2 rounded font-bold hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="font-semibold"
              >
                {user.name}
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
