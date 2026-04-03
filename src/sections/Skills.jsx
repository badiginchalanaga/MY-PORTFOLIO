function Skills() {
  return (
    <section id="skills" className="p-10 bg-gray-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
            <h3 className="font-semibold">Java</h3>
            <p className="text-sm text-gray-600">Basics</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
            <h3 className="font-semibold">HTML</h3>
            <p className="text-sm text-gray-600">Markup</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
            <h3 className="font-semibold">CSS</h3>
            <p className="text-sm text-gray-600">Styling</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
            <h3 className="font-semibold">JavaScript</h3>
            <p className="text-sm text-gray-600">Programming</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;