const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = path.join(__dirname, '..');
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/ar/', ['ar/index.html', 'text/html; charset=utf-8']],
  ['/ar/index.html', ['ar/index.html', 'text/html; charset=utf-8']],
  ['/blog/', ['blog/index.html', 'text/html; charset=utf-8']],
  ['/blog/index.html', ['blog/index.html', 'text/html; charset=utf-8']],
  ['/ar/blog/', ['ar/blog/index.html', 'text/html; charset=utf-8']],
  ['/ar/blog/index.html', ['ar/blog/index.html', 'text/html; charset=utf-8']],
  ['/blog.css', ['blog.css', 'text/css; charset=utf-8']],
  ['/analytics-consent.css', ['analytics-consent.css', 'text/css; charset=utf-8']],
  ['/analytics-consent.js', ['analytics-consent.js', 'text/javascript; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/script.js', ['script.js', 'text/javascript; charset=utf-8']],
  ['/guide.js', ['guide.js', 'text/javascript; charset=utf-8']],
  ['/experience.html', ['experience.html', 'text/html; charset=utf-8']],
  ['/experience.css', ['experience.css', 'text/css; charset=utf-8']],
  ['/experience.js', ['experience.js', 'text/javascript; charset=utf-8']],
  ['/vendor/three.min.js', ['vendor/three.min.js', 'text/javascript; charset=utf-8']],
  ['/vendor/GLTFLoader.js', ['vendor/GLTFLoader.js', 'text/javascript; charset=utf-8']],
  ['/blog/when-software-gets-a-new-kind-of-user/article.css', ['blog/when-software-gets-a-new-kind-of-user/article.css', 'text/css; charset=utf-8']],
  ['/blog/when-software-gets-a-new-kind-of-user/no-script.css', ['blog/when-software-gets-a-new-kind-of-user/no-script.css', 'text/css; charset=utf-8']],
  ['/blog/when-software-gets-a-new-kind-of-user/article.js', ['blog/when-software-gets-a-new-kind-of-user/article.js', 'text/javascript; charset=utf-8']],
  ['/blog/when-software-gets-a-new-kind-of-user/vintage.glb', ['blog/when-software-gets-a-new-kind-of-user/vintage.glb', 'model/gltf-binary']],
  ['/blog/when-software-gets-a-new-kind-of-user/concept.glb', ['blog/when-software-gets-a-new-kind-of-user/concept.glb', 'model/gltf-binary']],
  ['/office-assets/wood-floor.jpg', ['office-assets/wood-floor.jpg', 'image/jpeg']],
  ['/office-assets/wood-floor-normal.jpg', ['office-assets/wood-floor-normal.jpg', 'image/jpeg']],
  ['/office-assets/plaster.jpg', ['office-assets/plaster.jpg', 'image/jpeg']],
  ['/office-assets/window-view.jpg', ['office-assets/window-view.jpg', 'image/jpeg']],
  ['/office-assets/rug.jpg', ['office-assets/rug.jpg', 'image/jpeg']],
  ['/office-assets/rug-normal.jpg', ['office-assets/rug-normal.jpg', 'image/jpeg']],
  ['/office-assets/office-chair/model.glb', ['office-assets/office-chair/model.glb', 'model/gltf-binary']],
  ['/office-assets/avatar/model.glb', ['office-assets/avatar/model.glb', 'model/gltf-binary']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
  ['/favicon.ico', ['favicon.ico', 'image/x-icon']],
  ['/social-preview-v2.png', ['social-preview-v2.png', 'image/png']],
  ['/vendor/markdown-it.min.js', ['vendor/markdown-it.min.js', 'text/javascript; charset=utf-8']],
  ['/me.png', ['me.png', 'image/png']],
  ['/portrait.webp', ['portrait.webp', 'image/webp']],
  ['/portrait-thumb.webp', ['portrait-thumb.webp', 'image/webp']]
]);

http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const modelAsset = /^\/office-assets\/(?:modern_arm_chair_01|desk_lamp_arm_01|Sofa_01|potted_plant_02|modern_coffee_table_01)\/(?:textures\/)?[a-zA-Z0-9_.-]+\.(gltf|bin|jpg)$/.exec(pathname);
  const blogArticle = /^\/((?:ar\/)?blog\/[a-z0-9]+(?:-[a-z0-9]+)*)\/(?:index\.html)?$/.exec(pathname);
  const modelTypes = { gltf: 'model/gltf+json', bin: 'application/octet-stream', jpg: 'image/jpeg' };
  const file = files.get(pathname) || (modelAsset && [pathname.slice(1), modelTypes[modelAsset[1]]]) ||
    (blogArticle && [`${blogArticle[1]}/index.html`, 'text/html; charset=utf-8']);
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
