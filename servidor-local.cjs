// Vista local con origen HTTP para el reproductor integrado de YouTube.
// Ejecutar con Node.js. La carpeta publicada en Vercel no incluye este archivo.
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {spawn}=require('node:child_process');
const home=fs.realpathSync(path.join(__dirname,'anuario'));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.woff':'font/woff','.mp4':'video/mp4','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png'};
const host='127.0.0.1';
const server=http.createServer((req,res)=>{
  function error(code){res.writeHead(code);res.end()}
  if(req.headers.host!==host+':'+server.address().port)return error(403);
  if(!['GET','HEAD'].includes(req.method))return error(405);
  let file,st;
  try{
    const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    file=fs.realpathSync(path.join(home,name==='/'?'index.html':name));
    if(!file.startsWith(home+path.sep))return error(404);
    st=fs.statSync(file);
  }catch{return error(404)}
  const mime=types[path.extname(file).toLowerCase()];
  if(!mime||!st.isFile())return error(404);
  res.setHeader('Content-Type',mime);
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Accept-Ranges','bytes');
  let start=0,end=st.size-1;
  if(req.headers.range){
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
    if(!range)return error(416);
    start=Number(range[1]);
    if(range[2])end=Math.min(end,Number(range[2]));
    if(start>end)return error(416);
    res.statusCode=206;
    res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+st.size);
  }
  res.setHeader('Content-Length',end-start+1);
  if(req.method==='HEAD')return res.end();
  const stream=fs.createReadStream(file,{start,end});
  stream.on('error',()=>res.destroy());
  res.on('close',()=>stream.destroy());
  stream.pipe(res);
});
server.listen(0,host,()=>{
  const url='http://'+host+':'+server.address().port+'/';
  console.log('Anuario 2026    '+url);
  console.log('Dejá abierta esta ventana mientras leés el anuario. Presioná Ctrl+C para terminar.');
  if(process.argv.includes('--abrir')){
    const app=process.platform==='win32'?'explorer.exe':process.platform==='darwin'?'open':'xdg-open';
    spawn(app,[url],{stdio:'ignore'}).on('error',()=>console.log('Abrí la dirección que aparece arriba en tu navegador.'));
  }
});
