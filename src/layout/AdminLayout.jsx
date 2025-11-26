import React from 'react'
import { NavLink, Outlet } from 'react-router'
import { Brain, User, Users, GraduationCap, Home, Settings, BookOpen, UserCheck, Megaphone } from 'lucide-react'

const AdminLayout = () => {
    return (
        <div className="drawer lg:drawer-open">
            <input id="admin-drawer" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">
                {/* Navbar */}
                <div className='bg-[#00246B] fixed top-0 z-50 w-full shadow-lg'>
                    <div className="navbar text-white max-w-[1400px] mx-auto px-4">
                        <div className="flex-none lg:hidden">
                            <label htmlFor="admin-drawer" aria-label="open sidebar" className="btn btn-square btn-ghost">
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
                            <span className="text-xl font-bold">Admin Dashboard</span>
                        </div>

                        <div className="flex-none">
                            <span className="badge bg-red-600 text-white font-semibold border-none">
                                Admin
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
                <label htmlFor="admin-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                <aside className="bg-[#00246B] min-h-full w-80 text-white">
                    {/* Logo Section */}
                    <div className="p-6 border-b border-[#CADCFC]/20">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center">
                                <Brain className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">EduGuide.ai</h2>
                                <p className="text-xs text-[#CADCFC]">Admin Panel</p>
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
                                to='/admin' 
                                end
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <User className="w-5 h-5" />
                                <span>Dashboard Overview</span>
                            </NavLink>
                        </li>

                        <div className="divider my-2 opacity-20"></div>

                        {/* Admin Specific Links */}
                        <li className="menu-title">
                            <span className="text-[#CADCFC] font-semibold">User Management</span>
                        </li>

                        <li>
                            <NavLink 
                                to='/admin/teachers' 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <Users className="w-5 h-5" />
                                <span>Teachers</span>
                            </NavLink>
                        </li>

                        <li>
                            <NavLink 
                                to='/admin/students' 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <GraduationCap className="w-5 h-5" />
                                <span>Students</span>
                            </NavLink>
                        </li>

                        <div className="divider my-2 opacity-20"></div>

                        {/* Course Management */}
                        <li className="menu-title">
                            <span className="text-[#CADCFC] font-semibold">Course Management</span>
                        </li>

                        <li>
                            <NavLink 
                                to='/admin/manage-courses' 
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
                                to='/admin/manage-enrollments' 
                                className={({ isActive }) => 
                                    `flex items-center gap-3 rounded-lg transition-all ${
                                        isActive ? 'bg-[#CADCFC] text-[#00246B]' : 'hover:bg-[#CADCFC]/10'
                                    }`
                                }
                            >
                                <UserCheck className="w-5 h-5" />
                                <span>Manage Enrollments</span>
                            </NavLink>
                        </li>

                        <div className="divider my-2 opacity-20"></div>

                        <li>
                            <NavLink 
                                to='/admin/announcements' 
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
                                to='/admin/settings' 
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

export default AdminLayout
