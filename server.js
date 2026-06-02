import express from 'express'
import cors from 'cors'
import { MongoClient } from 'mongodb'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = process.env.PORT || 4000
const mongoUri = process.env.MONGODB_URI
const dbName = process.env.DB_NAME || 'questionnaire'

if (!mongoUri) {
  console.error('Missing MONGODB_URI in environment variables.')
  process.exit(1)
}

const client = new MongoClient(mongoUri)

async function startServer() {
  await client.connect()
  const db = client.db(dbName)
  const collection = db.collection('responses')

  app.use(cors())
  app.use(express.json())

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', db: dbName })
  })

  app.post('/api/questionnaire', async (req, res) => {
    const payload = req.body

    if (!payload || typeof payload !== 'object') {
      return res.status(400).json({ message: 'Invalid questionnaire payload' })
    }

    try {
      const result = await collection.insertOne({
        ...payload,
        createdAt: new Date(),
      })

      res.status(201).json({ success: true, insertedId: result.insertedId })
    } catch (error) {
      console.error('Failed to save questionnaire:', error)
      res.status(500).json({ message: 'Could not save questionnaire' })
    }
  })

  app.get('/api/questionnaire', async (req, res) => {
    try {
      const items = await collection
        .find()
        .sort({ createdAt: -1 })
        .limit(50)
        .toArray()

      res.json(items)
    } catch (error) {
      console.error('Failed to fetch questionnaires:', error)
      res.status(500).json({ message: 'Could not fetch questionnaires' })
    }
  })

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
  })
}

startServer().catch(error => {
  console.error('Server failed to start:', error)
  process.exit(1)
})
