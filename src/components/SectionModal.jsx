import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Video, BookOpen, Globe, FileText, Code, Database, Brain, Sparkles, Rocket, Shield, Users, Target, Terminal, GitBranch, Container, Cloud, Monitor, Lock, Zap } from 'lucide-react';

const SectionModal = ({ isOpen, onClose, section, subsection, onResourceClick }) => {
  if (!isOpen || !section || !subsection) return null;

  const getResourceIcon = (resourceName) => {
    const name = resourceName.toLowerCase();
    if (name.includes('youtube') || name.includes('video')) return Video;
    if (name.includes('documentation') || name.includes('paper') || name.includes('book')) return BookOpen;
    if (name.includes('reddit') || name.includes('discord') || name.includes('community')) return Globe;
    if (name.includes('github') || name.includes('code')) return Code;
    if (name.includes('tutorial') || name.includes('course')) return FileText;
    return ExternalLink;
  };

  const getResourceColor = (resourceName) => {
    const name = resourceName.toLowerCase();
    if (name.includes('youtube') || name.includes('video')) return 'from-red-500 to-red-600';
    if (name.includes('documentation') || name.includes('paper')) return 'from-blue-500 to-blue-600';
    if (name.includes('reddit') || name.includes('discord')) return 'from-orange-500 to-orange-600';
    if (name.includes('github') || name.includes('code')) return 'from-gray-500 to-gray-600';
    if (name.includes('tutorial') || name.includes('course')) return 'from-green-500 to-green-600';
    return 'from-purple-500 to-purple-600';
  };

  const handleResourceClick = (resourceName) => {
    onResourceClick?.(resourceName);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {subsection.Name}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {section}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="w-6 h-6 text-gray-500 dark:text-gray-400" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Description
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {subsection.Description}
                </p>
              </div>

              {/* Resources */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Learning Resources ({subsection.Resources.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {subsection.Resources.map((resource, index) => {
                    const Icon = getResourceIcon(resource.Name);
                    const colorGradient = getResourceColor(resource.Name);
                    
                    return (
                      <motion.a
                        key={resource.Name}
                        href={resource.Link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleResourceClick(resource.Name)}
                        className="group block p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-500 hover:shadow-lg transition-all duration-300"
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${colorGradient} rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                              {resource.Name}
                            </h4>
                            <div className="flex items-center space-x-2 mt-2">
                              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-primary-500 transition-colors" />
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                Open resource
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Tips */}
              <div className="mt-8 p-4 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-xl border border-primary-100 dark:border-primary-800">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  💡 Learning Tip
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start with the first resource and work your way through. Take notes and practice the concepts 
                  before moving to the next resource. Don't hesitate to revisit materials if needed!
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Click on any resource to open it in a new tab
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="btn-primary"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SectionModal; 