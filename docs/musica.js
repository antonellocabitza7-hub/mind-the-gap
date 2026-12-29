// L'autoradio: tre brani originali, scritti per questa app e suonati dal browser. Nessun file audio.
// Le melodie sono "nota:durata" in sedicesimi, 16 per battuta; "-" e' una pausa.
(function(){
const BRANI=[
 {n:'Costa Sarda Drive',bpm:138,b:'latino',forma:'AABAC',
  A:{c:['D maj7','B m7','E m7','A 7','F# m7','B 7','E m7','A 7'],m:'F#5:3 A5:3 F#5:2 E5:2 D5:2 E5:4|D5:3 F#5:3 B4:2 -:2 A4:2 B4:4|G5:3 F#5:3 E5:2 B4:4 -:2 D5:2|C#5:3 E5:3 G5:2 E5:6 -:2|A5:3 G5:3 F#5:2 C#5:4 E5:4|D#5:3 F#5:3 A5:2 B5:6 -:2|G5:2 A5:2 B5:4 G5:2 E5:2 G5:4|A5:6 G5:2 E5:4 -:4'},
  B:{c:['G maj7','A 7','F# m7','B m7','G maj7','A 7','D maj7','D 7'],m:'B5:6 A5:2 G5:4 D5:4|C#6:6 B5:2 A5:4 E5:4|A5:3 F#5:3 C#5:2 F#5:2 A5:2 C#6:4|B5:8 F#5:4 -:4|G5:2 A5:2 B5:4 D6:4 B5:4|C#6:4 A5:4 G5:4 E5:4|F#5:3 E5:3 D5:10|-:8 A4:2 C5:2 D5:2 E5:2'},
  C:{c:['G maj7','F# m7','E m7','A 7'],m:'-:16|-:16|-:16|-:8 A4:2 B4:2 C#5:2 E5:2'}},
 {n:'London Sunset',bpm:100,b:'lento',forma:'AABAC',
  A:{c:['F maj7','E m7','D m7','C maj7','F maj7','G 7','A m7','A m7'],m:'A4:4 C5:4 E5:6 D5:2|B4:8 -:4 D5:4|C5:4 D5:4 F5:6 E5:2|G4:8 -:4 E5:4|A5:6 G5:2 E5:4 C5:4|D5:6 E5:2 B4:8|C5:4 E5:4 A5:8|G5:4 E5:4 -:8'},
  B:{c:['D m7','G 7','E m7','A m7','D m7','G 7','C maj7','E 7'],m:'F5:6 E5:2 D5:4 A4:4|B4:4 D5:4 F5:8|G5:6 E5:2 D5:4 B4:4|C5:12 -:4|A5:6 G5:2 F5:4 D5:4|G5:6 F5:2 D5:8|E5:16|G#4:4 B4:4 E5:8'},
  C:{c:['F maj7','G 7','A m7','A m7'],m:'-:16|-:16|-:16|-:16'}},
 {n:'Neve al neon',bpm:122,b:'neon',forma:'AABAC',
  A:{c:['E m','C maj7','G','D','E m','C maj7','A m7','B 7'],m:'E5:4 G5:4 B5:8|C6:4 B5:4 G5:8|D5:4 G5:4 B5:4 A5:4|F#5:12 -:4|E5:2 F#5:2 G5:4 E5:4 B4:4|G5:4 E5:4 C5:8|A5:4 C6:4 E5:4 A5:4|B5:6 A5:2 F#5:4 D#5:4'},
  B:{c:['C maj7','D','B m7','E m','C maj7','D','E m','E m'],m:'E5:6 G5:6 C6:4|D6:8 A5:4 F#5:4|D5:6 F#5:6 B5:4|G5:12 -:4|C6:4 B5:4 A5:4 G5:4|A5:6 F#5:2 D5:8|E5:16|-:16'},
  C:{c:['E m','C maj7','A m7','B 7'],m:'-:16|-:16|-:16|-:16'}}];
const SEMI={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11},TIPI={'':[0,4,7,12],m:[0,3,7,12],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11]};
const midi=t=>{const[,a,o]=t.match(/^([A-G]#?)(\d)$/);return SEMI[a]+12*(+o+1)},hz=n=>440*2**((n-69)/12);
// ogni brano diventa un elenco di sedicesimi: accordo, basso, nota della melodia
const PASSI=BRANI.map(br=>[...br.forma].flatMap(z=>{const S=br[z];return S.m.split('|').flatMap((bat,i)=>{const[r,t='']=S.c[i].split(' '),b=[];for(const x of bat.trim().split(' ')){const[n,d]=x.split(':');b.push(n=='-'?null:[midi(n),+d]);for(let k=1;k<+d;k++)b.push(null)}
 let base=SEMI[r]+48;if(base>55)base-=12;return b.map((mel,s)=>({s,mel,bar:i,ult:i==S.c.length-1,sez:z,acc:TIPI[t].map(k=>base+12+k-(base+12+k>68?12:0)),bas:base-12<38?base:base-12}))})}));

function banco(ac,uscita){const mix=ac.createGain(),lim=ac.createDynamicsCompressor(),eco=ac.createDelay(1),fb=ac.createGain(),em=ac.createGain();lim.threshold.value=-14;lim.ratio.value=8;mix.connect(lim).connect(uscita);eco.connect(fb).connect(eco);fb.gain.value=.32;em.gain.value=.3;eco.connect(em).connect(mix);
 const rum=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate),d=rum.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const inv=(t,a,v,f)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+f);return g};
 const osc=(tp,f,t,f2,dest,det=0)=>{const o=ac.createOscillator();o.type=tp;o.frequency.value=f;o.detune.value=det;o.connect(dest);o.start(t);o.stop(t+f2+.03);return o};
 return{eco,
 // piano elettrico a due operatori
 piano(n,t,l,v){const f=hz(n),g=inv(t,.004,v,l),mo=ac.createGain();mo.gain.setValueAtTime(f*1.600,t);mo.gain.exponentialRampToValueAtTime(f*.08,t+l*.6);const c=osc('sine',f,t,l,g);osc('sine',f*2,t,l,mo);mo.connect(c.frequency);g.connect(mix)},
 basso(n,t,l,v){const f=ac.createBiquadFilter(),g=inv(t,.006,v,l);f.type='lowpass';f.Q.value=5;f.frequency.setValueAtTime(1300,t);f.frequency.exponentialRampToValueAtTime(260,t+Math.min(l,.2));osc('sawtooth',hz(n),t,l,f);osc('triangle',hz(n),t,l,f);f.connect(g).connect(mix)},
 solista(n,t,l,v,tp='sawtooth'){const f=ac.createBiquadFilter(),g=ac.createGain(),L=ac.createOscillator(),lg=ac.createGain();f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(3400,t+.05);f.frequency.exponentialRampToValueAtTime(1700,t+l+.05);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.018);g.gain.setValueAtTime(v*.85,t+Math.max(.03,l*.75));g.gain.linearRampToValueAtTime(.0001,t+l+.04);L.frequency.value=5.600;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(l>.35?9:0,t+l);L.connect(lg);L.start(t);L.stop(t+l+.1);for(const x of[-7,7]){const o=osc(tp,hz(n),t,l+.05,f,x);lg.connect(o.detune)}f.connect(g);g.connect(mix);g.connect(eco)},
 cassa(t,v=.5){const g=inv(t,.002,v,.2),o=osc('sine',150,t,.2,g);o.frequency.exponentialRampToValueAtTime(46,t+.11);g.connect(mix)},
 rumore(t,v,l,fr,tp='highpass'){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=inv(t,.001,v,l);s.buffer=rum;f.type=tp;f.frequency.value=fr;s.connect(f).connect(g).connect(mix);s.start(t,Math.random()*.1);s.stop(t+l+.02)},
 rullante(t,v=.26){this.rumore(t,v,.15,1500);const g=inv(t,.001,v*.7,.09);osc('triangle',190,t,.09,g);g.connect(mix)},
 conga(t,f,v=.14){const g=inv(t,.002,v,.13),o=osc('sine',f*1.250,t,.13,g);o.frequency.exponentialRampToValueAtTime(f,t+.03);g.connect(mix)},
 campana(t,f,v=.035){const g=inv(t,.001,v,.12);osc('square',f,t,.12,g);g.connect(mix)}}}

