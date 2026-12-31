import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AIFeature() {
const [education, setEducation] = useState("");
const [interests, setInterests] = useState([]);
const [skills, setSkills] = useState("");
const [strength, setStrength] = useState("");
const [result, setResult] = useState("");

const interestOptions = [
"Technology",
"Design",
"Business",
"Science",
"Finance",
"Creativity",
];

const handleInterest = (interest) => {
setInterests((previous) =>
previous.includes(interest)
? previous.filter((item) => item !== interest)
: [...previous, interest]
);
};

const handleSubmit = (e) => {
e.preventDefault();

if (interests.length === 0) {
  alert("Please select at least one interest.");
  return;
}

if (!education || !strength || !skills.trim()) {
  alert("Please complete all assessment fields.");
  return;
}

const recommendations = [];

if (interests.includes("Technology")) {
  recommendations.push("Software Developer", "Data Scientist");
}

if (interests.includes("Design") || interests.includes("Creativity")) {
  recommendations.push("UI/UX Designer");
}

if (interests.includes("Business")) {
  recommendations.push("Business Analyst", "Digital Marketer");
}

if (interests.includes("Science")) {
  recommendations.push("Research Analyst");
}

if (interests.includes("Finance")) {
  recommendations.push("Financial Analyst");
}

setResult(recommendations.join(", "));

};

return (
<>
<Navbar />

  <main className="min-h-screen bg-slate-50 px-5 py-12 md:px-12">

    {/* Heading */}
    <section className="mx-auto max-w-3xl text-center mb-10">
      <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold text-indigo-600">
        AI POWERED ASSESSMENT
      </span>

      <h1 className="mt-6 text-3xl md:text-4xl font-bold text-slate-800">
        Discover Your Ideal Career
      </h1>

      <p className="mt-4 leading-7 text-slate-500">
        Tell us about yourself, your interests and your strengths.
        We'll help you explore career paths that match your profile.
      </p>
    </section>

    {/* Assessment Form */}
    <section className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-10">

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Education */}
        <div>
          <label className="mb-3 block font-bold text-slate-800">
            1. What is your current education level?
          </label>

          <select
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
          >
            <option value="">Select education level</option>
            <option value="School Student">School Student</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Postgraduate">Postgraduate</option>
            <option value="Graduate">Graduate</option>
          </select>
        </div>

        {/* Interests */}
        <div>
          <label className="mb-3 block font-bold text-slate-800">
            2. What are your areas of interest?
          </label>

          <p className="mb-4 text-sm text-slate-500">
            Select all that apply.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {interestOptions.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => handleInterest(interest)}
                className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                  interests.includes(interest)
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600 hover:border-indigo-400"
                }`}
              >
                {interests.includes(interest) ? "✓ " : ""}
                {interest}
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="mb-3 block font-bold text-slate-800">
            3. What skills do you currently have?
          </label>

          <textarea
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Example: Programming, Communication, Problem Solving..."
            rows="4"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Strength */}
        <div>
          <label className="mb-3 block font-bold text-slate-800">
            4. What is your biggest strength?
          </label>

          <select
            value={strength}
            onChange={(e) => setStrength(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
          >
            <option value="">Select your strength</option>
            <option value="Problem Solving">Problem Solving</option>
            <option value="Creativity">Creativity</option>
            <option value="Communication">Communication</option>
            <option value="Leadership">Leadership</option>
            <option value="Analytical Thinking">Analytical Thinking</option>
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 py-4 font-bold text-white transition hover:bg-indigo-700"
        >
          Generate Career Recommendations →
        </button>

      </form>

      {/* Results */}
      {result && (
        <div className="mt-8 rounded-xl border border-indigo-100 bg-indigo-50 p-6">
          <h2 className="text-xl font-bold text-indigo-800">
            Your Career Recommendations
          </h2>

          <p className="mt-3 leading-7 text-slate-700">
            Based on your selected interests, here are some career
            paths you can explore:
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {result.split(", ").map((career) => (
              <span
                key={career}
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm"
              >
                {career}
              </span>
            ))}
          </div>

          <p className="mt-4 text-xs text-slate-500">
            These are preliminary rule-based suggestions, not
            AI-generated or personalized predictions.
          </p>
        </div>
      )}

    </section>

  </main>

  <Footer />
</>

);
}

export default AIFeature;