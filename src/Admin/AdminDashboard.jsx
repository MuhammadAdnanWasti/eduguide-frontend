import React, { useState, useEffect } from 'react'
import { Users, GraduationCap, FileText, Award } from 'lucide-react'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalTeachers: 0,
    totalStudents: 0,
    totalAssignments: 0,
    totalSubmissions: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [teachersRes, studentsRes, assignmentsRes, submissionsRes] = await Promise.all([
        fetch('http://localhost:3000/users/role/teacher'),
        fetch('http://localhost:3000/users/role/student'),
        fetch('http://localhost:3000/assignments'),
        fetch('http://localhost:3000/submissions')
      ])

      const teachers = await teachersRes.json()
      const students = await studentsRes.json()
      const assignments = await assignmentsRes.json()
      const submissions = await submissionsRes.json()

      setStats({
        totalTeachers: teachers.length,
        totalStudents: students.length,
        totalAssignments: assignments.length,
        totalSubmissions: submissions.length
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-[#00246B]"></span>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#00246B] mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Overview of EduGuide.ai platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg border-2 border-[#CADCFC] p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-[#00246B]">{stats.totalTeachers}</p>
              <p className="text-sm text-gray-600">Total Teachers</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-[#CADCFC] p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-[#00246B]">{stats.totalStudents}</p>
              <p className="text-sm text-gray-600">Total Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-[#CADCFC] p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center">
              <FileText className="w-8 h-8 text-orange-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-[#00246B]">{stats.totalAssignments}</p>
              <p className="text-sm text-gray-600">Total Assignments</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-[#CADCFC] p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-[#00246B]">{stats.totalSubmissions}</p>
              <p className="text-sm text-gray-600">Total Submissions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg border-2 border-[#CADCFC] p-6">
          <h2 className="text-2xl font-bold text-[#00246B] mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a
              href="/admin/teachers"
              className="btn w-full bg-[#00246B] text-white hover:bg-[#00246B]/90 justify-start"
            >
              <Users className="w-5 h-5" />
              Manage Teachers
            </a>
            <a
              href="/admin/students"
              className="btn w-full bg-[#00246B] text-white hover:bg-[#00246B]/90 justify-start"
            >
              <GraduationCap className="w-5 h-5" />
              Manage Students
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border-2 border-[#CADCFC] p-6">
          <h2 className="text-2xl font-bold text-[#00246B] mb-4">Platform Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-[#CADCFC]/20 rounded-lg">
              <span className="text-gray-700">User Ratio</span>
              <span className="font-semibold text-[#00246B]">
                {stats.totalTeachers} Teachers : {stats.totalStudents} Students
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-[#CADCFC]/20 rounded-lg">
              <span className="text-gray-700">Avg Submissions per Assignment</span>
              <span className="font-semibold text-[#00246B]">
                {stats.totalAssignments > 0 
                  ? (stats.totalSubmissions / stats.totalAssignments).toFixed(1)
                  : 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
