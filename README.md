# Dashboard

Proyecto generado con [Angular CLI](https://github.com/angular/angular-cli) versión **16.2.16**.  
Incluye un servidor mock con [json-server](https://github.com/typicode/json-server) para simular una API REST.

---

## Scripts disponibles

En la raíz del proyecto puedes ejecutar:

### `npm start`

Inicia la aplicación en modo desarrollo en [http://localhost:4200](http://localhost:4200).

### `npm run build`

Compila la aplicación para producción en la carpeta `dist/`.

### `npm run watch`

Compila la aplicación en modo desarrollo y vuelve a compilar cuando detecta cambios.

### `npm test`

Ejecuta las pruebas unitarias con [Karma](https://karma-runner.github.io).

### `npm run mock`

Ejecuta la aplicación Angular **junto con el servidor mock** en paralelo.

- Angular: [http://localhost:4200](http://localhost:4200)
- API mock (json-server): [http://localhost:3000](http://localhost:3000)

---

## Dependencias principales

- **Angular 16.2.x** → Framework principal
- **RxJS ~7.8.0** → Librería para programación reactiva
- **json-server ^1.0.0-beta.3** → Mock de API REST
- **Concurrently ^9.2.0** → Para ejecutar procesos en paralelo (Angular + Mock API)

---

## Requisitos previos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión recomendada: >= 18)
- [npm](https://www.npmjs.com/) (incluido con Node.js)
- Angular CLI (instalar globalmente con `npm install -g @angular/cli`)

---

## Cómo empezar

1. Clona el repositorio:

   ```bash
   git clone https://github.com/esdrasMH/dashboard.git
   cd dashboard
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor con mock API:

   ```bash
   npm run mock
   ```

4. Abre en tu navegador:

- Angular: [http://localhost:4200](http://localhost:4200)
- API mock (json-server): [http://localhost:3000](http://localhost:3000)
