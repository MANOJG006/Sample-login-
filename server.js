import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'

const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/simplelogin'

app.use(cors())
app.use(express.json())

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
  })

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    emailAddress: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    education: { type: String, required: true },
  },
  { timestamps: true },
)

const Student = mongoose.model('Student', studentSchema)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' })
})

app.post('/api/students', async (req, res) => {
  try {
    const { name, emailAddress, phoneNumber, education } = req.body

    if (!name || !emailAddress || !phoneNumber || !education) {
      return res.status(400).json({ message: 'All fields are required.' })
    }

    const student = await Student.create({
      name,
      emailAddress,
      phoneNumber,
      education,
    })

    res.status(201).json(student)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 })
    res.json(students)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

app.delete('/api/students/:id', async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id)

    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student not found.' })
    }

    res.json({ message: 'Student removed successfully.' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
