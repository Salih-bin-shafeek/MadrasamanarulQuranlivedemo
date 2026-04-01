import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-[72px] bg-white/80 backdrop-blur-xl border-b border-slate-100 z-50 flex items-center justify-between px-6 md:px-12">
      {/* LEFT: Logo */}
      <Link to="/" className="text-xl font-bold flex items-center">
        <span className="text-primary">Manarul</span>
        <span className="text-slate-900 font-normal ml-1">Quran</span>
      </Link>

      {/* CENTER: Navigation links */}
      <div className="hidden md:flex items-center gap-8">
        {["Courses", "About", "Testimonials", "Login"].map((item) => (
          <Link
            key={item}
            to={item === "Login" ? "/login" : item === "About" ? "/about" : "/"}
            className="text-sm text-slate-600 hover:text-primary transition-colors duration-300 font-medium"
          >
            {item}
          </Link>
        ))}
      </div>

      {/* RIGHT: CTA Button */}
      <Link
        to="/register"
        className="bg-primary text-white px-6 py-3 rounded-lg text-sm font-semibold hover:brightness-110 transition-all duration-300 primary-glow"
      >
        Get Started
      </Link>
    </nav>
  );
}
