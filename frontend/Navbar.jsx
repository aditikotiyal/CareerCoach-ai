import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-900">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-sm font-bold shadow-sm">
            CP
          </span>
          <span>
            Career<span className="text-blue-600">Path</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/details" className="hover:text-blue-600 transition-colors">Careers</Link>
          <Link to="/dashboard" className="hover:text-blue-600 transition-colors">Dashboard</Link>
          <Link to="/ai-feature" className="hover:text-blue-600 transition-colors">AI Assistant</Link>
          <Link to="/settings" className="hover:text-blue-600 transition-colors">Settings</Link>
        </div>

        {/* Login Button */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-slate-700 hover:text-blue-600 px-3 py-2 transition-colors"
          >
            Login
          </Link>

          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            Get Started
          </Link>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;