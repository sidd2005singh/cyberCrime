import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileText, Users, Globe } from 'lucide-react';

export const Privacy: React.FC = () => {
  const sections = [
    {
      icon: FileText,
      title: 'Information We Collect',
      content: [
        'Personal information such as name, email address, phone number, and address when you register or file a complaint',
        'Technical information including IP address, browser type, device information, and usage patterns',
        'Complaint details, evidence files, and supporting documents you provide',
        'Communication records with our support team and law enforcement agencies',
        'Location data when relevant to cybercrime incidents (with your consent)'
      ]
    },
    {
      icon: Lock,
      title: 'How We Use Your Information',
      content: [
        'Process and investigate cybercrime complaints in coordination with law enforcement',
        'Provide updates on complaint status and investigation progress',
        'Improve our services and develop better cybercrime prevention measures',
        'Generate anonymized statistics and reports for policy development',
        'Ensure platform security and prevent fraud or abuse',
        'Comply with legal requirements and court orders'
      ]
    },
    {
      icon: Shield,
      title: 'Data Protection & Security',
      content: [
        'End-to-end encryption for all sensitive data transmission and storage',
        'Secure servers with multi-layer protection and regular security audits',
        'Access controls ensuring only authorized personnel can view your data',
        'Regular backup systems to prevent data loss',
        'Compliance with Indian data protection laws and international standards',
        'Automatic session timeouts and secure authentication mechanisms'
      ]
    },
    {
      icon: Users,
      title: 'Data Sharing & Disclosure',
      content: [
        'Information is shared with relevant law enforcement agencies for investigation purposes',
        'Data may be disclosed to comply with legal requirements, court orders, or government requests',
        'Anonymous, aggregated statistics may be shared for research and policy development',
        'We do not sell, rent, or trade your personal information to third parties',
        'Service providers with strict confidentiality agreements may access data for technical support',
        'International cooperation in transnational cybercrime cases as permitted by law'
      ]
    }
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
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
              <Eye className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Your privacy and data security are our top priorities. Learn how we collect, use, and protect your information.
          </p>
        </motion.div>

        {/* Last Updated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 mb-12 max-w-4xl mx-auto"
        >
          <p className="text-slate-300 text-center">
            <span className="font-semibold">Last Updated:</span> December 15, 2024 | 
            <span className="font-semibold"> Effective Date:</span> January 1, 2024
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Introduction</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              The National Cybercrime Reporting Portal is committed to protecting your privacy and maintaining the security of your personal information. This Privacy Policy explains how we collect, use, store, and protect your data when you use our services.
            </p>
            <p className="text-slate-300 leading-relaxed">
              By using our portal, you acknowledge that you have read, understood, and agree to the practices described in this Privacy Policy. We adhere to the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and other applicable Indian privacy laws.
            </p>
          </div>
        </motion.div>

        {/* Main Sections */}
        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-700/50 hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{section.title}</h3>
              </div>
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-slate-300 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Additional Policies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Globe className="w-5 h-5 text-cyan-400 mr-2" />
              Cookies & Tracking
            </h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• Essential cookies for platform functionality</li>
              <li>• Analytics cookies to improve user experience</li>
              <li>• Security cookies to prevent fraud</li>
              <li>• No third-party advertising cookies</li>
              <li>• You can manage cookie preferences in settings</li>
            </ul>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <FileText className="w-5 h-5 text-cyan-400 mr-2" />
              Your Rights
            </h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• Access your personal data</li>
              <li>• Request data correction or updates</li>
              <li>• Withdraw consent where applicable</li>
              <li>• Request complaint status updates</li>
              <li>• File grievances about data handling</li>
            </ul>
          </div>
        </motion.div>

        {/* Data Retention */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Data Retention Policy</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-300">
              <div>
                <h4 className="font-semibold text-cyan-400 mb-2">Active Complaints:</h4>
                <p className="text-sm">Data retained until case closure plus 7 years for legal requirements</p>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-400 mb-2">Resolved Cases:</h4>
                <p className="text-sm">Archived for 10 years as per law enforcement guidelines</p>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-400 mb-2">Account Data:</h4>
                <p className="text-sm">Retained until account deletion or 5 years of inactivity</p>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-400 mb-2">Anonymous Reports:</h4>
                <p className="text-sm">No personal data retained beyond investigation needs</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact & Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Questions About Privacy?</h3>
            <p className="text-slate-300 mb-6">
              If you have any questions about this Privacy Policy or how we handle your data, 
              please contact our Data Protection Officer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:privacy@cybercrime.gov.in"
                className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Email: privacy@cybercrime.gov.in
              </a>
              <a
                href="/contact"
                className="px-6 py-3 bg-slate-700 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-600 hover:border-cyan-500 transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
            <p className="text-slate-400 text-sm mt-4">
              We may update this Privacy Policy periodically. Users will be notified of significant changes via email or portal notifications.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};