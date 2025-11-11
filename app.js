// backend/app.js
import express from "express";
import connectDB from "./db/db.js";
import cors from "cors";
import usuariosRoutes from "./routes/usuarios.js";
import timerRoutes from "./routes/timerRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// 🔗 Conectar a la base de datos
connectDB();

// 🌍 Configurar CORS
const allowedOrigins = [
  "http://localhost:5173",                     // desarrollo local
  "https://aquaguard-expoctec.netlify.app"     // tu frontend en Netlify
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Permitir solicitudes sin origen (como Postman) o desde los orígenes permitidos
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.log("❌ Bloqueado por CORS:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// 📦 Middleware para leer JSON
app.use(express.json());

// 🚀 Rutas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/timers", timerRoutes);

// ⚙️ Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en el puerto ${PORT}`);
});

