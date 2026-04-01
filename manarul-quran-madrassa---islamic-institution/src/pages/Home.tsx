import { motion } from "motion/react";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg">
      {/* HERO SECTION */}
      <section className="min-h-screen pt-[120px] px-6 md:px-12 max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* LEFT COLUMN */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:w-[55%]"
        >
          <div className="inline-block px-4 py-2 rounded-full border border-primary/50 bg-primary/10 text-primary text-[0.75rem] font-medium tracking-[0.1em] uppercase mb-6">
            PREMIUM ISLAMIC EDUCATION
          </div>
          <h1 className="text-[2.5rem] md:text-[4.5rem] font-bold leading-[1.1] tracking-[-0.02em] mb-6 text-slate-900">
            Illuminating Hearts with the <span className="text-primary">Quran</span>
          </h1>
          <p className="text-slate-600 text-base md:text-[1.25rem] leading-relaxed max-w-[540px] mb-6">
            Dedicated to excellence in Hifz and Islamic studies. We nurture the next generation of scholars with traditional values and modern teaching methods.
          </p>
          <div className="text-slate-400 text-sm mb-8">
            500+ Students Enrolled <span className="text-primary mx-1">•</span> Expert Tajweed Instructors <span className="text-primary mx-1">•</span> Spiritual Growth Focused
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-lg font-semibold primary-glow hover:brightness-110 transition-all duration-300">
              View Programs
            </button>
            <button className="border border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300">
              Contact Admissions
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Floating Image Gallery */}
        <div className="lg:w-[45%] relative h-[600px] w-full hidden lg:block">
          {[
            { id: 1, size: "w-[280px] h-[350px]", pos: "top-0 right-0", rot: "rotate-[3deg]", z: "z-[3]", seed: "holy-quran" },
            { id: 2, size: "w-[200px] h-[250px]", pos: "top-[200px] right-[20px]", rot: "rotate-[-2deg]", z: "z-[4]", seed: "grand-mosque" },
            { id: 3, size: "w-[240px] h-[300px]", pos: "top-[150px] left-0", rot: "rotate-[-4deg]", z: "z-[2]", seed: "hadees-books" },
            { id: 4, size: "w-[180px] h-[225px]", pos: "bottom-0 right-[150px]", rot: "rotate-[5deg]", z: "z-[5]", seed: "islamic-manuscript" },
            { id: 5, size: "w-[160px] h-[200px]", pos: "top-[-50px] left-[50px]", rot: "rotate-[-3deg]", z: "z-[1]", seed: "minaret" },
            { id: 6, size: "w-[200px] h-[250px]", pos: "bottom-[50px] right-0", rot: "rotate-[2deg]", z: "z-[4]", seed: "prayer-beads" },
            { id: 7, size: "w-[150px] h-[190px]", pos: "top-[-20px] left-[200px]", rot: "rotate-[6deg]", z: "z-[2]", seed: "islamic-architecture" },
            { id: 8, size: "w-[170px] h-[210px]", pos: "bottom-[100px] left-[-20px]", rot: "rotate-[-5deg]", z: "z-[3]", seed: "quran-open" },
          ].map((photo) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: photo.id * 0.1, duration: 0.5 }}
              className={`absolute ${photo.pos} ${photo.size} ${photo.rot} ${photo.z} bg-white border border-primary/20 rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)] primary-glow-large flex items-center justify-center`}
            >
              <span className="text-primary/30 text-[10px] uppercase tracking-widest text-center px-4">
                {photo.seed.replace(/-/g, ' ')}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="py-[120px] px-6 md:px-12 bg-bg">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[2.5rem] font-semibold mb-4 text-slate-900">Our Programs</h2>
            <div className="w-[60px] h-[3px] bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                tag: "MEMORIZATION • TAJWEED",
                title: "Quran Hifz Program",
                desc: "A comprehensive program for memorizing the Holy Quran with perfect Tajweed and pronunciation under expert guidance.",
                meta: "Full-time • Personalized Pace",
                price: "Enroll Now",
                seed: "quran-close-up"
              },
              {
                tag: "ISLAMIC STUDIES • CHILDREN",
                title: "Deeniyat Program",
                desc: "A structured program for children covering Aqeedah, Hadees, Fiqh, Duas, and Islamic manners to build a strong foundation.",
                meta: "Weekend/Evening • Age-appropriate Syllabus",
                price: "Enroll Now",
                seed: "hadees-book-collection"
              },
              {
                tag: "GIRLS EDUCATION • HIFZ",
                title: "Quran Hifz Girls",
                desc: "Dedicated Hifz program for girls in a safe and nurturing environment with qualified female instructors.",
                meta: "Specialized Classes • Female Staff",
                price: "Enroll Now",
                seed: "mosque-interior"
              },
              {
                tag: "FLEXIBLE • INTENSIVE",
                title: "Morning Hifz (1 Hour)",
                desc: "A specialized 1-hour intensive morning session for those with busy schedules to maintain and progress in their Hifz journey.",
                meta: "Daily • 6:00 AM - 7:00 AM",
                price: "Enroll Now",
                seed: "fajr-mosque"
              }
            ].map((course, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, borderColor: "rgba(6,95,70,0.3)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <div className="h-48 w-full overflow-hidden bg-slate-50 flex items-center justify-center border-b border-slate-100">
                  <span className="text-primary/20 text-xs uppercase tracking-widest">Image Placeholder</span>
                </div>
                <div className="p-8">
                  <div className="text-primary text-xs font-medium tracking-wider uppercase">{course.tag}</div>
                  <h3 className="text-2xl font-semibold mt-3 mb-3 text-slate-900">{course.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">{course.desc}</p>
                  <div className="text-slate-400 text-sm mb-4">{course.meta}</div>
                  <div className="text-[1.75rem] font-bold text-primary mb-4">{course.price}</div>
                  <button className="text-primary font-medium hover:underline">Apply Now →</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-[120px] bg-slate-50 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <h2 className="text-[2.5rem] font-semibold mb-4 text-slate-900">Community Voices</h2>
            <div className="w-[60px] h-[3px] bg-primary mx-auto"></div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar">
            {[
              { quote: "The Hifz program at Manarul Quran has been a blessing for my son. The teachers are patient and very skilled in Tajweed.", name: "Ahmed F.", title: "Parent" },
              { quote: "The Deeniyat syllabus is very well-structured. My children have learned so much about Fiqh and Duas in just a few months.", name: "Sara M.", title: "Parent" },
              { quote: "The morning Hifz session is perfect for my work schedule. It helps me start my day with the Barakah of Quran.", name: "Omar K.", title: "Professional" },
              { quote: "Highly recommend the girls' Hifz program. The environment is very supportive and the female teachers are excellent.", name: "Fatima R.", title: "Student" },
              { quote: "Manarul Quran is more than just a madrassa; it's a community that nurtures spiritual and personal growth.", name: "Zaid S.", title: "Community Member" },
            ].map((t, i) => (
              <div key={i} className="w-[350px] shrink-0 bg-white border border-slate-200 rounded-xl p-7 snap-start relative shadow-sm">
                <div className="text-primary/10 text-[3rem] absolute top-4 left-4 leading-none font-serif">"</div>
                <p className="text-slate-600 italic leading-relaxed mb-6 relative z-10 pt-4">
                  {t.quote}
                </p>
                <div className="mt-auto">
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-primary text-sm font-medium">{t.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-[160px] bg-white relative text-center px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,95,70,0.05)_0%,transparent_70%)] pointer-events-none"></div>
        <div className="max-w-[600px] mx-auto relative z-10">
          <h2 className="text-[2.5rem] font-semibold mb-4 text-slate-900">Begin Your Quranic Journey</h2>
          <p className="text-slate-600 text-[1.125rem] mb-8">
            Join our institution and experience a transformative Islamic education that stays with you for a lifetime.
          </p>
          <button className="bg-primary text-white px-12 py-[18px] rounded-lg text-[1.125rem] font-semibold primary-glow hover:brightness-110 transition-all duration-300">
            Apply for Admission
          </button>
          <div className="text-slate-400 text-sm mt-4">Limited seats available for new intake</div>
        </div>
      </section>
    </div>
  );
}
