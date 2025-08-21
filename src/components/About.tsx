import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div
      id="about"
      data-aos="fade-up"
      className="w-full flex justify-center mt-40 px-4 md:px-0"
      style={{ minHeight: '500px' }}
    >
      <div
        className="
          w-full
          max-w-7xl
          flex
          flex-col md:flex-row
          items-center
          gap-12 md:gap-40
          bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900
          rounded-2xl
          shadow-lg
          py-12
          px-6 md:px-12
        "
      >
        {/* Left Avatar Frame */}
        <div
          className="
            w-56 h-72 md:w-70 md:h-90
            rounded-2xl
            border-4 border-teal-400
            overflow-hidden
            flex items-center justify-center
            bg-gray-700
            mx-auto md:mx-10
            hover:scale-110
            transition duration-300 ease-in-out
            flex-shrink-0
          "
        >
          <img
            src="/avatar2.png"
            alt="Avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Text Section */}
        <div className="flex flex-col items-start gap-6 max-w-3xl text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-teal-400 pb-2">
            About Me
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            I’m a passionate and curious developer with a strong interest in
            building creative and user-friendly web applications. I enjoy
            exploring new technologies, solving real-world problems, and
            continuously learning to grow both personally and professionally.
            <br />
            <br />
            My experience spans{' '}
            <span className="text-teal-400 font-medium">full-stack development</span>,{' '}
            <span className="text-teal-400 font-medium">web scraping</span>,{' '}
            <span className="text-teal-400 font-medium">AI integration</span>, and
            participation in{' '}
            <span className="text-teal-400 font-medium">hackathons</span> and{' '}
            <span className="text-teal-400 font-medium">internships</span>. I'm
            always looking forward to collaborating on exciting and impactful
            projects.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
