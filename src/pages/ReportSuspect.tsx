import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Shield,
  AlertTriangle,
  Search,
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  Camera,
  FileText,
  CheckCircle,
  X,
  Upload,
  Eye,
  EyeOff
} from 'lucide-react';

interface ReportSuspectFormData {
  // Reporter Information (Optional)
  reporterName?: string;
  reporterEmail?: string;
  reporterPhone?: string;
  
  // Suspect Information
  suspectType: 'individual' | 'organization' | 'website' | 'unknown';
  suspectName?: string;
  suspectPhone?: string;
  suspectEmail?: string;
  suspectSocialMedia?: string;
  suspectWebsite?: string;
  suspectAddress?: string;
  
  // Activity Details
  suspiciousActivity: string;
  activityDescription: string;
  activityDate: string;
  evidenceDescription?: string;
  
  // Anonymous Report
  isAnonymous: boolean;
}

interface SuspectCheckFormData {
  searchType: 'phone' | 'email' | 'website';
  searchValue: string;
}

export const ReportSuspect: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'report' | 'check'>('report');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reportId, setReportId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkResult, setCheckResult] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  
  const reportForm = useForm<ReportSuspectFormData>();
  const checkForm = useForm<SuspectCheckFormData>();

  const suspiciousActivities = [
    'Online Financial Fraud/Scam',
    'Phishing/Fake Emails',
    'Social Media Impersonation',
    'Online Job/Investment Fraud',
    'Fake Website/App',
    'Cyberbullying/Harassment',
    'Identity Theft',
    'Ransomware/Malware Distribution',
    'Fake News/Misinformation',
    'Other Suspicious Activity'
  ];

  const handleReportSubmit = async (data: ReportSuspectFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const generatedId = 'SR' + Date.now().toString().slice(-8);
    setReportId(generatedId);
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const handleSuspectCheck = async (data: SuspectCheckFormData) => {
    setIsChecking(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock response
    setCheckResult({
      found: true,
      riskLevel: 'high',
      reports: 12,
      lastReported: '2024-12-10',
      categories: ['Financial Fraud', 'Phishing'],
      details: 'This contact has been reported multiple times for online financial fraud and phishing attempts.'
    });
    
    setIsChecking(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'text-red-400 bg-red-900/20 border-red-500/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-900/20 border-yellow-500/20';
      case 'low':
        return 'text-green-400 bg-green-900/20 border-green-500/20';
      default:
        return 'text-slate-400 bg-slate-900/20 border-slate-500/20';
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-12">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-4">
                Suspect Report Submitted!
              </h1>
              <p className="text-slate-300 mb-6">
                Thank you for reporting suspicious activity. Your report helps protect others from cybercrime.
              </p>
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-6 mb-6">
                <p className="text-slate-300 text-sm mb-2">Report ID</p>
                <p className="text-2xl font-bold text-cyan-400">{reportId}</p>
                <p className="text-slate-400 text-sm mt-2">
                  Keep this ID for future reference
                </p>
              </div>
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setActiveTab('check');
                  }}
                  className="block w-full px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Check Another Suspect
                </button>
                <button
                  onClick={() => window.location.href = '/'}
                  className="block w-full px-6 py-3 bg-slate-700 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-600 transition-all duration-300"
                >
                  Return to Home
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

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
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Report & Check Suspect
          </h1>
          <p className="text-xl text-slate-300">
            Report suspicious activities and check if contacts have been reported before
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex bg-slate-800/50 border border-slate-700 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('report')}
              className={`flex-1 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'report'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Report Suspect
            </button>
            <button
              onClick={() => setActiveTab('check')}
              className={`flex-1 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'check'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Check Suspect
            </button>
          </div>
        </div>

        {activeTab === 'report' ? (
          /* Report Suspect Form */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <form onSubmit={reportForm.handleSubmit(handleReportSubmit)} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 space-y-8">
              {/* Anonymous Option */}
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...reportForm.register('isAnonymous')}
                    className="w-4 h-4 text-purple-600 bg-slate-700 border-slate-600 rounded focus:ring-purple-500"
                  />
                  <span className="text-slate-300 font-medium">Submit this report anonymously</span>
                </label>
                <p className="text-slate-400 text-sm mt-2">
                  Anonymous reports help protect your identity while keeping the community safe
                </p>
              </div>

              {/* Reporter Information */}
              {!reportForm.watch('isAnonymous') && (
                <div>
                  <h3 className="text-xl font-bold text-white mb-6">Your Information (Optional)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Your Name
                      </label>
                      <input
                        {...reportForm.register('reporterName')}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...reportForm.register('reporterEmail')}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Mobile Number
                      </label>
                      <input
                        {...reportForm.register('reporterPhone')}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Suspect Type */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Suspect Information</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Suspect Type *
                  </label>
                  <select
                    {...reportForm.register('suspectType', { required: 'Please select suspect type' })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                  >
                    <option value="">Select suspect type</option>
                    <option value="individual">Individual Person</option>
                    <option value="organization">Organization/Company</option>
                    <option value="website">Website/Online Platform</option>
                    <option value="unknown">Unknown/Anonymous</option>
                  </select>
                  {reportForm.formState.errors.suspectType && (
                    <p className="text-red-400 text-sm mt-1">{reportForm.formState.errors.suspectType.message}</p>
                  )}
                </div>
              </div>

              {/* Suspect Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Name/Organization
                  </label>
                  <input
                    {...reportForm.register('suspectName')}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                    placeholder="Suspect's name or organization"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    {...reportForm.register('suspectPhone')}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                    placeholder="Suspect's phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...reportForm.register('suspectEmail')}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                    placeholder="Suspect's email address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Website/Social Media
                  </label>
                  <input
                    {...reportForm.register('suspectWebsite')}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                    placeholder="Website URL or social media profile"
                  />
                </div>
              </div>

              {/* Activity Details */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6">Suspicious Activity</h3>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Type of Suspicious Activity *
                  </label>
                  <select
                    {...reportForm.register('suspiciousActivity', { required: 'Please select activity type' })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                  >
                    <option value="">Select activity type</option>
                    {suspiciousActivities.map(activity => (
                      <option key={activity} value={activity}>{activity}</option>
                    ))}
                  </select>
                  {reportForm.formState.errors.suspiciousActivity && (
                    <p className="text-red-400 text-sm mt-1">{reportForm.formState.errors.suspiciousActivity.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Date of Activity *
                    </label>
                    <input
                      type="date"
                      {...reportForm.register('activityDate', { required: 'Activity date is required' })}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                    />
                    {reportForm.formState.errors.activityDate && (
                      <p className="text-red-400 text-sm mt-1">{reportForm.formState.errors.activityDate.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Detailed Description *
                  </label>
                  <textarea
                    {...reportForm.register('activityDescription', { 
                      required: 'Please provide activity description',
                      minLength: {
                        value: 50,
                        message: 'Description must be at least 50 characters'
                      }
                    })}
                    rows={6}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 resize-none"
                    placeholder="Provide detailed information about the suspicious activity, how you encountered it, what happened, and why you consider it suspicious..."
                  />
                  {reportForm.formState.errors.activityDescription && (
                    <p className="text-red-400 text-sm mt-1">{reportForm.formState.errors.activityDescription.message}</p>
                  )}
                </div>
              </div>

              {/* Evidence Upload */}
              <div className="bg-slate-700/30 border border-slate-600 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-white mb-4">Upload Evidence (Optional)</h4>
                <p className="text-slate-400 text-sm mb-4">
                  Screenshots, emails, messages, or other evidence that supports your report
                </p>
                
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-purple-500 transition-colors">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.txt"
                    className="hidden"
                    id="evidence-upload"
                  />
                  <label htmlFor="evidence-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-300 mb-2">Click to upload evidence files</p>
                    <p className="text-slate-400 text-sm">Maximum 10MB per file</p>
                  </label>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <h5 className="font-medium text-white">Uploaded Files:</h5>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-slate-600 rounded-lg p-3">
                        <span className="text-slate-300 text-sm">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Submitting Report...</span>
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    <span>Submit Suspect Report</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          /* Check Suspect Form */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Check if a Contact is Suspicious
              </h3>
              <p className="text-slate-300 text-center mb-8">
                Enter phone number, email, or website to check if it has been reported for suspicious activities
              </p>

              <form onSubmit={checkForm.handleSubmit(handleSuspectCheck)} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Search Type
                  </label>
                  <select
                    {...checkForm.register('searchType', { required: 'Please select search type' })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                  >
                    <option value="phone">Phone Number</option>
                    <option value="email">Email Address</option>
                    <option value="website">Website/URL</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    {checkForm.watch('searchType') === 'phone' && 'Phone Number'}
                    {checkForm.watch('searchType') === 'email' && 'Email Address'}
                    {checkForm.watch('searchType') === 'website' && 'Website/URL'}
                  </label>
                  <input
                    {...checkForm.register('searchValue', { required: 'This field is required' })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                    placeholder={
                      checkForm.watch('searchType') === 'phone' ? 'Enter phone number' :
                      checkForm.watch('searchType') === 'email' ? 'Enter email address' :
                      'Enter website URL'
                    }
                  />
                  {checkForm.formState.errors.searchValue && (
                    <p className="text-red-400 text-sm mt-1">{checkForm.formState.errors.searchValue.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isChecking}
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isChecking ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Checking...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      <span>Check Suspect</span>
                    </>
                  )}
                </button>
              </form>

              {/* Check Results */}
              {checkResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-6 bg-slate-700/50 border border-slate-600 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-white">Check Results</h4>
                    <div className={`px-3 py-1 rounded-lg border text-sm font-medium ${getRiskColor(checkResult.riskLevel)}`}>
                      {checkResult.riskLevel.toUpperCase()} RISK
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Reports Count:</span>
                      <span className="text-white font-semibold">{checkResult.reports}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Last Reported:</span>
                      <span className="text-white font-semibold">{checkResult.lastReported}</span>
                    </div>
                    <div>
                      <span className="text-slate-300">Categories:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {checkResult.categories.map((category: string, index: number) => (
                          <span key={index} className="px-2 py-1 bg-red-900/20 border border-red-500/20 text-red-300 text-xs rounded">
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-300">Details:</span>
                      <p className="text-white mt-2 text-sm">{checkResult.details}</p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-500/20 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-semibold text-yellow-400">Warning</h5>
                        <p className="text-yellow-300 text-sm">
                          This contact has been reported for suspicious activities. Exercise caution and do not share personal or financial information.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};