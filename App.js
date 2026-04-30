import React from "react"; import { motion } from "framer-motion";

export default function Portfolio() { return ( <div className="min-h-screen bg-black text-white"> {/* Hero Section */} <section className="h-screen flex flex-col justify-center items-center text-center px-4"> <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="text-5xl md:text-7xl font-bold" > Radhey Vishwakarma </motion.h1> <p className="text-gray-400 mt-4 text-lg"> Assistant Director | Storyteller | Filmmaker </p> </section>

{/* About */}
  <section className="max-w-5xl mx-auto px-6 py-16">
    <h2 className="text-3xl font-semibold mb-4">About Me</h2>
    <p className="text-gray-300 leading-relaxed">
      I am an aspiring Assistant Director from Gujarat with hands-on experience in
      the direction department. I have worked on multiple vertical series and short
      films, managing shoots, assisting directors, and contributing creatively on set.
    </p>
  </section>

  {/* Projects */}
  <section className="bg-gray-900 py-16 px-6">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
        {[
          "Ajnabi Ka Intezar",
          "My Killer Bride",
          "Secret Billionaire",
          "Jobless Ghar Jamai",
          "Ishq Ya Junoon",
          "Hidden CEO",
          "Ajab Sa Ishq",
          "Fortune Ka Funda",
        ].map((project, index) => (
          <div key={index} className="p-4 border border-gray-700 rounded-xl">
            {project}
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Work Videos */}
  <section className="max-w-5xl mx-auto px-6 py-16">
    <h2 className="text-3xl font-semibold mb-6">My Work</h2>
    <div className="grid md:grid-cols-2 gap-6">
      {["4z2SDuvDJNs", "vCvUrrSSjxg", "QbzaVQCbn40"].map((id, i) => (
        <iframe
          key={i}
          className="w-full h-64 rounded-2xl"
          src={`https://www.youtube.com/embed/${id}`}
          title={`Video ${i}`}
          allowFullScreen
        />
      ))}
    </div>
  </section>

  {/* Contact */}
  <section className="bg-gray-900 py-16 px-6 text-center">
    <h2 className="text-3xl font-semibold mb-4">Contact</h2>
    <p className="text-gray-300">📞 +91 9316277510</p>
    <p className="text-gray-300">📩 nisiddhrudraksh@gmail.com</p>
  </section>

  {/* Footer */}
  <footer className="text-center text-gray-500 py-6">
    © 2026 Radhey Vishwakarma | All Rights Reserved
  </footer>
</div>

); }
