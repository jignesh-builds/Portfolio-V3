import React, { useState, useEffect } from 'react';
import { GithubIcon, LinkedinIcon, MailIcon, ArrowUpIcon, ExternalLinkIcon, ChevronRightIcon, GlobeIcon, CodeIcon } from 'lucide-react';

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const projects = [
    {
      title: "Aapkapainter CRM",
      description: "A comprehensive CRM system for paint contractors and customers",
      category: "web",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "MongoDB", "AWS"],
      link: "#",
      features: [
        "Real-time project tracking",
        "Customer management",
        "Invoice generation",
        "Analytics dashboard"
      ]
    },
    {
      title: "ICST(Government)- TB Control Program",
      description: "Healthcare management system for TB control and monitoring",
      category: "healthcare",
      image: "/api/placeholder/600/400",
      technologies: ["PHP", "MySQL", "jQuery", "Bootstrap"],
      link: "#",
      features: [
        "Patient tracking system",
        "Treatment monitoring",
        "Reports generation",
        "Data analytics"
      ]
    },
    {
      title: "Color Consultancy Web App",
      description: "AI-powered color scheme generator and consultant",
      category: "web",
      image: "/api/placeholder/600/400",
      technologies: ["React", "TensorFlow.js", "Node.js", "MongoDB"],
      link: "#",
      features: [
        "AI color recommendations",
        "Real-time visualization",
        "Project sharing",
        "Export capabilities"
      ]
    }
  ];

  const categories = ['all', 'web', 'healthcare', 'mobile'];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="container min-h-screen bg-gray-50">
      {/* Hero Section with Animated Background */}
      <section className="container relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animation: `float ${10 + Math.random() * 10}s linear infinite`,
                  animationDelay: `${-Math.random() * 10}s`,
                }}
              >
                <div className="w-16 h-16 bg-white opacity-10 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full max-w-6xl mx-auto text-center text-white p-8">
          <div className="mb-6 font-mono animate-typing overflow-hidden whitespace-nowrap">
            .about().work().tech_stack()**.reach_me()**
          </div>
          <h1 className="text-6xl font-bold mb-6 animate-fadeIn">
            _hello world( ) <br />
            I'm <span className="text-yellow-300">Rathod Jignesh</span>
          </h1>
          <p className="text-xl mb-8 animate-slideUp">
            Full-stack Engineer with 5 years of experience specializing in
            <span className="text-yellow-300"> JavaScript</span> and
            <span className="text-yellow-300"> PHP Tech Stack</span>
          </p>
          <div className="flex justify-center gap-4">
            <a href="#projects"
              className="group bg-white text-blue-600 px-8 py-4 rounded-full font-medium hover:bg-blue-50 transition-all transform hover:-translate-y-1 hover:shadow-xl">
              View Projects
              <ChevronRightIcon className="inline ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a href="#contact"
              className="group border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-blue-600 transition-all transform hover:-translate-y-1 hover:shadow-xl">
              Contact Me
              <MailIcon className="inline ml-2 group-hover:rotate-12 transition-transform" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section id="projects" className="py-20 px-8 bg-white">
        <div className="max-w-full mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            .featured_projects( )
          </h2>

          {/* Project Categories */}
          <div className="flex justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full capitalize transition-all transform hover:-translate-y-1 ${selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl"
                onMouseEnter={() => setActiveProject(index)}
                onMouseLeave={() => setActiveProject(null)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-lg font-bold">{project.title}</h3>
                      <p className="text-sm opacity-80">{project.category}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <ul className="space-y-2 mb-4">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-600">
                        <ChevronRightIcon size={16} className="text-blue-600 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4">
                    <a href={project.link}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors">
                      <GlobeIcon size={16} />
                      Live Demo
                    </a>
                    <a href={project.link}
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors">
                      <CodeIcon size={16} />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section with Animated Background */}
      <section id="contact" className="relative py-20 px-8 bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-blue-600 opacity-50"></div>
          {/* Animated grid background */}
          <div className="absolute inset-0 opacity-30">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-20 h-20 border border-white/20 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  transform: `scale(${Math.random() * 2 + 1})`,
                  animation: `pulse ${3 + Math.random() * 4}s infinite`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">.reach_me( )</h2>
          <div className="flex justify-center gap-8 mb-8">
            <a href="https://linkedin.com"
              className="group p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all transform hover:-translate-y-2">
              <LinkedinIcon size={32} className="text-white group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://github.com"
              className="group p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all transform hover:-translate-y-2">
              <GithubIcon size={32} className="text-white group-hover:scale-110 transition-transform" />
            </a>
            <a href="mailto:jigneshr16.iipl@gmail.com"
              className="group p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all transform hover:-translate-y-2">
              <MailIcon size={32} className="text-white group-hover:scale-110 transition-transform" />
            </a>
          </div>
          <p className="text-xl mb-4">Let's build something amazing together!</p>
          <p className="text-white/80">jigneshr16.iipl@gmail.com</p>
        </div>
      </section>

      {/* Scroll to Top Button */}
      {isVisible && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all transform hover:-translate-y-1 hover:scale-110"
        >
          <ArrowUpIcon size={24} />
        </button>
      )}

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 bg-gray-900">
        <p>© Rathod Jignesh, {new Date().getFullYear()}. All rights reserved.</p>
      </footer>

      {/* Global CSS Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(10px, 10px); }
          50% { transform: translate(0, 20px); }
          75% { transform: translate(-10px, 10px); }
        }

        @keyframes typing {
          from { width: 0 }
          to { width: 100% }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.5); opacity: 0.2; }
        }

        .animate-typing {
          animation: typing 3s steps(40, end);
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;