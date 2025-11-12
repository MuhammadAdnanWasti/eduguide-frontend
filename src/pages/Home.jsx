import { useState, useEffect } from 'react';
import { BookOpen, Brain, TrendingUp, Users, Sparkles, ArrowRight, Menu, X, Check } from 'lucide-react';

// Navbar Component


// Hero Component
const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const words = ['Learn', 'Grow', 'Excel', 'Achieve'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-16 min-h-screen flex items-center relative overflow-hidden" style={{background: 'linear-gradient(135deg, #CADCFC 0%, #ffffff 100%)'}}>
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20 animate-float"
            style={{
              width: Math.random() * 100 + 50 + 'px',
              height: Math.random() * 100 + 50 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              backgroundColor: '#00246B',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: Math.random() * 10 + 10 + 's'
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-semibold" style={{color: '#00246B'}}>AI-Powered Learning Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight" style={{color: '#00246B'}}>
              Your Journey to{' '}
              <span className="inline-block transition-all duration-500 bg-gradient-to-r from-[#00246B] to-[#CADCFC] bg-clip-text text-transparent">
                {words[currentWord]}
              </span>
            </h1>
            
            <p className="text-xl text-gray-600">
              Personalized AI tutoring, adaptive learning paths, and real-time progress tracking. Transform your education with EduGuide.ai.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-lg text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center space-x-2" style={{backgroundColor: '#00246B'}}>
                <span>Start Learning Free</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 rounded-lg font-semibold border-2 hover:bg-gray-50 transition-all" style={{borderColor: '#00246B', color: '#00246B'}}>
                Be a instructor
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div>
                <div className="text-3xl font-bold" style={{color: '#00246B'}}>10K+</div>
                <div className="text-gray-600">Active Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold" style={{color: '#00246B'}}>500+</div>
                <div className="text-gray-600">Expert Teachers</div>
              </div>
              <div>
                <div className="text-3xl font-bold" style={{color: '#00246B'}}>95%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>

       
        </div>
      </div>
    </div>
  );
};

// Features Component
const Features = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI Tutor Chatbot',
      description: 'Get instant answers to your questions with our NLP-powered chatbot available 24/7.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Personalized Learning Path',
      description: 'Adaptive learning recommendations tailored to your pace and learning style.'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Rich Course Library',
      description: 'Access thousands of courses, quizzes, and study materials across all subjects.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Expert Teachers',
      description: 'Learn from qualified educators who create and curate quality content.'
    }
  ];

  return (
    <div id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: '#00246B'}}>
            Why Choose EduGuide.ai?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the future of education with AI-powered tools designed for your success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border-2 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer animate-slide-up"
              style={{borderColor: '#CADCFC', animationDelay: `${index * 0.1}s`}}
            >
              <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4" style={{backgroundColor: '#CADCFC', color: '#00246B'}}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2" style={{color: '#00246B'}}>{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// How It Works Component
const HowItWorks = () => {
  const steps = [
    { number: '01', title: 'Create Your Profile', description: 'Sign up and tell us about your learning goals and interests' },
    { number: '02', title: 'Get Personalized Path', description: 'Our AI analyzes your needs and creates a custom learning roadmap' },
    { number: '03', title: 'Learn & Practice', description: 'Access courses, interact with AI tutor, and complete assignments' },
    { number: '04', title: 'Track Progress', description: 'Monitor your growth with detailed analytics and achievements' }
  ];

  return (
    <div id="how-it-works" className="py-20" style={{background: 'linear-gradient(180deg, #ffffff 0%, #CADCFC 100%)'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: '#00246B'}}>
            How It Works
          </h2>
          <p className="text-xl text-gray-600">Get started in four simple steps</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative animate-fade-in" style={{animationDelay: `${index * 0.2}s`}}>
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all">
                <div className="text-6xl font-bold mb-4 opacity-20" style={{color: '#00246B'}}>
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{color: '#00246B'}}>{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8" style={{color: '#00246B'}} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Pricing Component
const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: ['Access to basic courses', 'AI Tutor (limited)', '5 quizzes per month', 'Community support'],
      highlighted: false
    },
    {
      name: 'Student',
      price: '$19',
      period: 'per month',
      features: ['All free features', 'Unlimited AI Tutor', 'Unlimited quizzes', 'Personalized learning path', 'Progress analytics', 'Priority support'],
      highlighted: true
    },
    {
      name: 'Professional',
      price: '$49',
      period: 'per month',
      features: ['All student features', '1-on-1 expert sessions', 'Certification programs', 'Advanced analytics', 'Career guidance', 'Premium resources'],
      highlighted: false
    }
  ];

  return (
    <div id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: '#00246B'}}>
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600">Start free, upgrade when you need more</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 transition-all transform hover:scale-105 ${
                plan.highlighted 
                  ? 'shadow-2xl border-4 relative' 
                  : 'shadow-lg border-2'
              }`}
              style={{borderColor: plan.highlighted ? '#00246B' : '#CADCFC'}}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-white text-sm font-semibold" style={{backgroundColor: '#00246B'}}>
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2" style={{color: '#00246B'}}>{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold" style={{color: '#00246B'}}>{plan.price}</span>
                  <span className="text-gray-600 ml-2">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{color: '#00246B'}} />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  plan.highlighted
                    ? 'text-white shadow-lg hover:shadow-xl'
                    : 'border-2 hover:bg-gray-50'
                }`}
                style={plan.highlighted ? {backgroundColor: '#00246B'} : {borderColor: '#00246B', color: '#00246B'}}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// CTA Component
const CTA = () => {
  return (
    <div className="py-20" style={{background: 'linear-gradient(135deg, #00246B 0%, #CADCFC 100%)'}}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Learning?
        </h2>
        <p className="text-xl text-white opacity-90 mb-8">
          Join thousands of students already learning smarter with EduGuide.ai
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 rounded-lg bg-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all" style={{color: '#00246B'}}>
            Start Free Trial
          </button>
          <button className="px-8 py-4 rounded-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-[#00246B] transition-all">
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
};

// Footer Component


// Main App Component
export default function App() {
  return (
    <div className="min-h-screen">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delay {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes progress {
          from { width: 0%; }
          to { width: 75%; }
        }
        .animate-float { animation: float linear infinite; }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
        .animate-fade-in-delay { animation: fade-in-delay 1s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out both; }
        .animate-progress { animation: progress 2s ease-out; }
      `}</style>
      
      
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <CTA />
     
    </div>
  );
}
