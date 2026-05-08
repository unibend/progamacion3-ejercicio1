const express = require('express');
const path = require('path');
const fs = require('fs'); // Movido al inicio para mayor claridad
const app = express();

// Middleware para procesar datos de formularios (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// Variable temporal en memoria para almacenar el último animal ingresado
let ultimoAnimal = '';

// Ruta GET para la página inicial (Vista 1)
app.get('/', (req, res) => {
    // Enviamos el archivo index.html
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Ruta POST para recibir el formulario
app.post('/animal', (req, res) => {
    // Obtenemos el nombre del animal del cuerpo de la petición (POST)
    ultimoAnimal = req.body.animal;

    // Patrón Post/Redirect/Get (PRG):
    // En lugar de devolver HTML directamente en la respuesta POST, 
    // redirigimos al usuario a una nueva ruta GET (/resultado).
    res.redirect('/resultado');
});

// Ruta GET para mostrar el resultado (Vista 2)
app.get('/resultado', (req, res) => {
    // Leemos el archivo HTML de la Vista 2
    const resultadoPath = path.join(__dirname, 'views', 'resultado.html');
    
    fs.readFile(resultadoPath, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error interno del servidor');
        }
        
        // Usamos una expresión regular (gi) para que sea global e insensible a mayúsculas
        // Así funcionará tanto si el HTML tiene {{ANIMAL}} como {{animal}}
        const htmlDinamico = data.replace(/\{\{ANIMAL\}\}/gi, ultimoAnimal || 'Ninguno');
        
        // Enviamos el HTML ya modificado al cliente
        res.send(htmlDinamico);
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
