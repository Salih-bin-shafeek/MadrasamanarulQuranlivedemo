import { motion } from "motion/react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="pt-[160px] pb-[160px] max-w-[500px] mx-auto px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[2.5rem] font-semibold text-slate-900 mb-4"
        >
          Get in Touch
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-600 mb-10"
        >
          Have a question or want to enroll? Drop us a message.
        </motion.p>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-left space-y-5"
        >
          <div>
            <label className="block text-sm text-slate-700 mb-2">Name</label>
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
            <label className="block text-sm text-slate-700 mb-2">Message</label>
            <textarea 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 text-slate-900 focus:border-primary focus:ring-3 focus:ring-primary/10 outline-none transition-all min-h-[150px] resize-y"
              placeholder="How can we help you?"
            />
          </div>

          <button className="w-full bg-primary text-white font-semibold p-4 rounded-lg hover:shadow-[0_10px_30px_rgba(6,95,70,0.2)] transition-all">
            Send Message
          </button>
        </motion.form>

        <div className="mt-6 text-sm text-slate-500">
          Or email directly: <a href="mailto:info@manarulquran.com" className="text-primary hover:underline font-medium">info@manarulquran.com</a>
        </div>
      </div>
    </div>
  );
}
