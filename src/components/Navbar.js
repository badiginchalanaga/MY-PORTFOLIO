import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 backdrop-blur-lg text-white p-4 z-10 shadow-2xl border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-400 shadow-lg">
            <img
              src="/profile-image.jpg"
              alt="Profile"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent hover:from-pink-400 hover:to-purple-400 transition-all duration-300">
            B. Nagalatha Rani
          </h1>
        </div>
        <div className="hidden md:flex space-x-8">
          <Link
            to="/"
            className="relative px-4 py-2 text-white font-medium hover:text-purple-300 transition-all duration-300 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-purple-400 before:to-pink-400 before:transition-all before:duration-300 hover:before:w-full"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="relative px-4 py-2 text-white font-medium hover:text-purple-300 transition-all duration-300 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-purple-400 before:to-pink-400 before:transition-all before:duration-300 hover:before:w-full"
          >
            About
          </Link>
          <Link
            to="/skills"
            className="relative px-4 py-2 text-white font-medium hover:text-purple-300 transition-all duration-300 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-purple-400 before:to-pink-400 before:transition-all before:duration-300 hover:before:w-full"
          >
            Skills
          </Link>
          <Link
            to="/projects"
            className="relative px-4 py-2 text-white font-medium hover:text-purple-300 transition-all duration-300 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-purple-400 before:to-pink-400 before:transition-all before:duration-300 hover:before:w-full"
          >
            Projects
          </Link>
          <Link
            to="/contact"
            className="relative px-4 py-2 text-white font-medium hover:text-purple-300 transition-all duration-300 before:absolute before:bottom-0 before:left-0 before:w-0 before:h-0.5 before:bg-gradient-to-r before:from-purple-400 before:to-pink-400 before:transition-all before:duration-300 hover:before:w-full"
          >
            Contact
          </Link>
        </div>
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button className="text-white hover:text-purple-300 transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;