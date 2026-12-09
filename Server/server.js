import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'

const app = express()

app.use(cors())
app.use(express.json())

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SplitEasy API is running!',
  })
})

const startServer = async () => {
  try {
    await connectDB()

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log(`SplitEasy server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
