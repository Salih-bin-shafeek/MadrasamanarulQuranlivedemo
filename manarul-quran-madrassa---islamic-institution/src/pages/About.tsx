import { motion } from "motion/react";

export default function About() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="pt-[140px] pb-20 text-center px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[3rem] font-bold text-slate-900"
        >
          About Manarul Quran
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[1.25rem] text-slate-600 mt-4"
        >
          Nurturing spiritual growth and Quranic excellence
        </motion.p>
      </div>

      <section className="py-20 px-6 max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full aspect-[3/4] bg-slate-50 border border-primary/20 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(6,95,70,0.05)] flex items-center justify-center"
        >
          <span className="text-primary/30 text-sm uppercase tracking-[0.2em]">Institution Image</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <h2 className="text-[2.5rem] font-semibold text-slate-900">Our Mission</h2>
          <p className="text-[1.125rem] text-slate-600 leading-[1.8]">
            Manarul Quran Madrassa was established with the vision of providing a high-quality Islamic education that combines traditional Quranic memorization with a deep understanding of Islamic sciences.
          </p>
          <p className="text-[1.125rem] text-slate-600 leading-[1.8]">
            We believe in creating a supportive environment where students of all ages can thrive spiritually and academically. Our faculty consists of experienced Huffaz and scholars dedicated to the success of every student.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            {["Expert Tajweed", "Structured Syllabus", "Spiritual Mentorship"].map((badge) => (
              <div key={badge} className="bg-primary/5 border border-primary/20 text-primary text-[0.75rem] font-medium px-4 py-2 rounded-md uppercase tracking-wider">
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
