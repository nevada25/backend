import dotenv from 'dotenv'
dotenv.config()
import app from './app.js'
import { connectToDatabase } from './services/dbService.js'

const PORT = process.env.PORT || 8080

const start = async () => {
  await connectToDatabase()
  app.listen(PORT, () => {
    console.log(`Backend escuchando en puerto ${PORT}`)
  })
}

start().catch((err) => {
  console.error('No se pudo iniciar el servidor', err)
  process.exit(1)
})
