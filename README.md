# Backend (Node.js + Express)

API REST minimal lista para integrarse con el frontend y desplegarse en AWS.

## Requisitos
- Node.js 20+
- npm 9+

## Instalación
```bash
cd backend
npm install
```

## Variables de entorno
Copia el ejemplo y ajusta valores:
```bash
cp .env.example .env
```
- `PORT`: puerto de escucha (por defecto 8080)
- `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`: datos para la base de datos (mockeados pero listos para extender).
- `FRONTEND_ORIGIN`: dominio permitido para CORS (ej. `https://mi-frontend.com`).

## Ejecutar en local
```bash
npm run dev    # con recarga (nodemon)
# o
npm start      # producción simple
```
Endpoint de prueba: `GET /api/status`
```json
{
  "status": "ok",
  "message": "Backend funcionando correctamente"
}
```

## Estructura
- `src/app.js`: configuración de Express y CORS.
- `src/routes/statusRoutes.js`: ruta modular `/api/status`.
- `src/controllers/statusController.js`: controlador del endpoint.
- `src/services/dbService.js`: conexión mock a BD, lista para reemplazar por driver real.
- `src/server.js`: arranque del servidor y carga de variables de entorno.

## Despliegue en AWS EC2
1) Empaqueta o clona el repo en la instancia.
2) Configura variables de entorno (`.env`).
3) Instala dependencias:
```bash
cd backend
npm install --production
```
4) Arranca el servicio (ej. con `pm2` o `systemd`):
```bash
PORT=8080 node src/server.js
```
5) Configura el security group para permitir el puerto expuesto (o tras un ALB/NGINX).

### Despliegue en contenedor Docker (opcional)
Ejemplo rápido:
```Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY src ./src
COPY .env.example ./
CMD ["node", "src/server.js"]
```
Luego:
```bash
docker build -t backend-demo .
docker run -p 8080:8080 --env-file .env backend-demo
```

## CI/CD con GitHub Actions
Workflow: `.github/workflows/deploy-backend.yml` (push a `main`).
Variables/secretos requeridos:
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`
- `EC2_HOST`, `EC2_USER`, `EC2_KEY` (clave privada SSH en Base64 o texto) y opcional `EC2_PORT`
- `TARGET_PATH` ruta remota para desplegar.

## Integración con el frontend
- Define `FRONTEND_ORIGIN` con la URL del frontend para habilitar CORS.
- El frontend consume `VITE_API_URL` que debe apuntar a este backend (`https://api.mi-dominio.com/api`).
