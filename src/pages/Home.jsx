import { useState, useEffect, use } from 'react';
import { BookOpen, Brain, TrendingUp, Users, Sparkles, ArrowRight, Menu, X, Check, Star, Megaphone, FileText, Edit2 } from 'lucide-react';
import { Link } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import useRole from '../hooks/useRole';
import toast from 'react-hot-toast';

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


 


// Featured Courses Component
const FeaturedCourses = () => {
  const [featuredCourses, setFeaturedCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedCourses()
  }, [])

  const fetchFeaturedCourses = async () => {
    try {
      const response = await fetch('http://localhost:3000/courses/featured')
      if (response.ok) {
        const data = await response.json()
        setFeaturedCourses(data)
      }
    } catch (error) {
      console.error('Error fetching featured courses:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        </div>
      </div>
    )
  }

  if (featuredCourses.length === 0) return null

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md mb-4">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-semibold" style={{color: '#00246B'}}>Featured Courses</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold" style={{color: '#00246B'}}>Start Learning Today</h2>
          <p className="text-xl text-gray-600 mt-4">Handpicked courses to accelerate your learning journey</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <div key={course._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.image || 'https://via.placeholder.com/400x200'} 
                  alt={course.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-white" />
                  Featured
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-3 py-1 rounded-full" style={{backgroundColor: '#CADCFC', color: '#00246B'}}>
                    {course.category}
                  </span>
                  <span className="text-xs text-gray-500">{course.level}</span>
                </div>
                
                <h3 className="text-xl font-bold mb-2" style={{color: '#00246B'}}>{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>⏱️ {course.duration}</span>
                  <span>👨‍🏫 {course.instructor}</span>
                </div>

                <Link 
                  to={`/courses/${course._id}`}
                  className="block w-full py-3 rounded-lg text-center font-semibold transition-all text-white hover:opacity-90"
                  style={{backgroundColor: '#00246B'}}
                >
                  View Course
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/courses"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold border-2 hover:bg-gray-50 transition-all"
            style={{borderColor: '#00246B', color: '#00246B'}}
          >
            View All Courses
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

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

// Student Home Component
const StudentHome = () => {
  const { user } = use(AuthContext)
  const [enrollments, setEnrollments] = useState([])
  const [latestAnnouncement, setLatestAnnouncement] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchEnrollments()
      fetchLatestAnnouncement()
    }
  }, [user])

  const fetchEnrollments = async () => {
    try {
      const response = await fetch(`http://localhost:3000/enrollments/student/${user.uid}`)
      if (response.ok) {
        const data = await response.json()
        const approved = data.filter(e => e.status === 'approved')
        
        // Fetch course details for each enrollment
        const enrollmentsWithCourses = await Promise.all(
          approved.map(async (enrollment) => {
            try {
              const courseRes = await fetch(`http://localhost:3000/courses/${enrollment.courseId}`)
              if (courseRes.ok) {
                const course = await courseRes.json()
                return { ...enrollment, course }
              }
            } catch (error) {
              console.error('Error fetching course:', error)
            }
            return enrollment
          })
        )
        
        setEnrollments(enrollmentsWithCourses)
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLatestAnnouncement = async () => {
    try {
      const response = await fetch('http://localhost:3000/announcements')
      if (response.ok) {
        const data = await response.json()
        if (data.length > 0) {
          setLatestAnnouncement(data[0])
        }
      }
    } catch (error) {
      console.error('Error fetching announcement:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Latest Announcement Marquee */}
      {latestAnnouncement && (
        <div className="bg-[#00246B] text-white py-3 overflow-hidden">
          <div className="flex items-center gap-3">
            <Megaphone className="w-5 h-5 ml-4 shrink-0" />
            <div className="marquee">
              <span className="font-semibold mr-4">{latestAnnouncement.title}:</span>
              <span>{latestAnnouncement.content}</span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#00246B] mb-2">Welcome back, {user?.name || 'Student'}!</h1>
          <p className="text-gray-600">Continue your learning journey</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : enrollments.length === 0 ? (
          <div className="card bg-white shadow-lg">
            <div className="card-body items-center text-center py-16">
              <BookOpen className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">No Enrolled Courses</h3>
              <p className="text-gray-500 mb-6">Start learning by enrolling in courses</p>
              <Link to="/courses" className="btn bg-[#00246B] text-white">
                Browse Courses
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-[#00246B] mb-4">My Enrolled Courses</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrollments.map((enrollment) => (
                <div key={enrollment._id} className="card bg-white shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                  {enrollment.course?.image && (
                    <figure className="h-48">
                      <img 
                        src={enrollment.course.image} 
                        alt={enrollment.courseTitle}
                        className="w-full h-full object-cover"
                      />
                    </figure>
                  )}
                  <div className="card-body">
                    <h3 className="card-title text-[#00246B]">{enrollment.courseTitle}</h3>
                    {enrollment.course && (
                      <div className="flex gap-2 mb-2">
                        <span className="badge bg-[#CADCFC] text-[#00246B]">{enrollment.course.category}</span>
                        <span className="badge badge-outline">{enrollment.course.level}</span>
                      </div>
                    )}
                    <p className="text-gray-600 text-sm mb-4">Enrolled on: {new Date(enrollment.enrolledAt).toLocaleDateString()}</p>
                    <Link 
                      to={`/courses/${enrollment.courseId}`}
                      className="btn btn-sm bg-[#00246B] text-white"
                    >
                      Continue Learning
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .marquee {
          display: inline-block;
          animation: marquee 20s linear infinite;
          white-space: nowrap;
        }
      `}</style>
    </div>
  )
}

// Teacher Home Component
const TeacherHome = () => {
  const [submissions, setSubmissions] = useState([])
  const [latestAnnouncement, setLatestAnnouncement] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSubmissions()
    fetchLatestAnnouncement()
  }, [])

  const fetchSubmissions = async () => {
    try {
      const response = await fetch('http://localhost:3000/submissions')
      if (response.ok) {
        const data = await response.json()
        setSubmissions(data)
      }
    } catch (error) {
      console.error('Error fetching submissions:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLatestAnnouncement = async () => {
    try {
      const response = await fetch('http://localhost:3000/announcements')
      if (response.ok) {
        const data = await response.json()
        if (data.length > 0) {
          setLatestAnnouncement(data[0])
        }
      }
    } catch (error) {
      console.error('Error fetching announcement:', error)
    }
  }

  const handleGrade = async (submissionId, marks, feedback) => {
    try {
      const response = await fetch(`http://localhost:3000/submissions/${submissionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ marks, feedback, status: 'graded' })
      })

      if (response.ok) {
        toast.success('Assignment graded successfully!')
        fetchSubmissions()
      } else {
        toast.error('Failed to grade assignment')
      }
    } catch (error) {
      console.error('Error grading assignment:', error)
      toast.error('Error grading assignment')
    }
  }

  const GradeModal = ({ submission, onClose }) => {
    const [marks, setMarks] = useState('')
    const [feedback, setFeedback] = useState('')

    const handleSubmit = (e) => {
      e.preventDefault()
      handleGrade(submission._id, parseInt(marks), feedback)
      onClose()
    }

    return (
      <div className="modal modal-open">
        <div className="modal-box">
          <h3 className="font-bold text-xl text-[#00246B] mb-4">Grade Assignment</h3>
          <p className="mb-2"><strong>Student:</strong> {submission.studentName}</p>
          <p className="mb-2"><strong>Assignment:</strong> {submission.assignmentTitle}</p>
          <p className="mb-4"><strong>Submitted:</strong> {new Date(submission.submittedAt).toLocaleDateString()}</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Marks</span>
              </label>
              <input
                type="number"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
                className="input input-bordered"
                required
                min="0"
                max="100"
              />
            </div>

            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text font-semibold">Feedback</span>
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="textarea textarea-bordered h-24"
                required
              />
            </div>

            <div className="modal-action">
              <button type="button" onClick={onClose} className="btn">Cancel</button>
              <button type="submit" className="btn bg-[#00246B] text-white">Submit Grade</button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  const [selectedSubmission, setSelectedSubmission] = useState(null)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Latest Announcement Marquee */}
      {latestAnnouncement && (
        <div className="bg-[#00246B] text-white py-3 overflow-hidden">
          <div className="flex items-center gap-3">
            <Megaphone className="w-5 h-5 ml-4 shrink-0" />
            <div className="marquee">
              <span className="font-semibold mr-4">{latestAnnouncement.title}:</span>
              <span>{latestAnnouncement.content}</span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#00246B] mb-2">Teacher Dashboard</h1>
          <p className="text-gray-600">Manage and grade student assignments</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : submissions.length === 0 ? (
          <div className="card bg-white shadow-lg">
            <div className="card-body items-center text-center py-16">
              <FileText className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-600">No Submissions Yet</h3>
              <p className="text-gray-500">Student submissions will appear here</p>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-[#00246B] mb-4">All Submissions</h2>
            <div className="grid gap-4">
              {submissions.map((submission) => (
                <div key={submission._id} className="card bg-white shadow-lg border-l-4 border-[#00246B]">
                  <div className="card-body">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-[#00246B] mb-2">{submission.assignmentTitle}</h3>
                        <p className="text-gray-600 mb-2"><strong>Student:</strong> {submission.studentName}</p>
                        <p className="text-gray-600 mb-2"><strong>Email:</strong> {submission.studentEmail}</p>
                        <p className="text-gray-600 mb-2"><strong>Answer:</strong> {submission.answer}</p>
                        <p className="text-sm text-gray-500">
                          Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                        </p>
                        {submission.status === 'graded' && (
                          <div className="mt-3 p-3 bg-green-50 rounded-lg">
                            <p className="text-green-700"><strong>Marks:</strong> {submission.marks}/100</p>
                            <p className="text-green-700"><strong>Feedback:</strong> {submission.feedback}</p>
                          </div>
                        )}
                      </div>
                      <div>
                        {submission.status === 'pending' ? (
                          <button
                            onClick={() => setSelectedSubmission(submission)}
                            className="btn btn-sm bg-[#00246B] text-white"
                          >
                            <Edit2 className="w-4 h-4" />
                            Grade
                          </button>
                        ) : (
                          <span className="badge badge-success">Graded</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedSubmission && (
        <GradeModal 
          submission={selectedSubmission} 
          onClose={() => setSelectedSubmission(null)} 
        />
      )}

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .marquee {
          display: inline-block;
          animation: marquee 20s linear infinite;
          white-space: nowrap;
        }
      `}</style>
    </div>
  )
}

// Main App Component
export default function App() {
  const { user } = use(AuthContext)
  const { role, loading } = useRole()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  // Show student home for students
  if (user && role === 'student') {
    return <StudentHome />
  }

  // Show teacher home for teachers
  if (user && role === 'teacher') {
    return <TeacherHome />
  }

  // Default home page for non-authenticated users and admins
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
      <FeaturedCourses />
      <HowItWorks />
      
      <CTA />
     
    </div>
  );
}
