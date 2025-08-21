import TypingEffect from './TypingEffect';
import About from './About';
import Contact from './Contact';
import Skills from './Skills';
import Projects from './Projects';
import Testimonials from './Testimonials';

const Hero = () => {
  return (
    <main id="home" className="flex-grow">
      <section className="mt-40 bg-gray-900 text-white flex flex-col md:flex-row items-center justify-center px-6 md:px-12 gap-10 md:gap-20">
        {/* Left Text Section */}
        <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
          <p className="text-white text-2xl">Hello!</p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            I'm <span className="text-indigo-400">Deepak Kalita</span>
            <br />
            <span className="text-white">
              a <TypingEffect />
            </span>
          </h1>
          <p className="text-gray-300 text-md max-w-lg mx-auto md:mx-0">
            A passionate developer focused on building innovative and user-friendly web applications.
          </p>

          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 pt-4 justify-center md:justify-start">
            <p className="text-gray-400 mb-0">Follow me on</p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                <img className="w-6 h-6" src="/icon1.png" alt="Instagram" />
              </a>
              <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
                <img className="w-6 h-6" src="/icon3.png" alt="Linkedin" />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                <img className="w-6 h-6" src="/icon1.png" alt="Instagram" />
              </a>
              <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
                <img className="w-6 h-6" src="/icon3.png" alt="Linkedin" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 mt-4 sm:mt-8 object-cover rounded-full border-4 border-white shadow-lg transition-transform duration-300 ease-in-out hover:scale-110"
            src="avatar.png"
            alt="Profile"
          />
        </div>
      </section>

      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <Contact />
    </main>
  );
};

export default Hero;
