import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaExternalLinkAlt, FaAws } from 'react-icons/fa'; // Import icons from react-icons/fa

import {
  SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMysql, SiPostgresql,
  SiTailwindcss, SiTypescript, SiReactrouter, SiRedux, SiNextdotjs,
  SiMicrosoftazure,
  SiMui,
  SiMaterialdesign,
  SiSequelize
} from 'react-icons/si';

const icons = {
  Javascript: SiJavascript,
  React: SiReact,
  'React Native': TbBrandReactNative,
  NodeJs: SiNodedotjs,
  ExpressJs: SiExpress,
  Mysql: SiMysql,
  PostgreSQL: SiPostgresql,
  'Sequelize ORM': SiSequelize, // Placeholder - No specific icon for Sequelize
  AWS: FaAws,
  Azure: SiMicrosoftazure,
  'RESTful APIs': TbApi, //REST API icon
  'MUI': SiMui,
  'React Native Paper': SiMaterialdesign, // Placeholder - using React Native icon
  'Tailwind CSS': SiTailwindcss,
  TypeScript: SiTypescript,
  'React Router': SiReactrouter,
  Redux: SiRedux,
  NextJs: SiNextdotjs
};

import Header from './Header';
import TextScramble from './TextScramble';
import { MdMailOutline } from 'react-icons/md';
import { TbApi, TbBrandReactNative } from 'react-icons/tb';
import { useAtom } from 'jotai';
import Testimonials from './TestimonialsOLD';
import { themeStateAtom } from '../lib/atoms';
import ThemeSwitcher from './ThemeSwitcher';

const techStack = [
  "Javascript", "React", "React Native", "NodeJs", "ExpressJs", "Mysql", "PostgreSQL", "Sequelize ORM",
  "AWS", "Azure", "RESTful APIs", "MUI", "React Native Paper", "Tailwind CSS", "TypeScript", "React Router", "Redux", "NextJs"
];

const testimonials = [
  {
    quote: "Excellent and quick provider. Willing to make small changes as things come up. A pleasure to work with.",
    author: "Rick merriman",
    rating: "★★★★★",
    project: "rickmerriman.com"
  },
  {
    quote: "This provider was a pleasure to work with. He intuitively knew what I wanted and delivered on time and as expected.",
    author: "Rick",
    rating: "★★★★★",
    project: "rickmerriman.com"
  },
  {
    quote: "Completed the project without a hitch. Very satisfied.",
    author: "James",
    rating: "★★★★★",
    project: "https://rickmerriman.com/pretty-woman-art/"
  },
  {
    quote: "Jignesh did a very good job. Good communication, work hard. I recommend him.",
    author: "Jean Laforge",
    rating: "★★★★★",
    project: "binancecryptopunks.co"
  },
  {
    quote: "Jignesh is a well rounded developer. He helped us optimize our database and helped us with several front-end bugs. Highly recommend.",
    author: "Moises Nai",
    rating: "★★★★★",
    project: "Leafnet"
  },
  {
    quote: "Jignesh displayed his expertise in Ajax, he is a dependable resource. I recommend him. will hire him again in the future. All the best!",
    author: "Praveen",
    rating: "★★★★★",
    project: "live.able"
  },
  {
    quote: "Jignesh delivered good work on this CodeIgniter project and I am happy with his work. His communication was fine and he was able to finish the project in a timely manner. Will be hiring him again for future projects.",
    author: "Pankaj Biswas",
    rating: "★★★★★",
    project: "Weborbit Solutions Private Limited"
  },

];

