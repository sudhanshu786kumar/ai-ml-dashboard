import { motion } from 'framer-motion';
import { ChevronRight, BookOpen, Code, Database, Brain, Sparkles, Rocket, Shield, Users, Target, Terminal, GitBranch, Container, Cloud, Monitor, Lock, Globe, Zap } from 'lucide-react';
import { useState } from 'react';

const RoadmapTimeline = ({ data, onSectionClick, userProgress }) => {
  const [expandedSection, setExpandedSection] = useState(null);

  const getSectionIcon = (sectionName) => {
    const iconMap = {
      // ML & GenAI Icons
      'Foundations of Mathematics and Statistics': Target,
      'Python Programming': Code,
      'Data Handling and Preprocessing': Database,
      'Machine Learning Algorithms': Brain,
      'Deep Learning': Sparkles,
      'Generative AI Techniques': Rocket,
      'Model Deployment': Rocket,
      'Ethics and Best Practices': Shield,
      'Hands-On Projects and Community Engagement': Users,
      
      // DevOps Icons
      'Linux Fundamentals': Terminal,
      'Version Control with Git': GitBranch,
      'Containerization': Container,
      'Infrastructure as Code': Cloud,
      'CI/CD Pipelines': Zap,
      'Cloud Platforms': Globe,
      'Monitoring and Logging': Monitor,
      'Security and Compliance': Lock,
      'Advanced DevOps Practices': Rocket,
    };

    return iconMap[sectionName] || BookOpen;
  };

  const getSectionColor = (index) => {
    const colors = [
      'from-blue-500 to-blue-600',
      'from-green-500 to-green-600',
      'from-purple-500 to-purple-600',
      'from-orange-500 to-orange-600',
      'from-pink-500 to-pink-600',
      'from-indigo-500 to-indigo-600',
      'from-teal-500 to-teal-600',
      'from-red-500 to-red-600',
      'from-yellow-500 to-yellow-600',
    ];
    return colors[index % colors.length];
  };

  const toggleSection = (sectionName) => {
    setExpandedSection(expandedSection === sectionName ? null : sectionName);
  };

  const isSubsectionCompleted = (sectionName, subsectionName) => {
    return userProgress?.completedSubsections?.has(`${sectionName}-${subsectionName}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Your Learning Roadmap
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Follow this structured path to master your chosen field. 
          Each section builds upon the previous one, creating a solid foundation for your journey.
        </p>
      </motion.div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-primary-400 to-accent-200"></div>

        <div className="space-y-8">
          {Object.entries(data).map(([sectionName, sectionData], index) => {
            const Icon = getSectionIcon(sectionName);
            const colorGradient = getSectionColor(index);
            const isExpanded = expandedSection === sectionName;

            return (
              <motion.div
                key={sectionName}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute left-6 top-6 w-4 h-4 bg-white dark:bg-gray-800 border-4 border-primary-500 rounded-full shadow-lg"></div>

                {/* Section Card */}
                <motion.div
                  className="ml-16 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden"
                  whileHover={{ scale: 1.02, shadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Header */}
                  <motion.div
                    className="p-6 cursor-pointer"
                    onClick={() => toggleSection(sectionName)}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${colorGradient} rounded-lg flex items-center justify-center shadow-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            {sectionName}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {sectionData.Subsections ? 
                              `${sectionData.Subsections.length} subsections` : 
                              'Community resources and projects'
                            }
                          </p>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronRight className="w-6 h-6 text-gray-400 dark:text-gray-500" />
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Expandable Content */}
                  <motion.div
                    initial={false}
                    animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-gray-100 dark:border-gray-700">
                      {sectionData.Subsections ? (
                        <div className="space-y-4 mt-4">
                          {sectionData.Subsections.map((subsection, subIndex) => {
                            const isCompleted = isSubsectionCompleted(sectionName, subsection.Name);
                            return (
                              <motion.div
                                key={subsection.Name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: subIndex * 0.1 }}
                                className={`rounded-lg p-4 transition-colors cursor-pointer ${
                                  isCompleted 
                                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                                }`}
                                onClick={() => onSectionClick(sectionName, subsection)}
                              >
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-2">
                                      <h4 className="font-medium text-gray-900 dark:text-gray-100">
                                        {subsection.Name}
                                      </h4>
                                      {isCompleted && (
                                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                          </svg>
                                        </div>
                                      )}
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                      {subsection.Description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                                        {subsection.Resources.length} resources
                                      </span>
                                      <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="mt-4">
                          <p className="text-gray-600 dark:text-gray-400 mb-4">
                            {sectionData.Description}
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {sectionData.Resources.map((resource, resIndex) => (
                              <motion.a
                                key={resource.Name}
                                href={resource.Link}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: resIndex * 0.1 }}
                                className="flex items-center space-x-3 p-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-primary-300 dark:hover:border-primary-500 hover:shadow-md transition-all"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                  {resource.Name}
                                </span>
                              </motion.a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RoadmapTimeline; 