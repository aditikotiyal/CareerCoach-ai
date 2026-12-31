import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Dashboard() {
const careers = [
{
title: "Frontend Developer",
description: "Build interactive websites and user-friendly interfaces.",
skills: "HTML, CSS, JavaScript, React",
icon: "💻",
},
{
title: "Data Scientist",
description: "Analyze data and discover meaningful insights.",
skills: "Python, SQL, Machine Learning",
icon: "📊",
},
{
title: "UI/UX Designer",
description: "Create engaging and user-friendly digital experiences.",
skills: "Figma, Design, Prototyping",
icon: "🎨",
},
];

return (
<>
<Navbar />

  <main className="min-h-screen bg-slate-50 px-5 py-10 md:px-12">

    {/* Welcome Section */}
    <section className="mb-10">
      <h1 className="text-3xl font-bold text-slate-800">
        Welcome to Your Dashboard!
      </h1>
      <p className="mt-2 text-slate-500">
        Explore your career possibilities and plan your future.
      </p>
    </section>

    {/* Profile and Recommendations */}
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">

      {/* Profile Summary */}
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-2xl">
            👩🏻‍🎓
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              My Profile
            </h2>
            <p className="text-sm text-slate-500">
              Student Profile
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div>
            <p className="text-slate-400">Education Level</p>
            <p className="font-semibold text-slate-700">
              Undergraduate
            </p>
          </div>

          <div>
            <p className="text-slate-400">Area of Interest</p>
            <p className="font-semibold text-slate-700">
              Technology & Development
            </p>
          </div>

          <div>
            <p className="text-slate-400">Career Goal</p>
            <p className="font-semibold text-slate-700">
              Discover My Career Path
            </p>
          </div>
        </div>

        <Link
          to="/settings"
          className="mt-6 block rounded-lg bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Edit Profile
        </Link>
      </div>

      {/* AI Career Recommendations */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 text-white lg:col-span-2">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs">
          AI POWERED
        </span>

        <h2 className="mt-5 text-2xl font-bold">
          Discover Your Career Potential
        </h2>

        <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100">
          Get career suggestions based on your interests, skills
          and personal goals. Let AI help you explore your future.
        </p>

        <Link
          to="/ai-feature"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
        >
          Start AI Assessment →
        </Link>
      </div>
    </section>

    {/* Career Recommendations */}
    <section className="mt-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Explore Career Options
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Explore different career paths and required skills.
          </p>
        </div>

        <Link
          to="/details"
          className="text-sm font-semibold text-indigo-600 hover:underline"
        >
          View All Careers →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {careers.map((career, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 text-3xl">
              {career.icon}
            </div>

            <h3 className="text-lg font-bold text-slate-800">
              {career.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {career.description}
            </p>

            <p className="mt-4 text-xs font-medium text-indigo-600">
              Skills: {career.skills}
            </p>

            <Link
              to="/details"
              className="mt-5 inline-block text-sm font-bold text-indigo-600 hover:underline"
            >
              Explore Career →
            </Link>
          </div>
        ))}
      </div>
    </section>

    {/* Career Roadmap */}
    <section className="mt-12 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-2xl font-bold text-slate-800">
        My Career Roadmap
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Follow these steps to move closer to your career goals.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          ["01", "Discover Yourself", "Identify your interests and strengths."],
          ["02", "Build Your Skills", "Learn the skills required for your career."],
          ["03", "Achieve Your Goals", "Work on projects and gain experience."],
        ].map((step) => (
          <div key={step[0]} className="rounded-xl bg-slate-50 p-5">
            <span className="text-2xl font-bold text-indigo-600">
              {step[0]}
            </span>
            <h3 className="mt-3 font-bold text-slate-800">
              {step[1]}
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              {step[2]}
            </p>
          </div>
        ))}
      </div>

      <Link
        to="/ai-feature"
        className="mt-7 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Create My Roadmap →
      </Link>
    </section>

  </main>

  <Footer />
</>

);
}

export default Dashboard;