// Anuario 2026 · Quinto Elemento
// Sin paquetes de terceros. Ejecutar en Node.js 20 o posterior.
const fs = require('node:fs');
const path = require('node:path');
const { Script } = require('node:vm');
const src = path.join(__dirname, 'anuario');
const out = path.join(__dirname, 'salida');
const read = name => fs.readFileSync(path.join(src, name), 'utf8');

// El archivo de escritorio tiene los scripts, las fuentes y los textos incorporados.
// Fotos, originales de las páginas y películas se leen de la carpeta anuario.
function prepararLocal() {
  const cuerpo = name => read(name).replace(/^export /gm, '');
  const textos = {};
  for (const name of fs.readdirSync(path.join(src, 'media', 'pages')).sort()) {
    if (name.endsWith('.json')) {
      const file = 'media/pages/' + name;
      textos[file] = JSON.parse(read(file));
    }
  }
  const js = [
    "(() => { 'use strict';",
    'const pages = (() => {', cuerpo('pages.js'), 'return pages; })();',
    'const {Paper, ease} = (() => {', cuerpo('paper.js'), 'return {Paper, ease}; })();',
    'const textos = ' + JSON.stringify(textos).replace(/</g, '\\u003c') + ';',
    'for (const entry of pages) if (entry.transcript) entry.content = textos[entry.transcript];',
    read('reader.js').replace(/^import [^\r\n]*;[ \t]*\r?$/gm, ''),
    '})();'
  ].join('\n').replace(/<\/script/gi, '<\\/script');
  new Script(js, { filename: 'Abrir_Anuario.html' });
  const style = read('styles.css').replace(/url\(['"]?(type\/[\w.-]+\.woff)['"]?\)/g, (_, name) =>
    'url("data:font/woff;base64,' + fs.readFileSync(path.join(src, name)).toString('base64') + '")'
  );
  const html = read('index.html')
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="./anuario/">')
    .replace(/<link rel="modulepreload"[^>]*>/g, '')
    .replace(/<link rel="preload"[^>]+as="font"[^>]*>/g, '')
    .replace('<link rel="stylesheet" href="styles.css">', () => '<style>\n' + style + '\n</style>')
    .replace('<script type="module" src="reader.js"></script>', '')
    .replace('</body>', () => '<script>\n' + js + '\n</script>\n</body>');
  if (!html.includes(js) || !html.includes(style) || html.includes('type="module"')) {
    throw new Error('Cambió la estructura de index.html. Revisá el generador local.');
  }
  fs.writeFileSync(path.join(__dirname, 'Abrir_Anuario.html'), html);
  console.log('Listo. Abrí Abrir_Anuario.html desde la carpeta del proyecto.');
}

function prepararVercel() {
  // Solo se entrega a Vercel la carpeta generada "salida".
  // En producción y si falta VERCEL_ENV, se genera únicamente este aviso.
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out);
  if (process.env.VERCEL_ENV === 'preview') {
    fs.cpSync(src, out, { recursive: true });
    console.log('Preview · anuario completo en salida');
    return;
  }
  fs.writeFileSync(path.join(out, 'index.html'), [
    '<!doctype html><html lang="es-UY"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="robots" content="noindex,nofollow,noarchive">',
    '<title>Edición privada</title>',
    '<style>body{background:#03122a;color:#fff;display:grid;place-items:center;',
    'min-height:100vh;margin:0;font:500 1.15rem/1.5 system-ui;text-align:center}',
    'main{padding:2rem}main:before{content:"";display:block;width:2.7rem;',
    'height:3px;margin:0 auto 1.3rem;background:#f9c718}</style>',
    '</head><body><main>Esta edición es de acceso privado.</main></body></html>'
  ].join('\n'));
  console.log('Solo aviso de acceso privado. El anuario queda fuera de la salida.');
}

if (process.argv.includes('--local')) prepararLocal();
else prepararVercel();
