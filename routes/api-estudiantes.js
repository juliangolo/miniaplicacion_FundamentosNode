// 1. Importo Express
const express = require('express');

// 2. Importo módulos nativos para leer el archivo (Tema 4)
const fs = require('node:fs').promises;
const path = require('node:path');

// 3. Llamo a la miniaplicación (Enrutador)
const router = express.Router();

// 4. Ruta GET para obtener todos los estudiantes
// Uso async/await porque voy a leer los archivos
router.get('/', async (req, res) => {
    try {
        // Uso __dirname para crear una ruta absoluta
        const rutaArchivo = path.join(__dirname, '../data/alumnos.json');
        const contenido = await fs.readFile(rutaArchivo, 'utf-8')

        // Convierto el texto a Objeto JS
        const alumnos = JSON.parse(contenido);

        // Devuelvo los datos en formato JSON
        res.json(alumnos);
    } catch (error) {
        res.status(500).json({ error: 'Error al leer el archivo' });
    }
});

// 5. Ruta POST para matricular un nuevo estudiante
router.post('/', async (req, res) => {
    try {
        // 1. Extraigo los datos del cliente (el JSON entrante)
        const nuevoEstudiante = req.body;

        // 2. Leo la base de datos actual (Tema 4)
        const rutaArchivo= path.join(__dirname, '../data/alumnos.json');
        const contenido = await fs.readFile(rutaArchivo, 'utf-8');
        const alumnos = JSON.parse(contenido);

        // 3. Calculo el nuevo ID seguro
        // Extraigo un array solo con los IDs numéricos
        const ids = alumnos.map(alumno => alumno.id);
        // Genero el ID autoincremental
        const nuevoId = Math.max(...ids) + 1;

        // 4. Asigno el ID al objeto del nuevo estudiante
        nuevoEstudiante.id = nuevoId;

        // 5. Agrego el nuevo estudiante al array
        alumnos.push(nuevoEstudiante);

        // 6. Convierto todo el array de vuelta a texto plano (Tema 5/6)
        // Uso null, 2 para mantener la tabulación en el archivo
        const textoActualizado = JSON.stringify(alumnos, null, 2);

        // 7. Sobreescribo el archivo (Tema 4)
        await fs.writeFile(rutaArchivo, textoActualizado);

        // 8. Respondo al cliente con un código HTTP 201 (Creado)
        res.status(201).json(nuevoEstudiante);
    } catch (error) {
        res.status(500).json({ error: 'Error al matricular el estudiante' });
    }
});

// 6. Exporto el módulo para que app.js pueda usarlo
module.exports = router;
