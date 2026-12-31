function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-slate-50 py-28 px-6 w-full">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex justify-center">
        <div className="w-[700px] h-[320px] bg-blue-200/40 blur-3xl rounded-full -mt-20" />
      </div>

      <div className="max-w-5xl mx-auto text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wide mb-6">
          ✨ Your Personalized Career Companion
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
          <span className="text-slate-900">Discover Your Perfect</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Career Path
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
          Explore your interests, identify your strengths, and discover career
          opportunities tailored to your goals.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all cursor-pointer">
            Get Started Free
          </button>
          <a
            href="#fields"
            className="bg-white border border-slate-300 hover:border-blue-400 text-slate-800 hover:text-blue-700 font-semibold px-8 py-3.5 rounded-xl shadow-sm transition-all"
          >
            Explore Careers
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;