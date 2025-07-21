import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMenuOpened, setisMenuOpened] = useState(false);

  const navLinks = [
    { href: './myjobs', label: 'My Jobs' },
    { href: './skills', label: 'Skills' },
    { href: './building-this-site', label: 'Building This Site' },
  ];

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50 header-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="./home">
            <div className="text-xl font-bold text-gray-800">MyResume</div>
          </a>
          <nav className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="md:hidden">
            <button
              className="text-gray-600 hover:text-blue-600 focus:outline-none"
              onClick={() => setisMenuOpened(!isMenuOpened)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    isMenuOpened
                      ? 'M6 18L18 6M6 6l12 12'
                      : 'M4 6h16M4 12h16M4 18h16'
                  }
                />
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpened && (
          <div className="md:hidden mt-2 space-y-2 px-4 pb-4 text-left">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-gray-600 hover:text-blue-600 transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
