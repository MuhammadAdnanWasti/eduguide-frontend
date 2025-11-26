import React, { useState, useEffect } from 'react'
import { Megaphone, Calendar } from 'lucide-react'

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch('http://localhost:3000/announcements')
      if (response.ok) {
        const data = await response.json()
        setAnnouncements(data)
      }
    } catch (error) {
      console.error('Error fetching announcements:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-300'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300'
      default: return 'bg-blue-100 text-blue-700 border-blue-300'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#00246B] flex items-center gap-3">
          <Megaphone className="w-8 h-8" />
          Announcements
        </h1>
        <p className="text-gray-600 mt-2">Stay updated with the latest news and updates</p>
      </div>

      {announcements.length === 0 ? (
        <div className="card bg-white shadow-lg">
          <div className="card-body items-center text-center py-16">
            <Megaphone className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No announcements yet</h3>
            <p className="text-gray-500">Check back later for updates</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {announcements.map((announcement) => (
            <div 
              key={announcement._id} 
              className="card bg-white shadow-lg border-l-4 border-[#00246B] hover:shadow-xl transition-shadow"
            >
              <div className="card-body">
                <div className="flex items-start gap-3 mb-2">
                  <h2 className="card-title text-2xl text-[#00246B] flex-1">
                    {announcement.title}
                  </h2>
                  <span className={`badge ${getPriorityColor(announcement.priority)} border`}>
                    {announcement.priority}
                  </span>
                </div>
                <p className="text-gray-600 mb-3 whitespace-pre-wrap">{announcement.content}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>Published: {formatDate(announcement.publishedDate)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Announcements
