import { motion } from 'framer-motion';
import { BookOpen, Video, Globe, FileText, Target, Users, Clock, TrendingUp, CheckCircle, Eye } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const StatsDashboard = ({ data, dynamicStats, selectedPath }) => {
  // Calculate statistics from the data
  const calculateStats = () => {
    let totalSections = 0;
    let totalSubsections = 0;
    let totalResources = 0;
    const resourceTypes = {
      'Video Courses': 0,
      'Documentation': 0,
      'Community': 0,
      'Tutorials': 0,
    };

    Object.entries(data).forEach(([sectionName, sectionData]) => {
      totalSections++;
      
      if (sectionData.Subsections) {
        totalSubsections += sectionData.Subsections.length;
        sectionData.Subsections.forEach(subsection => {
          totalResources += subsection.Resources.length;
          subsection.Resources.forEach(resource => {
            const name = resource.Name.toLowerCase();
            if (name.includes('youtube') || name.includes('video')) {
              resourceTypes['Video Courses']++;
            } else if (name.includes('documentation') || name.includes('paper')) {
              resourceTypes['Documentation']++;
            } else if (name.includes('reddit') || name.includes('discord') || name.includes('community')) {
              resourceTypes['Community']++;
            } else {
              resourceTypes['Tutorials']++;
            }
          });
        });
      } else if (sectionData.Resources) {
        totalResources += sectionData.Resources.length;
        sectionData.Resources.forEach(resource => {
          resourceTypes['Community']++;
        });
      }
    });

    return { totalSections, totalSubsections, totalResources, resourceTypes };
  };

  const stats = calculateStats();

  // Prepare data for charts
  const resourceTypeData = Object.entries(stats.resourceTypes).map(([name, value]) => ({
    name,
    value,
  }));

  const sectionData = Object.entries(data).map(([name, sectionData]) => ({
    name: name.split(' ').slice(1).join(' ').substring(0, 20) + '...',
    subsections: sectionData.Subsections ? sectionData.Subsections.length : 0,
    resources: sectionData.Subsections 
      ? sectionData.Subsections.reduce((acc, sub) => acc + sub.Resources.length, 0)
      : sectionData.Resources.length,
  }));

  // Progress data for line chart
  const progressData = [
    { name: 'Start', progress: 0 },
    { name: 'Current', progress: dynamicStats.progressPercentage },
    { name: 'Goal', progress: 100 },
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  const statCards = [
    {
      title: 'Total Sections',
      value: dynamicStats.totalSections,
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      description: 'Learning areas covered',
    },
    {
      title: 'Completed Subsections',
      value: `${dynamicStats.completedSubsections}/${dynamicStats.totalSubsections}`,
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      description: 'Progress made',
    },
    {
      title: 'Resources Viewed',
      value: `${dynamicStats.viewedResources}/${dynamicStats.totalResources}`,
      icon: Eye,
      color: 'from-purple-500 to-purple-600',
      description: 'Learning materials explored',
    },
    {
      title: 'Progress',
      value: `${Math.round(dynamicStats.progressPercentage)}%`,
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600',
      description: 'Overall completion',
    },
  ];

  const formatLastActivity = (timestamp) => {
    if (!timestamp) return 'No activity yet';
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg">
          <p className="text-gray-900 dark:text-gray-100 font-medium">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-gray-600 dark:text-gray-400" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Learning Statistics - {selectedPath}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Track your progress and explore the comprehensive learning resources available
        </p>
        {dynamicStats.lastActivity && (
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Last activity: {formatLastActivity(dynamicStats.lastActivity)}
          </p>
        )}
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card card-hover"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-400">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">{card.value}</p>
                  <p className="text-xs text-gray-00 dark:text-gray-900 mt-1">{card.description}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Resource Types Pie Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Resource Types Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={resourceTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {resourceTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Progress Line Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Learning Progress</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#6b7280' }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis 
                  tick={{ fill: '#6b7280' }}
                  axisLine={{ stroke: '#e5e7eb' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="progress" stroke="#3B82F6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Resources per Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card mb-8"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Resources per Section</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end" 
                height={80}
                tick={{ fill: '#6b7280', fontSize: 12 }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis 
                tick={{ fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="resources" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Progress Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 border-primary-100 dark:border-primary-800"
      >
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Learning Insights</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              You've completed {dynamicStats.completedSubsections} out of {dynamicStats.totalSubsections} subsections 
              ({Math.round(dynamicStats.progressPercentage)}% progress). Keep going! 
              {dynamicStats.progressPercentage > 50 && " You're more than halfway there!"}
            </p>
            {dynamicStats.progressPercentage === 100 && (
              <p className="text-green-600 dark:text-green-400 font-medium mt-2">
                🎉 Congratulations! You've completed all subsections!
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StatsDashboard; 