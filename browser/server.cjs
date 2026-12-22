const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = path.join(__dirname, '..');
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/ar/', ['ar/index.html', 'text/html; charset=utf-8']],
  ['/ar/index.html', ['ar/index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/script.js', ['script.js', 'text/javascript; charset=utf-8']],
  ['/guide.js', ['guide.js', 'text/javascript; charset=utf-8']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
  ['/favicon.ico', ['favicon.ico', 'image/x-icon']],
  ['/vendor/markdown-it.min.js', ['vendor/markdown-it.min.js', 'text/javascript; charset=utf-8']],
  ['/me.png', ['me.png', 'image/png']],
  ['/portrait.webp', ['portrait.webp', 'image/webp']],
  ['/portrait-thumb.webp', ['portrait-thumb.webp', 'image/webp']]
]);

http.createServer(async (req, res) => {
  const file = files.get(new URL(req.url, 'http://localhost').pathname);
  if (!file) {
    res.writeHead(404).end('Not found');
    return;
  }
  try {
    const data = await fs.readFile(path.join(root, file[0]));
    res.writeHead(200, { 'Content-Type': file[1] }).end(data);
  } catch (error) {
    console.error('Could not serve test file:', error);
    res.writeHead(500).end('Could not read test file');
  }
}).listen(Number(process.env.WEBSITE_TEST_PORT), '127.0.0.1');
