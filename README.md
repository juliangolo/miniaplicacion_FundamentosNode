# Plataforma UNED

## Descripción del mini proyecto
Este repositorio contiene la mini aplicación de todo lo estudiado en Fundamentos de programción de NodeJs. Es una aplicación Full-Stack básica realizada con una arquitectura modular, renderizado de vistas del lado del servidor, y una API RESTful conectada a un archivo JSON local.

## Temario Aplicado
La mini aplicación consolida los siguientes temas del temario oficial:

* **Tema 2 (Asincronia):** Implementación del Event Loop y operaciones no bloqueantes mediante el uso de `async/await` para evitar el bloqueo del hilo principal.
* **Tema 3 (Módulos):** El código se ha realizado mediante el estandar `CommonJS`, aislando el enrutador de la API del archivo principal usando `require` y `module.exports`.
* **Tema 4 (Eventos y File System):** Lectura y escritura de estructura I/0 utilizando el módulo nativo `node:fs` para persistir los datos en un archivo formato JSON. 
* **Tema 5 y 6 (Red y Express):** Creación del servidor web. Sustitución del enrutamiento HTTP por el framework `Express`.
* **Middleware y Body Parsing:** Captura del tráfico entrante y decodificación de formularios HTML al objeto `req.body`.
* **Motor de Vistas:** Renderizado dinámico de la interfaz gráfica a través de plantillas utilizando `Pug`.

## Instrucciones de uso
1. Clonar el repositorio en entorno local.
2. Instalar las dependencias de la mini aplicación (no incluidas en el repositorio gracias a .gitignore) ejecuntando:
```bash
npm install
```
3. Arrancar el servidor
```bash
node app.js
```
4. Acceder al panel desde el navegador web en:
http://localhost:3000


