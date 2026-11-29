const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
try { process.loadEnvFile('.env'); } catch (erro) { if (erro.code !== 'ENOENT') throw erro; }
const porta = process.env.PORT || 3000;
const arquivos = {
  '/': ['index.html', 'text/html'],
  '/assets/css/style.css': ['assets/css/style.css', 'text/css'],
  '/assets/js/script.js': ['assets/js/script.js', 'text/javascript']
};
http.createServer((req, res) => {
  const arquivo = arquivos[req.url.split('?')[0]];
  if (!arquivo) { res.writeHead(404); return res.end('Não encontrado'); }
  fs.readFile(path.join(__dirname, 'public', arquivo[0]), (erro, dados) => {
    if (erro) { res.writeHead(500); return res.end('Erro interno'); }
    res.writeHead(200, {'Content-Type': arquivo[1] + '; charset=utf-8'});
    res.end(dados);
  });
}).listen(porta, '0.0.0.0', () => console.log(`http://localhost:${porta}`));
