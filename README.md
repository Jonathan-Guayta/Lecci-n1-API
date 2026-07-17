# Consumo de la API JSONPlaceholder con TypeScript

## Descripción

Este proyecto es una aplicación web sencilla desarrollada con **HTML** y **TypeScript** que consume la API pública de **JSONPlaceholder** utilizando el método `fetch`.

La aplicación permite realizar operaciones CRUD simuladas sobre el recurso **/posts**, incluyendo:

- Obtener todas las publicaciones.
- Consultar una publicación por su ID.
- Filtrar publicaciones por usuario.
- Crear una nueva publicación.
- Actualizar el título de una publicación.
- Eliminar una publicación (simulación).
- Gestionar errores de conexión y respuestas HTTP.

> **Nota:** JSONPlaceholder simula las operaciones de creación, actualización y eliminación. Los cambios no se almacenan de forma permanente.

---

# Estructura del proyecto

```
proyecto/
│
├── index.html
├── app.ts
├── app.js
├── Dockerfile
├── nginx.conf
└── README.md
```

---

# Requisitos

- Node.js 18 o superior
- TypeScript
- Docker (opcional)

---

# Instalación

## 1. Clonar el proyecto

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar al proyecto

```bash
cd proyecto
```

---

## 2. Instalar TypeScript

Si no está instalado:

```bash
npm install -g typescript
```

---

## 3. Compilar el archivo TypeScript

```bash
tsc app.ts
```

Se generará automáticamente:

```
app.js
```

---

## 4. Ejecutar la aplicación

Abrir el archivo

```
index.html
```

en cualquier navegador moderno.

---

# Dockerización

## 1. Crear el Dockerfile

```Dockerfile
FROM nginx:alpine

COPY . /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
```

---

## 2. Crear el archivo nginx.conf

```nginx
server {

    listen 80;

    server_name localhost;

    root /usr/share/nginx/html;

    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

}
```

---

## 3. Construir la imagen

Dentro de la carpeta del proyecto ejecutar:

```bash
docker build -t jsonplaceholder-app .
```

---

## 4. Ejecutar el contenedor

```bash
docker run -d -p 8080:80 jsonplaceholder-app
```

---

## 5. Abrir la aplicación

Abrir el navegador en:

```
http://localhost:8080
```

---

# Funciones utilizadas

## obtenerPosts()

Realiza una petición **GET** al recurso `/posts` para obtener todas las publicaciones disponibles.

Utiliza:

- `fetch()`
- `async/await`
- Manejo de errores con `try/catch`

---

## buscarPost()

Obtiene el identificador ingresado por el usuario y consulta una publicación específica mediante:

```
GET /posts/{id}
```

Si existe, muestra únicamente esa publicación.

---

## filtrarUsuario()

Consulta únicamente las publicaciones pertenecientes a un usuario.

Utiliza el parámetro:

```
GET /posts?userId=1
```

Mostrando únicamente las publicaciones del usuario indicado.

---

## crearPost()

Envía una solicitud:

```
POST /posts
```

con la información ingresada por el usuario.

Se envía un objeto JSON con:

- userId
- title
- body

La API devuelve el objeto creado de forma simulada.

---

## actualizarTitulo()

Actualiza únicamente el título de una publicación mediante:

```
PATCH /posts/{id}
```

En el cuerpo de la solicitud se envía únicamente el nuevo título.

---

## eliminarPost()

Realiza una petición:

```
DELETE /posts/{id}
```

La API responde correctamente simulando la eliminación de la publicación.

---

## mostrarPosts()

Recibe un arreglo de publicaciones y genera dinámicamente el HTML para mostrarlas en pantalla.

Cada publicación muestra:

- ID
- Usuario
- Título
- Contenido

---

## mostrarError()

Muestra un mensaje de error cuando ocurre alguno de los siguientes casos:

- Error de conexión.
- Respuesta HTTP incorrecta.
- Recurso inexistente.

---

# Métodos HTTP utilizados

| Método | Descripción |
|---------|-------------|
| GET | Obtener publicaciones |
| POST | Crear una publicación |
| PATCH | Actualizar parcialmente una publicación |
| DELETE | Eliminar una publicación (simulada) |

---

# Tecnologías utilizadas

- HTML5
- CSS3
- TypeScript
- JavaScript
- Fetch API
- JSONPlaceholder
- Docker
- Nginx

---

# API utilizada

https://jsonplaceholder.typicode.com/

Recurso utilizado:

```
https://jsonplaceholder.typicode.com/posts
```

---

# Autor

Jonathan Guayta
