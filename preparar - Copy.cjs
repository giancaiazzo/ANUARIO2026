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

if (process.argv.includes('--local')) {
  prepararLocal();
} else {
  fs.cpSync(src, out, { recursive: true });
  console.log('Anuario listo en salida/index.html');
}