const PortfolioTwo = () => {
  const [theme] = useAtom(themeStateAtom);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState({}); // Initialize isHovered as an empty object

  useEffect(() => {
    console.log('theme : ', theme);
  }, [theme])

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getIconColor = (tech, isHovered) => {
    return isHovered ? 'text-primary' : (theme === 'dark' ? 'text-white' : 'text-black');
  };

  const handleMouseEnter = (tech) => {
    setIsHovered((prevState) => ({ ...prevState, [tech]: true }));
  };

  const handleMouseLeave = (tech) => {
    setIsHovered((prevState) => ({ ...prevState, [tech]: false }));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark'
      ? 'bg-gradient-to-br from-zinc-900 to-black text-white'
      : 'bg-gradient-to-br from-gray-100 to-white text-zinc-900'
      }`}>

      {/* Navigation */}
      <Header />
      <div className="theme-switcher-container">
        <ThemeSwitcher />
      </div>

      {/* Hero Section */}
      <section id="div_hero" data-section="div_hero" className="min-h-screen flex items-center pt-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
            <div className="space-y-6">
              <div className={`font-mono ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                _hello_world()
              </div>
              <h1 className="text-5xl font-bold space-y-2">
                <span className="block">I&apos;m <span className={theme === 'dark' ? 'text-white' : 'text-black'}>
                  <TextScramble /></span>,
                </span>
                {/* <span className="block">You can call me <span className="font-bold">RJ</span>.</span> */}
              </h1>
              <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Full-stack Engineer with 5 years of experience and a tech enthusiast with fluency in
                <span className="font-semibold"> JavaScript and PHP Tech Stack</span>.
              </p>
              <div className="flex gap-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                  className="p-2 hover:text-gray-500 transition-colors">
                  <FaGithub size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                  className="p-2 hover:text-gray-500 transition-colors">
                  <FaLinkedinIn size={24} /> {/* Use FaLinkedinIn from react-icons/fa */}
                </a>
                <a href="mailto:contact@example.com"
                  className="p-2 hover:text-gray-500 transition-colors">
                  <FaEnvelope size={24} /> {/* Use FaEnvelope from react-icons/fa */}
                </a>
              </div>
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
            <div className="relative">
              <div className={`absolute -inset-4 rounded-full blur-3xl ${theme === 'dark' ? 'bg-white/10' : 'bg-black/5'
                }`}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="div_skills" data-section="div_skills" className="min-h-screen flex py-20"> {/* Added ID for navigation */}
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">.my_tech_stack()</h2>
          <p className={`mb-8 max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Tools and weapons I use..</p>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="flex flex-col items-center justify-center p-4 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                onMouseEnter={() => handleMouseEnter(tech)}
                onMouseLeave={() => handleMouseLeave(tech)}
              >
                {React.createElement(icons[tech], {
                  size: 80,
                  className: `transition-colors duration-300 ${getIconColor(tech, isHovered[tech] || false)}`
                })}
                <span className={`mt-2 text-sm transition-colors duration-300 ${theme === 'dark' ? 'text-gray-300 hover:text-primary' : 'text-gray-700 hover:text-primary'}`}>
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials
        testimonials={testimonials}
        isDark={theme === 'dark'} // or true for dark mode
      />

      {/* Projects Section */}
      <section id="work" data-section="work" className={`min-h-screen py-20 ${theme === 'dark' ? 'bg-zinc-900/50' : 'bg-gray-100'
        }`}>
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((project) => (
              <div key={project} className={`rounded-lg p-6 transition-colors ${theme === 'dark'
                ? 'bg-zinc-800 hover:bg-zinc-700'
                : 'bg-white hover:bg-gray-50 shadow-lg'
                }`}>
                <h3 className="text-xl font-bold mb-4">Project Title {project}</h3>
                <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                  A brief description of the project and the technologies used in its development.
                </p>
                <div className="flex gap-4 mt-4">
                  <a href="#" className="hover:text-gray-500 flex items-center gap-2 transition-colors">
                    Live Demo <FaExternalLinkAlt size={16} /> {/* Use FaExternalLinkAlt */}
                  </a>
                  <a href="#" className="hover:text-gray-500 flex items-center gap-2 transition-colors">
                    Source <FaGithub size={16} /> {/* Use FaGithub */}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" data-section="contact" className=" min-h-screen  py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Let&apos;s Connect</h2>
          <p className={`mb-8 max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
            I specialize in creating software for clients ranging from individuals and small-businesses
            all the way to large enterprise corporations. What would you do if you had a
            <span className="font-semibold"> Full-Stack expert</span> available at your fingertips?
          </p>
          <a
            href="mailto:contact@example.com"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full transition-colors ${theme === 'dark'
              ? 'bg-white text-black hover:bg-gray-200'
              : 'bg-black text-white hover:bg-gray-800'
              }`}
          >
            Get in Touch <MdMailOutline size={20} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-6 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        <div className="container mx-auto px-6 text-center text-gray-400">
          <p>© 2024 RJ. Built with React and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
};

export default PortfolioTwo;