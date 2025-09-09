import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  AlertTriangle,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  Shield,
  ChevronRight,
  X,
  Eye,
  EyeOff
} from 'lucide-react';

interface ComplaintFormData {
  // Personal Information
  fullName: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  address: string;
  pincode: string;
  
  // Incident Details
  incidentType: string;
  subCategory: string;
  incidentDate: string;
  incidentTime: string;
  description: string;
  financialLoss: string;
  suspectInfo: string;
  
  // Evidence
  hasEvidence: boolean;
  
  // Preferences
  isAnonymous: boolean;
  communicationMode: string;
}

export const RegisterComplaint: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, watch, trigger } = useForm<ComplaintFormData>();

  const totalSteps = 4;
  const watchIsAnonymous = watch('isAnonymous');

  const incidentTypes = [
    { value: 'financial_fraud', label: 'Financial Fraud/Cyber Banking Fraud' },
    { value: 'social_media', label: 'Social Media Related Crime' },
    { value: 'online_harassment', label: 'Online Harassment/Cyberbullying' },
    { value: 'hacking', label: 'Hacking/Defacement' },
    { value: 'phishing', label: 'Phishing/Vishing/SMShing' },
    { value: 'ransomware', label: 'Ransomware/Malware Attack' },
    { value: 'identity_theft', label: 'Identity Theft' },
    { value: 'cryptocurrency', label: 'Cryptocurrency Crime' },
    { value: 'online_job_fraud', label: 'Online Job Fraud' },
    { value: 'other', label: 'Other Cyber Crime' }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const nextStep = async () => {
    const fieldsToValidate = getFieldsForStep(currentStep);
    const isValid = await trigger(fieldsToValidate);
    
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const getFieldsForStep = (step: number): (keyof ComplaintFormData)[] => {
    switch (step) {
      case 1:
        return ['fullName', 'email', 'phone', 'address', 'pincode'];
      case 2:
        return ['incidentType', 'incidentDate', 'description'];
      case 3:
        return ['financialLoss'];
      case 4:
        return [];
      default:
        return [];
    }
  };

  const onSubmit = async (data: ComplaintFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const generatedId = 'CC' + Date.now().toString().slice(-8);
    setComplaintId(generatedId);
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Personal Information</h3>
            
            {/* Anonymous Option */}
            <div className="bg-slate-800/50 border border-slate-600 rounded-lg p-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('isAnonymous')}
                  className="w-4 h-4 text-cyan-600 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500"
                />
                <span className="text-slate-300">File this complaint anonymously</span>
              </label>
              <p className="text-slate-400 text-sm mt-2">
                Anonymous complaints limit tracking capabilities but protect your identity
              </p>
            </div>

            {!watchIsAnonymous && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register('fullName', { required: 'Full name is required' })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="Your full name"
                  />
                  {errors.fullName && (
                    <p className="text-red-400 text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Mobile Number *
                  </label>
                  <input
                    {...register('phone', { 
                      required: 'Mobile number is required',
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: 'Invalid mobile number'
                      }
                    })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="10-digit mobile number"
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Alternate Mobile
                  </label>
                  <input
                    {...register('alternatePhone')}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="Optional alternate number"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Address *
                  </label>
                  <textarea
                    {...register('address', { required: 'Address is required' })}
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none"
                    placeholder="Your complete address"
                  />
                  {errors.address && (
                    <p className="text-red-400 text-sm mt-1">{errors.address.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    PIN Code *
                  </label>
                  <input
                    {...register('pincode', { 
                      required: 'PIN code is required',
                      pattern: {
                        value: /^\d{6}$/,
                        message: 'Invalid PIN code'
                      }
                    })}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                    placeholder="6-digit PIN code"
                  />
                  {errors.pincode && (
                    <p className="text-red-400 text-sm mt-1">{errors.pincode.message}</p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Incident Details</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Type of Cybercrime *
              </label>
              <select
                {...register('incidentType', { required: 'Please select incident type' })}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="">Select incident type</option>
                {incidentTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
              {errors.incidentType && (
                <p className="text-red-400 text-sm mt-1">{errors.incidentType.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Date of Incident *
                </label>
                <input
                  type="date"
                  {...register('incidentDate', { required: 'Incident date is required' })}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
                {errors.incidentDate && (
                  <p className="text-red-400 text-sm mt-1">{errors.incidentDate.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Time of Incident
                </label>
                <input
                  type="time"
                  {...register('incidentTime')}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Detailed Description *
              </label>
              <textarea
                {...register('description', { 
                  required: 'Please provide incident description',
                  minLength: {
                    value: 50,
                    message: 'Description must be at least 50 characters'
                  }
                })}
                rows={6}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none"
                placeholder="Please provide a detailed description of the incident, including what happened, when it occurred, and any relevant details that might help in the investigation..."
              />
              {errors.description && (
                <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Suspect Information (if known)
              </label>
              <textarea
                {...register('suspectInfo')}
                rows={3}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none"
                placeholder="Any information about the suspect(s) - name, phone number, email, social media profiles, etc."
              />
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Financial Impact & Evidence</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Financial Loss Amount (₹) *
              </label>
              <select
                {...register('financialLoss', { required: 'Please specify financial impact' })}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="">Select loss amount</option>
                <option value="no_loss">No Financial Loss</option>
                <option value="under_10k">Under ₹10,000</option>
                <option value="10k_50k">₹10,000 - ₹50,000</option>
                <option value="50k_1l">₹50,000 - ₹1,00,000</option>
                <option value="1l_5l">₹1,00,000 - ₹5,00,000</option>
                <option value="above_5l">Above ₹5,00,000</option>
              </select>
              {errors.financialLoss && (
                <p className="text-red-400 text-sm mt-1">{errors.financialLoss.message}</p>
              )}
            </div>

            <div>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('hasEvidence')}
                  className="w-4 h-4 text-cyan-600 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500"
                />
                <span className="text-slate-300">I have evidence to upload</span>
              </label>
            </div>

            <div className="bg-slate-800/50 border border-slate-600 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Upload Evidence</h4>
              <p className="text-slate-400 text-sm mb-4">
                You can upload screenshots, documents, audio recordings, videos, or any other relevant evidence. 
                Maximum file size: 25MB per file. Supported formats: JPG, PNG, PDF, DOC, DOCX, MP3, MP4, etc.
              </p>
              
              <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-cyan-500 transition-colors">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.mp3,.mp4,.txt,.zip"
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-300 mb-2">Click to upload evidence files</p>
                  <p className="text-slate-400 text-sm">or drag and drop files here</p>
                </label>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  <h5 className="font-medium text-white">Uploaded Files:</h5>
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-slate-700 rounded-lg p-3">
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
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Communication Preferences</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Preferred Communication Mode
              </label>
              <select
                {...register('communicationMode')}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
                <option value="both">Email & SMS</option>
                <option value="none">No updates (Anonymous)</option>
              </select>
            </div>

            <div className="bg-slate-800/50 border border-slate-600 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Important Information</h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Your complaint will be forwarded to the appropriate law enforcement agency
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  You will receive a unique complaint ID for tracking purposes
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Investigation timeline varies based on case complexity
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Providing false information is a punishable offense
                </li>
              </ul>
            </div>
          </motion.div>
        );

      default:
        return null;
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
                Complaint Registered Successfully!
              </h1>
              <p className="text-slate-300 mb-6">
                Your complaint has been registered and forwarded to the appropriate authorities.
              </p>
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-6 mb-6">
                <p className="text-slate-300 text-sm mb-2">Your Complaint ID</p>
                <p className="text-2xl font-bold text-cyan-400">{complaintId}</p>
                <p className="text-slate-400 text-sm mt-2">
                  Please save this ID for future reference
                </p>
              </div>
              <div className="space-y-4">
                <a
                  href={`/track-complaint?id=${complaintId}`}
                  className="block px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Track Your Complaint
                </a>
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
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
              <FileText className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Register Complaint
          </h1>
          <p className="text-xl text-slate-300">
            Report cybercrime incidents securely and get professional assistance
          </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step <= currentStep
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {step}
                </div>
                {step < totalSteps && (
                  <div
                    className={`h-1 w-16 lg:w-24 mx-2 ${
                      step < currentStep ? 'bg-cyan-500' : 'bg-slate-700'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-slate-400 mt-2">
            <span>Personal Info</span>
            <span>Incident Details</span>
            <span>Evidence</span>
            <span>Review</span>
          </div>
        </div>

        {/* Form */}
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-6 py-3 bg-slate-700 border border-slate-600 text-white font-semibold rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                Previous
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span>Submit Complaint</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};