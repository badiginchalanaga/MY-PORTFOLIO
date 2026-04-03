function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="max-w-4xl mx-auto px-10 text-center">
        <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
        <p className="text-xl mb-12 opacity-90">I'd love to hear from you. Let's connect!</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-2xl mr-4">📧</span>
                <span>badigichalanaga@gmail.com</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-4">📱</span>
                <span>+91 XXXXX XXXXX</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-4">📍</span>
                <span>Your Location</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <h3 className="text-2xl font-semibold mb-4">Send a Message</h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded bg-white/20 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:border-white"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded bg-white/20 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:border-white"
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full p-3 rounded bg-white/20 placeholder-white/70 text-white border border-white/30 focus:outline-none focus:border-white"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-white text-purple-600 py-3 rounded font-semibold hover:bg-gray-100 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;