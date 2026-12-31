import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Settings() {
const [profile, setProfile] = useState({
name: "",
email: "",
education: "Undergraduate",
career: "",
bio: "",
});

const [notifications, setNotifications] = useState(true);
const [privacy, setPrivacy] = useState(false);
const [saved, setSaved] = useState(false);

const handleChange = (e) => {
setProfile({
...profile,
[e.target.name]: e.target.value,
});
setSaved(false);
};

const handleSave = (e) => {
e.preventDefault();
alert("Your settings have been saved successfully!");
setSaved(true);
};

return (
<>
<Navbar />

  <main className="min-h-screen bg-slate-50 px-5 py-10 md:px-12">

    {/* Heading */}
    <section className="mb-10">
      <h1 className="text-3xl font-bold text-slate-800">
        Account Settings
      </h1>
      <p className="mt-2 text-slate-500">
        Manage your profile, preferences and account settings.
      </p>
    </section>

    <div className="mx-auto max-w-4xl space-y-7">

      {/* Profile Section */}
      <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">

        <div className="mb-7">
          <h2 className="text-xl font-bold text-slate-800">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Update your personal profile details.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Education Level
            </label>
            <select
              name="education"
              value={profile.education}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500"
            >
              <option>School Student</option>
              <option>Undergraduate</option>
              <option>Graduate</option>
              <option>Postgraduate</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Preferred Career
            </label>
            <input
              type="text"
              name="career"
              value={profile.career}
              onChange={handleChange}
              placeholder="Example: Software Developer"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              About Me
            </label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              placeholder="Tell us a little about yourself..."
              rows="4"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          {/* Notification Settings */}
          <div className="border-t border-slate-100 pt-6">
            <h2 className="text-xl font-bold text-slate-800">
              Notifications
            </h2>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-700">
                  Email Notifications
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Receive career updates and recommendations.
                </p>
              </div>

              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
                className="h-5 w-5 accent-indigo-600"
              />
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="border-t border-slate-100 pt-6">
            <h2 className="text-xl font-bold text-slate-800">
              Privacy
            </h2>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-slate-700">
                  Profile Visibility
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Allow your profile to be visible to others.
                </p>
              </div>

              <input
                type="checkbox"
                checked={privacy}
                onChange={() => setPrivacy(!privacy)}
                className="h-5 w-5 accent-indigo-600"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="border-t border-slate-100 pt-6">
            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 sm:w-auto sm:px-10"
            >
              Save Changes
            </button>

            {saved && (
              <p className="mt-3 text-sm font-medium text-green-600">
                ✓ Settings saved successfully!
              </p>
            )}
          </div>

        </form>
      </section>

    </div>
  </main>

  <Footer />
</>

);
}

export default Settings;