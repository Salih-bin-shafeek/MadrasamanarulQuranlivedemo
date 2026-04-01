import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* LEFT: Logo */}
        <Link to="/" className="text-xl font-bold flex items-center justify-center md:justify-start">
          <span className="text-primary">Manarul</span>
          <span className="text-slate-900 font-normal ml-1">Quran</span>
        </Link>

        {/* CENTER: Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
          {["Programs", "About", "Admissions", "Contact", "Privacy", "Terms"].map((item) => (
            <Link
              key={item}
              to={item === "About" ? "/about" : item === "Contact" ? "/contact" : "/"}
              className="hover:text-primary transition-colors duration-300"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* RIGHT: Copyright */}
        <div className="text-sm text-slate-400 text-center md:text-right">
          © 2025 Manarul Quran Madrassa. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