function passo(B,k,p,t,q){const{s,mel,acc,bas,bar,ult,sez}=p,st=BRANI[k].b,L=sez=='C'?1:.85;
 if(mel)B.solista(mel[0],t,mel[1]*q*.94,k==1?.085:.075,k==1?'triangle':'sawtooth');
 if(st=='latino'){if(s==0||s==8||s==10&&bar%2)B.cassa(t,.42);if(s==4||s==12)B.rullante(t,.2);B.rumore(t,s%4==2?.075:.035,s%4==2?.07:.03,8000);
  if([3,6,11,14].includes(s))B.conga(t,s==6||s==14?320:215);if([0,3,6,10,12].includes(s))B.campana(t,s==0||s==6?830:620,.022);
  const m=[[0,0],[3,7],[4,12],[7,7],[8,0],[11,7],[14,12]].find(x=>x[0]==s);if(m)B.basso(bas+m[1],t,q*(s==0||s==8?2.500:1.600),.2);if([2,5,8,11,14].includes(s))acc.forEach(n=>B.piano(n,t,q*2.400,.042*L));if(sez=='C'&&s%2==0)B.piano(acc[(s/2+bar)%4]+12,t,q*3,.075)}
 else if(st=='lento'){if(s==0||s==7||s==10)B.cassa(t,s?.3:.42);if(s==4||s==12)B.rullante(t,.18);if(s%2==0)B.rumore(t,s%4==2?.06:.03,.05,8500);
  if([0,3,6,8,11,14].includes(s))B.basso(bas+(s==6||s==14?12:s==11?7:0),t,q*2.200,.2);if(s==0||s==6)acc.forEach((n,i)=>B.piano(n,t+i*.012,q*(s?8:5),.06*L));if(s%4==2&&sez!='A')B.piano(acc[(s>>2)%4]+12,t,q*4,.045);if(sez=='C'&&s%2==0)B.piano(acc[[0,2,3,1,2,3,1,2][s/2]]+12,t,q*4,.06)}
 else{if(s%4==0)B.cassa(t,.42);if(s==4||s==12)B.rullante(t,.24);if(s%4==2)B.rumore(t,.075,.06,8500);else if(s%2)B.rumore(t,.025,.03,9000);
  if(s%2==0)B.basso(bas+(s%8==6?12:0),t,q*1.500,.19);B.piano(acc[[0,2,3,1][s%4]]+12,t,q*1.800,.034*(sez=='C'?1.800:1));if(s==0)acc.forEach(n=>B.piano(n,t,q*14,.032))}
 if(ult&&s>=12)B.rullante(t,.08+.035*(s-12));if(s==0&&bar==0)B.rumore(t,.1,.7,5000)}

