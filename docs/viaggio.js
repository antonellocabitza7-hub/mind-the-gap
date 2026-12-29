// Il viaggio: per ogni tappa il luogo vero, il paesaggio e i paesi che si incontrano fino alla tappa dopo.
// n nome, s nome locale sul cartello (sardo o gaelico), z paesaggio, t tipo di abitato, f sagoma all'orizzonte, r strada, v paesi della tratta [nome, nome locale, tipo].
// L = luoghi veri lungo ogni tratta [nome, km dalla tappa, nome locale, tipo, nome sul cartello], presi dalle strade di OpenStreetMap: servono alla sosta e ai cartelli. Quelli con l'articolo non hanno cartello.
// mare:1 = mare a destra (sempre, fino alla svolta per Ballao).
// I chilometri vengono da carta.js. Cambiare qui i nomi non tocca i progressi.
window.VIAGGIO=(()=>{
const CA=['Cagliari','Casteddu','citta'],QU=['Quartu Sant\'Elena','Cuartu Sant\'Aleni','citta'],MU=['Muravera','Murera'],VP=['Villaputzu','Biddeputzi'],PE=['Perdasdefogu','Foghesu'],AL=['Perdasdefogu','Aeroporto','aero'],LO=['London','','citta'],ED=['Edinburgh','Dùn Èideann','citta'],IN=['Inverness','Inbhir Nis','citta'];
const T=[
 {n:'Cagliari',z:'mare',f:'sella',r:'Poetto',v:[CA,QU]},
 {n:'Quartu Sant\'Elena',z:'macchia',mare:1,r:'litoranea',v:[QU,['Geremeas'],['Solanas'],['Villasimius','Crabonaxa']]},
 {n:'Villasimius',z:'mare',f:'sella',r:'litoranea',v:[['Villasimius','Crabonaxa'],['Costa Rei']]},
 {n:'Costa Rei',z:'agrumi',mare:1,r:'litoranea',v:[['Costa Rei'],['San Priamo'],MU]},
 {n:'Muravera',z:'mare',r:'vecchia 125',v:[MU,VP]},
 {n:'Villaputzu',z:'campagna',r:'verso il Gerrei',v:[VP,['San Vito','Santu Idu'],['Ballao','Ballau']]},
 {n:'Ballao',z:'macchia',r:'SP 22',v:[['Ballao','Ballau'],['Escalaplano','Scalepranu']]},
 {n:'Escalaplano',z:'altopiano',r:'SP 13',v:[['Escalaplano','Scalepranu'],PE]},
 {n:'Perdasdefogu',z:'altopiano',r:'verso l\'aeroporto',v:[PE,AL]},
 {n:'Aeroporto',c:'Aeroporto di Perdasdefogu',z:'altopiano',r:'Aliquirra',volo:1,v:[AL,PE,AL]},
 {n:'Heathrow',c:'Londra Heathrow',z:'inglese',r:'M4',volo:1,v:[['London Heathrow','Airport','aero'],['Hammersmith','','citta'],LO]},
 {n:'Londra',z:'citta',f:'londra',r:'M11',v:[LO,['Stratford','','citta'],['Cambridge']]},
 {n:'Cambridge',z:'inglese',f:'cattedrale',r:'A14',v:[['Cambridge'],['Huntingdon'],['Stamford']]},
 {n:'Stamford',z:'inglese',r:'A1',v:[['Stamford'],['Grantham'],['Lincoln']]},
 {n:'Lincoln',z:'inglese',f:'cattedrale',r:'A15',v:[['Lincoln'],['Selby'],['York']]},
 {n:'York',z:'inglese',f:'cattedrale',r:'A19',v:[['York'],['Thirsk'],['Durham']]},
 {n:'Durham',z:'inglese',f:'cattedrale',r:'A1(M)',v:[['Durham'],['Gateshead'],['Newcastle','','citta']]},
 {n:'Newcastle',z:'inglese',f:'tyne',r:'A1',v:[['Newcastle','','citta'],['Alnwick'],['Berwick']]},
 {n:'Berwick',c:'Berwick-upon-Tweed',z:'costa',r:'A1',v:[['Berwick'],['Dunbar','Dùn Bàrr'],ED]},
 {n:'Edimburgo',z:'inglese',f:'castello',r:'A90',v:[ED,['South Queensferry','Cas Chaolais']]},
 {n:'Queensferry',c:'South Queensferry',z:'neve',f:'forth',r:'M9',v:[['South Queensferry','Cas Chaolais'],['Linlithgow','Gleann Iucha'],['Stirling','Sruighlea']]},
 {n:'Stirling',z:'neve',f:'castello',r:'A84',v:[['Stirling','Sruighlea'],['Doune','An Dùn'],['Callander','Calasraid']]},
 {n:'Callander',z:'monti',r:'A84',v:[['Callander','Calasraid'],['Lochearnhead','Ceann Loch Èireann'],['Crianlarich','A\' Chrìon Làraich']]},
 {n:'Crianlarich',z:'monti',r:'A82',v:[['Crianlarich','A\' Chrìon Làraich'],['Tyndrum','Taigh an Droma'],['Glencoe','Gleann Comhann']]},
 {n:'Glencoe',z:'lagosin',r:'A82',v:[['Glencoe','Gleann Comhann'],['Onich','Omhanaich'],['Fort William','An Gearasdan']]},
 {n:'Fort William',z:'monti',r:'A82',v:[['Fort William','An Gearasdan'],['Spean Bridge','Drochaid an Aonachain'],['Fort Augustus','Cille Chuimein']]},
 {n:'Fort Augustus',z:'ness',r:'A82',v:[['Fort Augustus','Cille Chuimein'],['Invermoriston','Inbhir Moireasdan'],['Drumnadrochit','Druim na Drochaid']]},
 {n:'Drumnadrochit',z:'ness',f:'castello',r:'A82',v:[['Drumnadrochit','Druim na Drochaid'],IN]},
 {n:'Inverness',z:'neve',f:'castello',r:'A96',v:[IN,['Inverness Airport','Port-adhair Inbhir Nis','aero']]},
 {n:'Aeroporto',c:'Aeroporto di Inverness',z:'neve',r:'Dalcross',volo:1,v:[['Inverness Airport','Port-adhair Inbhir Nis','aero'],IN,['Inverness Airport','Port-adhair Inbhir Nis','aero']]}];
const L={0:[['Pirri',4.1],['Selargius',6.8]],
1:[['Margine Rosso',4.2],['Flumini',9.7],['Capitana',11.8],['Terra Mala',15.7],['Geremeas',22],['Torre delle Stelle',25.4],['Solanas',29.2],['Capo Boi',35.6,'','cant']],
2:[['San Pietro',9.2]],3:[['Olia Speciosa',8.1],['Camisa',10.1],['San Priamo',21.7],['San Giovanni',27.8]],4:[['il ponte sul Flumendosa',2]],
5:[['San Vito',4,'Santu Idu'],['S\'Acqua Callenti',15.7,'','cant']],6:[['la miniera di Corti Rosas',3.6]],
// zone indicate da chi ci vive: bivio per Esterzili km 2,8 (si gira a destra) e Is Clamoris km 10,1 misurati, Fumia km 7-8 indicato; gli altri chilometri sono a occhio
7:[['il bivio per Esterzili',2.8],['Fumia',7.5,'','cant'],['Is Clamoris',10.1,'fiume','cant'],['Martinusala',12.3,'','cant'],['Frummini',14,'fiume','cant'],['il bosco di Santa Barbara',16.2,'bosco','cant','Santa Barbara']],
8:[['Funtana e Susu',.9,'','cant'],['Su Cuccuru e Su Murdegu',2,'e Su Murdegu','cant','Su Cuccuru'],['Prantalada',3.1,'','cant']],
10:[['Harlington',4.9],['Heston',9.3],['Brentford',13.4],['Chiswick',17.5],['Hammersmith',20.4],['Kensington',22.5],['Victoria',26.9]],
11:[['Shoreditch',4.9],['Hackney',8.2],['Stratford',10.6],['Wanstead',15.2],['Chigwell',22.9],['Epping',31.5],['Hastingwood',37.9],['Bishop\'s Stortford',51.3],['Newport',65.5],['Duxford',79.7],['Trumpington',90.1]],
12:[['Girton',6.5],['Bar Hill',12.3],['Fenstanton',19.8],['Brampton',33.4],['Alconbury',38.4],['Sawtry',46.9],['Stilton',52.4],['Wansford',66.6],['Wittering',70.6]],
13:[['Great Casterton',5.3],['Stretton',14.1],['Colsterworth',22.8],['Great Ponton',29.2],['Grantham',34.8],['Long Bennington',47.5],['Winthorpe',60.9],['Swinderby',69],['Thorpe on the Hill',73.8]],
14:[['Redbourne',29.8],['Scawby',35.2],['Belton',53.4],['Thorne',69.4],['Snaith',80.4],['Selby',90.8],['Riccall',98.6],['Escrick',103.9],['Fulford',111.2]],
15:[['Shipton',12.1],['Easingwold',23.5],['Thirsk',38.6],['Knayton',45.6],['Ingleby Cross',58.2],['Crathorne',65.1],['Thornaby-on-Tees',74.8],['Billingham',82.9],['Castle Eden',99.1],['Shincliffe',113.4]],
16:[['Belmont',3.7],['Chester-le-Street',12.3],['Birtley',16.9],['Felling',26.4],['Gateshead',28.9]],
17:[['Gosforth',4.4],['Stannington',16.5],['Morpeth',25.4],['Felton',39.7],['Alnwick',52.2],['Warenford',70.6],['Belford',76.3],['Fenwick',84.5],['Scremerston',95.7]],
18:[['Burnmouth',9.7],['Reston',17],['Grantshouse',25.5],['Cockburnspath',32.5],['Dunbar',44.8,'Dùn Bàrr'],['East Linton',53.3],['Haddington',61.9],['Tranent',73.2],['Musselburgh',81.3],['Portobello',85.7]],
19:[['Stockbridge',1.8],['Blackhall',4.9],['Barnton',7.3],['Dalmeny',14]],
20:[['Philpstoun',9.3],['Linlithgow',14.3,'Gleann Iucha'],['Polmont',20.9],['Grangemouth',24.2],['Plean',35.3],['Bannockburn',39.5]],21:[['Doune',12.6,'An Dùn']],
22:[['Strathyre',14],['Lochearnhead',22.5,'Ceann Loch Èireann'],['Luib',37.5]],23:[['Tyndrum',7.8,'Taigh an Droma'],['Bridge of Orchy',18.5],['la brughiera di Rannoch',31]],
24:[['Ballachulish',2],['Onich',9.3,'Omhanaich'],['Corran',12.2],['Achintore',23.1]],25:[['Inverlochy',2.1],['Spean Bridge',15.5,'Drochaid an Aonachain'],['Invergarry',40]],
26:[['Invermoriston',10.1,'Inbhir Moireasdan'],['Alltsigh',14.9],['il castello di Urquhart',27.5]],27:[['Lochend',13.1],['Dochgarroch',16.5]],28:[['Raigmore',4.4],['Allanfearn',7.8],['Newton',11]]};
const K=(window.CARTE||[]).flatMap((c,n)=>[...c.km,...(n?[]:[0])]);T.forEach((t,i)=>{t.i=i;t.m=Math.floor(i/10);t.km=K[i]||0;t.c??=t.n;t.l=L[i]||[];if(t.km){const u=t.v.at(-1),a=t.v[0];t.p=[[a[0],a[1],a[2],0],...t.l.filter(x=>x[4]||/^[A-Z]/.test(x[0])).map(x=>[x[4]||x[0],x[2],x[3],x[1]]),[u[0],u[1],u[2],t.km]]}});
// dove si e' dopo x km della tappa i: titolo e righe per la sosta
const nome=n=>/^Aeroporto/.test(n)?'l\'a'+n.slice(1):n,pre=(n,a)=>{n=nome(n);const w=a=='a'?['al ','alla ','all\'']:a=='da'?['dal ','dalla ','dall\'']:['del ','della ','dell\''];return n.startsWith('il ')?w[0]+n.slice(3):n.startsWith('la ')?w[1]+n.slice(3):n.startsWith('l\'')?w[2]+n.slice(2):a+(a=='a'&&n[0]=='A'?'d':'')+' '+n};
T.dove=(i,x)=>{const t=T[i],nx=T[i+1];if(!t.km)return{dove:pre(t.c,'a')};const fine=i==8?'Aeroporto Aliquirra':/^Aeroporto/.test(nx.c)?'Aeroporto':nx.c,P=[[t.c,0],...t.l,[fine,t.km]],m=Math.max(.56,Math.min(1.5,t.km*.03));let j=0;P.forEach((p,k)=>{if(p[1]<=x)j=k});const A=P[j],B=P[j+1]||A,da=x-A[1],a=B[1]-x;
 return{t,nx,f:x/t.km,x,dove:da<=m&&da<=a?j?pre(A[0],'a'):'poco dopo '+nome(A[0]):a<=m?B==P.at(-1)?'alle porte '+pre(B[0],'di'):pre(B[0],'a'):'tra '+nome(A[0])+(/^E/.test(B[0])?' ed ':' e ')+nome(B[0]),da:pre(t.c,'da'),a:nome(fine)}};
T.somma=(i,x)=>{const g=T.slice(T[i].m*10,T[i].m*10+10);return[g.reduce((s,t)=>s+(t.i<i?t.km:0),0)+x,g.reduce((s,t)=>s+t.km,0)]};
return T})();
