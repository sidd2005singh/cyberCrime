import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Search,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  Download,
  MessageCircle,
  Phone,
  Mail,
  Calendar,
  User,
  MapPin,
  TrendingUp
} from 'lucide-react';

interface TrackingFormData {
  complaintId: string;
  mobileNumber: string;
}

interface ComplaintStatus {
  id: string;
  status: 'submitted' | 'under_review' | 'investigation' | 'action_taken' | 'closed';
  title: string;
  type: string;
  dateSubmitted: string;
  lastUpdated: string;
  assignedTo: string;
  priority: 'low' | 'medium' | 'high';
  financialLoss: string;
  timeline: {
    date: string;
    status: string;
    description: string;
    officer?: string;
  }[];
  nextSteps?: string;
  estimatedResolution?: string;
}

export const TrackComplaint: React.FC = () => {
  const [complaint, setComplaint] = useState<ComplaintStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { register, handleSubmit, formState: { errors } } = useForm<TrackingFormData>();

  const onSubmit = async (data: TrackingFormData) => {
    setIsLoading(true);
    setError('');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock data - in real implementation, this would come from API
    if (data.complaintId.length >= 8) {
      setComplaint({
        id: data.complaintId,
        status: 'investigation',
        title: 'Online Banking Fraud',
        type: 'Financial Fraud/Cyber Banking Fraud',
        dateSubmitted: '2024-12-10',
        lastUpdated: '2024-12-15',
        assignedTo: 'Cyber Police Station, Mumbai',
        priority: 'high',
        financialLoss: '₹50,000 - ₹1,00,000',
        estimatedResolution: '7-10 business days',
        timeline: [
          {
            date: '2024-12-10',
            status: 'Complaint Submitted',
            description: 'Complaint received and acknowledgment sent to complainant'
          },
          {
            date: '2024-12-11',
            status: 'Initial Review',
            description: 'Complaint reviewed by cyber crime expert team',
            officer: 'Inspector Raj Kumar'
          },
          {
            date: '2024-12-12',
            status: 'Investigation Started',
            description: 'Case assigned to investigating officer. Bank contacted for transaction details',
            officer: 'Sub-Inspector Priya Sharma'
          },
          {
            date: '2024-12-15',
            status: 'Evidence Collection',
            description: 'Digital evidence collected. Suspect identified through transaction trail',
            officer: 'Sub-Inspector Priya Sharma'
          }
        ],
        nextSteps: 'Coordinating with bank for fund recovery. Suspect verification in progress.'
      });
    } else {
      setError('Complaint not found. Please check your complaint ID and mobile number.');
    }
    
    setIsLoading(false);
  };

  const getStatusColor = (status: ComplaintStatus['status']) => {
    switch (status) {
      case 'submitted':
        return 'text-blue-400 bg-blue-900/20 border-blue-500/20';
      case 'under_review':
        return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/20';
      case 'investigation':
        return 'text-purple-400 bg-purple-900/20 border-purple-500/20';
      case 'action_taken':
        return 'text-green-400 bg-green-900/20 border-green-500/20';
      case 'closed':
        return 'text-gray-400 bg-gray-900/20 border-gray-500/20';
      default:
        return 'text-slate-400 bg-slate-900/20 border-slate-500/20';
    }
  };

  const getPriorityColor = (priority: ComplaintStatus['priority']) => {
    switch (priority) {
      case 'high':
        return 'text-red-400 bg-red-900/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-900/20';
      case 'low':
        return 'text-green-400 bg-green-900/20';
      default:
        return 'text-slate-400 bg-slate-900/20';
    }
  };

  const getStatusIcon = (status: ComplaintStatus['status']) => {
    switch (status) {
      case 'submitted':
        return FileText;
      case 'under_review':
        return Eye;
      case 'investigation':
        return Search;
      case 'action_taken':
        return CheckCircle;
      case 'closed':
        return CheckCircle;
      default:
        return Clock;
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
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
              <Search className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Track Your Complaint
          </h1>
          <p className="text-xl text-slate-300">
            Get real-time updates on your complaint status and investigation progress
          </p>
        </motion.div>

        {!complaint ? (
          /* Search Form */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Complaint ID *
                  </label>
                  <input
                    {...register('complaintId', { 
                      required: 'Complaint ID is required',
                      minLength: {
                        value: 8,
                        message: 'Complaint ID must be at least 8 characters'
                      }
                    })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                    placeholder="Enter your complaint ID (e.g., CC12345678)"
                  />
                  {errors.complaintId && (
                    <p className="text-red-400 text-sm mt-1">{errors.complaintId.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Registered Mobile Number *
                  </label>
                  <input
                    {...register('mobileNumber', { 
                      required: 'Mobile number is required',
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: 'Please enter a valid mobile number'
                      }
                    })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                    placeholder="10-digit mobile number"
                  />
                  {errors.mobileNumber && (
                    <p className="text-red-400 text-sm mt-1">{errors.mobileNumber.message}</p>
                  )}
                </div>

                {error && (
                  <div className="p-4 bg-red-900/20 border border-red-500/20 rounded-lg flex items-center space-x-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <p className="text-red-300">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Searching...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      <span>Track Complaint</span>
                    </>
                  )}
                </button>
              </form>

              {/* Quick Access */}
              <div className="mt-8 pt-6 border-t border-slate-700">
                <p className="text-slate-400 text-sm mb-4 text-center">
                  Don't have your complaint ID? 
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="/register-complaint"
                    className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 text-white text-sm text-center rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    File New Complaint
                  </a>
                  <a
                    href="/contact"
                    className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 text-white text-sm text-center rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    Contact Support
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Complaint Details */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            {/* Status Overview */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{complaint.title}</h2>
                  <p className="text-slate-300">{complaint.type}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
                  <div className={`px-4 py-2 rounded-lg border text-sm font-medium ${getStatusColor(complaint.status)}`}>
                    {complaint.status.replace('_', ' ').toUpperCase()}
                  </div>
                  <div className={`px-4 py-2 rounded-lg text-sm font-medium ${getPriorityColor(complaint.priority)}`}>
                    {complaint.priority.toUpperCase()} PRIORITY
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="text-sm text-slate-400">Date Submitted</p>
                    <p className="text-white font-medium">{complaint.dateSubmitted}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="text-sm text-slate-400">Last Updated</p>
                    <p className="text-white font-medium">{complaint.lastUpdated}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="text-sm text-slate-400">Assigned To</p>
                    <p className="text-white font-medium">{complaint.assignedTo}</p>
                  </div>
                </div>
              </div>

              {complaint.estimatedResolution && (
                <div className="mt-6 p-4 bg-cyan-900/20 border border-cyan-500/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <div>
                      <p className="text-cyan-400 font-medium">Estimated Resolution</p>
                      <p className="text-slate-300">{complaint.estimatedResolution}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Timeline */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Investigation Timeline</h3>
              
              <div className="space-y-6">
                {complaint.timeline.map((event, index) => {
                  const isLast = index === complaint.timeline.length - 1;
                  
                  return (
                    <div key={index} className="relative flex items-start space-x-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isLast ? 'bg-cyan-500' : 'bg-slate-600'
                        }`}>
                          <CheckCircle className={`w-5 h-5 ${isLast ? 'text-white' : 'text-slate-300'}`} />
                        </div>
                        {index < complaint.timeline.length - 1 && (
                          <div className="w-0.5 h-16 bg-slate-600 mt-2"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 pb-8">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                          <h4 className={`font-semibold ${isLast ? 'text-cyan-400' : 'text-white'}`}>
                            {event.status}
                          </h4>
                          <span className="text-sm text-slate-400">{event.date}</span>
                        </div>
                        <p className="text-slate-300 text-sm mb-2">{event.description}</p>
                        {event.officer && (
                          <p className="text-xs text-slate-400 flex items-center">
                            <User className="w-3 h-3 mr-1" />
                            Handled by: {event.officer}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {complaint.nextSteps && (
                <div className="mt-6 p-4 bg-purple-900/20 border border-purple-500/20 rounded-lg">
                  <h4 className="font-semibold text-purple-400 mb-2">Next Steps</h4>
                  <p className="text-slate-300 text-sm">{complaint.nextSteps}</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Available Actions</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="flex items-center space-x-3 p-4 bg-slate-700/50 border border-slate-600 rounded-lg hover:bg-slate-600/50 hover:border-cyan-500/50 transition-all duration-300">
                  <Download className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">Download Report</span>
                </button>
                
                <button className="flex items-center space-x-3 p-4 bg-slate-700/50 border border-slate-600 rounded-lg hover:bg-slate-600/50 hover:border-cyan-500/50 transition-all duration-300">
                  <MessageCircle className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">Contact Officer</span>
                </button>
                
                <button className="flex items-center space-x-3 p-4 bg-slate-700/50 border border-slate-600 rounded-lg hover:bg-slate-600/50 hover:border-cyan-500/50 transition-all duration-300">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">Add Information</span>
                </button>
              </div>
            </div>

            {/* Support */}
            <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold text-white mb-4">Need Help?</h3>
              <p className="text-slate-300 mb-6">
                If you have questions about your complaint or need immediate assistance
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:1930"
                  className="flex items-center justify-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 1930</span>
                </a>
                <a
                  href="mailto:helpdesk.cybercrime@gov.in"
                  className="flex items-center justify-center space-x-2 px-6 py-3 bg-slate-700 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-600 hover:border-cyan-500 transition-all duration-300"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Support</span>
                </a>
              </div>
            </div>

            {/* Back to Search */}
            <div className="text-center">
              <button
                onClick={() => setComplaint(null)}
                className="px-6 py-3 bg-slate-700 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-600 transition-all duration-300"
              >
                Track Another Complaint
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};