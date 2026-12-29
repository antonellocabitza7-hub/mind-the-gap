// Versione che vive da sola sul telefono: installazione, uso senza internet, voci scaricate.
(function(){let invito=null;const VOCI='mtg-voci-b5ad6ebb';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();invito=e;dispatchEvent(new Event('solo'))});addEventListener('appinstalled',()=>{invito=null;dispatchEvent(new Event('solo'))});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{});
const elenco=['a','b','c'].flatMap(l=>Array.from({length:10},(_,i)=>l+String(i+1).padStart(2,'0'))).concat(['p1','p2','p3','p4','p5']).flatMap(x=>['voci/'+x+'.json','voci/'+x+'.mp3']);
window.SOLO={installata:()=>matchMedia('(display-mode:standalone)').matches,puo:()=>!!invito,async installa(){if(!invito)return;invito.prompt();await invito.userChoice;invito=null},
 async pronte(){try{const c=await caches.open(VOCI);return(await c.keys()).length>=elenco.length}catch{return false}},
 async scarica(dico){const c=await caches.open(VOCI);let n=0;for(const u of elenco){if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw 0;await c.put(u,r)}dico(Math.round(100*++n/elenco.length))}}}})();
