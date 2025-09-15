const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 🔹 Conexión a MongoDB Atlas
mongoose.connect("mongodb+srv://admin:12345@cluster0.wf2llar.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Conectado a MongoDB Atlas"))
.catch(err => console.error("❌ Error de conexión:", err));

// 🔹 Modelo de Usuario
const Usuario = mongoose.model("Usuario", {
  nombre: String,
  edad: String,
});

// ------------------- Rutas CRUD -------------------

// Crear un usuario
app.post("/usuarios", async (req, res) => {
  try {
    const usuario = new Usuario(req.body);
    await usuario.save();
    res.send(usuario);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Obtener todos los usuarios
app.get("/usuarios", async (req, res) => {
  const usuarios = await Usuario.find();
  res.send(usuarios);
});

// Obtener un usuario por ID
app.get("/usuarios/:id", async (req, res) => {
  const usuario = await Usuario.findById(req.params.id);
  res.send(usuario);
});

// Actualizar un usuario por ID
app.put("/usuarios/:id", async (req, res) => {
  const usuario = await Usuario.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.send(usuario);
});

// Eliminar un usuario por ID
app.delete("/usuarios/:id", async (req, res) => {
  await Usuario.findByIdAndDelete(req.params.id);
  res.send({ message: "Usuario eliminado" });
});

// Eliminar todos los usuarios
app.delete("/usuarios", async (req, res) => {
  await Usuario.deleteMany({});
  res.send({ message: "Todos los usuarios eliminados" });
});

// Insertar usuarios masivos
app.post("/usuarios/masivo", async (req, res) => {
  const usuarios = await Usuario.insertMany(req.body);
  res.send(usuarios);
});

// ---------------------------------------------------

app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));
