// Regole pure (senza schermo): dati, correzione delle risposte, esercizi, ripasso, unione dei salvataggi.
(function(){
const G=typeof window!='undefined'?window:global;
const righe=t=>t.split('\n');
const ST=G.STAZIONI.map((s,i)=>({...s,i,linea:s.id[0]=='a'?0:s.id[0]=='b'?1:2,
 w:righe(s.w).map((r,j)=>{const[en,it]=r.split('|');return{k:`${s.id}.w${j}`,en,it}}),
 f:righe(s.f).map((r,j)=>{const[en,it]=r.split('|');return{k:`${s.id}.f${j}`,en:en.split('//'),it}}),
 q:righe(s.q).map((r,j)=>{const p=r.split('|');return{k:`${s.id}.q${j}`,t:p[0],o:p.slice(1,5),e:p[5]}}),
 l:{t:s.l.t,d:righe(s.l.d).map(r=>[r[0],r.slice(3)]),q:righe(s.l.q).map((r,j)=>{const p=r.split('|');return{k:`${s.id}.s${j}`,t:p[0],o:p.slice(1)}})}}));
const PER={};for(const s of ST)for(const g of[s.w,s.f,s.q,s.l.q])for(const x of g)PER[x.k]={...x,st:s.i,g:x.k.split('.')[1][0]};
// Prove in stile Marconi: tre risposte, chiavi p1.q0 ...
const PROVE=G.PROVE.map((t,n)=>righe(t).map((r,j)=>{const p=r.split('|'),x={k:`p${n+1}.q${j}`,t:p[1],o:p.slice(2,5),e:p[5],st:ST.findIndex(s=>s.id==p[0]),g:'q'};return PER[x.k]=x}));
// Risposte sbagliate vicine: gruppi di parole e traduzioni quasi giuste
const VG={},NO=new Set();for(const g of righe(G.VICINI.g)){const a=g.split(';');for(const x of a)a.forEach(y=>y!=x&&(VG[x]??=new Set()).add(y))}
for(const c of G.VICINI.no.split(';')){const[a,b]=c.split('=');NO.add(a+'|'+b).add(b+'|'+a)}
for(const s of ST)for(const r of righe(G.VICINI.f[s.id]||'')){const p=r.split('|');if(s.f[p[0]])s.f[p[0]].v=PER[s.id+'.f'+p[0]].v=p.slice(1)}
const TUTTE=ST.flatMap(s=>s.w),sensi=x=>x.split(', ');
const uguali=(a,b)=>a.en==b.en||NO.has(a.en+'|'+b.en)||sensi(a.it).some(x=>sensi(b.it).includes(x));
const LEZ=['Parole nuove','La regola','Altre parole','Frasi','La storia','Controllo biglietti'];
const LINEE=[{n:'Livello A1',d:'Le basi'},{n:'Livello A2',d:'Il passato, il futuro, i consigli'},{n:'Livello B1',d:'Fino all\'esame e oltre'}];
// Programma dell'idoneità di inglese come lo descrive la sede Unimarconi di Rieti
const PROGRAMMA=[['Il verbo to be',['a01','a02']],['To have e il possesso con la s',['a04']],['To do: domande e negazioni',['a06']],['Present simple e routine',['a05']],['Present continuous',['a09']],['Past simple',['b01','b02']],['Present perfect',['b10','c01']],['Futuro: will e going to',['b04','b05']],['Can e pronomi oggetto',['a08']],['Must, should, could, would',['b06','b07']],['Comparativi e superlativi',['b03']],['Articoli e plurali',['a03']],['Preposizioni',['a07']],['Tag questions',['b09']],['Frasi relative',['c02']],['Do, make, take, look, see, watch',['b08']],['Much, many, some, any',['a10']]];
const IDX=Object.fromEntries(ST.map(s=>[s.id,s.i]));
const ESAME=[...new Set(PROGRAMMA.flatMap(p=>p[1]))].map(x=>IDX[x]);

const mesc=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const giorno=(t=Date.now())=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const piuGiorni=(g,n)=>{const[a,m,d]=g.split('-').map(Number);return giorno(new Date(a,m-1,d+n,12).getTime())};

// Correzione: forme corte e lunghe valgono uguale
function forme(s){
 s=' '+s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim()+' ';
 s=s.replace(/\bcan't\b|\bcan not\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not').replace(/\blet's\b/g,'let us')
  .replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\bo'clock\b/g,'').replace(/\bok\b/g,'okay').replace(/\btv\b/g,'television').replace(/\bthanks\b/g,'thank you').replace(/\btelephone\b/g,'phone').replace(/\bno one\b/g,'nobody').replace(/\b(some|any)body\b/g,'$1one').replace(/\beveryone\b/g,'everybody').replace(/\blearnt\b/g,'learned');
 let r=[s];const P=/\b(he|she|it|that|this|what|where|who|when|how|why|there|here|everybody|nobody|someone|something)'s\b/;
 for(let n=0;n<4;n++)r=r.flatMap(x=>P.test(x)?[x.replace(P,'$1 is'),x.replace(P,'$1 has')]:/\b(i|you|he|she|it|we|they)'d\b/.test(x)?[x.replace(/\b(i|you|he|she|it|we|they)'d\b/,'$1 would'),x.replace(/\b(i|you|he|she|it|we|they)'d\b/,'$1 had')]:[x]);
 return[...new Set(r.map(x=>x.replace(/\s+/g,' ').trim()))]}
const LESSICO=new Set(ST.flatMap(s=>[...s.w.map(w=>w.en),...s.f.flatMap(f=>f.en),...s.q.flatMap(q=>[q.t,...q.o]),...s.l.d.map(d=>d[1])]).flatMap(t=>forme(t).flatMap(x=>x.split(' '))));
function dist(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));if(i>1&&j>1&&a[i-1]==b[j-2]&&a[i-2]==b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]}
// 2 giusta, 1 giusta con una lettera sbagliata, 0 sbagliata
function giudica(scritta,buone){
 const S=forme(scritta),B=buone.flatMap(forme);if(S.some(x=>B.includes(x)))return 2;
 for(const s of S)for(const b of B){const p=s.split(' '),q=b.split(' ');if(p.length!=q.length)continue;const dv=p.map((x,i)=>[x,q[i]]).filter(([x,y])=>x!=y);
  if(dv.length==1){const[x,y]=dv[0];if(y.length>=4&&dist(x,y)==1&&x.slice(-2)==y.slice(-2)&&!LESSICO.has(x))return 1}}
 return 0}

const NOMI=new Set(['I']);for(const s of ST)for(const f of s.f)for(const e of f.en){const t=e.replace(/[.,!?]/g,'').split(' ');t.forEach((x,i)=>{if(i&&/^[A-Z]/.test(x))NOMI.add(x)})}
for(const n of['Italian','English','Paul\'s','Tom','Anna','Sam','Ruth','Yesterday']){if(n!='Yesterday')NOMI.add(n)}
const tessere=e=>e.replace(/[.,!?]/g,'').split(' ').map((x,i)=>i==0&&!NOMI.has(x)&&!/^I'/.test(x)?x[0].toLowerCase()+x.slice(1):x);
const piena=q=>q.t.replace('___',q.o[0]=='(niente)'?'':q.o[0]).replace(/ 'll/g,"'ll").replace(/\s+/g,' ').replace(/ ([.,?!])/g,'$1');

// tre parole che si confondono con w; se servono in inglese, prima quelle gia' incontrate
function vicine(w,s,inglese,suono){const c=mesc(TUTTE.filter(x=>VG[w.en]?.has(x.en)&&!uguali(x,w))),r=[];if(inglese)c.sort((a,b)=>(+a.k.slice(1,3)+'abc'.indexOf(a.k[0])*10>s.i+1)-(+b.k.slice(1,3)+'abc'.indexOf(b.k[0])*10>s.i+1));
 if(suono){const l=TUTTE.filter(x=>!uguali(x,w)&&/^to /.test(x.en)==/^to /.test(w.en)&&x.en.length<w.en.length+3).sort((a,b)=>dist(a.en,w.en)-dist(b.en,w.en)).slice(0,4);c.unshift(mesc(l)[0])}
 for(const x of c)if(r.length<3&&!r.some(y=>uguali(x,y)))r.push(x);return r.length==3?r:[...r,...mesc(s.w.filter(x=>!uguali(x,w)&&!r.includes(x)))].slice(0,3)}
// Tessere trabocchetto: la forma sbagliata piu' tipica di una parola della frase
const VERBI='be am is are was were been being|have has had having|do does did done doing|go goes went gone going|work works worked working|live lives lived living|study studies studied studying|speak speaks spoke spoken speaking|like likes liked|want wants wanted|need needs needed|know knows knew known|understand understands understood|eat eats ate eaten eating|drink drinks drank drinking|read reads reading|write writes wrote written writing|start starts started starting|cost costs|mean means meant|get gets got getting|arrive arrives arrived arriving|watch watches watched watching|finish finishes finished|rain rains rained raining|help helps helped|swim swims swam|hear hears heard|listen listens listened listening|open opens opened|find finds found|wait waits waited waiting|love loves loved|show shows showed|give gives gave|call calls called calling|drive drives drove driven driving|come comes came coming|wear wears wore wearing|build builds built building|play plays played playing|sleep sleeps slept sleeping|look looks looked looking|talk talks talked talking|walk walks walked|run runs ran running|buy buys bought|happen happens happened|stay stays stayed|stop stops stopped|answer answers answered|see sees saw seen seeing|lose loses lost|tell tells told|meet meets met meeting|leave leaves left leaving|pay pays paid|make makes made|move moves moved|sell sells sold|fall falls fell|marry marries married|learn learns learned learning|forget forgets forgot|win wins won|carry carries carried|remember remembers remembered|send sends sent|touch touches touched|worry worries worried|follow follows followed|repeat repeats repeated|borrow borrows borrowed|take takes took taken|break breaks broke broken|clean cleans cleaned|teach teaches taught teaching|improve improves improved|design designs designed|belong belongs belonged|cook cooks cooked cooking|steal steals stole stolen|cross crosses crossed crossing|heat heats heated|melt melts melted|hurry hurries hurried|press presses pressed|save saves saved|travel travels travelled|accept accepts accepted|choose chooses chose|ask asks asked|refuse refuses refused|complain complains complained|sign signs signed|repair repairs repaired|destroy destroys destroyed|check checks checked|smoke smokes smoked smoking|enjoy enjoys enjoyed|draw draws drew drawing|manage manages managed|say says said|explain explains explained|grow grows grew|attend attends attended|graduate graduates graduated|publish publishes published'.split('|').map(x=>x.split(' '));
const TRAP={a:['an'],an:['a'],my:['me','mine'],your:['you','yours'],his:['him','he'],her:['she','hers'],our:['us','ours'],their:['they','there'],me:['my','I'],him:['his','he'],us:['our','we'],them:['their','they'],this:['these'],these:['this'],that:['those'],those:['that'],much:['many'],many:['much'],who:['which','whose'],whose:['who'],which:['who'],for:['since','from'],since:['for','from'],than:['that','then'],as:['like'],not:['no'],very:['much'],children:['child','childs'],people:['person'],information:['informations'],always:['ever'],never:['ever'],ever:['never'],must:['should'],bigger:['big'],better:['best'],best:['better'],worst:['worse'],easier:['easy'],colder:['cold'],cheaper:['cheap'],heavier:['heavy'],tallest:['taller'],oldest:['older'],sisters:['sister'],eyes:['eye'],to:['for'],there:['their'],yet:['already'],already:['yet'],well:['good'],where:['who'],what:['which'],some:['any'],any:['some'],few:['little'],little:['few']};
const LUOGO=/^(monday|friday|saturday|sunday|july|june|march|may|winter|summer|seven|six|nine|one|five|eight|ten|midnight|2005|1930|morning|evening|afternoon|table|wall|home|fridge|garden|kitchen)$/;
function trappole(en,quante){const T=en.replace(/[.,!?]/g,'').split(' '),b=T.map(x=>x.toLowerCase()),r=[],fut=/tomorrow|friday|june/i.test(en);
 b.forEach((x,i)=>{let c;const v=VERBI.find(v=>v.includes(x));
  if(/^(in|on|at)$/.test(x)&&(LUOGO.test(b[i+1]||'')||LUOGO.test(b[i+2]||'')))c=['in','on','at'].filter(y=>y!=x);
  else if(x=='to'&&b[i+1]&&!VERBI.some(v=>v[0]==b[i+1]))c=null;
  else if((x=='some'||x=='any')&&/^(would|can|do|is)/i.test(en))c=null;
  else if(x=='her'&&(!b[i+1]||/^(since|on)$/.test(b[i+1])))c=['she','hers'];
  else if(v&&v[0]=='be')c=x=='was'?['were']:x=='were'?['was']:x=='been'?['be']:x=='be'?['is']:['am','is','are'].filter(y=>y!=x);
  else if(v&&v[0]=='have')c=x=='had'?['have']:x=='has'?['have']:['has'];else if(v&&v[0]=='do')c=x=='do'?['does']:['do'];
  else if(v)c=v.filter(y=>y!=x&&!(fut&&/ing$/.test(x)&&y==v[0]));else c=TRAP[x];
  if(c){const y=mesc(c.filter(y=>!b.includes(y.toLowerCase())))[0];if(y)r.push(y)}});
 return[...new Set(mesc(r))].slice(0,quante)}

// Costruttori di esercizi (oggetti semplici, si possono salvare)
const X={
 scegliIt(w,s){const al=vicine(w,s);return{ty:'scegli',k:w.k,tit:'Che cosa significa?',en:w.en,dire:w.en,o:mesc([w.it,...al.map(x=>x.it)]),g:w.it,nuova:1}},
 scegliEn(w,s){const al=vicine(w,s,1);return{ty:'scegli',k:w.k,tit:'Come si dice in inglese?',it:w.it,o:mesc([w.en,...al.map(x=>x.en)]),g:w.en,dopo:w.en}},
 ascoltaParola(w,s){const al=vicine(w,s,1,1);return{ty:'scegli',k:w.k,tit:'Che cosa senti?',ascolta:w.en,o:mesc([w.en,...al.map(x=>x.en)]),g:w.en,nota:w.it}},
 coppie(ws){return{ty:'coppie',tit:'Unisci le coppie',c:ws.map(w=>[w.k,w.en,w.it]),a:mesc(ws.map(w=>w.k)),b:mesc(ws.map(w=>w.k))}},
 gap(q){return{ty:'gap',k:q.k,tit:'Completa la frase',t:q.t,o:mesc(q.o),g:q.o[0],e:q.e,dopo:piena(q)}},
 tessere(f,s,ascolta){const giuste=tessere(f.en[0]),pool=[...new Set(s.f.filter(x=>x.k!=f.k).flatMap(x=>tessere(x.en[0])))].filter(x=>!giuste.some(g=>g.toLowerCase()==x.toLowerCase()));
  return{ty:'tessere',k:f.k,tit:ascolta?'Scrivi quello che senti':'Traduci in inglese',it:ascolta?null:f.it,nota:ascolta?f.it:null,ascolta:ascolta?f.en[0]:null,p:mesc((tr=>[...giuste,...tr,...mesc(pool.filter(x=>!tr.includes(x))).slice(0,Math.max(0,(ascolta?3:4)-tr.length))])(trappole(f.en[0],ascolta?3:4))),g:ascolta?[f.en[0]]:f.en,dopo:f.en[0]}},
 scrivi(f,s){return{ty:'scrivi',k:f.k,tit:'Scrivi in inglese',it:f.it,g:f.en,dopo:f.en[0]}},
 capisci(f,s,ascolta){const al=f.v?f.v.map(it=>({it})):mesc(s.f.filter(x=>x.k!=f.k)).slice(0,2);return{ty:'scegli',k:f.k,tit:ascolta?'Ascolta: che cosa significa?':'Che cosa significa?',en:ascolta?null:f.en[0],ascolta:ascolta?f.en[0]:null,dire:ascolta?null:f.en[0],o:mesc([f.it,...al.map(x=>x.it)]),g:f.it,nota:ascolta?f.en[0]:null}},
 storia(q,s){return{ty:'scegli',k:q.k,tit:'Rispondi sulla storia',en:q.t,storia:s.i,o:mesc(q.o),g:q.o[0]}}};
function parole(s,da,audio){const w=s.w.slice(da,da+10),f=mesc(s.f).slice(0,2),A=mesc(w.slice(0,5)),B=mesc(w.slice(5));
 return[...A.map(x=>X.scegliIt(x,s)),X.coppie(A),...B.map(x=>X.scegliIt(x,s)),X.coppie(B),...mesc(w).slice(0,4).map((x,i)=>audio&&i%2?X.ascoltaParola(x,s):X.scegliEn(x,s)),...f.map(x=>X.tessere(x,s))]}
function lezione(i,n,audio=true){const s=ST[i];
 if(n==0)return parole(s,0,audio);if(n==2)return parole(s,10,audio);
 if(n==1)return[{ty:'scheda',i},...s.q.slice(0,8).map(X.gap),...mesc(s.f).slice(0,2).map(f=>X.tessere(f,s))];
 if(n==3){const v=mesc(s.f.filter(x=>x.v)),z=mesc(s.f.filter(x=>x!=v[0]&&x!=v[1])),f=[v[0],z[0],v[1],...z.slice(1)];return[X.capisci(f[0],s),X.tessere(f[1],s),X.capisci(f[2],s,audio),X.tessere(f[3],s,audio),X.tessere(f[4],s),X.scrivi(f[5],s),X.tessere(f[6],s,audio),X.scrivi(f[7],s),X.tessere(f[8],s),X.scrivi(f[9],s)]}
 if(n==4)return[{ty:'racconto',i},...s.l.q.map(q=>X.storia(q,s)),...(v=>[X.tessere(mesc(s.f.filter(x=>x!=v))[0],s,audio),X.capisci(v,s,audio),X.tessere(mesc(s.f.filter(x=>x!=v))[1],s)])(mesc(s.f.filter(x=>x.v))[0])];
 const f=mesc(s.f);return mesc([...s.q.slice(8,16).map(X.gap),X.tessere(f[0],s),X.tessere(f[1],s),X.scrivi(f[2],s),X.scrivi(f[3],s)])}
function ripeti(k,box,audio=true){const p=PER[k],s=ST[p.st];if(p.g=='w')return box>1?(audio&&Math.random()<.4?X.ascoltaParola(p,s):X.scegliEn(p,s)):X.scegliIt(p,s);if(p.g=='q')return X.gap(p);if(p.g=='f')return box>2?X.scrivi(p,s):X.tessere(p,s,audio&&Math.random()<.3);return X.storia(p,s)}

// Memoria: caselle a intervalli crescenti
const GG=864e5,ATT=[0,1,3,7,16,35];
const vuoto=()=>({v:1,z:0,k:{},l:{},u:0,x:{},m:{},d:{},e:[],o:{t:0,meta:3,data:'',voce:'auto',suoni:1,da:0,via:0}});
function segna(S,k,ok,t=Date.now()){const r=S.k[k]||[0,0];S.k[k]=ok?[Math.min(5,r[1]&&giorno(r[1])==giorno(t)&&r[0]>0?r[0]:r[0]+1),t]:[0,t]}
const scaduta=(r,t=Date.now())=>r[0]==0||giorno(t)>=piuGiorni(giorno(r[1]),ATT[r[0]]);
const daRipassare=(S,t)=>Object.entries(S.k).filter(([k,r])=>PER[k]&&PER[k].g!='s'&&scaduta(r,t)).sort((a,b)=>a[1][0]-b[1][0]||a[1][1]-b[1][1]).map(x=>x[0]);
const fatta=(S,i,n)=>!!((S.l[ST[i].id]||0)&(1<<n)),superata=(S,i)=>fatta(S,i,5);
function prossima(S){for(let i=S.o.da||0;i<ST.length;i++)if(!superata(S,i)){for(let n=0;n<6;n++)if(!fatta(S,i,n))return{i,n};return{i,n:5}}
 for(let i=0;i<(S.o.da||0);i++)if(!superata(S,i))for(let n=0;n<6;n++)if(!fatta(S,i,n))return{i,n};return null}
function serie(S,oggi=giorno()){let n=0,g=S.x[oggi]?oggi:piuGiorni(oggi,-1),ultimo=-9,i=0;for(;;i++,g=piuGiorni(g,-1)){if(S.x[g])n++;else if(i-ultimo>=7&&S.x[piuGiorni(g,-1)])ultimo=i;else return n}}
function bravura(S,ids){let g=0,v=0,n=0;for(const id of ids)for(const q of ST[IDX[id]].q){n++;const r=S.k[q.k];if(r){v++;if(r[0]>0)g++}}return{g,v,n}}
function unisci(A,B){if(!B||typeof B!='object'||!B.k)return A;if((B.z||0)!=(A.z||0))return(B.z||0)>(A.z||0)?{...vuoto(),...B,o:{...vuoto().o,...B.o}}:A;
 const R={...A,k:{...A.k},l:{...A.l},x:{...A.x}};
 for(const k in B.k){const b=B.k[k];if(PER[k]&&Array.isArray(b)&&(!R.k[k]||b[1]>R.k[k][1]))R.k[k]=[+b[0]||0,+b[1]||0]}
 for(const k in B.l||{})R.l[k]=(R.l[k]||0)|(+B.l[k]||0);R.m={...A.m};for(const g in B.m||{})R.m[g]=Math.max(R.m[g]||0,+B.m[g]||0);R.d={...A.d};for(const g in B.d||{})R.d[g]=Math.max(R.d[g]||0,+B.d[g]||0);for(const g in B.x||{})R.x[g]=Math.max(R.x[g]||0,+B.x[g]||0);
 R.u=Math.max(A.u||0,+B.u||0);const e={};for(const x of[...(A.e||[]),...(B.e||[])])e[x.t]=x;R.e=Object.values(e).sort((a,b)=>a.t-b.t).slice(-40);
 if((B.o?.t||0)>(A.o.t||0))R.o={...A.o,...B.o};return R}
function prova(n){return mesc(PROVE[n]).map(q=>({k:q.k,t:q.t,o:mesc(q.o),g:q.o[0],e:q.e}))}
function simulazione(completa){const st=completa?ST.map(s=>s.i):ESAME,sc=[];let giro=mesc(st);while(sc.length<30){for(const i of giro){const q=mesc(ST[i].q).find(q=>!sc.includes(q));if(q&&sc.length<30)sc.push(q)}giro=mesc(st)}
 const d=mesc(sc).map(q=>({k:q.k,t:q.t,o:mesc(q.o),g:q.o[0],e:q.e}));
 if(completa)for(const i of mesc([15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]).slice(0,2))for(const q of ST[i].l.q)d.push({k:q.k,t:q.t,o:mesc(q.o),g:q.o[0],storia:i});return d}
// Testi con la voce registrata, stazione per stazione (vedi registra.ps1)
const parla=t=>t.replace(/ \([^)]*\)/g,'');
const daDire=s=>[...new Set([...s.w.map(w=>parla(w.en)),...s.f.map(f=>f.en[0]),...s.q.map(piena),...s.l.d.map(d=>d[1])])];
const DOVE={};for(const s of ST)for(const t of daDire(s))DOVE[t]??=s.id;PROVE.forEach((p,n)=>p.forEach(q=>DOVE[piena(q)]??='p'+(n+1)));
const M={parla,daDire,DOVE,ST,PER,LEZ,LINEE,PROGRAMMA,IDX,ESAME,X,mesc,giorno,piuGiorni,forme,giudica,tessere,piena,lezione,ripeti,vuoto,segna,scaduta,daRipassare,fatta,superata,prossima,serie,bravura,unisci,simulazione,PROVE,prova,trappole,vicine};
G.M=M;if(typeof module!='undefined')module.exports=M})();
