import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:5000/api/students'

function StudentListPage() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch students')
      }

      setStudents(Array.isArray(data.data) ? data.data : [])
    } catch (error) {
      console.error('Error fetching students:', error)
      setStudents([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setStudents((prev) => prev.filter((student) => student._id !== id))
      }
    } catch (error) {
      console.error('Error deleting student:', error)
    }
  }

  return (
    <div className="page-shell">
      <div className="records-header">
        <h1>Saved Student Details</h1>
        <a href="/" className="nav-link">
          Back to form
        </a>
      </div>

      {loading ? (
        <p>Loading records...</p>
      ) : students.length === 0 ? (
        <div className="empty-box">No records found.</div>
      ) : (
        <div className="student-list">
          {students.map((student) => (
            <div key={student._id} className="student-card">
              <div className="student-row">
                <strong>Name:</strong>
                <span>{student.name}</span>
              </div>
              <div className="student-row">
                <strong>Email:</strong>
                <span>{student.email}</span>
              </div>
              <div className="student-row">
                <strong>Mobile Number:</strong>
                <span>{student.mobileNumber}</span>
              </div>
              <div className="student-row">
                <strong>Course:</strong>
                <span>{student.course}</span>
              </div>

              <button className="delete-btn" onClick={() => handleDelete(student._id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default StudentListPage
