"use strict";
const API = "https://jsonplaceholder.typicode.com/posts";
const resultado = document.getElementById("resultado");
function mostrarPosts(posts) {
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
function mostrarError(mensaje) {
    resultado.innerHTML = `<p class="error">${mensaje}</p>`;
}
async function obtenerPosts() {
    try {
        const respuesta = await fetch(API);
        if (!respuesta.ok) {
            throw new Error("Error HTTP");
        }
        const datos = await respuesta.json();
        mostrarPosts(datos);
    }
    catch {
        mostrarError("No fue posible obtener las publicaciones.");
    }
}
async function buscarPost() {
    const id = document.getElementById("postId").value;
    if (!id)
        return;
    try {
        const respuesta = await fetch(`${API}/${id}`);
        if (!respuesta.ok) {
            throw new Error();
        }
        const post = await respuesta.json();
        mostrarPosts([post]);
    }
    catch {
        mostrarError("No se pudo encontrar la publicación.");
    }
}
async function filtrarUsuario() {
    const userId = document.getElementById("userId").value;
    if (!userId)
        return;
    try {
        const respuesta = await fetch(`${API}?userId=${userId}`);
        if (!respuesta.ok) {
            throw new Error();
        }
        const posts = await respuesta.json();
        mostrarPosts(posts);
    }
    catch {
        mostrarError("Error al filtrar publicaciones.");
    }
}
async function crearPost() {
    const userId = Number(document.getElementById("nuevoUserId").value);
    const title = document.getElementById("nuevoTitulo").value;
    const body = document.getElementById("nuevoContenido").value;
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
        const nuevoPost = await respuesta.json();
        mostrarPosts([nuevoPost]);
        alert("Publicación creada correctamente.");
    }
    catch {
        mostrarError("No fue posible crear la publicación.");
    }
}
async function actualizarTitulo() {
    const id = document.getElementById("actualizarId").value;
    const title = document.getElementById("nuevoTituloPatch").value;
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
        const post = await respuesta.json();
        mostrarPosts([post]);
        alert("Título actualizado.");
    }
    catch {
        mostrarError("No fue posible actualizar.");
    }
}
async function eliminarPost() {
    const id = document.getElementById("eliminarId").value;
    try {
        const respuesta = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });
        if (!respuesta.ok) {
            throw new Error();
        }
        resultado.innerHTML = "";
        alert("Publicación eliminada (simulación).");
    }
    catch {
        mostrarError("No fue posible eliminar la publicación.");
    }
}
// Se hacen visibles desde el HTML
window.obtenerPosts = obtenerPosts;
window.buscarPost = buscarPost;
window.filtrarUsuario = filtrarUsuario;
window.crearPost = crearPost;
window.actualizarTitulo = actualizarTitulo;
window.eliminarPost = eliminarPost;
