import React from 'react'
import { NavLink, Outlet } from 'react-router'
import { Brain, User, BookOpen, Layout, FileText, Settings, Home, CheckCircle, Clock, Megaphone, Trophy, Camera } from 'lucide-react'
import useRole from '../hooks/useRole'


const DashboardLayout = () => {
    const { role, loading } = useRole()
console.log(role)
    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">
            <span className="loading loading-spinner loading-lg"></span>
        </div>
    }

    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">
                {/* Navbar */}
                <div className='bg-[#00246B] fixed top-0 z-50 w-full shadow-lg'>
                    <div className="navbar text-white max-w-[1400px] mx-auto px-4">
                        <div className="flex-none lg:hidden">
                            <label htmlFor="my-drawer-3" aria-label="open sidebar" className="btn btn-square btn-ghost">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    className="inline-block h-6 w-6 stroke-current"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    ></path>
                                </svg>
                            </label>
                        </div>

                        <div className="flex-1 flex items-center gap-2">
                            <Brain className="w-8 h-8" />
                            <span className="text-xl font-bold">EduGuide Dashboard</span>
                        </div>

                        <div className="flex-none">
                            <span className="badge bg-[#CADCFC] text-[#00246B] font-semibold">
                                {role === 'student' ? 'Student' : 'Teacher'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Page content */}
                <div className='pt-20 lg:pt-16 min-h-screen bg-gray-50'>
                    <div className="max-w-[1400px] mx-auto p-4 lg:p-8">
                        <Outlet />
                    </div>
                </div>
            </div>

            {/* Sidebar */}
            <div className="drawer-side z-50">
                <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
                <aside className="bg-[#00246B] min-h-full w-80 text-white">
                    {/* Logo Section */}
                    <div className="p-6 border-b border-[#CADCFC]/20">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-[#CADCFC] flex items-center justify-center">
                                <Brain className="w-7 h-7 text-[#00246B]" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">EduGuide.ai</h2>
                                <p className="text-xs text-[#CADCFC]">Dashboard</p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Menu */}
                    <ul className="menu p-4 space-y-2">
                        {/* Common Links */}
                        <li>
                            <NavLink 
                                to='/' 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <Home className="w-5 h-5" />
                                <span>Home</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink 
                                to='/dashboard' 
                                end
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <User className="w-5 h-5" />
                                <span>My Profile</span>
                            </NavLink>
                        </li>
 <li>
                                    <NavLink 
                                        to='/dashboard/assignments' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <FileText className="w-5 h-5" />
                                        <span> Assignment</span>
                                    </NavLink>
                                </li>
                        <li>
                            <NavLink 
                                to='/dashboard/announcements' 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <Megaphone className="w-5 h-5" />
                                <span>Announcements</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to='/dashboard/overview' 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <Layout className="w-5 h-5" />
                                <span>Overview</span>
                            </NavLink>
                        </li>

                        <div className="divider my-2 opacity-20"></div>

                        {/* Student Specific Links */}
                        {role === 'student' && (
                            <>
                                <li className="menu-title">
                                    <span className="text-[#CADCFC] font-semibold">Student</span>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/my-courses' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <BookOpen className="w-5 h-5" />
                                        <span>My Courses</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/approved-courses' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <CheckCircle className="w-5 h-5" />
                                        <span>Approved Courses</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/pending-courses' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <Clock className="w-5 h-5" />
                                        <span>Pending Courses</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/results' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <FileText className="w-5 h-5" />
                                        <span>Results</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/practice-exam-results' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <Trophy className="w-5 h-5" />
                                        <span>Practice Exam Results</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/previous-doubts' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <Camera className="w-5 h-5" />
                                        <span>Previous Doubts</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/progress' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <Layout className="w-5 h-5" />
                                        <span>Progress</span>
                                    </NavLink>
                                </li>
                            </>
                        )}

                        {/* Teacher Specific Links */}
                        {role === 'teacher' && (
                            <>
                                <li className="menu-title">
                                    <span className="text-[#CADCFC] font-semibold">Teacher</span>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/manage-courses' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <BookOpen className="w-5 h-5" />
                                        <span>Manage Courses</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/students' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <User className="w-5 h-5" />
                                        <span>Students</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/check-assignments' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <FileText className="w-5 h-5" />
                                        <span>Check Assignments</span>
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to='/dashboard/analytics' 
                                        className={({ isActive }) => 
                                            `flex items-center gap-3 rounded-lg transition-all ${
                                                isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                            }`
                                        }
                                    >
                                        <Layout className="w-5 h-5" />
                                        <span>Analytics</span>
                                    </NavLink>
                                </li>
                            </>
                        )}

                        <div className="divider my-2 opacity-20"></div>

                        <li>
                            <NavLink 
                                to='/dashboard/settings' 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <Settings className="w-5 h-5" />
                                <span>Settings</span>
                            </NavLink>
                        </li>
                    </ul>
                </aside>
            </div>
        </div>
    )
}

export default DashboardLayout