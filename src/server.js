// server.mjs
import { createServer } from "node:http";
import * as fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Usuario } from "./domain/entities/usuario.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FILE_PATH = path.join(__dirname, "users.json");

const publicDir = path.join(__dirname, "interface");
const domainDir = path.join(__dirname, "domain");

// Función para determinar el Content-Type según extensión
const mimeTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};

// Funciones auxiliares de usuarios
function leerUsuarios() {
  if (!fs.existsSync(FILE_PATH)) return [];
  const data = fs.readFileSync(FILE_PATH, "utf-8");
  return data ? JSON.parse(data) : [];
}

function guardarUsuarios(usuarios) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(usuarios, null, 2));
}

// --- Servidor principal ---
// ----- Auxiliares comunes -----
function enviarJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function leerBody(req, callback) {
  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => callback(body));
}

// ----- Handlers -----
// Auxiliar: validar datos de login
function validarCredenciales(usuario, password, res) {
  if (!usuario || !password) {
    enviarJSON(res, 400, { mensaje: "Faltan datos" });
    return false;
  }
  return true;
}

// Auxiliar: registrar nuevo usuario
function registrarNuevoUsuario(usuario, password, usuarios, res) {
  const nuevoUsuario = new Usuario(usuario, password, 10000);
  usuarios.push(nuevoUsuario.toJSON());
  guardarUsuarios(usuarios);
  enviarJSON(res, 200, {
    mensaje: `Usuario ${usuario} registrado exitosamente.`,
    usuario: nuevoUsuario,
  });
}

// Auxiliar: autenticar usuario existente (ahora recibe password)
function autenticarUsuario(usuario, existente, password, res) {
  if (existente.password === password) {
    enviarJSON(res, 200, {
      mensaje: `Bienvenido ${usuario}.`,
      usuario: existente,
    });
  } else {
    enviarJSON(res, 401, { mensaje: "Contraseña incorrecta." });
  }
}

// Función principal reducida
function manejarLogin(req, res) {
  leerBody(req, (body) => {
    try {
      const { usuario, password } = JSON.parse(body);

      if (!validarCredenciales(usuario, password, res)) return;

      const usuarios = leerUsuarios();
      const existente = usuarios.find((u) => u.nombre === usuario);

      if (!existente) {
        return registrarNuevoUsuario(usuario, password, usuarios, res);
      }

      return autenticarUsuario(usuario, existente, password, res);
    } catch (err) {
      console.error(err);
      enviarJSON(res, 500, { mensaje: "Error del servidor" });
    }
  });
}

function manejarUpdateUser(req, res) {
  leerBody(req, (body) => {
    try {
      const { nombre, cuenta, historial } = JSON.parse(body);

      if (!nombre || !cuenta) {
        return enviarJSON(res, 400, { mensaje: "Datos incompletos." });
      }

      const usuarios = leerUsuarios();
      const index = usuarios.findIndex((u) => u.nombre === nombre);

      if (index === -1) {
        return enviarJSON(res, 404, { mensaje: "Usuario no encontrado." });
      }

      usuarios[index].cuenta = cuenta;
      usuarios[index].historial = historial || usuarios[index].historial;
      guardarUsuarios(usuarios);

      return enviarJSON(res, 200, {
        mensaje: "Usuario actualizado correctamente.",
      });
    } catch (err) {
      console.error(err);
      return enviarJSON(res, 500, { mensaje: "Error en el servidor." });
    }
  });
}

function manejarArchivosEstaticos(req, res) {
  let filePath;
  if (req.url.startsWith("/domain/")) {
    filePath = path.join(__dirname, req.url);
  } else if (req.url.startsWith("/login")) {
    filePath = path.join(publicDir, "login.html");
  } else {
    filePath = path.join(publicDir, req.url === "/" ? "index.html" : req.url);
  }

  if (!(filePath.startsWith(publicDir) || filePath.startsWith(domainDir))) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("404 Not Found");
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

// ----- Servidor principal -----
const server = createServer((req, res) => {
  if (req.method === "POST" && req.url === "/login") {
    return manejarLogin(req, res);
  }
  if (req.method === "PUT" && req.url === "/updateUser") {
    return manejarUpdateUser(req, res);
  }
  return manejarArchivosEstaticos(req, res);
});

// Iniciar servidor
server.listen(3000, "127.0.0.1", () => {
  console.log("Listening on http://127.0.0.1:3000");
});
