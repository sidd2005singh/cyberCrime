import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Award, Target, Eye, Heart } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'Implementing the highest standards of data protection and privacy for all users.',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Empowering citizens and volunteers to actively participate in cybersecurity.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering world-class solutions and continuous improvement.',
    },
  ];

  const achievements = [
    { number: '2.5M+', label: 'Complaints Processed' },
    { number: '77%', label: 'Success Rate' },
    { number: '24/7', label: 'Support Available' },
    { number: '500+', label: 'Law Enforcement Partners' },
  ];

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
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            About CyberCrime Portal
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            India's premier cybercrime reporting and prevention platform, dedicated to creating a safer digital environment for all citizens.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8"
          >
            <div className="flex items-center mb-6">
              <Target className="w-8 h-8 text-cyan-400 mr-3" />
              <h2 className="text-2xl font-bold text-white">Our Mission</h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              To provide a comprehensive, accessible, and secure platform for reporting cybercrimes, 
              empowering law enforcement agencies with advanced tools and fostering cybersecurity 
              awareness among citizens to build a resilient digital India.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8"
          >
            <div className="flex items-center mb-6">
              <Eye className="w-8 h-8 text-cyan-400 mr-3" />
              <h2 className="text-2xl font-bold text-white">Our Vision</h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              To create a cyber-secure nation where every citizen can safely participate in the 
              digital economy, with robust mechanisms for preventing, detecting, and responding 
              to cyber threats while maintaining the highest standards of privacy and digital rights.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Key Features */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Anonymous and authenticated complaint filing',
              '24/7 AI-powered assistance (Cyber Mitra)',
              'Real-time complaint tracking system',
              'Multi-language support for accessibility',
              'Advanced data analytics for law enforcement',
              'Cybersecurity awareness resources',
              'Volunteer community programs',
              'Mobile-responsive design',
              'Secure data encryption and storage',
            ].map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                className="flex items-center space-x-3 bg-slate-800/30 border border-slate-700 rounded-lg p-4 hover:bg-slate-700/30 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></div>
                <span className="text-slate-300">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Achievements */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-8">Our Impact</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={achievement.label}>
                <div className="text-3xl lg:text-4xl font-bold text-cyan-400 mb-2">
                  {achievement.number}
                </div>
                <div className="text-slate-300 text-sm lg:text-base">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Commitment */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-20 text-center"
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Our Commitment to You</h2>
            <p className="text-lg text-slate-300 leading-relaxed">
              We are committed to maintaining the highest standards of service, security, and transparency. 
              Every complaint is treated with utmost seriousness, and we work tirelessly with law enforcement 
              agencies to ensure swift action. Your trust drives our mission to make India's digital space safer for everyone.
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
};