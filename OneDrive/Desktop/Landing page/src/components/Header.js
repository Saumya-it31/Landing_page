import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Elite IELTS</h1>
                <p className="text-xs text-gray-500">Institute</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Home
            </a>
            <a href="#courses" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Courses
            </a>
            <a href="#practice" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Practice Tests
            </a>
            <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
              About Us
            </a>
            <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Contact
            </a>
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex">
            <button className="btn-primary">
              Start Free Trial
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-primary-600 focus:outline-none focus:text-primary-600"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
                Home
              </a>
              <a href="#courses" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
                Courses
              </a>
              <a href="#practice" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
                Practice Tests
              </a>
              <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
                About Us
              </a>
              <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200">
                Contact
              </a>
              <button className="btn-primary w-full mt-4">
                Start Free Trial
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;