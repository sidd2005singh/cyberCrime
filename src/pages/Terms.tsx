import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Scale, AlertTriangle, CheckCircle, XCircle, Users } from 'lucide-react';

export const Terms: React.FC = () => {
  const sections = [
    {
      icon: CheckCircle,
      title: 'Permitted Use',
      content: [
        'Filing genuine cybercrime complaints and reports',
        'Tracking the status of your submitted complaints',
        'Accessing educational resources and cybersecurity information',
        'Using AI assistance (Cyber Mitra) for guidance and support',
        'Participating in cyber volunteer programs',
        'Reporting suspicious online activities in good faith'
      ]
    },
    {
      icon: XCircle,
      title: 'Prohibited Activities',
      content: [
        'Filing false, misleading, or malicious complaints',
        'Attempting to hack, disrupt, or compromise portal security',
        'Sharing login credentials or creating multiple accounts',
        'Using the platform for spam, harassment, or illegal activities',
        'Attempting to access unauthorized areas or data',
        'Misusing the emergency contact systems for non-urgent matters'
      ]
    },
    {
      icon: Users,
      title: 'User Responsibilities',
      content: [
        'Provide accurate and truthful information in all submissions',
        'Keep your account credentials secure and confidential',
        'Report any security vulnerabilities or suspicious activities',
        'Respect the privacy and rights of other users',
        'Use the platform in accordance with Indian laws and regulations',
        'Cooperate with law enforcement investigations when required'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Disclaimers & Limitations',
      content: [
        'The portal is provided "as is" without warranties of any kind',
        'We do not guarantee specific outcomes for reported complaints',
        'Service availability may be subject to maintenance and updates',
        'We are not liable for decisions made by law enforcement agencies',
        'Third-party links and services are not under our control',
        'Limitation of liability as permitted by applicable laws'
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
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
              <Scale className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Please read these terms carefully before using the National Cybercrime Reporting Portal
          </p>
        </motion.div>

        {/* Effective Date */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 mb-12 max-w-4xl mx-auto"
        >
          <p className="text-slate-300 text-center">
            <span className="font-semibold">Effective Date:</span> January 1, 2024 | 
            <span className="font-semibold"> Last Modified:</span> December 15, 2024
          </p>
        </motion.div>

        {/* Agreement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Agreement to Terms</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              By accessing and using the National Cybercrime Reporting Portal ("Portal"), you agree to be bound by these Terms of Service ("Terms"). This Portal is operated by the Government of India, Ministry of Home Affairs, in cooperation with law enforcement agencies across the country.
            </p>
            <p className="text-slate-300 leading-relaxed">
              These Terms constitute a legally binding agreement between you and the Government of India. If you do not agree to these Terms, please do not use this Portal. Your continued use of the Portal constitutes acceptance of any modifications to these Terms.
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
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-4">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{section.title}</h3>
              </div>
              <ul className="space-y-3">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-slate-300 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Legal Framework */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-500/20 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <FileText className="w-6 h-6 text-blue-400 mr-2" />
              Legal Framework & Compliance
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-cyan-400 mb-3">Applicable Laws:</h4>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Information Technology Act, 2000 (as amended)</li>
                  <li>• Indian Penal Code, 1860</li>
                  <li>• Criminal Procedure Code, 1973</li>
                  <li>• Personal Data Protection Act</li>
                  <li>• Right to Information Act, 2005</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-400 mb-3">Jurisdiction:</h4>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li>• Courts of New Delhi, India</li>
                  <li>• Indian laws govern these Terms</li>
                  <li>• International cooperation as per treaties</li>
                  <li>• Alternative dispute resolution available</li>
                  <li>• Consumer protection rights preserved</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Service Availability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Service Availability</h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• 24/7 complaint filing system</li>
              <li>• Scheduled maintenance windows</li>
              <li>• Emergency contact always available</li>
              <li>• Mobile and web platform access</li>
              <li>• Backup systems for reliability</li>
              <li>• Service status notifications</li>
            </ul>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Data & Privacy</h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• Secure data encryption and storage</li>
              <li>• Privacy policy compliance</li>
              <li>• Data sharing with law enforcement only</li>
              <li>• User consent for data processing</li>
              <li>• Right to data access and correction</li>
              <li>• International data transfer protections</li>
            </ul>
          </div>
        </motion.div>

        {/* Termination & Modifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Modifications & Termination</h3>
            <div className="space-y-4 text-slate-300">
              <p className="leading-relaxed">
                <span className="font-semibold text-cyan-400">Terms Updates:</span> We may modify these Terms at any time. Significant changes will be communicated via email or portal notifications. Continued use after changes constitutes acceptance.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-cyan-400">Account Termination:</span> We reserve the right to suspend or terminate accounts for violations of these Terms, illegal activities, or threat to portal security.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-cyan-400">Service Discontinuation:</span> While we strive for continuous service, we may temporarily or permanently discontinue features with reasonable notice.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Questions About Terms?</h3>
            <p className="text-slate-300 mb-6">
              If you have questions about these Terms of Service or need clarification on any provisions, 
              please contact our legal team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:legal@cybercrime.gov.in"
                className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Email: legal@cybercrime.gov.in
              </a>
              <a
                href="/contact"
                className="px-6 py-3 bg-slate-700 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-600 hover:border-cyan-500 transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
            <p className="text-slate-400 text-sm mt-4">
              For urgent legal matters, contact the helpline at 1930 or reach out to your nearest cyber police station.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};