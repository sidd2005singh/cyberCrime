import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { 
  Users,
  Heart,
  Shield,
  BookOpen,
  Award,
  Globe,
  MessageCircle,
  CheckCircle,
  Star,
  Target,
  TrendingUp,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap
} from 'lucide-react';

interface VolunteerFormData {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  education: string;
  occupation: string;
  experience: string;
  skills: string[];
  motivation: string;
  availability: string;
  preferredRole: string;
  languagePreference: string[];
}

export const CyberVolunteers: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'about' | 'apply'>('about');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm<VolunteerFormData>();

  const stats = [
    { number: '12,456', label: 'Active Volunteers', icon: Users },
    { number: '2.5M+', label: 'People Helped', icon: Heart },
    { number: '89%', label: 'Success Rate', icon: TrendingUp },
    { number: '24/7', label: 'Support Available', icon: Clock },
  ];

  const benefits = [
    {
      icon: Award,
      title: 'Recognition & Certificates',
      description: 'Receive official certificates and recognition for your contributions to cybersecurity awareness.',
    },
    {
      icon: BookOpen,
      title: 'Skill Development',
      description: 'Enhance your cybersecurity knowledge through specialized training and workshops.',
    },
    {
      icon: Globe,
      title: 'Make a Difference',
      description: 'Contribute to national cybersecurity and help protect fellow citizens from cyber threats.',
    },
    {
      icon: Users,
      title: 'Community Network',
      description: 'Connect with like-minded individuals passionate about cybersecurity and social service.',
    },
  ];

  const roles = [
    {
      title: 'Cyber Awareness Educator',
      description: 'Conduct awareness sessions in schools, colleges, and communities about cybersecurity best practices.',
      requirements: ['Good communication skills', 'Basic cybersecurity knowledge', '10+ hours/month availability'],
    },
    {
      title: 'Online Support Volunteer',
      description: 'Help citizens with basic cybercrime queries and guide them through the complaint process.',
      requirements: ['Patient and empathetic', 'Computer literacy', 'Flexible timing availability'],
    },
    {
      title: 'Technical Analyst',
      description: 'Assist in technical analysis of cybercrime cases and support law enforcement agencies.',
      requirements: ['Technical background', 'Cybersecurity expertise', 'Background verification required'],
    },
    {
      title: 'Community Outreach',
      description: 'Organize and participate in cybersecurity awareness campaigns and events.',
      requirements: ['Event management experience', 'Local community connections', 'Weekend availability'],
    },
  ];

  const onSubmit = async (data: VolunteerFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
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
                Application Submitted Successfully!
              </h1>
              <p className="text-slate-300 mb-6">
                Thank you for your interest in joining the Cyber Volunteers program. 
                We will review your application and contact you within 7-10 business days.
              </p>
              <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-white mb-2">What's Next?</h3>
                <ul className="text-slate-300 text-sm space-y-1 text-left">
                  <li>• Application review (3-5 days)</li>
                  <li>• Background verification (if applicable)</li>
                  <li>• Interview/assessment call</li>
                  <li>• Orientation and training program</li>
                  <li>• Welcome to the volunteer community!</li>
                </ul>
              </div>
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setActiveTab('about');
                  }}
                  className="block w-full px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Learn More About Program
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
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Cyber Volunteers Program
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Join our community of dedicated volunteers working to make India's digital space safer for everyone
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center hover:bg-slate-700/50 transition-all duration-300 group">
              <stat.icon className="w-8 h-8 text-green-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-2xl lg:text-3xl font-bold text-white mb-1">{stat.number}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex bg-slate-800/50 border border-slate-700 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('about')}
              className={`flex-1 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'about'
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              About Program
            </button>
            <button
              onClick={() => setActiveTab('apply')}
              className={`flex-1 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'apply'
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Apply Now
            </button>
          </div>
        </div>

        {activeTab === 'about' ? (
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Mission */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
                <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                  To create a network of skilled volunteers who can assist in cybercrime prevention, 
                  public awareness, and victim support across India.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 text-center group hover:bg-slate-700/50 hover:border-green-500/50 transition-all duration-300">
                  <Shield className="w-12 h-12 text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-white mb-4">Protect</h3>
                  <p className="text-slate-300">
                    Help protect citizens from cyber threats through education and awareness campaigns.
                  </p>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 text-center group hover:bg-slate-700/50 hover:border-green-500/50 transition-all duration-300">
                  <BookOpen className="w-12 h-12 text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-white mb-4">Educate</h3>
                  <p className="text-slate-300">
                    Conduct training sessions and workshops to improve cybersecurity awareness.
                  </p>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 text-center group hover:bg-slate-700/50 hover:border-green-500/50 transition-all duration-300">
                  <Heart className="w-12 h-12 text-green-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-white mb-4">Support</h3>
                  <p className="text-slate-300">
                    Provide support and guidance to cybercrime victims during their recovery process.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Benefits */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-white text-center mb-12">Volunteer Benefits</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-700/50 hover:border-green-500/50 transition-all duration-300 group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <benefit.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-green-400 transition-colors">
                          {benefit.title}
                        </h3>
                        <p className="text-slate-300 leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Volunteer Roles */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-white text-center mb-12">Volunteer Opportunities</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {roles.map((role, index) => (
                  <motion.div
                    key={role.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-700/50 hover:border-green-500/50 transition-all duration-300"
                  >
                    <h3 className="text-xl font-semibold text-white mb-4">{role.title}</h3>
                    <p className="text-slate-300 mb-6">{role.description}</p>
                    
                    <div>
                      <h4 className="font-medium text-green-400 mb-3">Requirements:</h4>
                      <ul className="space-y-2">
                        {role.requirements.map((req, reqIndex) => (
                          <li key={reqIndex} className="flex items-start">
                            <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-slate-300 text-sm">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Testimonials */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-white text-center mb-12">Volunteer Stories</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    name: 'Priya Sharma',
                    role: 'Cyber Awareness Educator',
                    message: 'Being a cyber volunteer has been incredibly rewarding. I\'ve helped educate over 500 students about online safety.',
                    rating: 5,
                  },
                  {
                    name: 'Rajesh Kumar',
                    role: 'Technical Analyst',
                    message: 'The program gave me the opportunity to use my technical skills for social good and make a real impact.',
                    rating: 5,
                  },
                  {
                    name: 'Anita Patel',
                    role: 'Online Support Volunteer',
                    message: 'Helping cybercrime victims navigate the complaint process gives me a sense of purpose every day.',
                    rating: 5,
                  },
                ].map((testimonial, index) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8"
                  >
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-300 mb-4 italic">"{testimonial.message}"</p>
                    <div>
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p className="text-sm text-green-400">{testimonial.role}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-center bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/20 rounded-xl p-12"
            >
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Make a Difference?</h2>
              <p className="text-xl text-slate-300 mb-8">
                Join thousands of volunteers working to create a safer digital India
              </p>
              <button
                onClick={() => setActiveTab('apply')}
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/25"
              >
                Apply to Become a Volunteer
              </button>
            </motion.div>
          </div>
        ) : (
          /* Application Form */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">
                Volunteer Application Form
              </h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-6">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        {...register('fullName', { required: 'Full name is required' })}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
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
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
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
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                        placeholder="10-digit mobile number"
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Age Group *
                      </label>
                      <select
                        {...register('age', { required: 'Age group is required' })}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                      >
                        <option value="">Select age group</option>
                        <option value="18-25">18-25 years</option>
                        <option value="26-35">26-35 years</option>
                        <option value="36-45">36-45 years</option>
                        <option value="46-55">46-55 years</option>
                        <option value="55+">55+ years</option>
                      </select>
                      {errors.age && (
                        <p className="text-red-400 text-sm mt-1">{errors.age.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Professional Background */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-6">Professional Background</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Highest Education *
                      </label>
                      <select
                        {...register('education', { required: 'Education is required' })}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                      >
                        <option value="">Select education level</option>
                        <option value="high_school">High School</option>
                        <option value="diploma">Diploma</option>
                        <option value="bachelor">Bachelor's Degree</option>
                        <option value="master">Master's Degree</option>
                        <option value="phd">PhD</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.education && (
                        <p className="text-red-400 text-sm mt-1">{errors.education.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Current Occupation *
                      </label>
                      <input
                        {...register('occupation', { required: 'Occupation is required' })}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                        placeholder="Your current job/occupation"
                      />
                      {errors.occupation && (
                        <p className="text-red-400 text-sm mt-1">{errors.occupation.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Relevant Experience
                    </label>
                    <textarea
                      {...register('experience')}
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 resize-none"
                      placeholder="Describe any relevant experience in cybersecurity, technology, education, or social work..."
                    />
                  </div>
                </div>

                {/* Volunteer Preferences */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-6">Volunteer Preferences</h3>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Preferred Role *
                    </label>
                    <select
                      {...register('preferredRole', { required: 'Please select preferred role' })}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                    >
                      <option value="">Select preferred role</option>
                      <option value="awareness_educator">Cyber Awareness Educator</option>
                      <option value="online_support">Online Support Volunteer</option>
                      <option value="technical_analyst">Technical Analyst</option>
                      <option value="community_outreach">Community Outreach</option>
                      <option value="any">Open to Any Role</option>
                    </select>
                    {errors.preferredRole && (
                      <p className="text-red-400 text-sm mt-1">{errors.preferredRole.message}</p>
                    )}
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Time Availability *
                    </label>
                    <select
                      {...register('availability', { required: 'Please specify availability' })}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-green-500 focus:ring-2 focus:ring-green-500/20"
                    >
                      <option value="">Select availability</option>
                      <option value="5_hours">5-10 hours per month</option>
                      <option value="10_hours">10-20 hours per month</option>
                      <option value="20_hours">20+ hours per month</option>
                      <option value="flexible">Flexible schedule</option>
                    </select>
                    {errors.availability && (
                      <p className="text-red-400 text-sm mt-1">{errors.availability.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Motivation *
                    </label>
                    <textarea
                      {...register('motivation', { 
                        required: 'Please share your motivation',
                        minLength: {
                          value: 100,
                          message: 'Please provide at least 100 characters'
                        }
                      })}
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 resize-none"
                      placeholder="Why do you want to become a cyber volunteer? What motivates you to contribute to cybersecurity awareness and prevention?"
                    />
                    {errors.motivation && (
                      <p className="text-red-400 text-sm mt-1">{errors.motivation.message}</p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Submitting Application...</span>
                    </>
                  ) : (
                    <>
                      <Users className="w-5 h-5" />
                      <span>Submit Volunteer Application</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};