const requiredEnv = ['DB_HOST', 'DB_USER', 'DB_PASS', 'DB_NAME']

export const connectToDatabase = async () => {
  requiredEnv.forEach((key) => {
    if (!process.env[key]) {
      console.warn(`Variable ${key} no definida. Usando valores por defecto para el mock.`)
    }
  })

  // Conexión simulada para poder extender a un driver real (MySQL/PostgreSQL/Mongo)
  const connection = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    database: process.env.DB_NAME || 'proyecto_demo'
  }

  console.log('Mock DB conectado', connection)
  return connection
}
