function Home() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white">
      <div className="text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Hi, I'm Nagalatha Rani 👋
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Aspiring Software Developer passionate about Full Stack Development
        </p>
        <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300 transform hover:scale-105">
          Get In Touch
        </button>
      </div>
    </section>
  );
}

export default Home;