import React, { useState, useEffect } from 'react'
import { Plus, Megaphone, Edit2, Trash2, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [currentAnnouncement, setCurrentAnnouncement] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    priority: 'normal'
  })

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
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const announcementData = {
      ...formData
    }

    try {
      const url = editMode 
        ? `http://localhost:3000/announcements/${currentAnnouncement._id}`
        : 'http://localhost:3000/announcements'
      
      const method = editMode ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(announcementData)
      })

      if (response.ok) {
        toast.success(`Announcement ${editMode ? 'updated' : 'created'} successfully!`)
        fetchAnnouncements()
        resetForm()
        setShowModal(false)
      } else {
        toast.error('Failed to save announcement')
      }
    } catch (error) {
      console.error('Error saving announcement:', error)
      toast.error('Error saving announcement')
    }
  }

  const handleEdit = (announcement) => {
    setCurrentAnnouncement(announcement)
    setFormData({
      title: announcement.title,
      content: announcement.content,
      priority: announcement.priority || 'normal'
    })
    setEditMode(true)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this announcement?')) return

    try {
      const response = await fetch(`http://localhost:3000/announcements/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setAnnouncements(announcements.filter(a => a._id !== id))
        toast.success('Announcement deleted successfully!')
      } else {
        toast.error('Failed to delete announcement')
      }
    } catch (error) {
      console.error('Error deleting announcement:', error)
      toast.error('Error deleting announcement')
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      priority: 'normal'
    })
    setCurrentAnnouncement(null)
    setEditMode(false)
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

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#00246B] flex items-center gap-3">
            <Megaphone className="w-8 h-8" />
            Manage Announcements
          </h1>
          <p className="text-gray-600 mt-2">Create and manage announcements for students and teachers</p>
        </div>
        <button
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
          className="btn bg-[#00246B] text-white hover:bg-[#00246B]/90"
        >
          <Plus className="w-5 h-5" />
          New Announcement
        </button>
      </div>

      {announcements.length === 0 ? (
        <div className="card bg-white shadow-lg">
          <div className="card-body items-center text-center py-16">
            <Megaphone className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600">No announcements yet</h3>
            <p className="text-gray-500">Create your first announcement to get started</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {announcements.map((announcement) => (
            <div key={announcement._id} className="card bg-white shadow-lg border-l-4 border-[#00246B]">
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="card-title text-2xl text-[#00246B]">{announcement.title}</h2>
                      <span className={`badge ${getPriorityColor(announcement.priority)} border`}>
                        {announcement.priority}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{announcement.content}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>Published: {formatDate(announcement.publishedDate)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(announcement)}
                      className="btn btn-sm bg-[#00246B] text-white"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(announcement._id)}
                      className="btn btn-sm btn-error text-white"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Announcement Modal */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-2xl text-[#00246B] mb-4">
              {editMode ? 'Edit Announcement' : 'Create New Announcement'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Title *</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter announcement title"
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Content *</span>
                  </label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    placeholder="Enter announcement content"
                    className="textarea textarea-bordered h-32"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Priority</span>
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="select select-bordered w-full"
                  >
                    <option value="normal">Normal</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    resetForm()
                  }}
                  className="btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn bg-[#00246B] text-white"
                >
                  {editMode ? 'Update' : 'Create'} Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Announcements
