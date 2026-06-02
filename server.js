import express from 'express'
import cors from 'cors'
import { MongoClient } from 'mongodb'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = process.env.PORT || 4000
const mongoUri = process.env.MONGODB_URI
const dbName = process.env.DB_NAME || 'questionnaire'

console.log('[Server] Initializing...')
console.log('[Server] PORT:', port)
console.log('[Server] DB_NAME:', dbName)
console.log('[Server] MONGODB_URI exists:', !!mongoUri)

if (!mongoUri) {
  console.error('[Server] ERROR: Missing MONGODB_URI in environment variables.')
  process.exit(1)
}

const client = new MongoClient(mongoUri, {
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000,
})

let collection = null

// Health check before DB connection
app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'running', dbReady: !!collection })
})

async function startServer() {
  try {
    console.log('[Server] Connecting to MongoDB...')
    await client.connect()
    console.log('[Server] Connected to MongoDB')

    const db = client.db(dbName)
    collection = db.collection('responses')
    console.log('[Server] Collection ready')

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

        console.log('[Server] Saved questionnaire:', result.insertedId)
        res.status(201).json({ success: true, insertedId: result.insertedId })
      } catch (error) {
        console.error('[Server] Failed to save questionnaire:', error.message)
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
        console.error('[Server] Failed to fetch questionnaires:', error.message)
        res.status(500).json({ message: 'Could not fetch questionnaires' })
      }
    })

    app.listen(port, () => {
      console.log(`[Server] Listening on port ${port}`)
    })
  } catch (error) {
    console.error('[Server] FATAL ERROR:', error.message)
    console.error('[Server] Stack:', error.stack)
    process.exit(1)
  }
}

console.log('[Server] Calling startServer()...')
startServer()

