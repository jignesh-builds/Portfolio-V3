import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-scroll';
import { useMediaQuery } from 'react-responsive';
import { useAtom } from 'jotai';
import { themeStateAtom } from '../lib/atoms';

const navigationLinks = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  return [
    { id: "div_hero", name: isMobile ? <span>About</span> : "About" },
    { id: "div_skills", name: isMobile ? <span>Skills</span> : "Skills" },
    { id: "work", name: isMobile ? <span>Projects</span> : "Projects" },
    { id: "contact", name: isMobile ? <span>Contact</span> : "Contact" },
  ];
};

const Header = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const sectionRefs = useRef([]);
  const [theme] = useAtom(themeStateAtom);
  const navRef = useRef(null);
  const gliderRef = useRef(null);

  const handleScroll = () => {
    const position = window.scrollY || document.documentElement.scrollTop;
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
    setActiveSection(currentActive);
  };

  useEffect(() => {
    const updateSectionRefs = () => {
      try {
        sectionRefs.current = Array.from(document.querySelectorAll("[data-section]"));
        checkActiveSection(window.scrollY || document.documentElement.scrollTop);
      } catch (error) {
        console.error("Error updating section refs:", error);
      }
    };

    updateSectionRefs();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textColorClass = theme === 'dark' ? 'text-white' : 'text-black';

  const handleLinkClick = (id) => {
    setActiveSection(id);
  };

  useEffect(() => {
    const updateGliderPosition = () => {
      const activeButton = navRef.current.querySelector('button.active');
      if (activeButton && gliderRef.current) {
        const rect = activeButton.getBoundingClientRect();
        gliderRef.current.style.width = `${rect.width}px`;
        gliderRef.current.style.left = `${rect.left}px`;
      }
    };

    const observer = new MutationObserver(updateGliderPosition);
    if (navRef.current) {
      observer.observe(navRef.current, { childList: true, subtree: true });
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 flex justify-center items-center px-4 py-2 md:px-[10%] md:py-8 z-50 transition-transform duration-1000 ${scrollPosition > 200 ? "scale-75 md:-translate-y-5" : "scale-100 md:translate-y-0"}`}>
      <nav className="relative flex justify-center gap-2 md:gap-8 rounded-full backdrop-blur-2xl" ref={navRef}>
        <div className={`absolute bottom-0 left-0 h-2 transition-all duration-300 ease-out glider`} ref={gliderRef} />
        {navigationLinks().map((link) => (
          <Link
            key={link.id}
            to={link.id}
            smooth={true}
            duration={300}
            offset={-80}
            spy={true}
            activeClass="active"
            className="cursor-pointer"
            onClick={() => handleLinkClick(link.id)}
          >
            <button
              className={`uppercase px-4 py-2 md:px-6 md:py-4 text-xs md:text-base transition-colors duration-300 rounded-full ${activeSection === link.id
                ? theme === 'dark'
                  ? 'bg-white text-black'
                  : 'bg-black text-white'
                : textColorClass
                }`}
            >
              {typeof link.name === 'string' ? link.name : link.name}
            </button>
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;