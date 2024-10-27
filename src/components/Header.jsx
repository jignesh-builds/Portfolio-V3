import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { useMediaQuery } from 'react-responsive';
import { useAtom } from 'jotai';
import { themeAtom } from './ThemeSwitcher'; // Assuming ThemeSwitcher component exports the atom
import ThemeSwitcher from './ThemeSwitcher';

const navigationLinks = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  return [
    { id: "div_hero", name: isMobile ? <span>About</span> : "about" }, // Replace <span>About</span> with actual mobile component if needed
    { id: "div_skills", name: isMobile ? <span>Skills</span> : "skills" }, // Same as above
    { id: "div_achievements", name: isMobile ? <span>Achievements</span> : "achievements" }, // Same as above
    { id: "div_education", name: isMobile ? <span>Education</span> : "education" }, // Same as above
    { id: "div_contact", name: isMobile ? <span>Contact</span> : "contact" }, // Same as above
    { id: "div_awards", name: isMobile ? <span>Awards</span> : "awards" }, // Same as above
  ];
};

const Header = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const sectionRefs = useRef([]);
  const [theme] = useAtom(themeAtom);

  const handleScroll = () => {
    const position = window.pageYOffset || document.documentElement.scrollTop;
    setScrollPosition(position);
    checkActiveSection(position);
  };

  const checkActiveSection = (scrollPos) => {
    let currentActive = null;
    for (const section of sectionRefs.current) {
      const { offsetTop, offsetHeight, id } = section;
      if (scrollPos >= offsetTop - 100 && scrollPos < offsetTop + offsetHeight - 100) {
        currentActive = id;
        break;
      }
    }
    if (currentActive !== activeSection) {
      setActiveSection(currentActive);
    }
  };

  useEffect(() => {
    sectionRefs.current = Array.from(document.querySelectorAll("[data-section]"));
    checkActiveSection(window.pageYOffset || document.documentElement.scrollTop);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 flex justify-center items-center px-4 py-2 md:px-[10%] md:py-8 z-50 transition-transform duration-1000 ${scrollPosition > 200 ? "scale-75 md:-translate-y-5" : "scale-100 md:translate-y-0"}`}>
      <nav className="flex justify-center gap-2 md:gap-8 rounded-full backdrop-blur-2xl">
        {navigationLinks().map(link => (
          <Link
            key={link.id}
            to={link.id}
            smooth={true}
            duration={1000}
            offset={-80}
            className="cursor-pointer"
          >
            <button
              className={`uppercase px-4 py-2 md:px-6 md:py-4 text-xs md:text-base transition-colors duration-300 ${activeSection === link.id ? "bg-primary text-white dark:text-white rounded-full" : `text-white dark:text-white`}`} // Changed text color to white
            >
              {typeof link.name === "string" ? link.name : link.name}
            </button>
          </Link>
        ))}
      </nav>
      {/* <ThemeSwitcher /> */}
    </header>
  );
};

export default Header;
