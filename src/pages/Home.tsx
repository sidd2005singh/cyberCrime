import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, 
  AlertTriangle, 
  Users, 
  BookOpen, 
  MessageCircle,
  FileText,
  Search,
  TrendingUp,
  ChevronRight,
  Phone,
  Mail
} from 'lucide-react';

export const Home: React.FC = () => {
  const stats = [
    { label: 'Complaints Registered', value: '2,45,678', icon: FileText },
    { label: 'Cases Resolved', value: '1,89,234', icon: Shield },
    { label: 'Active Volunteers', value: '12,456', icon: Users },
    { label: 'Success Rate', value: '77.2%', icon: TrendingUp },
  ];

  const quickActions = [
    {
      title: 'Register Complaint',
      description: 'Report cybercrime incidents securely',
      icon: AlertTriangle,
      path: '/register-complaint',
      color: 'from-red-500 to-orange-500',
    },
    {
      title: 'Track Complaint',
      description: 'Check your complaint status',
      icon: Search,
      path: '/track-complaint',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Report Suspect',
      description: 'Report suspicious activities',
      icon: Shield,
      path: '/report-suspect',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Cyber Mitra AI',
      description: 'Get instant assistance',
      icon: MessageCircle,
      path: '/chatbot',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Secure India's
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  {' '}Digital Future
                </span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Report cybercrimes, track complaints, and stay protected with India's 
                comprehensive cybercrime reporting portal powered by advanced AI assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register-complaint"
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
                >
                  Register Complaint
                </Link>
                <Link
                  to="/chatbot"
                  className="px-8 py-4 bg-slate-800 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105"
                >
                  Get AI Assistance
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center hover:bg-slate-700/50 transition-all duration-300 group"
              >
                <stat.icon className="w-8 h-8 text-cyan-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Quick Actions
            </h2>
            <p className="text-xl text-slate-300">
              Get started with our most popular services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link
                  to={action.path}
                  className="block bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:bg-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${action.color} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4">
                    {action.description}
                  </p>
                  <div className="flex items-center text-cyan-400 group-hover:text-cyan-300">
                    <span className="text-sm font-medium">Learn More</span>
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-gradient-to-r from-red-900/20 to-orange-900/20 border-y border-red-500/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Emergency? Need Immediate Help?
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Contact our 24/7 cybercrime helpline for urgent assistance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="tel:1930"
                className="flex items-center space-x-3 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                <span>Call 1930 (Toll-free)</span>
              </a>
              <a
                href="mailto:helpdesk.cybercrime@gov.in"
                className="flex items-center space-x-3 px-6 py-3 bg-slate-800 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 hover:border-cyan-500 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                <span>Email Support</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <h2 className="text-3xl font-bold text-white mb-6">
                Stay Informed & Protected
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link
                  to="/learning-corner"
                  className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:bg-slate-700/50 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <BookOpen className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    Learning Corner
                  </h3>
                  <p className="text-slate-400">
                    Access cybersecurity awareness materials and best practices
                  </p>
                </Link>
                
                <Link
                  to="/cyber-volunteers"
                  className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:bg-slate-700/50 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <Users className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    Cyber Volunteers
                  </h3>
                  <p className="text-slate-400">
                    Join our community of cybersecurity advocates and help others
                  </p>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                Recent Updates
              </h3>
              <div className="space-y-4">
                <div className="border-b border-slate-700 pb-4">
                  <p className="text-sm text-cyan-400 mb-1">Dec 15, 2024</p>
                  <p className="text-white">New AI-powered complaint categorization system launched</p>
                </div>
                <div className="border-b border-slate-700 pb-4">
                  <p className="text-sm text-cyan-400 mb-1">Dec 10, 2024</p>
                  <p className="text-white">Enhanced multi-language support added</p>
                </div>
                <div>
                  <p className="text-sm text-cyan-400 mb-1">Dec 5, 2024</p>
                  <p className="text-white">Mobile app security features upgraded</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};