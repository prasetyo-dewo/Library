import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="bg-white text-black">
      <nav className="max-w-6xl mx-auto h-20 px-6 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-4">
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
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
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
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
