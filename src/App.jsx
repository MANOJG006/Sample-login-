import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import StudentListPage from './pages/StudentListPage'
import './App.css'

const initialForm = {
  name: '',
  emailAddress: '',
  phoneNumber: '',
  education: '',
}

function StudentFormPage() {
  const [formData, setFormData] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const response = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save student')
      }

      setMessage('Data saved successfully to MongoDB.')
      setError('')
      setFormData(initialForm)
    } catch (err) {
      setError(err.message)
      setMessage('')
    }
  }

  return (
    <div className="app-shell">
      <div className="topbar">
        <div>
          <p className="eyebrow">Registration Form</p>
          <h1>Student Information</h1>
        </div>
        <Link to="/details" className="nav-link">
          View saved records
        </Link>
      </div>

      <div className="form-card">
        <p className="subtitle">
          Enter your personal details below. The form stores this data in MongoDB.
        </p>

        <form onSubmit={handleSubmit} className="student-form">
          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </label>

          <label>
            Education
            <input
              type="text"
              name="education"
              value={formData.education}
              onChange={handleChange}
              placeholder="Enter education details"
            />
          </label>

          <button type="submit">Submit Form</button>
        </form>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </div>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentFormPage />} />
        <Route path="/details" element={<StudentListPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
