// IMPORTO LOS MÓDULOS DE TERCEROS (Tema 3)
const express = require('express');
const morgan = require('morgan');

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

// 5. ENRUTADOR PRINCIPAL (Vista de Bienvenida)
app.get('/', (req, res) => {
    res.json({
        sistema: "Plataforma UNED",
        estado: "Activo",
        version: "1.0.0"
    });
});

// (Aquí conectare los enrutadores de la API en el próximo paso)

// 6. ARRANCO EL SERVIDOR
const port = 3000;
app.listen(port, () => {
    console.log(`SISTEMA: Plataforma UNED - inicializada en http://localhost:${port}`);
});
