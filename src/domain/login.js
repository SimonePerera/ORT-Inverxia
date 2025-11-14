// Mostrar / ocultar contraseña
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const iconoPassword = document.getElementById("iconoPassword");

togglePassword.addEventListener("click", () => {
    const tipo = passwordInput.type === "password" ? "text" : "password";
    passwordInput.type = tipo;
    iconoPassword.classList.toggle("bi-eye");
    iconoPassword.classList.toggle("bi-eye-slash");
});

export function cargarDatos(data) {
    localStorage.setItem("usuario", JSON.stringify(data));
}


// Login simulado
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    const respuesta = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, password }),
    });

    const data = await respuesta.json();
    const mensaje = document.getElementById("mensaje");

    if (respuesta.ok) {
        mensaje.textContent = data.mensaje;
        mensaje.className = "text-success";
        cargarDatos(data.usuario);
        window.location.href = "/";
    } else {
        mensaje.textContent = data.mensaje;
        mensaje.className = "text-danger";
    }
});

