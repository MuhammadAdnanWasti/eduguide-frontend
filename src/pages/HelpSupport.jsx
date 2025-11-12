import React, { useState } from 'react'
import { Search, MessageCircle, Book, Video, Mail, Phone, Clock, ChevronDown, ChevronUp, HelpCircle, Zap, Users, Shield } from 'lucide-react'

const HelpSupport = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [openFAQ, setOpenFAQ] = useState(null)

  const faqs = [
    {
      question: 'How do I get started with EduGuide.ai?',
      answer: 'Simply create an account by clicking the "Sign Up" button. Choose whether you\'re a student or teacher, fill in your details, and you\'re ready to start! Students can browse courses and start learning, while teachers can create and manage courses.'
    },
    {
      question: 'How does the AI Tutor work?',
      answer: 'Our AI Tutor uses advanced natural language processing to understand your questions and provide instant, accurate answers. Simply type your question in the chat interface, and the AI will respond with explanations, examples, and additional resources to help you understand the topic better.'
    },
    {
      question: 'Can I access courses offline?',
      answer: 'Currently, EduGuide.ai requires an internet connection to access courses and the AI Tutor. However, you can download study materials and notes for offline review. We\'re working on an offline mode feature for future updates.'
    },
    {
      question: 'How do I submit assignments?',
      answer: 'Navigate to the Assignments page from your dashboard, select the assignment you want to submit, and click the "Submit" button. You can upload files, write text responses, or complete interactive quizzes depending on the assignment type.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. All payments are processed securely through our encrypted payment gateway.'
    },
    {
      question: 'Can I switch from Student to Teacher account?',
      answer: 'Yes! Contact our support team at support@eduguide.ai with your request. We\'ll verify your credentials and upgrade your account. Note that you\'ll need to provide proof of teaching qualifications.'
    },
    {
      question: 'How do I track my learning progress?',
      answer: 'Go to the Progress page in your dashboard to see detailed analytics of your learning journey, including completed courses, quiz scores, time spent learning, and personalized recommendations for improvement.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Absolutely! We use industry-standard encryption and security measures to protect your data. We never share your personal information with third parties without your consent. Read our Privacy Policy for more details.'
    }
  ]

  const quickLinks = [
    {
      icon: <Book className="w-8 h-8" />,
      title: 'Documentation',
      description: 'Detailed guides and tutorials',
      link: '#'
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: 'Video Tutorials',
      description: 'Watch step-by-step guides',
      link: '#'
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: 'Community Forum',
      description: 'Connect with other learners',
      link: '#'
    },
    {
      icon: <HelpCircle className="w-8 h-8" />,
      title: 'Report an Issue',
      description: 'Let us know about problems',
      link: '#'
    }
  ]

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Support',
      value: 'support@eduguide.ai',
      description: 'Response within 24 hours'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone Support',
      value: '+1 (555) 123-4567',
      description: 'Mon-Fri, 9AM-6PM EST'
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'Live Chat',
      value: 'Chat with us',
      description: 'Available 24/7'
    }
  ]

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant AI Help',
      description: 'Get answers from our AI tutor anytime'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community Support',
      description: 'Learn from fellow students and teachers'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Secure Platform',
      description: 'Your data is protected and encrypted'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: '24/7 Availability',
      description: 'Access help whenever you need it'
    }
  ]

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #00246B 0%, #CADCFC 100%)' }}>
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                width: Math.random() * 100 + 50 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                backgroundColor: '#ffffff',
                animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              How Can We Help You?
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Search our knowledge base or browse categories to find answers to your questions
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
                <input
                  type="text"
                  placeholder="Search for help..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-4 py-4 rounded-xl text-lg border-2 border-white/20 bg-white/95 backdrop-blur focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickLinks.map((link, index) => (
            <a
              key={index}
              href={link.link}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-[#CADCFC]"
            >
              <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4 bg-[#CADCFC]">
                <div className="text-[#00246B]">{link.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-[#00246B] mb-2">{link.title}</h3>
              <p className="text-gray-600">{link.description}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-[#00246B] text-center mb-12">
          Why Choose Our Support
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-[#CADCFC]">
                <div className="text-[#00246B]">{feature.icon}</div>
              </div>
              <h3 className="text-lg font-semibold text-[#00246B] mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#00246B] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Find quick answers to common questions
          </p>
        </div>

        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border-2 border-[#CADCFC] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-[#00246B] text-left">
                    {faq.question}
                  </span>
                  {openFAQ === index ? (
                    <ChevronUp className="w-6 h-6 text-[#00246B] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-[#00246B] flex-shrink-0" />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-4 text-gray-600 bg-[#CADCFC]/10">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No results found. Try a different search term.</p>
            </div>
          )}
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#00246B] mb-4">
              Still Need Help?
            </h2>
            <p className="text-gray-600 text-lg">
              Our support team is here for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 text-center border-2 border-[#CADCFC] hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-[#CADCFC]">
                  <div className="text-[#00246B]">{method.icon}</div>
                </div>
                <h3 className="text-xl font-semibold text-[#00246B] mb-2">{method.title}</h3>
                <p className="text-lg font-medium text-gray-700 mb-2">{method.value}</p>
                <p className="text-sm text-gray-500">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16" style={{ background: 'linear-gradient(135deg, #CADCFC 0%, #00246B 100%)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Submit a support ticket and our team will get back to you within 24 hours
          </p>
          <button className="px-8 py-4 rounded-lg bg-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all text-[#00246B]">
            Submit a Ticket
          </button>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
      `}</style>
    </div>
  )
}

export default HelpSupport
