import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle,
  Send,
  Paperclip,
  X,
  User,
  Bot,
  Shield,
  FileText,
  AlertTriangle,
  CheckCircle,
  Phone,
  Mail,
  Clock,
  Download,
  Upload,
  Eye,
  EyeOff,
  RefreshCw
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  attachments?: File[];
}

interface UserInfo {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  complaintType?: string;
  priority?: 'low' | 'medium' | 'high';
}

export const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hi! I\'m Cyber Mitra AI, your intelligent cybercrime assistance bot. I\'m here to help you with reporting cybercrimes, understanding online safety, and providing guidance 24/7. How can I assist you today?',
      timestamp: new Date(),
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [userInfo, setUserInfo] = useState<UserInfo>({});
  const [showUserInfo, setShowUserInfo] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Predefined responses based on keywords
  const responses = {
    greeting: [
      "Hello! How can I help you with cybersecurity today?",
      "Hi there! I'm here to assist you with any cybercrime-related concerns.",
      "Welcome! What cybersecurity assistance do you need?"
    ],
    complaint: [
      "I can help you file a complaint. Let me gather some information first. What type of cybercrime would you like to report?",
      "To file a complaint, I'll need some details. Could you tell me about the incident you'd like to report?"
    ],
    tracking: [
      "I can help you track your complaint. Please provide your complaint ID and registered mobile number.",
      "To check your complaint status, I'll need your complaint ID. Do you have it with you?"
    ],
    phishing: [
      "Phishing is a serious concern. If you've received suspicious emails or messages, don't click any links. Can you tell me more about what you've received?",
      "I can help you with phishing concerns. Have you received suspicious emails, SMS, or calls asking for personal information?"
    ],
    financial_fraud: [
      "Financial fraud needs immediate attention. Have you lost money or shared your banking details with unknown parties?",
      "For financial fraud cases, time is crucial. Can you tell me what happened with your financial information?"
    ],
    password: [
      "Password security is very important. I recommend using strong, unique passwords for each account and enabling two-factor authentication. What specific password help do you need?"
    ],
    help: [
      "I can assist you with:\n• Filing cybercrime complaints\n• Tracking complaint status\n• Cybersecurity awareness\n• Reporting suspicious activities\n• General cyber safety tips\n\nWhat would you like help with?"
    ]
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
    }
    
    if (message.includes('complaint') || message.includes('report') || message.includes('file')) {
      // Update user info
      setUserInfo(prev => ({ ...prev, complaintType: 'general' }));
      return responses.complaint[Math.floor(Math.random() * responses.complaint.length)];
    }
    
    if (message.includes('track') || message.includes('status') || message.includes('check')) {
      return responses.tracking[Math.floor(Math.random() * responses.tracking.length)];
    }
    
    if (message.includes('phishing') || message.includes('fake email') || message.includes('suspicious link')) {
      setUserInfo(prev => ({ ...prev, complaintType: 'phishing', priority: 'high' }));
      return responses.phishing[Math.floor(Math.random() * responses.phishing.length)];
    }
    
    if (message.includes('fraud') || message.includes('money') || message.includes('banking') || message.includes('upi')) {
      setUserInfo(prev => ({ ...prev, complaintType: 'financial_fraud', priority: 'high' }));
      return responses.financial_fraud[Math.floor(Math.random() * responses.financial_fraud.length)];
    }
    
    if (message.includes('password') || message.includes('security') || message.includes('login')) {
      return responses.password[0];
    }
    
    if (message.includes('help') || message.includes('assist') || message.includes('what can you do')) {
      return responses.help[0];
    }

    // Extract user information
    const emailMatch = message.match(/[\w.-]+@[\w.-]+\.\w+/);
    const phoneMatch = message.match(/\b[6-9]\d{9}\b/);
    
    if (emailMatch) {
      setUserInfo(prev => ({ ...prev, email: emailMatch[0] }));
    }
    
    if (phoneMatch) {
      setUserInfo(prev => ({ ...prev, phone: phoneMatch[0] }));
    }

    // Default responses
    const defaultResponses = [
      "I understand your concern. Could you provide more details about the issue you're facing?",
      "Thank you for sharing that information. How can I best assist you with this cybersecurity matter?",
      "I'm here to help. Can you tell me more about what specific assistance you need?",
      "That's important information. Would you like me to help you file a complaint or provide guidance on this issue?",
      "I can certainly help with that. Let me know if you'd like to proceed with filing a report or need more information."
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() && attachedFiles.length === 0) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
      attachments: attachedFiles.length > 0 ? [...attachedFiles] : undefined,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setAttachedFiles([]);
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateBotResponse(userMessage.content),
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachedFiles(prev => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const quickActions = [
    { text: 'File a Complaint', action: () => setInputValue('I want to file a complaint') },
    { text: 'Track Complaint', action: () => setInputValue('I want to track my complaint status') },
    { text: 'Report Phishing', action: () => setInputValue('I received a suspicious phishing email') },
    { text: 'Financial Fraud', action: () => setInputValue('I think I\'m a victim of financial fraud') },
    { text: 'Password Help', action: () => setInputValue('I need help with password security') },
    { text: 'General Help', action: () => setInputValue('What can you help me with?') },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Chat Interface */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden"
              >
                {/* Chat Header */}
                <div className="bg-slate-900/50 border-b border-slate-700 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">Cyber Mitra AI</h2>
                        <p className="text-sm text-green-400 flex items-center">
                          <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                          Online - Ready to Help
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setMessages([messages[0]])}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                        title="Clear Chat"
                      >
                        <RefreshCw className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="h-96 lg:h-[500px] overflow-y-auto p-6 space-y-4">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-start space-x-3 max-w-lg ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.type === 'user' 
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                              : 'bg-gradient-to-r from-cyan-500 to-blue-600'
                          }`}>
                            {message.type === 'user' ? (
                              <User className="w-4 h-4 text-white" />
                            ) : (
                              <Bot className="w-4 h-4 text-white" />
                            )}
                          </div>
                          
                          <div className={`rounded-lg p-4 ${
                            message.type === 'user' 
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                              : 'bg-slate-700 text-slate-100'
                          }`}>
                            <p className="whitespace-pre-wrap">{message.content}</p>
                            
                            {message.attachments && message.attachments.length > 0 && (
                              <div className="mt-3 space-y-2">
                                {message.attachments.map((file, index) => (
                                  <div key={index} className="flex items-center space-x-2 text-sm opacity-90">
                                    <Paperclip className="w-4 h-4" />
                                    <span>{file.name}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                            
                            <p className={`text-xs mt-2 opacity-70 ${
                              message.type === 'user' ? 'text-right' : 'text-left'
                            }`}>
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-start space-x-3 max-w-lg">
                        <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-slate-700 rounded-lg p-4">
                          <div className="flex space-x-2">
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                <div className="border-t border-slate-700 p-4">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {quickActions.map((action, index) => (
                      <button
                        key={index}
                        onClick={action.action}
                        className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white text-sm rounded-full transition-colors"
                      >
                        {action.text}
                      </button>
                    ))}
                  </div>
                </div>

                {/* File Attachments Preview */}
                {attachedFiles.length > 0 && (
                  <div className="border-t border-slate-700 p-4">
                    <div className="flex flex-wrap gap-2">
                      {attachedFiles.map((file, index) => (
                        <div key={index} className="flex items-center space-x-2 bg-slate-700 rounded-lg px-3 py-2">
                          <Paperclip className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-300">{file.name}</span>
                          <button
                            onClick={() => removeAttachment(index)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Area */}
                <div className="border-t border-slate-700 p-4">
                  <div className="flex items-end space-x-3">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="p-3 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                    >
                      <Paperclip className="w-5 h-5" />
                    </button>
                    
                    <div className="flex-1">
                      <textarea
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message here..."
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 resize-none"
                        rows={1}
                        style={{ minHeight: '48px', maxHeight: '120px' }}
                      />
                    </div>
                    
                    <button
                      onClick={handleSendMessage}
                      disabled={!inputValue.trim() && attachedFiles.length === 0}
                      className="p-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileAttach}
                  className="hidden"
                  accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.txt"
                />
              </motion.div>
            </div>

            {/* Info Panel */}
            <div className="lg:col-span-1 space-y-6">
              {/* User Information */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Session Info</h3>
                  <button
                    onClick={() => setShowUserInfo(!showUserInfo)}
                    className="text-slate-400 hover:text-white"
                  >
                    {showUserInfo ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                
                {showUserInfo && (
                  <div className="space-y-3">
                    {userInfo.email && (
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm text-slate-300">{userInfo.email}</span>
                      </div>
                    )}
                    {userInfo.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm text-slate-300">{userInfo.phone}</span>
                      </div>
                    )}
                    {userInfo.complaintType && (
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm text-slate-300 capitalize">{userInfo.complaintType.replace('_', ' ')}</span>
                      </div>
                    )}
                    {userInfo.priority && (
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className={`w-4 h-4 ${
                          userInfo.priority === 'high' ? 'text-red-400' :
                          userInfo.priority === 'medium' ? 'text-yellow-400' : 'text-green-400'
                        }`} />
                        <span className={`text-sm capitalize ${
                          userInfo.priority === 'high' ? 'text-red-300' :
                          userInfo.priority === 'medium' ? 'text-yellow-300' : 'text-green-300'
                        }`}>
                          {userInfo.priority} Priority
                        </span>
                      </div>
                    )}
                    
                    {Object.keys(userInfo).length === 0 && (
                      <p className="text-sm text-slate-400">No information collected yet</p>
                    )}
                  </div>
                )}
              </motion.div>

              {/* Quick Help */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Quick Help</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-green-400" />
                    <div>
                      <p className="text-sm font-medium text-white">24/7 Support</p>
                      <p className="text-xs text-slate-400">Always available to help</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-sm font-medium text-white">File Complaints</p>
                      <p className="text-xs text-slate-400">Report cybercrimes easily</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-cyan-400" />
                    <div>
                      <p className="text-sm font-medium text-white">Track Status</p>
                      <p className="text-xs text-slate-400">Monitor complaint progress</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Emergency Contact */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-500/20 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Emergency Contact</h3>
                <div className="space-y-3">
                  <a
                    href="tel:1930"
                    className="flex items-center space-x-3 p-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    <Phone className="w-5 h-5 text-white" />
                    <div>
                      <p className="text-sm font-medium text-white">Call 1930</p>
                      <p className="text-xs text-red-100">National Helpline</p>
                    </div>
                  </a>
                  <div className="flex items-center space-x-3 text-sm text-slate-400">
                    <Clock className="w-4 h-4" />
                    <span>Available 24/7 for urgent cases</span>
                  </div>
                </div>
              </motion.div>

              {/* Download Report */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-4">Chat Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center space-x-2 p-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                    <Download className="w-4 h-4" />
                    <span className="text-sm">Download Chat</span>
                  </button>
                  <button className="w-full flex items-center justify-center space-x-2 p-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
                    <Upload className="w-4 h-4" />
                    <span className="text-sm">Share Session</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};