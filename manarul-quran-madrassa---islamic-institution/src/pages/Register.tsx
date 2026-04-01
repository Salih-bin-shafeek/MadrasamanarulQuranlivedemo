import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function Register() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* LEFT COLUMN */}
      <div className="md:w-1/2 bg-slate-50 relative flex flex-col items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#065F46_1px,transparent_1px)] bg-[length:24px_24px]"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-[350px] h-[450px] bg-white border border-primary/20 rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(6,95,70,0.05)] relative z-10 mb-6 flex items-center justify-center"
        >
          <span className="text-primary/30 text-sm uppercase tracking-[0.2em]">Learning Visual</span>
        </motion.div>

        <div className="text-center relative z-10">
          <div className="text-xl font-bold mb-2">
            <span className="text-primary">Manarul</span>
            <span className="text-slate-900 font-normal ml-1">Quran</span>
          </div>
          <div className="text-sm text-slate-500">Islamic Institution</div>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="md:w-1/2 bg-white flex items-center justify-center p-12">
        <div className="max-w-[400px] w-full">
          <h1 className="text-[2rem] font-bold mb-2 text-slate-900">Create Account</h1>
          <p className="text-slate-600 mb-8">Join our community of learners today</p>

          <form className="space-y-5">
            <div>
              <label className="block text-sm text-slate-700 mb-2">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 focus:border-primary focus:ring-3 focus:ring-primary/10 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-700 mb-2">Email</label>
              <input 
                type="email" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 focus:border-primary focus:ring-3 focus:ring-primary/10 outline-none transition-all"
                placeholder="name@example.com"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-700 mb-2">Password</label>
              <input 
                type="password" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 focus:border-primary focus:ring-3 focus:ring-primary/10 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-700 mb-2">Confirm Password</label>
              <input 
                type="password" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 focus:border-primary focus:ring-3 focus:ring-primary/10 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-start gap-3 my-5">
              <input type="checkbox" className="mt-1 accent-primary" id="terms" />
              <label htmlFor="terms" className="text-sm text-slate-600">
                I agree to the <Link to="#" className="text-primary hover:underline font-medium">Terms of Service</Link> and <Link to="#" className="text-primary hover:underline font-medium">Privacy Policy</Link>
              </label>
            </div>

            <button className="w-full bg-primary text-white font-semibold p-4 rounded-lg hover:shadow-[0_10px_30px_rgba(6,95,70,0.2)] transition-all">
              Create Account
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200"></div>
            <span className="text-sm text-slate-400">or</span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          <button className="w-full border border-slate-200 text-slate-700 p-4 rounded-lg hover:bg-slate-50 transition-all mb-8">
            Continue with Google
          </button>

          <div className="text-center text-sm">
            <span className="text-slate-600">Already have an account? </span>
            <Link to="/login" className="text-primary hover:underline font-medium">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
