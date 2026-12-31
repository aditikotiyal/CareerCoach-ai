function Card({ title, description, icon = "🚀", tag = "Popular Field" }) {
  return (
    <div className="group flex flex-col justify-between bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-200 transition-all duration-300">
      <div>
        <div className="flex items-center justify-between mb-5">
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-2xl">
            {icon}
          </span>
          <span className="text-xs font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
            {tag}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
          {title}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>

      <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer w-fit">
        Learn More
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </button>
    </div>
  );
}

export default Card;