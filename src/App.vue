<template>
  <div class="container">
    <h1>Registro de Usuarios</h1>

    <form @submit.prevent="crearUsuario">
      <input v-model="nombre" type="text" placeholder="Nombre" required />
      <input v-model="edad" type="text" placeholder="Edad" required />
      <button type="submit">Guardar</button>
    </form>

    <h2>Usuarios Registrados</h2>
    <ul>
      <li v-for="u in usuarios" :key="u._id">
        {{ u.nombre }} - {{ u.edad }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const nombre = ref("");
const edad = ref("");
const usuarios = ref([]);

// Cargar usuarios ya creados
const cargarUsuarios = async () => {
  const res = await axios.get("http://localhost:3000/usuarios");
  usuarios.value = res.data;
};

// Crear un nuevo usuario
const crearUsuario = async () => {
  await axios.post("http://localhost:3000/usuarios", {
    nombre: nombre.value,
    edad: edad.value,
  });
  nombre.value = "";
  edad.value = "";
  await cargarUsuarios();
};

onMounted(cargarUsuarios);
</script>

<style>
.container {
  max-width: 400px;
  margin: 50px auto;
  text-align: center; 
}

ul {
  list-style-type: disc;   
  padding-left: 20px;      
  text-align: left;        
}
input {
  display: block;
  width: 100%;
  margin: 8px 0;
  padding: 8px;
}
button {
  padding: 10px 15px;
  background: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}
</style>
