import React, { use, useState } from 'react'
import { Brain, Mail, Lock, User, BookOpen, GraduationCap } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';

const Register = () => {
    const [userType, setUserType] = useState('student');
    const { googleSignIn, createUser } = use(AuthContext)
    const [errMessage, setErrMessage] = useState('');
    const navigate = useNavigate()
    const location = useLocation()

    // Function to save user to MongoDB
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

    const handleRegister = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target);

        const { email, password, photo, name } = Object.fromEntries(formData.entries())

        setErrMessage('')

        const passRange = /(?=.*[a-z])(?=.*[A-Z]).{6,}/;
        if (passRange.test(password) === false) {
            setErrMessage("Your password must include one small letter, one capital letter and minimum 6 characters")
            return
        }

        createUser(email, password)
            .then(async (result) => {
                // Prepare user data for MongoDB
                const userData = {
                    uid: result.user.uid,
                    name: name,
                    email: email,
                    photoURL: photo,
                    userType: userType,
                    createdAt: new Date().toISOString(),
                    provider: 'email'
                };

                // Save to MongoDB
                try {
                    await saveUserToDatabase(userData);
                    toast.success("Your account has been created");
                    navigate(location?.state || '/')
                } catch (error) {
                    toast.error("Account created but failed to save user data");
                    setErrMessage("Failed to save user data");
                }
            })
            .catch((error) => {
                setErrMessage(error.message)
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

                // Save to MongoDB
                try {
                    await saveUserToDatabase(userData);
                    toast.success("Your account has been created");
                    navigate(location?.state || '/')
                } catch (error) {
                    toast.error("Account created but failed to save user data");
                    console.error(error);
                }
            })
            .catch((error) => {
                setErrMessage(error.message)
            })
    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-8" style={{ background: 'linear-gradient(135deg, #CADCFC 0%, #ffffff 100%)' }}>
            {/* ...existing code... */}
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

            <div className="w-full max-w-6xl mx-auto px-4 py-8 relative z-10">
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
                                Join Our Community
                            </h2>
                            <p className="text-lg text-gray-600">
                                Start your journey towards smarter learning with AI-powered guidance.
                            </p>

                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <div className="p-4 rounded-xl bg-white shadow-lg">
                                    <GraduationCap className="w-8 h-8 mb-2" style={{ color: '#00246B' }} />
                                    <h3 className="font-bold mb-1" style={{ color: '#00246B' }}>For Students</h3>
                                    <p className="text-sm text-gray-600">Personalized learning paths and AI tutoring</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white shadow-lg">
                                    <BookOpen className="w-8 h-8 mb-2" style={{ color: '#00246B' }} />
                                    <h3 className="font-bold mb-1" style={{ color: '#00246B' }}>For Teachers</h3>
                                    <p className="text-sm text-gray-600">Create courses and manage students</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Register Form */}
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

                                <h1 className="text-3xl font-bold mb-2" style={{ color: '#00246B' }}>Create Account</h1>
                                <p className="text-gray-600 mb-6">Sign up to start your learning journey</p>

                                {/* Radio Button */}
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold" style={{ color: '#00246B' }}>I want to register as:</span>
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

                                <form onSubmit={handleRegister} className="fieldset">
                                    <label className="label">Name</label>
                                    <input type="text" name='name' className="input" placeholder="Name" required />
                                    <label className="label">Email</label>
                                    <input type="email" name='email' className="input" placeholder="Email" required />
                                    <label className="label">PhotoURL</label>
                                    <input type="url" name='photo' className="input" placeholder="PhotoURL" />
                                    <label className="label">Password</label>
                                    <input type="password" name='password' className="input" placeholder="Password" required />

                                    <button className="btn btn-neutral mt-4">Register</button>
                                    <p className="text-sm text-primary text-center mt-6">
                                        Already have an account?
                                        <Link to="/auth/login" className="text-purple-600 hover:underline ml-1">Login</Link>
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
                                {
                                    errMessage && <p className='text-red-500'>
                                        {errMessage}
                                    </p>
                                }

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

export default Register