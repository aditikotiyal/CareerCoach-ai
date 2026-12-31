import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Details() {
const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");

const careers = [
{
title: "Frontend Developer",
category: "Technology",
icon: "💻",
description: "Create interactive and responsive websites and web applications.",
skills: ["HTML", "CSS", "JavaScript", "React"],
qualification: "B.Tech / BCA / Relevant Skills",
},
{
title: "Data Scientist",
category: "Technology",
icon: "📊",
description: "Analyze complex data and develop solutions using machine learning.",
skills: ["Python", "SQL", "Statistics", "Machine Learning"],
qualification: "B.Tech / B.Sc / Mathematics",
},
{
title: "UI/UX Designer",
category: "Design",
icon: "🎨",
description: "Design attractive and user-friendly digital experiences.",
skills: ["Figma", "Prototyping", "Creativity", "Research"],
qualification: "Design Degree / Relevant Skills",
},
{
title: "Cybersecurity Analyst",
category: "Technology",
icon: "🔐",
description: "Protect computer systems, networks and sensitive information.",
skills: ["Networking", "Linux", "Security", "Python"],
qualification: "B.Tech / BCA / Relevant Certification",
},
{
title: "Digital Marketer",
category: "Business",
icon: "📱",
description: "Promote products and services through digital platforms.",
skills: ["SEO", "Content Creation", "Analytics", "Communication"],
qualification: "Any Graduate / Relevant Skills",
},
{
title: "Business Analyst",
category: "Business",
icon: "📈",
description: "Analyze business requirements and help organizations make decisions.",
skills: ["Excel", "SQL", "Communication", "Problem Solving"],
qualification: "BBA / B.Tech / Relevant Degree",
},
];

const filteredCareers = careers.filter((career) => {
const matchesSearch =
career.title.toLowerCase().includes(search.toLowerCase()) ||
career.skills.some((skill) =>
skill.toLowerCase().includes(search.toLowerCase())
);

const matchesCategory =
  category === "All" || career.category === category;

return matchesSearch && matchesCategory;

});

return (
<>
<Navbar />

  <main className="min-h-screen bg-slate-50 px-5 py-10 md:px-12">

    {/* Heading */}
    <section className="text-center mb-10">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
        Explore Career Paths
      </h1>
      <p className="mt-3 text-slate-500">
        Discover careers that match your interests, skills and ambitions.
      </p>
    </section>

    {/* Search */}
    <section className="max-w-2xl mx-auto mb-8">
      <input
        type="text"
        placeholder="Search careers or skills..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-5 py-4 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </section>

    {/* Category Filters */}
    <section className="flex flex-wrap justify-center gap-3 mb-10">
      {["All", "Technology", "Design", "Business"].map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
            category === item
              ? "bg-indigo-600 text-white"
              : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-500"
          }`}
        >
          {item}
        </button>
      ))}
    </section>

    {/* Career Cards */}
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

      {filteredCareers.length > 0 ? (
        filteredCareers.map((career) => (
          <div
            key={career.title}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-4 text-4xl">
              {career.icon}
            </div>

            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              {career.category}
            </span>

            <h2 className="mt-4 text-xl font-bold text-slate-800">
              {career.title}
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              {career.description}
            </p>

            <div className="mt-5">
              <h3 className="text-sm font-bold text-slate-700">
                Required Skills
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {career.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-400">
                Qualification
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {career.qualification}
              </p>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full py-12 text-center">
          <p className="text-lg font-semibold text-slate-700">
            No careers found.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Try searching for another career or skill.
          </p>
        </div>
      )}

    </section>

  </main>

  <Footer />
</>

);
}

export default Details;