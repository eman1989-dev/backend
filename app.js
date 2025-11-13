// backend/app.js
import express from "express";
import connectDB from "./db/db.js";
import cors from "cors";
import usuariosRoutes from "./routes/usuarios.js";
import timerRoutes from "./routes/timerRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// 🔹 Conectar a la base de datos
connectDB();

// 🔹 Configurar CORS
const allowedOrigins = [
  "http://localhost:5173",                     // desarrollo local
  "https://aquaguard-expotec.netlify.app",     // producción (Netlify)
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("No permitido por CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// 🔹 Middleware para leer JSON
app.use(express.json());

// 🔹 Rutas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/timers", timerRoutes);

// 🔹 Ruta de prueba
app.get("/", (req, res) => {
  res.send("✅ Servidor funcionando correctamente.");
});

// 🔹 Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en el puerto ${PORT}`);
});
