import express from 'express'
import cors from 'cors'
import statusRoutes from './routes/statusRoutes.js'

const app = express()

const allowedOrigin = process.env.FRONTEND_ORIGIN || '*'
const corsOptions =
  allowedOrigin === '*'
    ? { origin: '*' }
    : { origin: [allowedOrigin], credentials: true }

app.use(cors(corsOptions))
app.use(express.json())

app.use('/api', statusRoutes)

export default app
