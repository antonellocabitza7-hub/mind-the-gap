// Genera carta.js (le tre cartine del viaggio) da coste e strade vere: OpenStreetMap (OSRM, Overpass) e Natural Earth.
// Uso: node carta.mjs <file di uscita> <cartella con costa.json e gb.json, cioe' strumenti/dati>
import fs from 'node:fs';import path from 'node:path';
const[OUT,DAT]=process.argv.slice(2),leggi=f=>JSON.parse(fs.readFileSync(path.join(DAT,f)));
const osrm=async P=>{const r=await fetch('https://router.project-osrm.org/route/v1/driving/'+P.map(p=>p.join(',')).join(';')+'?overview=full&geometries=geojson&continue_straight=false',{headers:{'user-agent':'route-check/1.0'}});const j=await r.json();if(!j.routes)throw Error(JSON.stringify(j));return{w:j.waypoints.map(w=>w.location),g:j.routes[0].geometry.coordinates,km:j.routes[0].legs.map(l=>l.distance/1e3)}};
// f = tappe [lon,lat]; via = punti di passaggio dopo la tappa i; Y,X = nodi della deformazione (coordinata, posizione su una carta larga 1000)
const C=[
 {h:1600,f:[[9.1133,39.2150],[9.1881,39.2400],[9.5209,39.1431],[9.5758,39.2561],[9.5736,39.4209],[9.5745,39.4415],[9.3615,39.5497],[9.3571,39.6266],[9.4400,39.6792],[9.4620,39.6786]],via:{1:[[9.2486,39.2232],[9.2795,39.2197],[9.3239,39.2014],[9.3408,39.1933],[9.3721,39.1753],[9.3961,39.1602],[9.4168,39.1430],[9.4619,39.1308]],3:[[9.5589,39.3600],[9.5898,39.3760],[9.6046,39.3924]],5:[[9.5408,39.4432]]},
  X:[[9.00,-20],[9.11,130],[9.19,270],[9.36,350],[9.44,445],[9.462,565],[9.5408,612],[9.575,712],[9.68,855],[9.76,1020]],Y:[[39.76,-30],[39.715,50],[39.679,165],[39.6266,300],[39.5497,480],[39.4415,700],[39.4209,825],[39.36,930],[39.2561,1120],[39.24,1190],[39.215,1275],[39.143,1430],[39.09,1545],[39.0,1720]],
  altri:[['Tertenia',9.5777,39.6968],['San Priamo',9.5606,39.3587],['Burcei',9.3595,39.3426],['San Vito',9.5408,39.4432],['Quirra',9.6070,39.5140],['Dolianova',9.1786,39.3782]]},
 {h:1640,f:[[-0.4540,51.4710],[-0.1246,51.5007],[0.1218,52.2053],[-0.4800,52.6520],[-0.5406,53.2307],[-1.0815,53.9590],[-1.5753,54.7761],[-1.6100,54.9738],[-2.0040,55.7702],[-3.1883,55.9533]],
  X:[[-4.4,-20],[-3.19,190],[-2.0,430],[-1.6,520],[-1.08,610],[-.54,700],[-.454,725],[-.1246,840],[.12,850],[1.9,1130]],Y:[[56.35,-20],[55.95,140],[55.77,220],[54.974,420],[54.776,545],[53.96,760],[53.23,960],[52.652,1115],[52.205,1255],[51.52,1440],[51.44,1470],[50.5,1690]],
  altri:[['Liverpool',-2.98,53.41],['Birmingham',-1.89,52.48],['Oxford',-1.257,51.752],['Manchester',-2.24,53.48],['Carlisle',-2.93,54.89]]},
 {h:1420,f:[[-3.3980,55.9890],[-3.9369,56.1165],[-4.2160,56.2440],[-4.6180,56.3930],[-5.1020,56.6826],[-5.1050,56.8170],[-4.6800,57.1450],[-4.4790,57.3350],[-4.2247,57.4778],[-4.0610,57.5390]],via:{2:[[-4.0530,56.1890]]},da:[-3.1883,55.9533],
  X:[[-6.4,-60],[-5.6,60],[-5.105,215],[-4.62,410],[-4.22,600],[-4.06,735],[-3.4,860],[-2.95,1020]],Y:[[57.95,-20],[57.70,60],[57.539,140],[57.4778,215],[57.335,340],[57.145,500],[56.817,700],[56.6826,820],[56.393,965],[56.244,1075],[56.1165,1190],[55.989,1290],[55.85,1400]],
  altri:[['Glasgow',-4.2518,55.8642],['Perth',-3.437,56.395],['Mallaig',-5.828,57.005],['Aviemore',-3.829,57.19],['Oban',-5.472,56.415],['Dundee',-2.97,56.462]],
  laghi:[[[-4.68,57.15],[-4.57,57.24],[-4.44,57.33],[-4.33,57.41]],[[-4.72,56.31],[-4.69,56.20],[-4.62,56.10],[-4.60,56.02]],[[-5.0,56.40],[-5.18,56.28],[-5.32,56.20]],[[-4.28,56.48],[-4.12,56.53],[-4.0,56.58]],[[-5.30,56.95],[-5.12,56.98],[-4.95,57.02]],[[-4.62,56.73],[-4.42,56.70],[-4.25,56.69]]]}];
