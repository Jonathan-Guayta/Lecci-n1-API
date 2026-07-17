interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

const API = "https://jsonplaceholder.typicode.com/posts";

const resultado = document.getElementById("resultado") as HTMLDivElement;

function mostrarPosts(posts: Post[]): void {

    resultado.innerHTML = "";

    posts.forEach(post => {

        resultado.innerHTML += `

        <div class="post">

            <h3>${post.id} - ${post.title}</h3>

            <p><strong>Usuario:</strong> ${post.userId}</p>

            <p>${post.body}</p>

        </div>

        `;
    });

}

function mostrarError(mensaje: string): void {

    resultado.innerHTML = `<p class="error">${mensaje}</p>`;

}

async function obtenerPosts(): Promise<void> {

    try {

        const respuesta = await fetch(API);

        if (!respuesta.ok) {
            throw new Error("Error HTTP");
        }

        const datos: Post[] = await respuesta.json();

        mostrarPosts(datos);

    } catch {

        mostrarError("No fue posible obtener las publicaciones.");

    }

}

async function buscarPost(): Promise<void> {

    const id = (document.getElementById("postId") as HTMLInputElement).value;

    if (!id) return;

    try {

        const respuesta = await fetch(`${API}/${id}`);

        if (!respuesta.ok) {
            throw new Error();
        }

        const post: Post = await respuesta.json();

        mostrarPosts([post]);

    } catch {

        mostrarError("No se pudo encontrar la publicación.");

    }

}

async function filtrarUsuario(): Promise<void> {

    const userId = (document.getElementById("userId") as HTMLInputElement).value;

    if (!userId) return;

    try {

        const respuesta = await fetch(`${API}?userId=${userId}`);

        if (!respuesta.ok) {
            throw new Error();
        }

        const posts: Post[] = await respuesta.json();

        mostrarPosts(posts);

    } catch {

        mostrarError("Error al filtrar publicaciones.");

    }

}

async function crearPost(): Promise<void> {

    const userId = Number(
        (document.getElementById("nuevoUserId") as HTMLInputElement).value
    );

    const title =
        (document.getElementById("nuevoTitulo") as HTMLInputElement).value;

    const body =
        (document.getElementById("nuevoContenido") as HTMLTextAreaElement).value;

    try {

        const respuesta = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                userId,
                title,
                body
            })

        });

        if (!respuesta.ok) {
            throw new Error();
        }

        const nuevoPost: Post = await respuesta.json();

        mostrarPosts([nuevoPost]);

        alert("Publicación creada correctamente.");

    } catch {

        mostrarError("No fue posible crear la publicación.");

    }

}

async function actualizarTitulo(): Promise<void> {

    const id =
        (document.getElementById("actualizarId") as HTMLInputElement).value;

    const title =
        (document.getElementById("nuevoTituloPatch") as HTMLInputElement).value;

    try {

        const respuesta = await fetch(`${API}/${id}`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title
            })

        });

        if (!respuesta.ok) {
            throw new Error();
        }

        const post: Post = await respuesta.json();

        mostrarPosts([post]);

        alert("Título actualizado.");

    } catch {

        mostrarError("No fue posible actualizar.");

    }

}

async function eliminarPost(): Promise<void> {

    const id =
        (document.getElementById("eliminarId") as HTMLInputElement).value;

    try {

        const respuesta = await fetch(`${API}/${id}`, {

            method: "DELETE"

        });

        if (!respuesta.ok) {
            throw new Error();
        }

        resultado.innerHTML = "";

        alert("Publicación eliminada (simulación).");

    } catch {

        mostrarError("No fue posible eliminar la publicación.");

    }

}

// Se hacen visibles desde el HTML
(window as any).obtenerPosts = obtenerPosts;
(window as any).buscarPost = buscarPost;
(window as any).filtrarUsuario = filtrarUsuario;
(window as any).crearPost = crearPost;
(window as any).actualizarTitulo = actualizarTitulo;
(window as any).eliminarPost = eliminarPost;