import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: 'General',
      questions: [
        {
          q: 'What is the National Cybercrime Reporting Portal?',
          a: 'The National Cybercrime Reporting Portal is a unified platform for citizens to report cybercrimes, track complaints, and access cybersecurity resources. It facilitates seamless coordination between citizens and law enforcement agencies.'
        },
        {
          q: 'Who can file a complaint on this portal?',
          a: 'Any Indian citizen or entity can file a complaint. You can file either anonymously or after creating an account. For better tracking and follow-up, we recommend creating an account.'
        },
        {
          q: 'Is there any fee for filing a complaint?',
          a: 'No, filing a complaint on the portal is completely free of charge. All services including complaint filing, tracking, and AI assistance are provided at no cost.'
        },
        {
          q: 'What languages are supported?',
          a: 'The portal supports multiple Indian languages including Hindi, English, Bengali, Telugu, Marathi, Tamil, Gujarati, Kannada, Malayalam, Punjabi, and others to ensure accessibility for all citizens.'
        }
      ]
    },
    {
      category: 'Filing Complaints',
      questions: [
        {
          q: 'What types of cybercrimes can I report?',
          a: 'You can report various cybercrimes including online financial fraud, identity theft, cyberbullying, hacking, phishing, online harassment, data breach, cryptocurrency fraud, social media crimes, and any other cyber-related offenses.'
        },
        {
          q: 'What information do I need to file a complaint?',
          a: 'Basic details include: nature of crime, date and time of incident, description of the incident, any evidence (screenshots, emails, URLs), suspect information (if known), and your contact details for follow-up.'
        },
        {
          q: 'Can I file a complaint anonymously?',
          a: 'Yes, you can file complaints anonymously. However, registered complaints allow better tracking, updates, and communication with investigating officers.'
        },
        {
          q: 'How do I attach evidence to my complaint?',
          a: 'You can upload various file types including images, documents, audio, and video files up to 25MB each. Supported formats include JPG, PNG, PDF, DOC, MP3, MP4, and others.'
        }
      ]
    },
    {
      category: 'Tracking & Updates',
      questions: [
        {
          q: 'How can I track my complaint status?',
          a: 'Use the "Track Complaint" feature with your complaint ID and registered mobile number/email. You will receive real-time updates via SMS and email notifications.'
        },
        {
          q: 'What do the different complaint statuses mean?',
          a: 'Submitted: Complaint received and acknowledged. Under Review: Being examined by cyber experts. Investigation: Assigned to law enforcement. Action Taken: Appropriate measures implemented. Closed: Case resolved or concluded.'
        },
        {
          q: 'How long does it take to resolve a complaint?',
          a: 'Resolution time varies based on complexity. Financial frauds are prioritized and typically addressed within 7-15 days. Complex cases may take longer. You will receive regular updates throughout the process.'
        },
        {
          q: 'Can I update my complaint after filing?',
          a: 'Yes, you can provide additional information, evidence, or updates through the portal using your complaint ID. This helps in better investigation and resolution.'
        }
      ]
    },
    {
      category: 'Technical Support',
      questions: [
        {
          q: 'I am having trouble accessing the portal. What should I do?',
          a: 'First, try clearing your browser cache and cookies. Ensure you are using a supported browser (Chrome, Firefox, Safari, Edge). If issues persist, contact our technical helpline at 1930 or email tech-support@cybercrime.gov.in.'
        },
        {
          q: 'What is Cyber Mitra AI and how can it help me?',
          a: 'Cyber Mitra AI is our intelligent assistant that provides 24/7 support. It can help you file complaints, check status, provide guidance on cybersecurity best practices, and answer common questions instantly.'
        },
        {
          q: 'Is my data safe on this portal?',
          a: 'Yes, we use industry-standard encryption, secure servers, and follow strict data protection protocols. Your information is protected and used only for investigation purposes by authorized personnel.'
        },
        {
          q: 'Can I access the portal from my mobile device?',
          a: 'Absolutely! The portal is fully responsive and optimized for mobile devices. You can also download our mobile app from Google Play Store and Apple App Store for easier access.'
        }
      ]
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      faq => 
        faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Find answers to common questions about cybercrime reporting and our services
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* FAQ Categories */}
        <div className="max-w-4xl mx-auto">
          {filteredFaqs.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + categoryIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold text-cyan-400 mb-6 border-b border-slate-700 pb-3">
                {category.category}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, index) => {
                  const globalIndex = categoryIndex * 100 + index;
                  const isOpen = openIndex === globalIndex;
                  
                  return (
                    <div
                      key={index}
                      className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-700/30 transition-colors duration-300"
                      >
                        <span className="text-white font-medium pr-4">{faq.q}</span>
                        <ChevronDown 
                          className={`w-5 h-5 text-cyan-400 transition-transform duration-300 flex-shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-4 border-t border-slate-600">
                              <p className="text-slate-300 leading-relaxed pt-4">
                                {faq.a}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredFaqs.length === 0 && searchTerm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-400 text-lg mb-4">
              No FAQs found matching "{searchTerm}"
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Clear search
            </button>
          </motion.div>
        )}

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Still Need Help?</h3>
          <p className="text-slate-300 mb-6">
            Can't find what you're looking for? Our support team is here to help you 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:1930"
              className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Call 1930 (Toll-free)
            </a>
            <a
              href="/contact"
              className="px-6 py-3 bg-slate-800 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 hover:border-cyan-500 transition-all duration-300"
            >
              Contact Support
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};