function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-10">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-purple-400 shadow-2xl">
                <img
                  src="/profile-image.jpg"
                  alt="B. Nagalatha Rani"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                CSE (AI & ML)
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20">
              <h3 className="text-2xl font-bold text-white mb-4">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                I am a passionate CSE (AI & ML) student with a strong interest in web development
                and building user-friendly applications. I love creating innovative solutions
                and continuously learning new technologies to stay ahead in the ever-evolving tech world.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-pink-500/20">
              <h3 className="text-2xl font-bold text-white mb-4">Beyond Coding</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                When I'm not coding, you can find me exploring the latest tech trends,
                contributing to open-source projects, reading tech blogs, or enjoying a good book.
                I believe in continuous learning and staying curious about the world around me.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
                📧 Contact Me
              </div>
              <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105">
                📄 Download CV
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;