// node strumenti/crea.mjs : prende l'app dalla cartella scritta in strumenti/origine.txt e prepara docs, la versione che funziona da sola.
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import{fileURLToPath}from'node:url';
const Q=path.dirname(fileURLToPath(import.meta.url)),O=path.resolve(Q,fs.readFileSync(Q+'/origine.txt','utf8').trim()),D=path.join(Q,'../docs');
const js=['a1','a2','b1','prove','vicini','motore','carta','viaggio','disegni','paesi','mappa','strada','musica','app'].map(x=>x+'.js'),h=crypto.createHash('sha1'),hv=crypto.createHash('sha1');
fs.mkdirSync(D+'/voci',{recursive:true});for(const f of fs.readdirSync(O+'/voci')){const b=fs.readFileSync(O+'/voci/'+f);hv.update(b);fs.writeFileSync(D+'/voci/'+f,b)}const voci='mtg-voci-'+hv.digest('hex').slice(0,8);
const scrivi=(f,t)=>{h.update(t);fs.writeFileSync(D+'/'+f,t)};
for(const f of js){let t=fs.readFileSync(O+'/'+f,'utf8');scrivi(f,t)}
scrivi('stile.css',fs.readFileSync(O+'/stile.css','utf8'));scrivi('solo.js',fs.readFileSync(Q+'/solo.js','utf8').replace('{{voci}}',voci));
let i=fs.readFileSync(O+'/index.html','utf8').replace(/<meta name="claude:search"[^>]*>\n?/,'').replace('<title>','<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#1b1440"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone/192.png"><link rel="apple-touch-icon" href="icone/192.png">\n<title>').replace('<script src="a1.js">','<script src="solo.js"></script><script src="a1.js">');scrivi('index.html',i);
scrivi('manifest.webmanifest',JSON.stringify({name:'Mind the gap',short_name:'Mind the gap',description:'Inglese da zero al B1, al volante',lang:'it',id:'./',start_url:'./',scope:'./',display:'standalone',background_color:'#1f8df0',theme_color:'#1b1440',icons:[{src:'icone/192.png',sizes:'192x192',type:'image/png'},{src:'icone/512.png',sizes:'512x512',type:'image/png'},{src:'icone/512m.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}));
fs.writeFileSync(D+'/.nojekyll','');const base='mtg-'+h.digest('hex').slice(0,8);
fs.writeFileSync(D+'/sw.js',fs.readFileSync(Q+'/sw.js','utf8').replace('{{base}}',base).replace('{{voci}}',voci).replace('{{file}}',()=>JSON.stringify(['./',...js,'stile.css','solo.js','manifest.webmanifest','icone/192.png','icone/512.png'])));console.log('fatto',base,voci);
