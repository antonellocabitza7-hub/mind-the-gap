// Il viaggio: per ogni tappa il luogo vero, il paesaggio e i paesi che si incontrano fino alla tappa dopo.
// n nome, s nome locale sul cartello (sardo o gaelico), z paesaggio, t tipo di abitato, f sagoma all'orizzonte, r strada, v paesi della tratta [nome, nome locale, tipo].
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
const K=(window.CARTE||[]).flatMap((c,n)=>[...c.km,...(n?[]:[0])]);T.forEach((t,i)=>{t.i=i;t.m=Math.floor(i/10);t.km=K[i]||0;t.c??=t.n});
return T})();
