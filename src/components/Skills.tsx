import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGithub, FaPython,
  FaCuttlefish
} from "react-icons/fa";

import {
  SiTailwindcss, SiExpress, SiMongodb, SiFirebase, SiNextdotjs, SiPostman,
  SiFastapi, SiMysql, SiCplusplus
} from "react-icons/si";

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const skills = [
    { icon: <FaHtml5 className="text-[#E44D26]" />, label: "HTML5" },
    { icon: <FaCss3Alt className="text-[#1572B6]" />, label: "CSS3" },
    { icon: <FaJs className="text-[#F7DF1E]" />, label: "JavaScript" },
    { icon: <SiTailwindcss className="text-[#38BDF8]" />, label: "Tailwind CSS" },
    { icon: <FaReact className="text-[#61DBFB]" />, label: "React" },
    { icon: <SiNextdotjs className="text-white" />, label: "Next.js" },
    { icon: <FaNodeJs className="text-[#339933]" />, label: "Node.js" },
    { icon: <SiExpress className="text-gray-300" />, label: "Express" },
    { icon: <SiMongodb className="text-[#47A248]" />, label: "MongoDB" },
    { icon: <SiFirebase className="text-[#FFCA28]" />, label: "Firebase" },
    { icon: <FaGithub className="text-white" />, label: "GitHub" },
    { icon: <SiPostman className="text-[#FF6C37]" />, label: "Postman" },
    { icon: <SiFastapi className="text-[#009688]" />, label: "FastAPI" },
    { icon: <SiMysql className="text-[#00758F]" />, label: "MySQL" },
    { icon: <FaPython className="text-[#3776AB]" />, label: "Python" },
    { icon: <FaCuttlefish className="text-[#A8B9CC]" />, label: "C" },
    { icon: <SiCplusplus className="text-[#00599C]" />, label: "C++" },
  ];

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl mt-20 py-16 px-4 md:px-8 bg-gray-900 rounded-lg text-center"
    >
      <h2
        className="text-4xl font-bold text-white mb-12 border-b-4 border-teal-400 pb-2"
        data-aos="fade-up"
      >
        Skills
      </h2>

      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-6
          gap-10
          justify-items-center
        "
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center transform transition-transform duration-300 hover:scale-110"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            {React.cloneElement(skill.icon, { className: skill.icon.props.className + ' text-4xl sm:text-5xl md:text-6xl' })}
            <span className="mt-2 text-white text-sm sm:text-base font-medium">{skill.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
