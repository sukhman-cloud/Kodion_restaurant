'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import { menuData } from '../data/menuData';
import Logo from './Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [activeMobileCategory, setActiveMobileCategory] = useState<string | null>(null);
  const dropdownTimer = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleMouseEnter = (menuName: string) => {
    if (dropdownTimer.current) {
      clearTimeout(dropdownTimer.current);
    }
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    dropdownTimer.current = setTimeout(() => {
      setActiveDropdown(null);
      setActiveSubmenu(null);
    }, 300);
  };

  const handleNavigation = (href: string, type: string) => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
    setActiveSubmenu(null);
    setActiveMobileCategory(null);

    if (type === 'route') {
      router.push(href);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white dark:bg-gray-900 shadow-md border-b border-gray-200 dark:border-gray-800'
          : 'bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800'
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8 relative">
        <div className="flex items-center justify-between h-20">
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {menuData.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.type === 'dropdown' && handleMouseEnter(item.name)}
                onMouseLeave={handleMouseLeave}
              >
                {item.type === 'dropdown' ? (
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={activeDropdown === item.name}
                    className="relative text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium group flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded px-1"
                  >
                    {item.name}
                    <FaChevronDown
                      aria-hidden="true"
                      className={`text-xs transition-transform duration-200 ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`}
                    />
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 group-hover:w-full transition-all duration-200" />
                  </button>
                ) : (
                  <Link
                    href={item.href || '/'}
                    className="relative text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded px-1"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 group-hover:w-full transition-all duration-200" />
                  </Link>
                )}

                {/* Simple Dropdown (for menus without megaMenu) */}
                {!item.megaMenu && (
                  <AnimatePresence>
                    {item.type === 'dropdown' && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-2 z-50 min-w-[250px]"
                        style={{ top: '100%' }}
                      >
                        <div className="bg-white dark:bg-gray-900 shadow-2xl rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden py-2">
                          {item.submenu?.map((subItem) => {
                            const Icon = subItem.icon;
                            return (
                              <Link key={subItem.name} href={subItem.href} onClick={() => setActiveDropdown(null)}>
                                <div className="px-5 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary-500 transition-colors cursor-pointer flex items-center gap-2 group">
                                  {Icon && (
                                    <Icon className="text-primary-500 group-hover:text-primary-600 dark:group-hover:text-primary-400 flex-shrink-0 text-sm" />
                                  )}
                                  <span>{subItem.name}</span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
            <ThemeToggle />

            <Link
              href="/contact"
              aria-label="Contact us"
              className="relative px-6 py-2.5 rounded-lg font-semibold text-white overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 group-hover:scale-110 transition-transform duration-300" />
              <span className="relative z-10">Contact Us</span>
            </Link>
          </div>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="lg:hidden flex items-center space-x-4">
            <ThemeToggle />
            <button
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 dark:text-gray-200 p-[10px] text-[30px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
            >
              {isMenuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdowns - rendered at nav level for full-width */}
        <div className="hidden lg:block">
          {menuData.map((item) =>
            item.megaMenu ? (
              <AnimatePresence key={`mega-${item.name}`}>
                {activeDropdown === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-12 z-50 pt-2"
                    onMouseEnter={() => {
                      if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
                    }}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white dark:bg-gray-900 shadow-2xl rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden w-[calc(100vw-15rem)]">
                      <div className="p-5">
                        <div className="grid grid-cols-4 gap-3">
                          {item.megaMenu.categories.map((category) => (
                            <div key={category.title}>
                              <h4 className="text-xs font-bold tracking-wider text-primary-500 uppercase mb-3">
                                {category.title}
                              </h4>
                              <ul className="space-y-2">
                                {category.items.map((catItem) => {
                                  const Icon = catItem.icon;
                                  return (
                                    <li key={catItem.name}>
                                      <Link
                                        href={catItem.href}
                                        onClick={() => setActiveDropdown(null)}
                                        className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400 hover:translate-x-0.5 transition-all duration-200 group"
                                      >
                                        {Icon && (
                                          <Icon className="text-primary-500 group-hover:text-primary-600 dark:group-hover:text-primary-400 flex-shrink-0 text-sm" />
                                        )}
                                        <span>{catItem.name}</span>
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                              {/* {category.viewAllHref && (
                                <Link
                                  href={category.viewAllHref}
                                  onClick={() => setActiveDropdown(null)}
                                  className="text-xs text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 mt-3 inline-block transition-colors font-medium"
                                >
                                  View all &rarr;
                                </Link>
                              )} */}
                            </div>
                          ))}
                        </div>
                      </div>
                      {(item.megaMenu.footerLinks || item.megaMenu.ctaLink) && (
                        <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-3 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
                          <div className="flex gap-6">
                            {item.megaMenu.footerLinks?.map((link) => (
                              <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setActiveDropdown(null)}
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors"
                              >
                                {link.name}
                              </Link>
                            ))}
                          </div>
                          {item.megaMenu.ctaLink && (
                            <Link
                              href={item.megaMenu.ctaLink.href}
                              onClick={() => setActiveDropdown(null)}
                              className="text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-500 transition-colors"
                            >
                              {item.megaMenu.ctaLink.name} &rarr;
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            ) : null
          )}
        </div>

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 top-20 bg-black/30 z-40"
              onClick={() => setIsMenuOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              id="mobile-nav"
              className="lg:hidden overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg mt-2 max-h-[calc(100vh-5.5rem)] overflow-y-auto shadow-xl relative z-50"
            >
              <div className="py-4 space-y-2 px-4">
                {menuData.map((item) => (
                  <div key={item.name}>
                    {item.type === 'dropdown' ? (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSubmenu(
                              activeSubmenu === item.name ? null : item.name
                            )
                          }
                          className="flex items-center justify-between w-full text-left text-gray-700 dark:text-gray-200 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20"
                        >
                          {item.name}
                          <FaChevronDown
                            className={`text-xs transition-transform duration-300 ${
                              activeSubmenu === item.name ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeSubmenu === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-2 mt-2 space-y-1"
                            >
                              {/* Use megaMenu categories for items that have them (e.g. Services) */}
                              {item.megaMenu ? (
                                <>
                                  {item.megaMenu.categories.map((category) => (
                                    <div key={category.title}>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setActiveMobileCategory(
                                            activeMobileCategory === category.title ? null : category.title
                                          )
                                        }
                                        className="flex items-center justify-between w-full text-left py-2 px-3 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                                      >
                                        <span className="text-xs font-bold tracking-wider text-primary-500 uppercase">
                                          {category.title}
                                        </span>
                                        <FaChevronDown
                                          className={`text-xs text-primary-500 transition-transform duration-300 ${
                                            activeMobileCategory === category.title ? 'rotate-180' : ''
                                          }`}
                                        />
                                      </button>
                                      <AnimatePresence>
                                        {activeMobileCategory === category.title && (
                                          <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="ml-3 space-y-1 border-l-2 border-primary-500/30 pl-3 pb-2"
                                          >
                                            {category.items.map((catItem) => {
                                              const Icon = catItem.icon;
                                              return (
                                                <Link key={catItem.name} href={catItem.href}>
                                                  <div
                                                    onClick={() => setIsMenuOpen(false)}
                                                    className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors cursor-pointer"
                                                  >
                                                    {Icon && (
                                                      <Icon className="text-primary-500 flex-shrink-0 text-sm" />
                                                    )}
                                                    <span className="text-sm text-gray-700 dark:text-gray-300">
                                                      {catItem.name}
                                                    </span>
                                                  </div>
                                                </Link>
                                              );
                                            })}
                                            {/* {category.viewAllHref && (
                                              <Link href={category.viewAllHref}>
                                                <div
                                                  onClick={() => setIsMenuOpen(false)}
                                                  className="text-xs text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 mt-1 px-2 transition-colors font-medium cursor-pointer"
                                                >
                                                  View all &rarr;
                                                </div>
                                              </Link>
                                            )} */}
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </div>
                                  ))}
                                  {/* Footer links */}
                                  {item.megaMenu.footerLinks && (
                                    <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2 flex flex-wrap gap-4 px-3">
                                      {item.megaMenu.footerLinks.map((link) => (
                                        <Link key={link.name} href={link.href}>
                                          <span
                                            onClick={() => setIsMenuOpen(false)}
                                            className="text-xs text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors cursor-pointer"
                                          >
                                            {link.name}
                                          </span>
                                        </Link>
                                      ))}
                                      {item.megaMenu.ctaLink && (
                                        <Link href={item.megaMenu.ctaLink.href}>
                                          <span
                                            onClick={() => setIsMenuOpen(false)}
                                            className="text-xs font-semibold text-gray-900 dark:text-white hover:text-primary-500 transition-colors cursor-pointer"
                                          >
                                            {item.megaMenu.ctaLink.name} &rarr;
                                          </span>
                                        </Link>
                                      )}
                                    </div>
                                  )}
                                </>
                              ) : (
                                /* Standard submenu for non-megaMenu dropdowns */
                                <div className="border-l-2 border-primary-500/30 pl-3 ml-1 space-y-1">
                                  {item.submenu?.map((subItem) => {
                                    const Icon = subItem.icon;
                                    return (
                                      <Link key={subItem.name} href={subItem.href}>
                                        <div
                                          onClick={() => setIsMenuOpen(false)}
                                          className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300 cursor-pointer"
                                        >
                                          {Icon && (
                                            <Icon className="text-primary-500 flex-shrink-0 text-base" />
                                          )}
                                          <div className="flex-1">
                                            <div className="font-medium text-gray-900 dark:text-white text-sm">
                                              {subItem.name}
                                            </div>
                                            {subItem.description && (
                                              <div className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                                                {subItem.description}
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </Link>
                                    );
                                  })}
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link href={item.href || '/'}>
                        <button
                          type="button"
                          onClick={() => setIsMenuOpen(false)}
                          className="block w-full text-left text-gray-700 dark:text-gray-200 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 font-medium py-2 px-3 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20"
                        >
                          {item.name}
                        </button>
                      </Link>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => handleNavigation('/contact', 'route')}
                  className="w-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white px-6 py-3 rounded-lg hover:scale-105 transition-transform duration-300 font-semibold mt-4"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
