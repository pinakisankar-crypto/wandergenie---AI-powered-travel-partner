import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "male",
    country: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        navigate("/login"); // Registration successful, send to login
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("Server connection failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md px-6 my-8">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-violet-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            Create Account
          </h1>
          <p className="text-slate-400 text-sm">
            Join WanderGenie and start exploring
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              onChange={handleChange}
              value={formData.name}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-white outline-none transition-all placeholder:text-slate-600"
              placeholder="John Doe"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              value={formData.email}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-white outline-none transition-all placeholder:text-slate-600"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              onChange={handleChange}
              value={formData.password}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-white outline-none transition-all placeholder:text-slate-600"
              placeholder="••••••••"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Gender
              </label>
              <select
                name="gender"
                onChange={handleChange}
                value={formData.gender}
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-slate-300 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Country
              </label>
              <input
                type="text"
                name="country"
                required
                onChange={handleChange}
                value={formData.country}
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-white outline-none transition-all placeholder:text-slate-600"
                placeholder="India"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
