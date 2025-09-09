import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen,
  Play,
  Download,
  Shield,
  Lock,
  Globe,
  Smartphone,
  CreditCard,
  Users,
  AlertTriangle,
  CheckCircle,
  FileText,
  Video,
  Headphones,
  Search,
  Filter,
  Clock,
  Eye,
  Star,
  ChevronRight
} from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'audio' | 'pdf' | 'interactive';
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  views: number;
  rating: number;
  image?: string;
  tags: string[];
}

export const LearningCorner: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpen },
    { id: 'basics', name: 'Cyber Safety Basics', icon: Shield },
    { id: 'passwords', name: 'Password Security', icon: Lock },
    { id: 'social_media', name: 'Social Media Safety', icon: Users },
    { id: 'online_banking', name: 'Online Banking', icon: CreditCard },
    { id: 'mobile_security', name: 'Mobile Security', icon: Smartphone },
    { id: 'phishing', name: 'Phishing Awareness', icon: AlertTriangle },
    { id: 'privacy', name: 'Digital Privacy', icon: Eye },
  ];

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Complete Guide to Password Security',
      description: 'Learn how to create strong passwords, use password managers, and implement two-factor authentication for maximum security.',
      type: 'article',
      category: 'passwords',
      difficulty: 'beginner',
      duration: '15 min read',
      views: 12456,
      rating: 4.8,
      tags: ['passwords', 'security', '2fa', 'best-practices'],
    },
    {
      id: '2',
      title: 'Recognizing and Avoiding Phishing Attacks',
      description: 'Interactive guide to identify phishing emails, fake websites, and social engineering tactics used by cybercriminals.',
      type: 'interactive',
      category: 'phishing',
      difficulty: 'beginner',
      duration: '20 min',
      views: 8934,
      rating: 4.9,
      tags: ['phishing', 'emails', 'social-engineering'],
    },
    {
      id: '3',
      title: 'Mobile Security Best Practices',
      description: 'Comprehensive video tutorial on securing your smartphone, protecting personal data, and safe app usage.',
      type: 'video',
      category: 'mobile_security',
      difficulty: 'intermediate',
      duration: '25 min',
      views: 15678,
      rating: 4.7,
      tags: ['mobile', 'apps', 'privacy', 'android', 'ios'],
    },
    {
      id: '4',
      title: 'Safe Online Banking Practices',
      description: 'Essential tips for secure online banking, recognizing fake banking websites, and protecting your financial information.',
      type: 'pdf',
      category: 'online_banking',
      difficulty: 'intermediate',
      duration: '30 min read',
      views: 9876,
      rating: 4.6,
      tags: ['banking', 'financial', 'security', 'fraud'],
    },
    {
      id: '5',
      title: 'Social Media Privacy Settings Guide',
      description: 'Step-by-step audio guide to configure privacy settings on popular social media platforms and protect personal information.',
      type: 'audio',
      category: 'social_media',
      difficulty: 'beginner',
      duration: '18 min',
      views: 7234,
      rating: 4.5,
      tags: ['social-media', 'privacy', 'facebook', 'instagram', 'twitter'],
    },
    {
      id: '6',
      title: 'Cybersecurity Fundamentals for Beginners',
      description: 'Complete beginner\'s guide to understanding cyber threats, basic protection measures, and building security awareness.',
      type: 'video',
      category: 'basics',
      difficulty: 'beginner',
      duration: '45 min',
      views: 23456,
      rating: 4.9,
      tags: ['fundamentals', 'beginners', 'threats', 'awareness'],
    },
    {
      id: '7',
      title: 'Digital Privacy in the Modern World',
      description: 'Advanced concepts of digital privacy, data protection laws, and techniques to maintain anonymity online.',
      type: 'article',
      category: 'privacy',
      difficulty: 'advanced',
      duration: '35 min read',
      views: 5432,
      rating: 4.8,
      tags: ['privacy', 'data-protection', 'anonymity', 'GDPR'],
    },
    {
      id: '8',
      title: 'Real-world Phishing Examples',
      description: 'Interactive case studies of actual phishing attacks, how they work, and how victims can protect themselves.',
      type: 'interactive',
      category: 'phishing',
      difficulty: 'intermediate',
      duration: '30 min',
      views: 11234,
      rating: 4.7,
      tags: ['phishing', 'case-studies', 'examples', 'prevention'],
    },
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesType && matchesSearch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return FileText;
      case 'video': return Video;
      case 'audio': return Headphones;
      case 'pdf': return Download;
      case 'interactive': return Play;
      default: return BookOpen;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400 bg-green-900/20';
      case 'intermediate': return 'text-yellow-400 bg-yellow-900/20';
      case 'advanced': return 'text-red-400 bg-red-900/20';
      default: return 'text-slate-400 bg-slate-900/20';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'text-blue-400 bg-blue-900/20';
      case 'video': return 'text-red-400 bg-red-900/20';
      case 'audio': return 'text-purple-400 bg-purple-900/20';
      case 'pdf': return 'text-orange-400 bg-orange-900/20';
      case 'interactive': return 'text-cyan-400 bg-cyan-900/20';
      default: return 'text-slate-400 bg-slate-900/20';
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Learning Corner
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Enhance your cybersecurity knowledge with our comprehensive collection of educational resources
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-6xl mx-auto mb-12"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search resources..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                >
                  <option value="all">All Types</option>
                  <option value="article">Articles</option>
                  <option value="video">Videos</option>
                  <option value="audio">Audio</option>
                  <option value="pdf">PDFs</option>
                  <option value="interactive">Interactive</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-6xl mx-auto mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-800/50 border border-slate-700 text-slate-300 hover:bg-slate-700/50 hover:border-blue-500/50'
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span className="text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Featured Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-6xl mx-auto mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Featured Resources</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredResources.slice(0, 2).map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:bg-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer"
              >
                <div className="h-48 bg-gradient-to-br from-blue-900/50 to-purple-900/50 flex items-center justify-center">
                  {React.createElement(getTypeIcon(resource.type), {
                    className: "w-16 h-16 text-blue-400 group-hover:scale-110 transition-transform"
                  })}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(resource.type)}`}>
                      {resource.type.toUpperCase()}
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(resource.difficulty)}`}>
                      {resource.difficulty.toUpperCase()}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                    {resource.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {resource.duration}
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {resource.views.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                      {resource.rating}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* All Resources Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              All Resources ({filteredResources.length})
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.05 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:bg-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer"
              >
                <div className="h-32 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                  {React.createElement(getTypeIcon(resource.type), {
                    className: "w-10 h-10 text-blue-400 group-hover:scale-110 transition-transform"
                  })}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(resource.type)}`}>
                      {resource.type}
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(resource.difficulty)}`}>
                      {resource.difficulty}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                    {resource.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {resource.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {resource.duration}
                    </div>
                    <div className="flex items-center">
                      <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                      {resource.rating}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {resource.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors group-hover:bg-blue-500">
                    <span>Access Resource</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Resources Found</h3>
              <p className="text-slate-400">
                Try adjusting your search terms or filters to find relevant resources.
              </p>
            </div>
          )}
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="max-w-6xl mx-auto mt-16"
        >
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Daily Cybersecurity Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Lock,
                  tip: 'Use unique passwords for each account and enable two-factor authentication'
                },
                {
                  icon: Shield,
                  tip: 'Keep your software and operating systems updated with latest security patches'
                },
                {
                  icon: Globe,
                  tip: 'Be cautious when clicking links or downloading files from unknown sources'
                },
                {
                  icon: Eye,
                  tip: 'Review privacy settings on social media and limit personal information sharing'
                }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-slate-300 text-sm">{item.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};