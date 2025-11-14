// server.mjs
import { createServer } from 'node:http';
import * as fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Usuario } from './domain/entities/user.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FILE_PATH = path.join(__dirname, "users.json");

const publicDir = path.join(__dirname, 'interface');
const domainDir = path.join(__dirname, 'domain');

// Función para determinar el Content-Type según extensión
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.json': 'application/json'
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
const server = createServer((req, res) => {

    // /login (POST)
    if (req.method === "POST" && req.url === "/login") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const { usuario, password } = JSON.parse(body);

                if (!usuario || !password) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ mensaje: "Faltan datos" }));
                }

                const usuarios = leerUsuarios();
                const existente = usuarios.find(u => u.nombre === usuario);

                if (!existente) {
                    // 🔹 Crear usuario con cuenta vacía
                    const nuevoUsuario = new Usuario(usuario, password, 10000);

                    usuarios.push(nuevoUsuario.toJSON());
                    guardarUsuarios(usuarios);


                    res.writeHead(200, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({
                        mensaje: `Usuario ${usuario} registrado exitosamente.`,
                        usuario: nuevoUsuario
                    }));
                }

                // 🔹 Usuario ya existe
                if (existente.password === password) {
                    res.writeHead(200, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({
                        mensaje: `Bienvenido ${usuario}.`,
                        usuario: existente
                    }));
                } else {
                    res.writeHead(401, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ mensaje: "Contraseña incorrecta." }));
                }

            } catch (err) {
                console.error(err);
                res.writeHead(500, { "Content-Type": "application/json" });
                return res.end(JSON.stringify({ mensaje: "Error del servidor" }));
            }
        });
        return;
    }
    // /updateUser (PUT)
    if (req.method === "PUT" && req.url === "/updateUser") {
        let body = "";
        req.on("data", chunk => (body += chunk));
        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                const { nombre, cuenta, historial } = data;

                if (!nombre || !cuenta) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ mensaje: "Datos incompletos." }));
                }

                // Leemos el archivo actual
                const usuarios = leerUsuarios();
                const index = usuarios.findIndex(u => u.nombre === nombre);

                if (index === -1) {
                    res.writeHead(404, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({ mensaje: "Usuario no encontrado." }));
                }

                // Actualizamos usuario
                usuarios[index].cuenta = cuenta;
                usuarios[index].historial = historial || usuarios[index].historial;

                guardarUsuarios(usuarios);

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ mensaje: "Usuario actualizado correctamente." }));

            } catch (err) {
                console.error(err);
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ mensaje: "Error en el servidor." }));
            }
        });
        return;
    }

    // Servir archivos estáticos 
    let filePath;

    if (req.url.startsWith("/domain/")) {
        filePath = path.join(__dirname, req.url);
    } else if (req.url.startsWith("/login")) {
        filePath = path.join(publicDir, 'login.html');
    } else {
        filePath = path.join(publicDir, req.url === '/' ? 'index.html' : req.url);
    }

    // Seguridad: evita accesos fuera de interface/domain
    if (!(filePath.startsWith(publicDir) || filePath.startsWith(domainDir))) {
        res.writeHead(403);
        return res.end("Forbidden");
    }

    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('404 Not Found');
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

// Iniciar servidor
server.listen(3000, '127.0.0.1', () => {
    console.log('Listening on http://127.0.0.1:3000');
});