let ac=null,B,vol,k=-1,i=0,dopo=0,tim=0,voluta=null,forte=1,voci=0,sic=0;
const livello=()=>{if(ac)vol.gain.setTargetAtTime(k<0?0:voci>0?.03:.62*forte,ac.currentTime,voci>0?.05:.25)};
function giro(){if(!ac||k<0||ac.state!='running')return;const q=60/BRANI[k].bpm/4;if(dopo<ac.currentTime)dopo=ac.currentTime+.06;while(dopo<ac.currentTime+.32){passo(B,k,PASSI[k][i%PASSI[k].length],dopo,q);dopo+=q;i++}}
function applica(){if(voluta==null){k=-1;livello();clearInterval(tim);tim=0;if(ac)setTimeout(()=>{if(k<0)ac.suspend()},700);return}
 if(!ac){if(!navigator.userActivation?.hasBeenActive&&navigator.userActivation)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();vol=ac.createGain();vol.gain.value=0;vol.connect(ac.destination);B=banco(ac,vol)}catch{return}}
 if(document.hidden)return;ac.resume();if(k!=voluta){k=voluta;i=0;dopo=ac.currentTime+.12;B.eco.delayTime.value=60/BRANI[k].bpm*.75}if(!tim)tim=setInterval(giro,70);livello()}
