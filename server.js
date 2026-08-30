import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
  })

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    course: { type: String, required: true, trim: true },
  },
  { timestamps: true },
)

const Student = mongoose.model('Student', studentSchema)

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Backend is running' })
})

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 })
    res.status(200).json({
      success: true,
      message: 'Students fetched successfully',
      data: students,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

app.post('/api/students', async (req, res) => {
  try {
    const { name, email, mobileNumber, course } = req.body

    if (!name || !email || !mobileNumber || !course) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, mobile number, and course are required.',
      })
    }

    const student = await Student.create({ name, email, mobileNumber, course })

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: student,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

app.put('/api/students/:id', async (req, res) => {
  try {
    const { name, email, mobileNumber, course } = req.body

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, mobileNumber, course },
      { new: true, runValidators: true },
    )

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' })
    }

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

app.delete('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id)

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' })
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: student,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
