// IMPORTO LOS MÓDULOS DE TERCEROS (Tema 3)
const express = require('express');
const morgan = require('morgan');
const fs = require('node:fs').promises;
const path = require('node:path');


// CREO UNA INSTANCIA DEL FRAMEWORK WEB (Tema 6)
const app = express();

// 3. CONFIGURO EL MOTOR DE VISTAS (Tema 6)
// Le digo a Express que el motor para renderizar HTML es "pug"
app.set('view engine', 'pug');

// 4. MIDDLEWARE GLOBALES (Tema 6)
// Inyecto (Morgan)
app.use(morgan('dev'));
// Inyecto el JSON que envío a los clientes
app.use(express.json());

// Inyecto el módulo de Express para formularios HTML
app.use(express.urlencoded({ extended: true }));

// 5. ENRUTADOR PRINCIPAL (Vista de Bienvenida)
app.get('/',  async (req, res) => {
    try {
        const rutaArchivo = path.join(__dirname, 'data', 'alumnos.json');
        const contenido = await fs.readFile(rutaArchivo, 'utf-8');
        const lista = JSON.parse(contenido);

        // Renderizo la vista dinámica y le paso los alumnos
        res.render('panel', { listaAlumnos: lista });
    } catch (error) {
        res.status(500).send('Error al cargar el panel');
    }
});

// Importo el enrutador de estudiantes
const estudiantesRouter = require('./routes/api-estudiantes');
// Delego el tráfico de esa ruta al enrutador
app.use('/api/estudiantes', estudiantesRouter);

// 6. ARRANCO EL SERVIDOR
const port = 3000;
app.listen(port, () => {
    console.log(`SISTEMA: Plataforma UNED - inicializada en http://localhost:${port}`);
});
