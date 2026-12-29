import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('public'),port=Number(process.env.PORT)||3000;
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8','.xml':'application/xml','.mp4':'video/mp4','.webm':'video/webm'};
createServer(async(req,res)=>{
 try{
   const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   let file=resolve(root,'.'+pathname);if(file!==root&&!file.startsWith(root+sep))throw Error();
   if((await stat(file)).isDirectory())file=resolve(file,'index.html');
   res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'});
   res.end(await readFile(file));
 }catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(resolve(root,'404.html')))}
}).listen(port,()=>console.log('Preview: http://localhost:'+port));
