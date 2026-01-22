const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

function serveFile(filePath, res) {
  const ext = path.extname(filePath);
  const type = ext === '.jpg' ? 'image/jpeg'
             : ext === '.png' ? 'image/png'
             : ext === '.mp4' ? 'video/mp4'
             : 'application/octet-stream';

  res.writeHead(200, { 'Content-Type': type });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {

  // 🔥 SERVIR IMAGENS E VÍDEOS
  if (req.url.startsWith('/uploads')) {
    const filePath = path.join(__dirname, req.url);
    if (fs.existsSync(filePath)) {
      return serveFile(filePath, res);
    }
  }

  // 🎬 MEDIA
  if (req.method === 'GET' && req.url === '/media') {
    const media = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'data/media.json'))
    );
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(media));
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () =>
  console.log('API Cine+ rodando em http://localhost:3000')
);
