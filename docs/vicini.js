// Risposte sbagliate vicine a quella giusta. g = gruppi di parole che si confondono (stesso tema, stessa forma).
// f = per alcune frasi, due traduzioni quasi giuste: "numero della frase|quasi giusta|quasi giusta".
window.VICINI={g:`hello;good morning;good evening;goodbye;please;thank you;yes;of course
friend;teacher;student;engineer;doctor;waiter;pilot;writer;architect;journalist
colleague;boss;customer;owner;neighbour;friend;thief;waiter
mother;father;brother;sister;son;daughter;husband;wife;parents;grandmother;uncle;aunt;cousin
house;city;country;office;station;street;garden;shop
airport;building;bridge;factory;site;university;station;office;place;world;island
table;chair;door;window;wall;floor;roof;box
book;key;bag;box;phone;ticket;umbrella;heavy bag
name;job;friend;question;answer;message
form;document;report;certificate;ticket;message;bill;menu
happy;tired;cold;hungry;angry;busy;ready;late;married
easy;difficult;right;wrong;true;false;boring;strange
strange;funny;nice;delicious;crowded;quiet;careful;boring;useful;dangerous;impossible;safe;sure
big;small;tall;short;long;heavy;light;strong
cheap;expensive;better;worse;the best;the worst;than
rich;poor;famous;healthy;experienced;strong;sustainable
from;since;for;than;until;before;after
under;between;behind;next to;in front of;near
because of;instead of;in spite of;because;although;however
what;who;where;when;why;how;because;how much;how long;what time;whose;which
train;car;flight;ticket;street;bridge
apple;egg;fish;meat;bread;cheese;milk;sugar;butter;rice;fruit;vegetables;potato;tomato;water;cake
menu;bill;waiter;starter;main course;dessert;cake
knife;fork;spoon;glass;bottle
hour;week;weekend;century;holiday;time
morning;afternoon;night;summer;winter;weekend
today;tonight;tomorrow;yesterday;last night;last week;next week;ago
now;today;at the moment;soon;later;early;every day;all day
the next day;the day before;tomorrow;yesterday;next week;last week
Monday;Tuesday;Wednesday;Thursday;Friday;Saturday;Sunday
always;usually;often;sometimes;never;every day
ever;already;yet;just;still;never;so far
recently;lately;so far;still;already;ages;ago
this;these;that;those;the one
me;him;her;us;them;their
child;children;man;woman;people
nobody;nothing;everybody;something;someone;everything
eye;hair;headache;hat
dog;cat;fish;child
coat;shoes;shirt;hat;helmet;umbrella;seat belt
to get up;to wake up;to have breakfast;to go to work;to have lunch;to go home;to go to bed;to sleep;to rest
to live;to work;to study;to learn;to teach
to start;to finish;to stop;to try;to change;to happen
to know;to like;to want;to need;to understand;to remember;to forget
to hope;to believe;to guess;to imagine;to decide;to agree;to wonder;to promise;to notice
to speak;to talk;to call;to read;to write;to listen to;to hear
to say;to tell;to ask;to answer;to explain;to reply;to repeat;to spell
to admit;to warn;to mention;to interview;to suggest;to complain;to shout;to promise;to translate
to buy;to sell;to cost;to spend;to save;to order;to book;to drink
to give;to show;to bring;to carry;to send;to borrow;to lend;to offer;to deliver
to drive;to swim;to run;to walk;to travel;to ski;to play
to arrive;to leave;to stay;to move;to visit;to travel;to meet;to pack
to cross;to follow;to turn;to fall;to escape;to hurry;to walk
to sit;to stand;to sleep;to rest;to walk
to wait for;to look at;to look for;to listen to;to look after;to look like;to look up;to look forward to
to open;to close;to touch;to press;to turn on;to turn off;to turn
to wear;to put on;to take off;to pack;to carry
to break;to repair;to build;to design;to draw;to clean;to destroy;to produce;to check;to measure
to eat;to drink;to cook;to smoke;to buy
to help;to invite;to let;to offer;to choose;to accept;to refuse;to avoid
to win;to lose;to miss;to catch;to pass;to fail
to cry;to shout;to worry;to complain;to rest
to rain;to melt;to heat;to grow;to fall
to graduate;to attend;to achieve;to succeed;to improve;to pass;to retire;to apply for;to manage to
to steal;to hurt;to escape;to fall;to break;to ring
to give back;to pick up;to fill in;to throw away;to find out;to look up;to give up
to get on;to get off;to get on with;to get up;to take off
to grow up;to break down;to run out of;to give up;to find out
to keep doing;to give up;to enjoy;to avoid;to mind;can't stand;to look forward to
to belong to;to deal with;to include;to apply for;to look after
to produce;to deliver;to publish;to translate;to discover;to invent;to include;to sign;to check
well;fast;early;together;late
suddenly;when suddenly;luckily;in the end;maybe;probably;together
if;unless;until;while;as soon as;otherwise;whether;when suddenly
although;however;otherwise;such;in spite of;because of
a lot of;a few;a little;enough;too much;how much
money;time;information;the news;news;advice;knowledge
idea;future;plan;dream;experience;chance;hobby
exam;degree;course;subject;lecture;homework;research;result;level;skill;certificate
wedding;holiday;trip;meeting;experience;flight
progress;mistake;decision;advice;effort;result;knowledge
rule;law;truth;lie;secret;mistake
childhood;relationship;hobby;company;future;dream
company;factory;office;shop;colleague;meeting
cloud;storm;ice;fire;weather;water
wood;stone;steel;brick;glass (material);building materials;ice
tool;machine;button;thing;helmet;phone
accident;police;thief;fire;storm
went;had;saw;came;took;made;gave;bought
thought;ate;said;told;found;left;knew;wrote;drank;met;lost;paid
been;gone;seen;done;eaten;written;broken;taken;driven;spoken;known;built;sold;stolen
must;to have to;should;mustn't;could;might;would like;would
used to;to be used to;would;to be good at;to be interested in;to be afraid of;to be sure
homework;the shopping;the dishes;phone call;shower;noise
to do sport;to make friends;to take a photo;to take a break;to do your best;to watch a match;to see a friend;to look tired;to lose weight
isn't it?;don't you?;true;sure;of course
I think;I wish;if I were you;would like;don't worry
designed by;made of;built;sold
abroad;together;everybody;at the moment;all day
environment;world;weather;place;future
lottery;million;money;ticket
free time;holiday;weekend;hobby
dangerous work;building materials;main course;seat belt;heavy bag`,
no:`recently=lately;suddenly=when suddenly;the news=news;glass=glass (material);to succeed=to manage to;because=because of;to be sure=sure;information=news;information=the news;would=would like;to look at=to watch a match;to meet=to see a friend;built=to build`,
f:{a01:`0|Siete italiani.|Lui è italiano.
4|Loro sono i tuoi amici.|Lui è mio amico.
8|Ha fame.|Ho freddo.
10|Le case sono vecchie.|La casa è fredda.
15|Siete felici.|Sono felici.`,
a02:`3|Lui non è a casa.|Lei è a casa.
5|Chi sei?|Quanti anni hai?
8|Noi non siamo in ritardo.|Loro sono in ritardo.
10|Dove sei?|Perché sono qui?
12|Dov'è l'esame?|Com'è l'esame?`,
a03:`2|Quelle sono le mie chiavi.|Questa è la mia chiave.
4|Questa casa è vecchia.|Quelle case sono vecchie.
5|Queste donne sono insegnanti.|Quella donna è un'insegnante.
11|Ci sono due libri.|Queste sono due scatole.
14|La persona è gentile.|Le persone sono felici.`,
a04:`5|Suo marito è un medico.|Mia moglie è un medico.
6|Sua moglie è un ingegnere.|Il loro marito è un ingegnere.
7|Questa è la casa di mio padre.|Questi sono i miei genitori a casa.
8|La loro figlia ha cinque anni.|Suo figlio ha cinque anni.
13|Lui ha una macchina.|Lei non ha una macchina.`,
a05:`2|A volte facciamo colazione a casa.|Facciamo sempre pranzo a casa.
7|Lui beve sempre il caffè.|Lui non beve spesso il caffè.
8|Lei di solito è in ritardo.|Lei è sempre pronta.
11|Lavoro sempre nel fine settimana.|A volte lavoro durante la settimana.
14|Lei comincia a lavorare alle sei.|Lei va a casa alle sei.`,
a06:`2|A lei non piace la carne.|A lei piace il pesce.
3|Dove lavori?|Dove abita lui?
4|A che ora finisce la lezione?|Quanto dura la lezione?
9|Loro non lo vogliono.|Noi non capiamo.
12|Tua sorella scrive molto?|Tuo fratello legge molto?`,
a07:`3|C'è un gatto sul tavolo.|Il gatto è dietro il tavolo.
5|La banca è davanti alla stazione.|La banca è dietro la stazione.
11|La macchina è dietro la casa.|La macchina è accanto alla casa.
12|La scuola è davanti alla chiesa e al parco.|La chiesa è tra la scuola e il parco.
14|Il mio ufficio è nel secondo edificio.|Il mio ufficio è al settimo piano.`,
a08:`2|Non ti ascolto.|Non mi senti.
3|La conosco.|Li conosco.
6|Non riusciamo a trovarlo.|Non riescono a trovarci.
8|Aspettami!|Aspettali!
14|Possiamo venire con loro.|Vogliono venire con noi.`,
a09:`1|Di solito lavoro.|In questo momento sto camminando.
4|Hanno costruito una nuova scuola.|Costruiscono sempre nuove scuole.
7|Sto guardando le mie chiavi.|Ho trovato le mie chiavi.
10|Mi ascolti di solito?|Ti sto ascoltando?
12|Di solito guido, ma oggi cammino.|Oggi cammino, ma di solito guido.`,
a10:`3|Non abbiamo molto pane.|Abbiamo un po' di pane.
5|Ci sono molte persone.|Non ci sono abbastanza persone.
8|Abbiamo poco tempo, non basta.|Abbiamo molto tempo.
9|Ci sono molti pomodori sul tavolo.|Ci sono alcune patate sul tavolo.
12|Ho molto tempo.|Non ho tempo.`,
b01:`3|Lei abita a Roma da dieci anni.|Lei ha abitato a Roma per dieci anni.
5|Sono arrivati a mezzogiorno.|Arrivano a mezzanotte.
11|Il treno è arrivato in stazione.|Il treno si ferma alla stazione.
13|Mi hai chiamato due ore fa.|Ti ho chiamato per due ore.
14|Lei ha fatto tutte le domande.|Lei risponde a tutte le domande.`,
b02:`3|Lei ha portato una macchina nuova.|Lei compra una macchina nuova.
5|Ieri lui ha trovato le chiavi.|Lui perde sempre le chiavi.
8|Lei mi dice la verità.|Io le ho detto la verità.
11|Lui mi ha scritto una lettera.|Gli scrivo una lettera.
12|Il treno è arrivato alle otto.|Il treno parte alle otto.`,
b03:`0|La tua casa è più grande della mia.|La mia casa è grande come la tua.
5|Lui è più forte di te.|Tu non sei forte quanto lui.
7|È stato il giorno più bello della mia vita.|È stato un brutto giorno della mia vita.
11|Il legno è più pesante dell'acciaio.|L'acciaio è pesante come il legno.
12|Questo libro è più interessante.|Questo libro è il meno interessante.`,
b04:`1|Sta piovendo.|Ha appena piovuto.
5|Lei non ha venduto la casa.|Lei non ha intenzione di comprare la casa.
6|Venerdì ho visto Ruth.|Di solito il venerdì vedo Ruth.
11|Attento, sei caduto!|Attento, puoi cadere anche tu!
12|Domani lavoro.|Oggi non lavoro.`,
b05:`3|Hai aperto la finestra?|Apri la finestra, per favore?
5|Loro non vengono mai.|Loro non sono venuti.
7|Non ho dimenticato.|Non ricorderò.
10|Lei sarà sicuramente in ritardo.|Lei probabilmente è in ritardo.
12|Quella borsa è pesante, portala tu.|Quella borsa è leggera, la porto io.`,
b06:`1|Non sei obbligato a toccare quello.|Non dovresti toccare quello.
2|Non devi pagare, è vietato.|Non dovresti pagare.
6|Ieri dovevo uscire di casa.|Oggi devo restare a casa.
10|Devi riposare.|Sei stanco?
12|Lui non deve assolutamente venire.|Lui non può venire.`,
b07:`4|Stanotte non volevo dormire.|Stanotte non riuscirò a dormire.
5|Lei ha imparato a leggere a quattordici anni.|Lei sa leggere e ha quattro anni.
6|Posso prestarti la mia penna?|Mi hai preso la penna?
10|Domani pioverà di sicuro.|Domani dovrebbe smettere di piovere.
13|A lui piace vivere vicino al mare.|Lui viveva vicino al mare.`,
b08:`3|Guardi stanco.|Sei stato stanco.
6|Lui si prende cura di suo padre.|Lui sta cercando suo padre.
9|Hai preso una decisione.|Dobbiamo prendere una decisione.
10|Lei sta cercando sua nonna.|Lei somiglia a sua nonna.
11|A marzo ho superato un esame.|A marzo supererò un esame.`,
b09:`2|A lei piace il pesce, vero?|A lui non piace il pesce, vero?
4|Vanno a casa, vero?|Non sono andati a casa, vero?
6|Siamo in ritardo, vero?|Non siete in ritardo, vero?
11|Non hai chiamato nessuno, vero?|Qualcuno ha chiamato, vero?
13|Non c'è niente di strano qui.|C'è qualcuno di strano qui.`,
b10:`2|Lei non è ancora arrivata.|Lei sta per arrivare.
3|Non abbiamo ancora mangiato.|Abbiamo appena mangiato.
4|Non ho mai finito.|Ho già finito.
7|Sono stati all'aeroporto e sono tornati.|Stanno andando all'aeroporto.
13|Andiamo in Spagna due volte all'anno.|Siamo stati in Spagna due anni fa.`,
c01:`1|Lei ha lavorato qui nel 2020.|Lei lavora qui da venti anni.
4|Abbiamo aspettato fino all'una.|Aspettiamo un'altra ora.
8|Non l'ho vista a Natale.|La vedo da Natale.
10|È stato il mio capo due anni fa.|Sarà il mio capo per due anni.
11|Vivo a Pisa da tre anni.|Ho vissuto a Pisa tre anni fa.`,
c02:`3|Conosco una ragazza che è pilota.|Conosco il padre di una ragazza pilota.
4|Il film che vediamo è noioso.|Abbiamo visto che il film era noioso.
7|Chi è la ragazza che parlava con te di lavoro?|Con quale ragazza vuoi parlare?
11|È questa la chiave che hai trovato?|È questa la chiave che guardavi?
14|Il cliente ha chiamato perché è arrabbiato.|Il cliente che chiamo è arrabbiato.`,
c03:`0|Dormivo mentre squillava il telefono.|Mi sono addormentato quando è squillato il telefono.
2|Mentre lui cucinava, è arrivata lei.|Quando lui è arrivato, lei ha cominciato a cucinare.
3|Pioveva dopo che siamo partiti.|Ha cominciato a piovere quando siamo partiti.
8|Quando sono arrivato, il treno è partito.|Quando sono arrivato, il treno partiva.
9|Abbiamo attraversato la strada.|Stiamo attraversando la strada.`,
c04:`3|Faremo tardi se ci sbrighiamo.|Faremo tardi anche se ci sbrighiamo.
5|Ti ho chiamato appena arrivato.|Chiamami appena arrivi.
8|Aspetta qui quando torno.|Aspettavo qui finché non sei tornato.
12|Chiudi la finestra dopo che esci.|Hai chiuso la finestra prima di uscire?
15|Non ci vado se vieni con me.|Ci vado solo se non vieni con me.`,
c05:`0|Se ho più tempo, viaggerò.|Quando avevo più tempo, viaggiavo.
3|Ho un giardino e lo adoro.|Una volta avevo un giardino.
5|Lei ti aiuterà se glielo chiedi.|Lei ti ha aiutato quando l'hai chiesto.
7|Io non lo farò.|Io non l'ho fatto.
12|Se hanno una macchina, possono venire.|Quando avevano una macchina, venivano.`,
c06:`2|La casa è di un architetto.|L'architetto sta progettando la casa.
6|I documenti sono stati firmati.|I documenti possono essere firmati.
7|Il tetto deve essere riparato.|Il tetto è in riparazione.
8|La lettera è stata spedita ieri.|La lettera sarà scritta domani.
12|La strada è stata riparata.|La strada va riparata.`,
c07:`0|Sono abituato a fumare.|Ho cominciato a fumare.
2|Una volta mi alzavo presto.|Dovrei alzarmi presto.
7|Si sono fermati a parlare.|Hanno cominciato a parlare.
9|Ho voglia di guardarti.|Non vedevo l'ora di partire.
11|Lei ha dimenticato di rispondere.|Lei si rifiuta di chiedere.`,
c08:`0|Ha detto che è stato stanco.|Dice che era stanco.
4|Lui mi ha detto che aspettava.|Lui ha aspettato e me l'ha detto.
5|Hanno detto che erano venuti.|Dicono che verranno.
6|Lei non mi ha chiesto di fumare.|Lei mi ha chiesto se fumavo.
9|Lei ha detto che avrebbe perso il documento.|Lei ha detto di non perdere il documento.`,
c09:`1|Siamo usciti perché pioveva.|Siamo usciti e poi è piovuto.
3|Dobbiamo comprare anche il latte.|Abbiamo ancora un po' di latte.
6|Siamo saliti alla stazione sbagliata.|Siamo scesi dal treno sbagliato.
7|Ti chiamo alle otto.|Ti riporto a casa alle otto.
10|Il volo era in ritardo nonostante la neve.|Il volo era in orario anche con la neve.`,
c10:`1|Quando sono arrivato, l'esame è cominciato.|Quando sono arrivato, l'esame era già finito.
4|Si laurea tra dieci anni.|Studia da dieci anni.
5|I risultati sono stati pubblicati lunedì.|I risultati devono essere pubblicati lunedì.
11|Studierò di più se avrò tempo.|Studiavo di più quando avevo tempo.
14|Ci sono ancora molte domande.|Non c'erano molte domande.`}};