const int=(K,v)=>{let i=0;while(i<K.length-2&&(K[i+1][0]-v)*(K[1][0]-K[0][0])<0)i++;const[a,p]=K[i],[b,q]=K[i+1];return p+(v-a)*(q-p)/(b-a)};
const dp=(P,t)=>{if(P.length<3)return P;const[a,b]=[P[0],P.at(-1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);let m=0,k=0;for(let i=1;i<P.length-1;i++){const d=L?Math.abs((P[i][0]-a[0])*dy-(P[i][1]-a[1])*dx)/L:Math.hypot(P[i][0]-a[0],P[i][1]-a[1]);if(d>m){m=d;k=i}}return m>t?[...dp(P.slice(0,k+1),t).slice(0,-1),...dp(P.slice(k),t)]:[a,b]};
const D=P=>{let o='',px,py;P.forEach(([x,y],i)=>{x=Math.round(x);y=Math.round(y);o+=i?`l${x-px} ${y-py}`:`M${x} ${y}`;px=x;py=y});return o.replace(/ -/g,'-')};
// taglio di un poligono al riquadro (Sutherland-Hodgman)
const taglia=(P,x0,y0,x1,y1)=>{for(const[d,i,s]of[[x0,0,1],[x1,0,-1],[y0,1,1],[y1,1,-1]]){const R=[];P.forEach((p,k)=>{const q=P[(k+P.length-1)%P.length],a=(p[i]-d)*s>=0,b=(q[i]-d)*s>=0;if(a!=b){const t=(d-q[i])/(p[i]-q[i]);R.push([q[0]+t*(p[0]-q[0]),q[1]+t*(p[1]-q[1])])}if(a)R.push(p)});P=R;if(!P.length)break}return P};
const area=P=>Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2);
// coste sarde: si uniscono i tratti; terra a sinistra
let W=leggi('costa.json');const cuci=[];while(W.length){let c=W.pop(),m=1;while(m){m=0;for(let i=0;i<W.length;i++){const w=W[i],k=p=>p.join();if(k(w[0])==k(c.at(-1))){c=[...c,...w.slice(1)];W.splice(i,1);m=1;break}if(k(w.at(-1))==k(c[0])){c=[...w,...c.slice(1)];W.splice(i,1);m=1;break}}}cuci.push(c)}
cuci.sort((a,b)=>b.length-a.length);console.log('coste',cuci.slice(0,4).map(c=>[c.length,c[0],c.at(-1)]));
const gb=leggi('gb.json'),ris=[];
for(const[n,c]of C.entries()){const P=([lo,la])=>[int(c.X,lo),int(c.Y,la)],box=[-60,-60,1060,c.h+60];let T;
 if(!n){T=cuci.filter(k=>k.length>12).map(k=>{const a=k[0],b=k.at(-1);if(a.join()==b.join())return k.map(P);return k.length>1500?null:null}).filter(Boolean);
  const p=cuci[0].map(P),a=p[0],b=p.at(-1);console.log('estremi',a,b);/* il tratto principale si chiude passando da ovest */T.unshift([...p,...(b[1]<a[1]?[[b[0],-400],[-400,-400],[-400,c.h+400],[a[0],c.h+400]]:[[b[0],c.h+400],[-400,c.h+400],[-400,-400],[a[0],-400]])])}
 else T=['England','Scotland','Wales','Ireland','N. Ireland','France'].flatMap(k=>gb[k].map(r=>r.map(P)));
 const terre=T.map(t=>taglia(t,...box)).filter(t=>t.length>2&&area(t)>250).map(t=>D(dp([...t,t[0]],n?2.2:2.6))+'z');
 const pt=c.f.map(P),legs=[],km=[];const F=c.da?[c.da,...c.f]:c.f;
 for(let i=0;i<F.length-1;i++){const v=c.da?c.via?.[i]:c.via?.[i],r=await osrm([...(n==0&&i==5?[]:[F[i]]),...(v||[]),F[i+1]]);if(n==0&&i==5){/* stesso ponte: da Villaputzu a San Vito circa 4 km */r.g.unshift(F[i]);r.km.push(4)}km.push(Math.round(r.km.reduce((a,b)=>a+b,0)*10)/10);const g=r.g.map(P),j=c.da?i-1:i;if(n==0&&i==8)g.push(P(F[9]));if(n==1&&i==0)g.unshift(P(F[0]));if(pt[j]&&!(n==1&&i==0))pt[j]=g[0];if(pt[j+1])pt[j+1]=g.at(-1);if(n==0&&i==4){/* il ponte vecchio sul Flumendosa: qui il navigatore fa un giro largo */g.splice(1,g.length-2,[pt[4][0]+9,(pt[4][1]+pt[5][1])/2]);km[km.length-1]=4}legs.push(D(dp(g,3.4)));await new Promise(r=>setTimeout(r,400))}
 if(c.da){ris[n-1].km.push(km.shift());ris[n-1].poi=legs[0];}
 ris.push({h:c.h,f:pt.map(p=>p.map(Math.round)),km,terre,legs:c.da?legs.slice(1):legs,...(c.da?{prima:legs[0]}:{}),altri:c.altri.map(([a,x,y])=>[a,...P([x,y]).map(Math.round)]),laghi:(c.laghi||[]).map(l=>D(l.map(P)))});
 console.log(n,'km',km.join(' '),'terre',terre.length,'byte',JSON.stringify(ris.at(-1)).length)}
delete ris[1].poi;
fs.writeFileSync(OUT,'// Le tre cartine del viaggio, larghe 1000. Generate da mind-the-gap/strumenti/carta.mjs.\n// Strade: dati OpenStreetMap (ODbL). Coste: OpenStreetMap e Natural Earth. Le distanze tra tappe vicine sono allargate per poterle toccare.\nwindow.CARTE='+JSON.stringify(ris)+';\n');
