function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Career<span className="text-blue-400">Path</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2 max-w-xs">
            Discover your future. Build your career with confidence.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm font-medium">
          <a href="/" className="hover:text-blue-400 transition-colors">Home</a>
          <a href="/about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="/dashboard" className="hover:text-blue-400 transition-colors">Dashboard</a>
          <a href="/login" className="hover:text-blue-400 transition-colors">Login</a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto text-center text-xs text-slate-500 mt-10 pt-6 border-t border-slate-800">
        © 2026 CareerPath. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;