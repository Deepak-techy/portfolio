import { useEffect, useState } from 'react';

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > lastScrollY) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const menuSections = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div
      className={`fixed top-0 left-0 w-screen max-w-full z-20 transition-transform duration-300 ease-in-out bg-gradient-to-r from-indigo-500 to-purple-600 shadow-md rounded-b-lg overflow-x-hidden ${
        showNavbar ? 'translate-y-0' : '-translate-y-full'
      }`}
      style={{ overflowX: 'hidden' }}
    >
      <nav className="flex justify-between items-center h-10 md:h-14 px-3 md:px-6 mx-auto max-w-7xl w-full">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-20 md:h-7 lg:h-20 w-auto object-contain"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-4 lg:space-x-6 text-white font-semibold text-sm md:text-base lg:text-lg">
          {menuSections.map(({ href, label }) => (
            <li key={label}>
              <a
                href={href}
                className="hover:text-teal-400 transition duration-300 py-1 px-1"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-1.5 rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-teal-400"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden max-w-7xl mx-auto px-4 pb-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-b-lg shadow-md">
          <ul className="flex flex-col space-y-2 text-white font-semibold text-base">
            {menuSections.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={handleLinkClick}
                  className="block hover:text-teal-400 transition duration-300 py-2"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
