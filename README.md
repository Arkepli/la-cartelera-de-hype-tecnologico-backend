# La Cartelera de Hype Tecnológico - Backend

Este es el backend del proyecto. Está hecho con NestJS.

Requisitos previos:

Necesitas tener instalado Node.js en tu computadora. Si no lo tienes, descárgalo desde [Node.js](https://nodejs.org/) (versión 24.14.0).

## Cómo levantar el proyecto

1. Instalar las dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Esto va a descargar todas las librerías que necesita el proyecto.

2. Levantar el servidor

Una vez que se instalaron las dependencias, ejecuta:

```bash
npm run start:dev
```

El servidor va a arrancar en `http://localhost:3000`. Si ves que dice "Application is running" en la consola, ya está funcionando.

3. Verificar que funciona

Abre tu navegador y entra a `http://localhost:3000`. Deberías ver algo ahí o puedes probar con las rutas de la API (como `http://localhost:3000/api/videos`).

Comandos útiles:

- `npm run start:dev` - Levanta el servidor en modo desarrollo (se reinicia automáticamente cuando cambias algo)
- `npm run start` - Levanta el servidor en modo normal
- `npm run build` - Compila el proyecto
- `npm run lint` - Revisa que el código esté bien escrito

Problemas comunes:

Si el puerto 3000 ya está ocupado, vas a ver un error. En ese caso, cierra cualquier otro proceso que esté usando ese puerto o cambia el puerto en el archivo `main.ts`.

Si algo no funciona, borra la carpeta `node_modules` y el archivo `package-lock.json`, y vuelve a hacer `npm install`.
