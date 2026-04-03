function Projects() {
  return (
    <section id="projects" className="min-h-screen py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-pink-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-green-500/20 rounded-full blur-xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            My Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills in web development and problem-solving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          <div className="group bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden hover:shadow-purple-500/25 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 border border-purple-500/20 w-full max-w-sm">
            <div className="h-48 bg-gradient-to-br from-blue-500 via-purple-600 to-blue-700 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
              <span className="text-6xl group-hover:scale-110 transition-transform duration-300">📝</span>
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  Web App
                </span>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                To-Do List App
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                A modern task management application with intuitive add/delete functionality, built with cutting-edge web technologies for optimal user experience.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-medium border border-blue-500/30">
                  React
                </span>
                <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-medium border border-green-500/30">
                  JavaScript
                </span>
                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm font-medium border border-purple-500/30">
                  CSS
                </span>
              </div>
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
                View Project
              </button>
            </div>
          </div>

          <div className="group bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden hover:shadow-green-500/25 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 border border-green-500/20 w-full max-w-sm">
            <div className="h-48 bg-gradient-to-br from-green-500 via-teal-600 to-green-700 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
              <span className="text-6xl group-hover:scale-110 transition-transform duration-300">🌐</span>
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  Portfolio
                </span>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-green-300 transition-colors duration-300">
                Portfolio Website
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                A responsive portfolio website that elegantly showcases projects and skills with a clean, modern design and smooth user interactions.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-sm font-medium border border-orange-500/30">
                  HTML
                </span>
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-medium border border-blue-500/30">
                  CSS
                </span>
                <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-medium border border-yellow-500/30">
                  JavaScript
                </span>
              </div>
              <button className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/25">
                View Project
              </button>
            </div>
          </div>

          <div className="group bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden hover:shadow-pink-500/25 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 border border-pink-500/20 w-full max-w-sm">
            <div className="h-48 bg-gradient-to-br from-pink-500 via-purple-600 to-pink-700 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
              <span className="text-6xl group-hover:scale-110 transition-transform duration-300">🔍</span>
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  AI/ML
                </span>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors duration-300">
                AI-Based Fake Job Detection System
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Built an AI-Based Fake Job Detection System using NLP and ML. Developed a Flask-based app for real-time job classification, helping users identify fraudulent job postings and scams.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm font-medium border border-purple-500/30">
                  AI/ML
                </span>
                <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-medium border border-yellow-500/30">
                  Python
                </span>
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-medium border border-blue-500/30">
                  Flask
                </span>
                <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-medium border border-green-500/30">
                  NLP
                </span>
              </div>
              <button className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-pink-500/25">
                View Project
              </button>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6 text-lg">
            Interested in seeing more of my work?
          </p>
          <button className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 text-lg">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;