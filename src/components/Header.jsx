import { motion } from 'framer-motion';
import { Search, Menu, X, Brain, BookOpen, Target, Users, Sun, Moon, ChevronDown } from 'lucide-react';
import { useState, useContext, useEffect, useRef } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const Header = ({ onSearch, onFilterChange, onPathChange, selectedPath, availablePaths }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPathDropdownOpen, setIsPathDropdownOpen] = useState(false);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsPathDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const filterOptions = [
    { id: 'all', label: 'All Topics', icon: BookOpen },
    { id: 'math', label: 'Mathematics', icon: Target },
    { id: 'programming', label: 'Programming', icon: Brain },
    { id: 'community', label: 'Community', icon: Users },
  ];

  const getPathIcon = (pathName) => {
    if (pathName.includes('ML') || pathName.includes('GenAI')) return Brain;
    if (pathName.includes('DevOps')) return Target;
    return BookOpen;
  };

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                Learning Hub
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Your Journey Starts Here</p>
            </div>
          </motion.div>

          {/* Learning Path Selector */}
          <div className="hidden md:block relative" ref={dropdownRef} style={{ zIndex: 1001 }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPathDropdownOpen(!isPathDropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
            >
              {(() => {
                const Icon = getPathIcon(selectedPath);
                return <Icon className="w-4 h-4 text-primary-600 dark:text-primary-400" />;
              })()}
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{selectedPath}</span>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isPathDropdownOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            {isPathDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute top-full left-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-2xl"
                style={{ zIndex: 1002 }}
              >
                <div className="py-2">
                  <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-700">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Select Learning Path</h3>
                  </div>
                  {availablePaths.map((path) => {
                    const Icon = getPathIcon(path);
                    return (
                      <motion.button
                        key={path}
                        whileHover={{ backgroundColor: isDark ? '#374151' : '#f3f4f6' }}
                        onClick={() => {
                          onPathChange(path);
                          setIsPathDropdownOpen(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        <div className="flex-1">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 block">{path}</span>
                          <span className="text-xs text-gray-500 dark:text-gray-500 block">
                            {path.includes('ML') ? 'Machine Learning & AI' : 'DevOps & Infrastructure'}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search topics, resources, or concepts..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="hidden lg:flex items-center space-x-2">
            {filterOptions.map((option) => {
              const Icon = option.icon;
              return (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onFilterChange(option.id)}
                  className="btn-ghost btn-sm flex items-center space-x-2"
                >
                  <Icon className="w-4 h-4" />
                  <span>{option.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="theme-toggle mr-2"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            ) : (
              <Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-200 dark:border-gray-700 py-4"
          >
            {/* Mobile Learning Path Selector */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Learning Path
              </label>
              <select
                value={selectedPath}
                onChange={(e) => onPathChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              >
                {availablePaths.map((path) => (
                  <option key={path} value={path}>{path}</option>
                ))}
              </select>
            </div>

            {/* Mobile Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search topics, resources, or concepts..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-gray-50 dark:bg-gray-800 focus:bg-white dark:focus:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors"
              />
            </div>

            {/* Mobile Filter Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {filterOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.id}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      onFilterChange(option.id);
                      setIsMenuOpen(false);
                    }}
                    className="btn-ghost btn-sm flex items-center space-x-2"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{option.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header; 