import { Brain, Mail, Lock, User, BookOpen, GraduationCap } from 'lucide-react';
import React, { use, useState } from 'react'
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';

const Login = () => {
  const { googleSignIn, signIn } = use(AuthContext)
  const [userType, setUserType] = useState('student');
  const navigate = useNavigate()
  const location = useLocation()

  // Function to save or update user in MongoDB
  const saveUserToDatabase = async (userData) => {
    try {
      const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      if (!response.ok) {
        throw new Error('Failed to save user data');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error saving user:', error);
      throw error;
    }
  };

  const handleLogin = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target);

    const { email, password } = Object.fromEntries(formData.entries())
    signIn(email, password)
      .then((result) => {
        toast.success("You are successfully logged in");
        navigate(location?.state || '/')
      }).catch((error) => {
        toast.error("Something went wrong!");
      })
  }

  const handleGoogle = () => {
    googleSignIn()
      .then(async (result) => {
        // Prepare user data for MongoDB
        const userData = {
          uid: result.user.uid,
          name: result.user.displayName,
          email: result.user.email,
          photoURL: result.user.photoURL,
          userType: userType,
          createdAt: new Date().toISOString(),
          provider: 'google'
        };

        // Save to MongoDB (will create or update)
        try {
          await saveUserToDatabase(userData);
          toast.success("You are successfully logged in");
          navigate(location?.state || '/')
        } catch (error) {
          toast.success("Logged in successfully");
          navigate(location?.state || '/')
        }
      }).catch((error) => {
        toast.error("Something went wrong!");
      })
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #CADCFC 0%, #ffffff 100%)' }}>
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: Math.random() * 100 + 50 + 'px',
              height: Math.random() * 100 + 50 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              backgroundColor: '#00246B',
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 py-8 relative z-10 mt-7">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding */}
          <div className="hidden lg:block space-y-6 animate-fade-in">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: '#00246B' }}>
                <Brain className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold" style={{ color: '#00246B' }}>EduGuide.ai</h1>
                <p className="text-gray-600">AI-Powered Learning Platform</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl font-bold" style={{ color: '#00246B' }}>
                Welcome Back!
              </h2>
              <p className="text-lg text-gray-600">
                Continue your learning journey with personalized AI guidance and expert instruction.
              </p>

              <div className="space-y-3 pt-4">
                {[
                  'Access your personalized learning path',
                  'Get instant help from AI tutor',
                  'Track your progress and achievements'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#CADCFC' }}>
                      <BookOpen className="w-4 h-4" style={{ color: '#00246B' }} />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div className="card bg-white shadow-2xl border-2 animate-slide-up" style={{ borderColor: '#CADCFC' }}>
              <div className="card-body p-8">
                {/* Mobile Logo */}
                <div className="lg:hidden flex items-center justify-center space-x-2 mb-6">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#00246B' }}>
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold" style={{ color: '#00246B' }}>EduGuide.ai</span>
                </div>

                <h1 className="text-3xl font-bold mb-2" style={{ color: '#00246B' }}>Login</h1>
                <p className="text-gray-600 mb-6">Enter your credentials to access your account</p>

                {/* User Type Selection for Google Login */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text font-semibold" style={{ color: '#00246B' }}>Login as:</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label
                      className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${userType === 'student' ? 'shadow-md' : 'hover:bg-gray-50'
                        }`}
                      style={{
                        borderColor: userType === 'student' ? '#00246B' : '#CADCFC',
                        backgroundColor: userType === 'student' ? '#CADCFC' : 'white'
                      }}
                    >
                      <input
                        type="radio"
                        name="userType"
                        value="student"
                        checked={userType === 'student'}
                        onChange={(e) => setUserType(e.target.value)}
                        className="radio radio-sm"
                      />
                      <GraduationCap className="w-5 h-5" style={{ color: '#00246B' }} />
                      <span className="font-medium" style={{ color: '#00246B' }}>Student</span>
                    </label>

                    <label
                      className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${userType === 'teacher' ? 'shadow-md' : 'hover:bg-gray-50'
                        }`}
                      style={{
                        borderColor: userType === 'teacher' ? '#00246B' : '#CADCFC',
                        backgroundColor: userType === 'teacher' ? '#CADCFC' : 'white'
                      }}
                    >
                      <input
                        type="radio"
                        name="userType"
                        value="teacher"
                        checked={userType === 'teacher'}
                        onChange={(e) => setUserType(e.target.value)}
                        className="radio radio-sm"
                      />
                      <BookOpen className="w-5 h-5" style={{ color: '#00246B' }} />
                      <span className="font-medium" style={{ color: '#00246B' }}>Teacher</span>
                    </label>
                  </div>
                </div>

                <form onSubmit={handleLogin} className="fieldset">
                  <label className="label">Email</label>
                  <input type="email" name='email' className="input" placeholder="Email" required />
                  <label className="label">Password</label>
                  <input type="password" name='password' className="input" placeholder="Password" required />

                  <button className="btn btn-neutral mt-4">Login</button>
                  <p className="text-sm text-primary text-center mt-6">
                    Don't have an account?
                    <Link to="/auth/register" className="text-purple-600 hover:underline ml-1">Register</Link>
                  </p>
                </form>

                <div className="divider my-6">OR</div>

                <button
                  onClick={handleGoogle}
                  type="button"
                  className="w-full flex items-center justify-center gap-3 btn border-2 bg-white text-gray-700 hover:bg-gray-50"
                  style={{ borderColor: '#CADCFC' }}
                >
                  <svg aria-label="Google logo" width="20" height="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path fill="#4285F4" d="M386 400c45-42 65-112 53-179H260v74h102c-4 24-18 44-38 57z" />
                    <path fill="#34A853" d="M90 341a192 192 0 0 0 296 59l-62-48c-53 35-141 22-171-60z" />
                    <path fill="#FBBC04" d="M153 292c-8-25-8-48 0-73l-63-49c-23 46-23 101 0 147z" />
                    <path fill="#EA4335" d="M153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55z" />
                  </svg>
                  <span>Continue with Google</span>
                </button>


              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
      `}</style>
    </div>
  )
}

export default Login