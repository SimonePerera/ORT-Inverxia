// src/interface/util.js
import { Usuario } from "../domain/entities/usuario.js";

export function verificarAutenticacion() {
  if (!localStorage.getItem("usuario")) {
    window.location.href = "/login";
    return null;
  }
  return true;
}

export function obtenerUsuarioActual() {
  const usuarioData = localStorage.getItem("usuario");
  if (!usuarioData) return null;

  try {
    return Usuario.fromJSON(JSON.parse(usuarioData));
  } catch (error) {
    console.error("Error al parsear usuario:", error);
    return null;
  }
}

export async function actualizarUsuario(usuario) {
  localStorage.setItem("usuario", JSON.stringify(usuario));

  if (!usuario) {
    console.warn("No hay sesión activa.");
    return;
  }

  try {
    const respuesta = await fetch("/updateUser", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario),
    });

    const data = await respuesta.json();

    if (respuesta.ok) {
      console.log("Usuario actualizado:", data.mensaje);
    } else {
      console.error("Error al actualizar:", data.mensaje);
    }
  } catch (error) {
    console.error("Error de conexión:", error);
  }
}

export function cerrarSesion() {
  const usuario = obtenerUsuarioActual();
  if (usuario) {
    actualizarUsuario(usuario);
  }
  localStorage.clear();
  window.location.href = "/login";
}

export function cargarNombreUsuario(elementId) {
  const usuario = obtenerUsuarioActual();
  if (usuario) {
    const elemento = document.getElementById(elementId);
    if (elemento) {
      elemento.textContent = usuario.getNombre();
    }
  }
}
