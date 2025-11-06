// server.mjs
import { createServer } from 'node:http';
import * as fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, 'interface');
const domainDir = path.join(__dirname, 'domain');

// función para determinar el Content-Type según extensión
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

const server = createServer((req, res) => {
    let filePath;

    if (req.url.startsWith("/domain/")) {
        filePath = path.join(__dirname, req.url);
    } else {
        filePath = path.join(publicDir, req.url === '/' ? 'index.html' : req.url);
    }

    //Contempla errores por rutas mal definidas
    if (
        !(filePath.startsWith(publicDir) || filePath.startsWith(path.join(__dirname, 'domain')))
    ) {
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

server.listen(3000, '127.0.0.1', () => {
    console.log('Listening on http://127.0.0.1:3000');
});
