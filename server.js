import { WebSocketServer } from 'ws';
import http from 'http';
import fs from 'fs';
import path from 'path';

const server = http.createServer((req, res) => {
  let filePath = './public' + (req.url === '/' ? '/index.html' : req.url);
  const ext = path.extname(filePath);

  if (!ext) filePath += '.html';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    res.writeHead(200);
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });

wss.on('connection', ws => {
  console.log('New client connected');

  ws.on('message', message => {
    wss.clients.forEach(client => {
      if (client.readyState === 1) {
        client.send(message.toString());
      }
    });
  });

  ws.on('close', () => console.log('Client disconnected'));
});

server.listen(3000, () => {
  console.log('Server started on http://localhost:3000');
});
