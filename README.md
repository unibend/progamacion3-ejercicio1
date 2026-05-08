# Descubrimiento Animal - Express App 🐾

Una aplicación web minimalista construida con **Node.js** y **Express.js** que demuestra el uso del patrón de diseño **Post/Redirect/Get (PRG)** y diseño moderno con CSS oscuro.

## 🚀 Cómo funciona el script

La aplicación funciona mediante un flujo de comunicación cliente-servidor estructurado de la siguiente manera:

1.  **Vista Inicial (`/`)**: El usuario accede a una interfaz oscura y minimalista donde se le pregunta por su animal favorito.
2.  **Captura de Datos (`POST /animal`)**: Al enviar el formulario, el servidor recibe el nombre del animal.
3.  **Redireccionamiento (PRG)**: En lugar de mostrar el resultado directamente, el servidor intercepta la petición y redirige al navegador a una nueva ruta. Esto evita que el formulario se reenvíe si el usuario refresca la página.
4.  **Vista de Resultado (`GET /resultado`)**: El servidor lee dinámicamente el archivo HTML de resultados e inyecta el nombre del animal procesado antes de enviarlo al cliente.

## 🛠️ Tecnologías Utilizadas

*   **Backend**: Node.js & Express.js
*   **Frontend**: HTML5 & CSS3 (Vanilla)
*   **Estética**: Dark Mode, Glassmorphism, CSS Variables, Keyframe Animations.

## 📂 Estructura del Proyecto

```text
.
├── views/
│   ├── index.html       # Interfaz del formulario principal
│   └── resultado.html   # Interfaz dinámica de resultados
├── server.js            # Lógica del servidor y rutas
├── package.json         # Dependencias y scripts
└── .gitignore           # Archivos excluidos de Git
```

## 📦 Instalación y Uso

1.  **Clonar el repositorio** (o descargar los archivos):
    ```bash
    git clone <url-del-repo>
    cd Ejercicio-1
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

3.  **Iniciar la aplicación**:
    ```bash
    npm start
    ```

4.  **Acceder al navegador**:
    Abre tu navegador en `http://localhost:3000`

---
Desarrollado con ❤️ para Programación 3.
