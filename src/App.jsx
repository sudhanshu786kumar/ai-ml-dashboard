import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import RoadmapTimeline from './components/RoadmapTimeline';
import SectionModal from './components/SectionModal';
import StatsDashboard from './components/StatsDashboard';
import { learningPlan } from './data/learningPlan';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedSubsection, setSelectedSubsection] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeView, setActiveView] = useState('roadmap');
  const [selectedPath, setSelectedPath] = useState('Learning Plan for ML and GenAI');
  const [userProgress, setUserProgress] = useState({
    completedSections: new Set(),
    completedSubsections: new Set(),
    viewedResources: new Set(),
    lastActivity: null,
  });

  // Get available learning paths
  const availablePaths = Object.keys(learningPlan);

  // Get the current learning plan data
  const planData = learningPlan[selectedPath];

  // Filter data based on search query and active filter
  const filteredData = useMemo(() => {
    let filtered = { ...planData };

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = Object.fromEntries(
        Object.entries(planData).filter(([sectionName, sectionData]) => {
          // Check section name
          if (sectionName.toLowerCase().includes(query)) return true;
          
          // Check subsections
          if (sectionData.Subsections) {
            return sectionData.Subsections.some(subsection => 
              subsection.Name.toLowerCase().includes(query) ||
              subsection.Description.toLowerCase().includes(query) ||
              subsection.Resources.some(resource => 
                resource.Name.toLowerCase().includes(query)
              )
            );
          }
          
          // Check community resources
          if (sectionData.Resources) {
            return sectionData.Resources.some(resource => 
              resource.Name.toLowerCase().includes(query)
            );
          }
          
          return false;
        })
      );
    }

    // Apply category filter
    if (activeFilter !== 'all') {
      const filterMap = {
        'math': ['Foundations of Mathematics and Statistics'],
        'programming': ['Python Programming', 'Data Handling and Preprocessing', 'Linux Fundamentals', 'Version Control with Git'],
        'community': ['Hands-On Projects and Community Engagement', 'Advanced DevOps Practices'],
      };
      
      if (filterMap[activeFilter]) {
        filtered = Object.fromEntries(
          Object.entries(filtered).filter(([sectionName]) => 
            filterMap[activeFilter].some(name => sectionName.includes(name))
          )
        );
      }
    }

    return filtered;
  }, [planData, searchQuery, activeFilter]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const handlePathChange = (path) => {
    setSelectedPath(path);
    setSearchQuery('');
    setActiveFilter('all');
  };

  const handleSectionClick = (section, subsection) => {
    setSelectedSection(section);
    setSelectedSubsection(subsection);
    setIsModalOpen(true);
    
    // Update user progress
    setUserProgress(prev => ({
      ...prev,
      completedSubsections: new Set([...prev.completedSubsections, `${section}-${subsection.Name}`]),
      lastActivity: new Date().toISOString(),
    }));
  };

  const handleResourceClick = (resourceName) => {
    // Update user progress when resources are clicked
    setUserProgress(prev => ({
      ...prev,
      viewedResources: new Set([...prev.viewedResources, resourceName]),
      lastActivity: new Date().toISOString(),
    }));
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSection(null);
    setSelectedSubsection(null);
  };

  // Calculate dynamic statistics
  const dynamicStats = useMemo(() => {
    const totalSections = Object.keys(planData).length;
    const totalSubsections = Object.values(planData).reduce((acc, section) => {
      return acc + (section.Subsections ? section.Subsections.length : 0);
    }, 0);
    const totalResources = Object.values(planData).reduce((acc, section) => {
      if (section.Subsections) {
        return acc + section.Subsections.reduce((subAcc, sub) => subAcc + sub.Resources.length, 0);
      }
      return acc + (section.Resources ? section.Resources.length : 0);
    }, 0);

    const completedSections = userProgress.completedSections.size;
    const completedSubsections = userProgress.completedSubsections.size;
    const viewedResources = userProgress.viewedResources.size;

    const progressPercentage = totalSubsections > 0 ? (completedSubsections / totalSubsections) * 100 : 0;
    const resourceProgressPercentage = totalResources > 0 ? (viewedResources / totalResources) * 100 : 0;

    return {
      totalSections,
      totalSubsections,
      totalResources,
      completedSections,
      completedSubsections,
      viewedResources,
      progressPercentage,
      resourceProgressPercentage,
      lastActivity: userProgress.lastActivity,
    };
  }, [planData, userProgress]);

  return (
    <ThemeProvider>
      <div className="min-h-screen gradient-bg">
        <Header 
          onSearch={handleSearch} 
          onFilterChange={handleFilterChange}
          onPathChange={handlePathChange}
          selectedPath={selectedPath}
          availablePaths={availablePaths}
        />
        
        {/* View Toggle */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="flex justify-center mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-1 shadow-lg border border-gray-200 dark:border-gray-600">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveView('roadmap')}
                className={`btn-sm ${
                  activeView === 'roadmap'
                    ? 'btn-primary'
                    : 'btn-ghost'
                }`}
              >
                Learning Roadmap
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveView('stats')}
                className={`btn-sm ${
                  activeView === 'stats'
                    ? 'btn-primary'
                    : 'btn-ghost'
                }`}
              >
                Statistics
              </motion.button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {activeView === 'roadmap' ? (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <RoadmapTimeline 
                data={filteredData} 
                onSectionClick={handleSectionClick}
                userProgress={userProgress}
              />
            </motion.div>
          ) : (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StatsDashboard 
                data={planData} 
                dynamicStats={dynamicStats}
                selectedPath={selectedPath}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Section Modal */}
        <SectionModal
          isOpen={isModalOpen}
          onClose={closeModal}
          section={selectedSection}
          subsection={selectedSubsection}
          onResourceClick={handleResourceClick}
        />

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Learning Hub
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Your comprehensive guide to mastering {selectedPath.includes('ML') ? 'Machine Learning and Generative AI' : 'DevOps'}
              </p>
              <div className="flex justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                <span>Built with React & Tailwind CSS</span>
                <span>•</span>
                <span>Powered by Framer Motion</span>
                <span>•</span>
                <span>Data Visualization with Recharts</span>
              </div>
            </div>
          </div>
        </motion.footer>
      </div>
    </ThemeProvider>
  );
}

export default App; 