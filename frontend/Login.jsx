import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
const [isSignup, setIsSignup] = useState(false);
const [showPassword, setShowPassword] = useState(false);
const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
};

const handleSubmit = (e) => {
e.preventDefault();

if (isSignup && !formData.name.trim()) {
  alert("Please enter your name.");
  return;
}

if (formData.password.length < 6) {
  alert("Password must contain at least 6 characters.");
  return;
}

alert(
  isSignup
    ? "Registration form completed! Backend authentication will be connected later."
    : "Login form completed! Backend authentication will be connected later."
);

};

return (
<>
<Navbar />

  <main className="min-h-screen bg-slate-50 flex items-center justify-center px-5 py-12">

    <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

      {/* Left Section */}
      <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-indigo-600 to-purple-700 p-12 text-white">

        <div className="text-5xl mb-6">🎓</div>

        <h1 className="text-3xl font-bold leading-tight">
          Your Future Starts Here
        </h1>

        <p className="mt-5 leading-7 text-indigo-100">
          Discover your strengths, explore career opportunities
          and create a roadmap towards your dream profession.
        </p>

        <div className="mt-10 space-y-4 text-sm text-indigo-100">
          <p>✓ Explore personalized career paths</p>
          <p>✓ Discover your skills and interests</p>
          <p>✓ Build your career roadmap</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="p-7 sm:p-10 md:p-12">

        <h2 className="text-3xl font-bold text-slate-800">
          {isSignup ? "Create Account" : "Welcome Back!"}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {isSignup
            ? "Create an account to begin your journey."
            : "Sign in to continue your career journey."}
        </p>

        {/* Login / Signup Tabs */}
        <div className="mt-8 grid grid-cols-2 rounded-xl bg-slate-100 p-1">

          <button
            onClick={() => setIsSignup(false)}
            className={`rounded-lg py-3 text-sm font-semibold transition ${
              !isSignup
                ? "bg-indigo-600 text-white shadow"
                : "text-slate-600"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setIsSignup(true)}
            className={`rounded-lg py-3 text-sm font-semibold transition ${
              isSignup
                ? "bg-indigo-600 text-white shadow"
                : "text-slate-600"
            }`}
          >
            Sign Up
          </button>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">

          {isSignup && (
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                minLength="6"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-20 outline-none focus:border-indigo-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-sm font-semibold text-indigo-600"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {!isSignup && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" />
                Remember Me
              </label>

              <button
                type="button"
                onClick={() => alert("Password recovery will be added later.")}
                className="font-semibold text-indigo-600"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
          >
            {isSignup ? "Create Account" : "Login"}
          </button>

        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            onClick={() => setIsSignup(!isSignup)}
            className="ml-1 font-bold text-indigo-600"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>

      </div>
    </div>

  </main>

  <Footer />
</>

);
}

export default Login;