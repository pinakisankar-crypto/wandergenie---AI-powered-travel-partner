import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black pt-16 relative overflow-hidden border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-xl">
                W
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Wander<span className="text-indigo-400">Genie</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed pr-4">
              Your personal AI travel companion. We turn your travel dreams into
              perfect itineraries in seconds.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-xs">
              Explore
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Plan a Trip
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Top Destinations
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Travel Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-xs">
              Support
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  FAQ & Help
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Feedback
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 tracking-wide uppercase text-xs">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} WanderGenie. Crafted with{" "}
            <span className="text-red-500 animate-pulse">♥</span> and GenAI.
          </p>
          <div className="flex gap-4">
            <span className="text-slate-600 text-sm">All rights reserved.</span>
          </div>
        </div>
      </div>

      <div className="w-full text-center overflow-hidden flex justify-center items-end mt-4 select-none pointer-events-none">
        <h1 className="text-[12vw] leading-[0.75] font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-950 to-black">
          WANDERGENIE
        </h1>
      </div>
    </footer>
  );
};

export default Footer;
