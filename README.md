# 🎨 Frontend — ZTRACK (React + TailwindCSS)

Interfaz web desarrollada como parte de la **Prueba Técnica de Programador Junior - ZGROUP**.  
Construida con **React** y **TailwindCSS**, esta aplicación permite interactuar con el backend (FastAPI + MongoDB) para gestionar estudiantes: crear, listar, actualizar y eliminar.

---

## 🚀 Tecnologías utilizadas

| Componente | Tecnología | Descripción |
|-------------|-------------|-------------|
| **Framework** | React | Biblioteca para interfaces dinámicas |
| **Estilos** | TailwindCSS | Framework de CSS utilitario |
| **API Client** | fetch (nativo) | Comunicación con el backend FastAPI |
| **Ecosistema** | Node.js + npm | Entorno de ejecución y gestor de dependencias |

---

## ⚙️ Instalación y ejecución

### 1️⃣ Clonar el repositorio o entrar en la carpeta del frontend
```bash
cd frontend
```
###  2️⃣ Instalar dependencias
```
npm install
```
###  3️⃣ Configurar el backend (si aún no lo hiciste)
```
Asegúrate de que el backend (FastAPI) esté corriendo en:
```
```
http://127.0.0.1:8000
Puedes modificar la URL base en src/api.js si el backend corre en otro puerto o servidor.
```

### 4️⃣ Ejecutar el proyecto React
```
npm start
El servidor de desarrollo se ejecutará en:
👉 http://localhost:3000
```
###  🧩 Estructura del proyecto
```
frontend/
 ├── public/
 │   └── index.html
 ├── src/
 │   ├── api.js               # Funciones para consumir la API FastAPI
 │   ├── App.js               # Componente principal
 │   ├── CreateStudent.jsx    # Formulario de creación
 │   ├── StudentList.jsx      # Tabla con lista de estudiantes
 │   ├── index.css            # TailwindCSS importado
 │   └── index.js             # Punto de entrada
 ├── package.json
 └── README.md
 ```
###  🖥️ Funcionalidades

✅ Listar estudiantes
Muestra una tabla con todos los estudiantes registrados, incluyendo sus notas, promedio y estado (Aprobado/Desaprobado).

✅ Crear estudiante
Formulario con validaciones básicas para registrar un nuevo estudiante (DNI único, nombre, notas).

✅ Actualizar estudiante
Permite editar un registro existente en un modal con todos los campos.

✅ Eliminar estudiante
Opción de eliminar estudiantes directamente desde la tabla.

✅ Estado visual automático
El sistema muestra:

🟢 “Aprobado” si el promedio > 13

🔴 “Desaprobado” si el promedio ≤ 13

### 🧮 Ejemplo de conexión con el backend (src/api.js)
 ```
const API_URL = "http://127.0.0.1:8000";

export async function listStudents() {
  const res = await fetch(`${API_URL}/student`);
  return res.json();
}

export async function createStudent(data) {
  const res = await fetch(`${API_URL}/student`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Error al crear");
  return res.json();
}

export async function updateStudent(id, data) {
  const res = await fetch(`${API_URL}/student/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Error al actualizar");
  return res.json();
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_URL}/student/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar");
}
 ```
##  🎨 TailwindCSS
### 1️⃣ Instalación
npm install -D tailwindcss postcss autoprefixer
### 2️⃣ Inicialización
npx tailwindcss init -p
### 3️⃣ Configuración (tailwind.config.js)
 ```
content: [
  "./src/**/*.{js,jsx,ts,tsx}",
],
theme: {
  extend: {},
},
plugins: [],
 ```
###  4️⃣ Importar en tu CSS principal (src/index.css)
 ```
@tailwind base;
@tailwind components;
@tailwind utilities;
 ```
# 🧠 Uso de IA (AI_USAGE)
## 💡 Herramienta
### ChatGPT (GPT-5 - OpenAI)

###  🤖 Apoyo recibido
Creación del CRUD visual con React y TailwindCSS.

Estructuración del proyecto (App.js, StudentList.jsx, CreateStudent.jsx).

Manejo de formularios controlados en React.

Implementación de estados visuales (Aprobado / Desaprobado).

Asistencia en la depuración de errores 422 y problemas de conexión al backend.

Configuración correcta de TailwindCSS v3 y PostCSS.

###  ⚙️ Decisiones personales
Uso de fetch nativo en lugar de Axios.

Diseño minimalista centrado con clases Tailwind.

Separación de componentes (CreateStudent y StudentList).

Validaciones básicas y reseteo de formulario después de guardar.

###  📦 Próximas mejoras
Agregar paginación y búsqueda de estudiantes.

Añadir filtros por estado (Aprobado / Desaprobado).

Implementar un modal de confirmación antes de eliminar.

Migrar a Vite para compilación más rápida.

Integrar Notificaciones (Toast) de éxito/error.

###  🧾 Autor
Desarrollado por: Gian Pool
###  📅 Fecha: Octubre 2025
###  🏢 Para: ZGROUP — Prueba Técnica Programador Junior
###  📧 Contacto: gian.pool.dev@gmail.com
### 💻 GitHub: https://github.com/


---