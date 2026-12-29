// La cartina: tre fogli con coste e strade vere (carta.js), le tappe (viaggio.js) e i voli.
(function(){
const K='#1b1440',C=window.CARTE,T=window.VIAGGIO;
// da che parte sta il nome di ogni tappa
const L=['b','r','t','r','r','r','l','l','l','r','l','b','t','l','r','l','l','r','r','b','l','r','r','r','r','r','l','l','l','r'];
const F=[{mare:'#45b6ee',onde:'#8fdcff',terra:'#a6d96b',riva:'#ffe6ad',t:'#3f7a2c'},{mare:'#5a86d8',onde:'#9dbdf5',terra:'#8ccc6e',riva:'#f3e3b0',t:'#346b34'},{mare:'#2f3f9e',onde:'#6d80d8',terra:'#dbe7ff',riva:'#9db4ec',t:'#46528f'}];
const testo=(x,y,s,t,c,e='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" ${e}>${t}</text>`;
// disegnini: [oggetto, x, y, grandezza]
const OG=[[['collina',400,1105,1.050],['quercia',470,1340,.7],['collina',560,1200,.8],['macchia',480,1010,.7],['nuraghe',200,850,.95],['pecora',240,650,.9],['quercia',110,720,.85],['granito',600,440,.8],['arancio',560,905,.65],['arancio',500,850,.6],['nuraghe',110,500,.85],['capra',470,470,.8],['fenicottero',205,1180,.6],['palma',905,660,.001],['barca',900,1330,1],['barca',230,1440,.8],['barca',880,480,.8],['collina',130,1010,.9],['collina',450,890,.8],['collina',480,330,.65],['casa1',60,1120,.6],['ulivo',170,1040,.7],['quercia',560,340,.7]],
 [['bigben',935,1400,.62],['pecora',480,1130,.85],['paglia',590,1290,.7],['quercia',800,990,.75],['gotica',925,1170,.6],['siepe',470,960,.55],['collina',330,680,.9],['collina',330,360,.9],['collina',250,1010,.8],['pecora',400,770,.7],['mattoni',420,1400,.6],['barca',850,560,1],['barca',900,800,.7],['collina',250,1230,.9],['pub',640,870,.001]],
 [['monte',330,850,.95],['monte',520,880,.8],['cervo',560,640,.8],['pino',700,560,.8],['pino',640,640,.65],['pino',770,640,.7],['nessie',560,395,.7],['mucca',720,800,.75],['monte',830,860,.8],['monte',130,560,.7],['croft',300,560,.55],['pino',420,1140,.7],['pino',490,1190,.6],['cervo',900,330,.7],['castello0',0,0,0]]];
const MARI=[[['Mar Tirreno',850,1420,0],['Golfo di Cagliari',330,1540,0]],[['Mare del Nord',820,330,0],['Mare d\'Irlanda',60,900,-90]],[['Mare del Nord',850,75,0],['Atlantico',60,1130,-90]]];
// il terreno: macchie di colore e ciuffi, sempre uguali
const caso=n=>{const x=Math.sin(n*91.7)*43758.5;return x-Math.floor(x)};
function macchie(n,H,f){let h='';const A=[['#8fc956','#c3e27f','#e6d58c'],['#76bb5b','#a9dc84','#c4e08e'],['#bccdf5','#f4f8ff','#a9bff0']][n];for(let i=0;i<34;i++){const x=caso(i+1)*1000,y=caso(i+51)*H,a=50+caso(i+9)*110;h+=`<path d="M${x-a|0} ${y|0}q${a*.3|0}-${a*.55|0} ${a|0}-${a*.4|0}t${a|0} ${a*.45|0}q-${a*.6|0} ${a*.4|0}-${a*1.200|0} ${a*.22|0}t-${a*.8|0}-${a*.27|0}z" fill="${A[i%3]}" opacity="${n==0&&i%3==2?.55:.7}"/>`}for(let i=0;i<70;i++){const x=caso(i+200)*1000|0,y=caso(i+300)*H|0;h+=`<path d="M${x} ${y}l5-14l5 14M${x+12} ${y}l5-10l5 10" fill="none" stroke="${f.t}" stroke-width="3.500" opacity=".45"/>`}return h}
const rosa=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="52" fill="#fff" fill-opacity=".85" stroke="${K}" stroke-width="5"/><path d="M0-44L12 0L0 44L-12 0z" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M0-44L12 0H-12z" fill="#ff3246" stroke="${K}" stroke-width="4"/><path d="M-40 0H-18M18 0H40" stroke="${K}" stroke-width="5"/><text x="0" y="-60" text-anchor="middle" font-size="40" fill="#fff" stroke="${K}" stroke-width="9" paint-order="stroke">N</text></g>`;
// linea di volo: arco tratteggiato dal punto a al punto b
const VOLI=[null,null,null];function arco(n){const c=C[n],f=c.f;return n==0?`M${f[9].join(' ')}Q${f[9][0]+190} 120 ${f[9][0]+175} -30`:n==1?`M560 ${c.h+30}Q520 ${f[0][1]+60} ${f[0].join(' ')}`:`M${f[9].join(' ')}Q960 190 1040 420`}
const aereo=(x,y,g,z=.62)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${z})">${D.OGG.volo}</g>`;
function foglio(n,fino){const c=C[n],f=F[n],tutto=c.legs.join(' '),B=T.slice(n*10,n*10+10),H=c.h;
 // quanta strada e' gia' fatta
 const fatte=c.legs.slice(0,Math.max(0,Math.min(9,fino-n*10))),st=(d,w,col,x='')=>d?`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`:'';
 const terra=c.terre.join('');
 return`<svg class="tr" viewBox="0 0 1000 ${H}" aria-hidden="true"><defs><pattern id="on${n}" width="170" height="110" patternUnits="userSpaceOnUse"><path d="M14 30q14-13 28 0t28 0M96 84q14-13 28 0t28 0" fill="none" stroke="${f.onde}" stroke-width="5" stroke-linecap="round" opacity=".75"/></pattern></defs>
 <rect width="1000" height="${H}" fill="${f.mare}"/><rect width="1000" height="${H}" fill="url(#on${n})"/>
 <path d="${terra}" fill="none" stroke="${f.onde}" stroke-width="54" stroke-linejoin="round" opacity=".45"/><path d="${terra}" fill="${f.riva}" stroke="${f.riva}" stroke-width="22" stroke-linejoin="round"/><path d="${terra}" fill="${f.terra}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><clipPath id="te${n}"><path d="${terra}"/></clipPath><g clip-path="url(#te${n})">${macchie(n,H,f)}</g>
 ${c.laghi.map((l,i)=>`<g transform="translate(${i?0:34} ${i?0:14})">${st(l,i?16:22,K)+st(l,i?9:14,'#4f68d6')}</g>`).join('')}
 ${MARI[n].filter(m=>m[1]).map(([t,x,y,g])=>`<text transform="translate(${x} ${y}) rotate(${g})" text-anchor="middle" font-size="40" font-style="italic" fill="#fff" opacity=".95">${t}</text>`).join('')}
 ${OG[n].filter(q=>q[3]>.01).map(([g,x,y,z])=>`<g transform="translate(${x} ${y}) scale(${z})">${D.OGG[g]}</g>`).join('')}
 ${c.altri.map(([t,x,y])=>{const q=x>760||t=='San Vito';return`<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="${K}" stroke-width="4"/>${testo(q?x-16:t=='San Priamo'?x-6:x+16,y+(t=='San Priamo'?46:11),31,t,f.t,`text-anchor="${q?'end':'start'}" stroke="${f.terra}" stroke-width="8" paint-order="stroke"`)}`}).join('')}
 ${c.prima?st(c.prima,24,K)+st(c.prima,15,'#ffce1f'):''}${st(tutto,34,K)}${st(tutto,25,'#fff')}${st(tutto,25,'#ff3246','stroke-dasharray="18 18" style="stroke-linecap:butt"')}${st(tutto,15,'#5a5672')}${st(fatte.join(' '),15,'#ffce1f')}
 <path d="${arco(n)}" fill="none" stroke="${K}" stroke-width="13" stroke-dasharray="26 22"/><path d="${arco(n)}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="26 22"/>
 ${n==0?aereo(835,75,-52):n==1?`<g class="volo-a">${aereo(545,H-70,-62)}</g>`:aereo(960,235,48)}
 ${n==2?`${testo(735,372,34,'Loch Ness','#fff',`text-anchor="middle" font-style="italic" stroke="${K}" stroke-width="8" paint-order="stroke"`)}<circle cx="935" cy="1330" r="12" fill="#ffce1f" stroke="${K}" stroke-width="5"/>${testo(985,1386,38,'Edimburgo',K,`text-anchor="end" stroke="#fff" stroke-width="8" paint-order="stroke"`)}`:''}${rosa(n==1?915:n?105:72,n==1?95:n?1290:92)}</svg>`}
const strappo=(da,a,sotto)=>`<div class="imbarco"><svg viewBox="-95 -70 190 110" aria-hidden="true">${D.OGG.volo}</svg><p><b>${da}</b><span aria-hidden="true">➜</span><b>${a}</b><small>${sotto}</small></p></div>`;
window.Mappa={L,foglio,arco,strappo,aereo}})();