addEventListener('pointerup',()=>setTimeout(applica,0));addEventListener('keyup',()=>setTimeout(applica,0));
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden){ac.suspend()}else if(voluta!=null)applica()});
/* il motore dell'auto: due oscillatori filtrati e un soffio d'aria; i giri salgono e scendono come con le marce */
function motoreSu(a,uscita){const g=a.createGain(),f=a.createBiquadFilter(),o1=a.createOscillator(),o2=a.createOscillator(),g2=a.createGain(),n=a.createBufferSource(),nf=a.createBiquadFilter(),ng=a.createGain(),b=a.createBuffer(1,a.sampleRate,a.sampleRate),d=b.getChannelData(0);let x=0;for(let i=0;i<d.length;i++){x=.96*x+(Math.random()*2-1)*.12;d[i]=x}
 g.gain.value=0;f.type='lowpass';f.frequency.value=420;f.Q.value=.8;o1.type='sawtooth';o2.type='square';g2.gain.value=.45;n.buffer=b;n.loop=true;nf.type='bandpass';nf.frequency.value=700;nf.Q.value=.6;ng.gain.value=.2;
 o1.connect(f);o2.connect(g2).connect(f);f.connect(g);n.connect(nf).connect(ng).connect(g);g.connect(uscita);o1.start();o2.start();n.start();
 return(v,spinge,t,muto)=>{const m=v/.55,giri=.35+.65*(m%1)*(m<4.900?1:0)+(m>=4.900?.65:0),fr=62+giri*62+v*16,vol=muto?0:v<.03?0:(.011+Math.min(1,v)*.007)*(spinge?2.300:1);
  o1.frequency.setTargetAtTime(fr,t,.05);o2.frequency.setTargetAtTime(fr*.503,t,.05);f.frequency.setTargetAtTime(300+giri*260+v*170,t,.08);ng.gain.setTargetAtTime(.15+v*.35,t,.1);g.gain.setTargetAtTime(vol,t,spinge?.12:.3)}}
let am=null,gm=null,accesa=false,rotto=0;
function creaMotore(){if(!accesa||rotto||document.hidden)return;if(!am){if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;try{const a=new(window.AudioContext||window.webkitAudioContext)();gm=motoreSu(a,a.destination);am=a}catch{am=gm=null;accesa=null;rotto=1;return}}if(am.state!='running')am.resume()}
addEventListener('pointerup',()=>setTimeout(creaMotore,0));document.addEventListener('visibilitychange',()=>{if(am)document.hidden?am.suspend():creaMotore()});
window.Mu={motoreSu,auto(si){if(si==accesa)return;accesa=si;if(si)creaMotore();else if(am){gm(0,false,am.currentTime,true);setTimeout(()=>{if(!accesa)am.suspend()},900)}},
 motore(v,spinge){if(accesa&&am?.state=='running')gm(v,spinge,am.currentTime,voci>0)},auto_:()=>({accesa,stato:am?.state}),BRANI,PASSI,banco,passo,suona(n,f=1){forte=f;voluta=n;applica()},
 voce(d){voci=Math.max(0,voci+d);clearTimeout(sic);if(voci)sic=setTimeout(()=>{voci=0;livello()},45000);livello()},stato:()=>({k,i,voluta,voci,stato:ac?.state,forte})}})();
