"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ChevronRight, Award, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import AnimatedBackground from "../components/AnimatedBackground";
import data from "../data/resume.json";

export default function Portfolio() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1600);
    return () => clearTimeout(timer);
  },[]);

  return (
    <div className="min-h-screen text-slate-100 font-sans selection:bg-cyan-500/30">
      <AnimatedBackground />

      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600"
            >
              PP
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 0.3, duration: 1, ease: "circOut" }}
              className="h-[2px] bg-cyan-500 mt-4"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!showSplash && (
        <main className="max-w-5xl mx-auto px-6 py-20 flex flex-col gap-32">
          {/* HERO SECTION */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6 pt-10"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              {data.basics.name}
            </h1>
            <h2 className="text-xl md:text-3xl font-medium text-cyan-400">
              {data.basics.title}
            </h2>
            <p className="text-slate-400 max-w-2xl text-lg leading-relaxed">
              {data.basics.summary}
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              <a
                href="#experience"
                className="px-6 py-3 rounded-full bg-white text-slate-950 font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                View Experience <ChevronRight size={18} />
              </a>
              <a
                href="#"
                className="px-6 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md font-semibold flex items-center gap-2 hover:bg-white/10 transition-all"
              >
                Download Resume <Download size={18} />
              </a>
            </div>
          </motion.section>

          {/* EXPERIENCE SECTION */}
          <section id="experience" className="flex flex-col gap-8">
            <h3 className="text-3xl font-semibold flex items-center gap-3">
              <Briefcase className="text-cyan-400" /> Experience
            </h3>
            <div className="flex flex-col gap-6 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {data.experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full border border-white/20 bg-slate-900 text-cyan-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 relative">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-xl text-white">{exp.role}</h4>
                      <h5 className="text-cyan-400 font-medium">{exp.company}</h5>
                      <span className="text-sm text-slate-400">{exp.dates} • {exp.location}</span>
                    </div>
                    {exp.bullets.length > 0 && (
                      <ul className="mt-4 list-disc list-inside text-sm text-slate-300 space-y-1">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* SKILLS & EDUCATION GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="flex flex-col gap-6">
              <h3 className="text-2xl font-semibold flex items-center gap-3">
                <BookOpen className="text-cyan-400" /> Skills & Expertise
              </h3>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <div className="flex flex-wrap gap-2">
                  {data.skills[0].items.map((skill, i) => (
                    <span key={i} className="px-3 py-1 text-sm rounded-full bg-cyan-900/30 text-cyan-300 border border-cyan-800/50">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section className="flex flex-col gap-6">
              <h3 className="text-2xl font-semibold flex items-center gap-3">
                <GraduationCap className="text-cyan-400" /> Education
              </h3>
              <div className="flex flex-col gap-4">
                {data.education.map((edu, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                    <h4 className="font-bold text-white">{edu.degree}</h4>
                    <p className="text-sm text-cyan-400">{edu.institution}</p>
                    <p className="text-xs text-slate-400 mt-1">{edu.dates}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* AWARDS & CERTS */}
          <section className="flex flex-col gap-8 pb-20">
            <h3 className="text-3xl font-semibold flex items-center gap-3">
              <Award className="text-cyan-400" /> Honors & Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm col-span-1 md:col-span-2">
                <h4 className="text-white font-medium mb-3">Honors / Awards</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{data.awards[0]}</p>
                
                <h4 className="text-white font-medium mt-6 mb-3">Publications</h4>
                <p className="text-slate-300 text-sm leading-relaxed italic border-l-2 border-cyan-500 pl-3">
                  "{data.extra[0].details}"
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <h4 className="text-white font-medium mb-3">Certifications</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {data.certifications.map((cert, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-500 mt-1">▹</span> {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}