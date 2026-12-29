// Linea A1. Formati:
// r = scheda (riga normale; "> inglese = italiano" esempio; "! " attenzione; "fr " confronto col francese)
// w = parole "inglese|italiano"; f = frasi "inglese//altra forma accettata|italiano"
// q = domande "frase con ___|giusta|sbagliata|sbagliata|sbagliata|perché"; a = argomento d'esame
// NON cambiare l'ordine delle righe: i progressi salvati sono legati alla posizione. Aggiungere solo in fondo.
window.STAZIONI = [
{id:'a01',n:'Hello Street',t:'Presentarsi: il verbo to be',a:'be',
r:`Il verbo **to be** (essere) ha solo tre forme al presente: **am**, **is**, **are**.
> I am Italian. = Io sono italiano.
> She is an engineer. = Lei è ingegnere.
> We are at home. = Noi siamo a casa.
Nel parlato si accorcia: I'm, you're, he's, she's, it's, we're, they're.
! In inglese il soggetto si mette sempre. "È freddo" diventa "It is cold", mai solo "Is cold".
Per le cose e gli animali si usa **it**. **You** vale per tu, Lei e voi.
! L'età si dice con essere, non con avere: "I am forty" = ho quarant'anni.
fr Come in francese (il est, il fait froid) il soggetto non si toglie mai. Per l'età invece è il contrario del francese.`,
w:`hello|ciao
good morning|buongiorno
good evening|buonasera
goodbye|arrivederci
please|per favore
thank you|grazie
yes|sì
name|nome
friend|amico
teacher|insegnante
student|studente
engineer|ingegnere
house|casa
city|città
country|paese, nazione
happy|felice
tired|stanco
cold|freddo
hungry|affamato
from|da (provenienza)`,
f:`I am Italian.|Sono italiano.
My name is Sam.|Mi chiamo Sam.
She is a teacher.|Lei è un'insegnante.
We are from Italy.//We come from Italy.|Veniamo dall'Italia.
They are my friends.|Loro sono i miei amici.
He is tired.|Lui è stanco.
It is cold.|Fa freddo.
You are a good student.|Tu sei un bravo studente.
I am hungry.|Ho fame.
I am forty years old.//I am forty.|Ho quarant'anni.
The house is old.|La casa è vecchia.
Good morning, I am the new engineer.|Buongiorno, sono il nuovo ingegnere.
Thank you, you are very kind.//Thanks, you are very kind.|Grazie, Lei è molto gentile.
The city is beautiful.|La città è bella.
She is my friend.|Lei è mia amica.
We are happy.|Siamo felici.`,
q:`I ___ from Sardinia.|am|is|are|be|Con I si usa sempre am.
She ___ a teacher.|is|are|am|be|Con he, she, it si usa is.
We ___ tired today.|are|is|am|be|Con we, you, they si usa are.
My parents ___ at home.|are|is|am|be|My parents equivale a they, quindi are.
___ cold today.|It's|Is|It|Has|Serve sempre il soggetto: it is, accorciato it's.
Tom and I ___ friends.|are|am|is|be|Tom and I equivale a we, quindi are.
I ___ thirty years old.|am|have|has|is|L'età si dice con to be, non con have.
London ___ a big city.|is|are|am|be|London equivale a it, quindi is.
You ___ a good student.|are|is|am|be|Con you si usa are, anche se è una persona sola.
The books ___ on the table.|are|is|am|be|The books è plurale: are.
___ is my brother. His name is Paul.|He|She|It|They|His name dice che è un uomo: he.
Anna is Italian. ___ is from Rome.|She|He|It|They|Anna è una donna: she.
This is my car. ___ is new.|It|He|She|They|Per una cosa si usa it.
I'm hungry and he ___ thirsty.|is|has|are|am|Fame e sete si dicono con to be: he is thirsty.
Sam and Ruth are here. ___ are students.|They|He|It|She|Due persone di cui si parla: they.
You and Paul ___ late!|are|is|am|be|You and Paul equivale a voi: are.`,
l:{t:'A new driver',d:`N: Muffin is a mouflon. He is from Sardinia.
M: Hello! My name is Muffin. I am the new driver.
R: Good morning, Muffin. I am Ruth. I am an engineer.
M: It is cold in this city!
R: Yes, it is. Are you tired?
M: I am tired and I am hungry. But I am happy.`,
q:`Where is Muffin from?|Sardinia|London|France
What is Ruth's job?|She is an engineer.|She is a driver.|She is a teacher.
How is Muffin?|Tired, hungry and happy.|Tired and sad.|Cold and angry.`}},

{id:'a02',n:'Question Bridge',t:'To be: domande e negazioni',a:'be',
r:`Per fare la domanda si scambiano verbo e soggetto. Per negare si aggiunge **not**.
> You are ready. = Sei pronto.
> Are you ready? = Sei pronto?
> You are not ready. = Non sei pronto.
Forme corte: isn't, aren't, I'm not.
Risposta breve: Yes, I am. / No, I'm not. / Yes, she is. / No, they aren't.
! Nella risposta breve con yes non si accorcia: "Yes, I am", mai "Yes, I'm".
Le parole per chiedere vanno davanti: **what** (che cosa), **who** (chi), **where** (dove), **when** (quando), **why** (perché), **how** (come), **how old** (quanti anni).
> Where is the station? = Dov'è la stazione?
> How old is she? = Quanti anni ha?`,
w:`what|che cosa
who|chi
where|dove
when|quando
why|perché (nelle domande)
because|perché (nelle risposte)
how|come
ready|pronto
late|in ritardo
right|giusto
wrong|sbagliato
married|sposato
job|lavoro (mestiere)
office|ufficio
station|stazione
ticket|biglietto
train|treno
street|via, strada
easy|facile
difficult|difficile`,
f:`Are you ready?|Sei pronto?
Where is the station?|Dov'è la stazione?
I am not tired.|Non sono stanco.
She is not at home.|Lei non è a casa.
Who is that man?|Chi è quell'uomo?
How are you?|Come stai?
Is it difficult?//Is it hard?|È difficile?
What is your name?|Come ti chiami?
They are not late.|Loro non sono in ritardo.
Is he married?|Lui è sposato?
Why are you here?|Perché sei qui?
The ticket is not expensive.|Il biglietto non è caro.
When is the exam?|Quando è l'esame?
How old is your son?|Quanti anni ha tuo figlio?
This is not my train.|Questo non è il mio treno.
Is the office in this street?//Is the office on this street?|L'ufficio è in questa via?`,
q:`___ you tired?|Are|Is|Do|Am|Con you si usa are, messo davanti al soggetto.
___ he your brother?|Is|Are|Does|Am|Con he si usa is. Do e does non servono con to be.
I ___ ready.|am not|not am|don't|isn't|Not va dopo il verbo: I am not.
They ___ at school today.|aren't|isn't|don't|amn't|They vuole are, negativo aren't.
___ is the bus stop?|Where|Who|When|Why|Si chiede un luogo: where.
"___ is she?" "She's my sister."|Who|What|Where|How|Si chiede chi è una persona: who.
"Are you Italian?" "Yes, ___."|I am|I'm|am I|I do|Nella risposta breve con yes non si accorcia.
"Is Tom at home?" "No, he ___."|isn't|not is|doesn't|aren't|Con he: isn't.
___ old are you?|How|What|Which|Who|Quanti anni hai si dice how old are you.
What ___ your names?|are|is|am|do|Names è plurale: are.
"___ is the meeting?" "At ten o'clock."|When|Where|Who|What|La risposta è un orario: when.
Why ___ Anna sad?|is|are|does|am|Anna equivale a she: is.
"Are they students?" "No, they ___."|aren't|isn't|don't|not|They vuole aren't.
It ___ my book. It's Paul's.|isn't|aren't|don't|not is|Con it: isn't.
"___ are you?" "Fine, thanks."|How|Who|What|Where|How are you significa come stai.
Where ___ my keys?|are|is|do|am|My keys è plurale: are.`,
l:{t:'The wrong platform',d:`N: Mrs Bell is at the station. She is not happy.
B: Excuse me, is this the train to London Bridge?
M: No, it isn't. This is the train to the airport.
B: Oh no! Where is my train?
M: It is over there. But don't worry, it isn't late.
B: How old are you, young man?
M: I'm seven, Mrs Bell. But I'm a mouflon!`,
q:`Where is Mrs Bell?|At the station|At the airport|At home
Is this the train to London Bridge?|No, it isn't.|Yes, it is.|Yes, but it is late.
How old is Muffin?|Seven|Seventeen|Seventy`}},

{id:'a03',n:'Article Arch',t:'A, an, the. Plurali. This e that',a:'articoli',
r:`**A** si usa davanti a un suono di consonante, **an** davanti a un suono di vocale. **The** vale per il, lo, la, i, gli, le.
> a house, a student, a university = una casa, uno studente, un'università
> an apple, an engineer, an hour = una mela, un ingegnere, un'ora
! Conta il suono, non la lettera: "an hour" (h muta), "a university" (suona iu).
Con i mestieri l'articolo serve: "I am **a** teacher".
! Quando si parla in generale **the** non si mette: "I like music" = mi piace la musica.
Il plurale si fa con **-s**: books. Con **-es** dopo s, sh, ch, x: boxes. City diventa cities.
Irregolari: man, men; woman, women; child, children; person, people; foot, feet.
**This** questo, **these** questi (vicino). **That** quello, **those** quelli (lontano).
fr Il francese dice "je suis professeur" senza articolo: in inglese ci vuole, I am a teacher.`,
w:`book|libro
table|tavolo
chair|sedia
door|porta
window|finestra
key|chiave
bag|borsa
apple|mela
egg|uovo
hour|ora (60 minuti)
box|scatola
child|bambino
children|bambini
man|uomo
woman|donna
people|persone, gente
this|questo
these|questi
that|quello
those|quelli`,
f:`This is an apple.|Questa è una mela.
He is an engineer.|Lui è un ingegnere.
These are my keys.|Queste sono le mie chiavi.
The children are happy.|I bambini sono felici.
That house is old.|Quella casa è vecchia.
Those women are teachers.|Quelle donne sono insegnanti.
The door is open.|La porta è aperta.
I like music.//I love music.|Mi piace la musica.
The bag is on the table.|La borsa è sul tavolo.
It is an old book.|È un vecchio libro.
These chairs are new.|Queste sedie sono nuove.
There are two boxes.|Ci sono due scatole.
The windows are closed.|Le finestre sono chiuse.
That man is a doctor.|Quell'uomo è un medico.
The people are kind.//People are kind.|Le persone sono gentili.
I am a student.|Sono uno studente.`,
q:`She is ___ engineer.|an|a|the an|one|Engineer comincia con un suono di vocale: an.
It is ___ university.|a|an|some|any|University suona iu, come una consonante: a.
The film is ___ hour long.|an|a|the|some|La h di hour è muta: an hour.
My hobbies are ___ music and sport.|(niente)|the|a|an|Parlando in generale non si mette l'articolo.
My father is ___ teacher.|a|(niente)|an|the a|Con i mestieri serve a oppure an.
Two ___ are in the garden.|children|childs|child|childrens|Il plurale di child è children.
___ books here are mine.|These|This|That|It|Books è plurale ed è vicino: these.
Look at ___ bird over there!|that|this|these|those|Uno solo e lontano: that.
I have two ___.|boxes|boxs|box|boxies|Dopo la x il plurale prende -es.
Three ___ are at the door.|women|womans|woman|womens|Il plurale di woman è women.
Can you close ___ door, please?|the|an|those|(niente)|Si sa di quale porta si parla: the.
___ shoes over there are nice.|Those|That|This|These here|Plurale e lontano: those.
Rome and Paris are ___.|cities|citys|city|cityes|City perde la y: cities.
There is ___ egg in the kitchen.|an|a|two|the an|Egg comincia per vocale: an.
My favourite animals are ___ dogs and cats.|(niente)|the|a|an|Cani e gatti in generale: nessun articolo.
___ is my friend Sam.|This|These|Those|They|Per presentare una persona si usa this is.`,
l:{t:'The lost bag',d:`N: There is a bag on the platform. It is a red bag.
M: Excuse me, is this your bag?
S: No, it isn't. That blue bag is my bag.
M: OK. In this bag there is an apple, an old book and three keys.
B: Oh! Those are my keys! And that is my apple.
M: Here you are, Mrs Bell.
B: Thank you. You are a very kind mouflon.`,
q:`What colour is the bag on the platform?|Red|Blue|Black
What is in the bag?|An apple, a book and three keys|Two apples and a key|An egg and a ticket
Whose bag is it?|Mrs Bell's|Sam's|Muffin's`}},

{id:'a04',n:'Family Gardens',t:'Have got, possessivi e la s del possesso',a:'possesso',
r:`Avere si dice **have got** oppure **have**. Con he, she, it diventa **has**.
> I have got two sisters. = Ho due sorelle.
> She has got a car. = Lei ha una macchina.
> Have you got a pen? = Hai una penna?
> He hasn't got a dog. = Lui non ha un cane.
I possessivi non cambiano mai e non vogliono l'articolo: **my, your, his, her, its, our, their**.
! His se il proprietario è un uomo, her se è una donna. Conta chi possiede, non la cosa.
Il possesso delle persone si fa con **'s**: prima chi possiede, poi la cosa.
> Paul's car = la macchina di Paul
> my parents' house = la casa dei miei genitori (plurale in s: solo l'apostrofo)
! Mai l'articolo davanti a my, your, his: "my car", non "the my car".
fr In francese son e sa seguono la cosa. In inglese seguono il proprietario.`,
w:`mother|madre
father|padre
brother|fratello
sister|sorella
son|figlio maschio
daughter|figlia
husband|marito
wife|moglie
parents|genitori
grandmother|nonna
uncle|zio
aunt|zia
cousin|cugino
dog|cane
cat|gatto
car|macchina
garden|giardino
eye|occhio
hair|capelli
their|loro (possessivo)`,
f:`I have got two sisters.//I have two sisters.|Ho due sorelle.
Paul's car is new.|La macchina di Paul è nuova.
She has got blue eyes.//She has blue eyes.|Lei ha gli occhi azzurri.
Have you got a pen?//Do you have a pen?|Hai una penna?
We have not got a garden.//We do not have a garden.|Non abbiamo un giardino.
His wife is a doctor.|Sua moglie è un medico.
Her husband is an engineer.|Suo marito è un ingegnere.
This is my parents' house.|Questa è la casa dei miei genitori.
Their son is five years old.//Their son is five.|Il loro figlio ha cinque anni.
My brother has got a dog.//My brother has a dog.|Mio fratello ha un cane.
Our cat is black.|Il nostro gatto è nero.
What is your uncle's name?//What is your uncle called?|Come si chiama tuo zio?
My daughter's hair is long.|I capelli di mia figlia sono lunghi.
He has not got a car.//He does not have a car.|Lui non ha una macchina.
My cousin's house is near the station.|La casa di mio cugino è vicino alla stazione.
Your mother is very kind.|Tua madre è molto gentile.`,
q:`She ___ got a new car.|has|have|is|does|Con she si usa has.
___ you got a brother?|Have|Has|Are|Do|Con you si usa have, messo davanti.
This is ___ car.|Anna's|Anna|of Anna|the Anna's|Prima il proprietario con 's, poi la cosa.
Tom is with ___ wife.|his|her|he|him|Il proprietario è Tom, un uomo: his.
Mary loves ___ husband.|her|his|she|hers|Il proprietario è Mary, una donna: her.
We ___ got a garden.|haven't|hasn't|aren't|don't|Con we: haven't got.
That is my ___ house. They are very old.|parents'|parent's|parents's|parents|Plurale già in s: si mette solo l'apostrofo.
They live here with ___ children.|their|there|they|them|Possessivo di they: their.
The dog is eating ___ food.|its|it's|it|his's|Its è possessivo; it's vuol dire it is.
Look at that boy. ___ name is Luca.|His|Her|He|Its|Il nome è di un ragazzo: his.
My brother ___ got a job.|hasn't|haven't|isn't|don't|My brother equivale a he: hasn't got.
"Have you got a ticket?" "Yes, I ___."|have|am|got|has|Risposta breve con lo stesso ausiliare: have.
___ house is near the sea.|Our|We|Us|Ours|Davanti a un nome serve l'aggettivo: our.
What's ___ name?|your sister's|your sister|the your sister|sister's of you|Il nome di tua sorella: your sister's name.
Peter and Kate have got a son. ___ son is six.|Their|His|Her|They|Il figlio è di tutti e due: their.
He ___ got long hair.|has|have|is|does|Con he si usa has.`,
l:{t:"Muffin's family",d:`S: Have you got a big family, Muffin?
M: Yes, I have. I've got three brothers and two sisters.
S: Is this a photo of your mother?
M: Yes, it is. She has got beautiful brown eyes.
S: And who is this?
M: That is my uncle Bruno. My uncle's horns are very big!
S: I haven't got any brothers, but I have got a dog. His name is Biscuit.`,
q:`How many sisters has Muffin got?|Two|Three|Five
Who is Bruno?|Muffin's uncle|Muffin's brother|Sam's dog
Has Sam got a brother?|No, he hasn't.|Yes, he has.|Yes, he has got three.`}},

{id:'a05',n:'Every Day Lane',t:'La routine: present simple',a:'presente',
r:`Il **present simple** dice cosa si fa di solito o cosa è sempre vero. È il verbo da solo, ma con **he, she, it** si aggiunge la **-s**.
> I work, you work, we work, they work = lavoro, lavori, lavoriamo, lavorano
> He work**s**. She live**s** here. = Lui lavora. Lei abita qui.
Con -s, -sh, -ch, -x, -o si aggiunge **-es**: watches, goes. Study diventa studies. Have diventa has.
! La -s dimenticata è l'errore più frequente nei test.
Parole come **always** (sempre), **usually** (di solito), **often** (spesso), **sometimes** (a volte), **never** (mai) vanno prima del verbo, ma dopo to be.
> I always get up at seven. = Mi alzo sempre alle sette.
> She is never late. = Non è mai in ritardo.
! Con never il verbo resta positivo: "I never smoke".`,
w:`to get up|alzarsi
to wake up|svegliarsi
to have breakfast|fare colazione
to go to work|andare al lavoro
to have lunch|pranzare
to finish|finire
to go home|andare a casa
to go to bed|andare a letto
to live|abitare, vivere
to work|lavorare
to study|studiare
always|sempre
usually|di solito
often|spesso
sometimes|a volte
never|mai
early|presto
every day|ogni giorno
week|settimana
weekend|fine settimana`,
f:`I get up at seven.//I get up at seven o'clock.|Mi alzo alle sette.
She works in an office.|Lei lavora in un ufficio.
We always have breakfast at home.|Facciamo sempre colazione a casa.
He goes to work by car.//He drives to work.|Lui va al lavoro in macchina.
They live in a small village.//They live in a small town.|Loro abitano in un piccolo paese.
My sister studies English every day.|Mia sorella studia inglese ogni giorno.
I usually have lunch at one.//Usually I have lunch at one.//I usually have lunch at one o'clock.|Di solito pranzo all'una.
He never drinks coffee.|Lui non beve mai il caffè.
She is always late.|Lei è sempre in ritardo.
We go to bed early.|Andiamo a letto presto.
The train arrives at nine.//The train arrives at nine o'clock.|Il treno arriva alle nove.
I sometimes work at the weekend.//Sometimes I work at the weekend.//I sometimes work at weekends.//Sometimes I work at weekends.|A volte lavoro nel fine settimana.
He watches television in the evening.//He watches TV in the evening.|Lui guarda la televisione la sera.
My parents often go to the market.|I miei genitori vanno spesso al mercato.
She finishes work at six.//She finishes working at six.//She finishes work at six o'clock.|Lei finisce di lavorare alle sei.
It rains a lot in winter.//In winter it rains a lot.|D'inverno piove molto.`,
q:`My brother ___ in a bank.|works|work|working|is work|He, she, it vogliono la -s: works.
They ___ English at school.|study|studies|studys|studying|Con they il verbo resta senza -s.
She ___ TV every evening.|watches|watch|watchs|watching|Dopo ch si aggiunge -es: watches.
I ___ late for work.|am never|never am|not never|am not never|Con to be l'avverbio va dopo: am never.
He ___ to work by bus.|goes|go|gos|going|Go con he diventa goes.
We ___ dinner at eight.|usually have|have usually|usually has|has usually|L'avverbio va prima del verbo.
Anna ___ two children.|has|have|haves|is|Have con she diventa has.
My parents ___ in Cagliari.|live|lives|living|is living|My parents equivale a they: live.
Tom ___ meat. He doesn't like it.|never eats|eats never|never eat|doesn't never eat|Never prima del verbo, che resta positivo e con la -s.
She ___ very hard for her exams.|studies|studys|study|studying|Study perde la y: studies.
The shop ___ at nine o'clock.|opens|open|opening|is open at|The shop equivale a it: opens.
I ___ coffee in the morning.|drink|drinks|drinking|am drink|Con I il verbo resta semplice.
Water ___ at 100 degrees.|boils|boil|boiling|is boil|Una cosa sempre vera, terza persona: boils.
He is ___ tired on Mondays.|always|ever|every|all days|Always significa sempre e sta dopo to be.
You ___ a lot of questions.|ask|asks|asking|are ask|Con you niente -s.
Sam and Ruth ___ lunch together every day.|have|has|haves|having|Due persone: have.`,
l:{t:"Ruth's day",d:`N: Ruth is an engineer. She lives near the station.
N: She gets up at six every day and she has breakfast at home.
N: She goes to work by train. The train is never late, because Muffin is the driver.
N: She usually has lunch with Sam. They often eat a sandwich in the park.
N: Ruth finishes work at five. In the evening she studies Italian.
N: She goes to bed early, but at the weekend she sometimes goes dancing.`,
q:`How does Ruth go to work?|By train|By car|On foot
What does Ruth do in the evening?|She studies Italian.|She studies English.|She drives a train.
When does she sometimes go dancing?|At the weekend|Every evening|On Mondays`}},

{id:'a06',n:'Do Bridge',t:'Do e does: domande e negazioni',a:'do',
r:`Con tutti i verbi, tranne to be e pochi altri, per domandare e negare al presente serve **do**. Con he, she, it serve **does**.
> Do you speak English? = Parli inglese?
> Does she work here? = Lei lavora qui?
> I don't know. = Non lo so.
> He doesn't like fish. = Non gli piace il pesce.
! La -s passa su does e il verbo torna semplice: "Does she **work**?", mai "Does she works?".
L'ordine è: parola per chiedere + do/does + soggetto + verbo.
> Where do you live? = Dove abiti?
> What time does it start? = A che ora comincia?
Risposta breve: Yes, I do. / No, she doesn't.
Con **like** seguito da un verbo si usa di solito -ing: "I like cooking".`,
w:`to speak|parlare
to know|sapere, conoscere
to like|piacere
to want|volere
to need|avere bisogno di
to understand|capire
to eat|mangiare
to drink|bere
to start|cominciare
to cost|costare
to buy|comprare
to read|leggere
to write|scrivere
fish|pesce
meat|carne
bread|pane
cheese|formaggio
how much|quanto (costo o quantità)
what time|a che ora
the news|le notizie`,
f:`Do you speak English?|Parli inglese?
I do not know.|Non lo so.
She does not like fish.|A lei non piace il pesce.
Where do you live?|Dove abiti?
What time does the lesson start?//At what time does the lesson start?//What time does the lesson begin?|A che ora comincia la lezione?
Does he work here?|Lui lavora qui?
We do not eat meat.|Noi non mangiamo carne.
How much does it cost?//How much is it?|Quanto costa?
What do you want?|Che cosa vuoi?
They do not understand.|Loro non capiscono.
Do you need help?|Hai bisogno di aiuto?
My father does not drink coffee.|Mio padre non beve caffè.
Does your sister read a lot?|Tua sorella legge molto?
I do not want this cheese.|Non voglio questo formaggio.
What does this word mean?|Che cosa significa questa parola?
Why do you study English?//Why are you studying English?|Perché studi inglese?`,
q:`___ you like coffee?|Do|Does|Are|Is|Con you: do.
___ she live in London?|Does|Do|Is|Has|Con she: does.
He doesn't ___ English.|speak|speaks|speaking|to speak|Dopo doesn't il verbo è semplice, senza -s.
I ___ understand this question.|don't|doesn't|am not|not|Con I: don't.
Where ___ your brother work?|does|do|is|works|Your brother equivale a he: does.
What time ___ the shops close?|do|does|are|is|The shops è plurale: do.
"Do you speak French?" "Yes, I ___."|do|speak|am|does|Risposta breve con lo stesso ausiliare.
Does it ___ a lot?|cost|costs|costing|to cost|Dopo does il verbo torna semplice.
My parents ___ have a car.|don't|doesn't|aren't|not|My parents equivale a they: don't.
How ___ you go to work?|do|does|are|have|Con you: do.
"Does Anna like cats?" "No, she ___."|doesn't|isn't|don't|likes not|Con she: doesn't.
What ___ mean?|does this word|this word does|do this word|is this word|Ordine: does, soggetto, verbo.
Why ___ to Rome every week?|does he go|he goes|do he go|does he goes|Does, soggetto, verbo semplice.
We ___ on Sundays.|don't work|doesn't work|not work|don't works|Con we: don't più verbo semplice.
Who ___ you know here?|do|does|are|is|Con you: do.
It ___ rain much in summer.|doesn't|don't|isn't|not|Con it: doesn't.`,
l:{t:'At the café',d:`S: Good morning. How much does a cheese sandwich cost?
C: Four pounds. Do you want a drink?
S: Yes, please. A tea. Muffin, what do you want?
M: Do you have any grass?
C: Sorry, we don't sell grass. Do you like salad?
M: Yes, I do! Mouflons don't eat meat, but we love salad.
S: And he needs a big glass of water, please.`,
q:`How much is the sandwich?|Four pounds|Five pounds|Fourteen pounds
What does Muffin want at first?|Grass|A sandwich|Tea
What don't mouflons eat?|Meat|Salad|Grass`}},

{id:'a07',n:'Clock Tower',t:'In, on, at. There is, there are',a:'preposizioni',
r:`Per il **tempo**, dal più preciso al più largo:
> at seven o'clock, at night, at the weekend = alle sette, di notte, nel fine settimana
> on Monday, on 5 May = lunedì, il 5 maggio
> in July, in 2027, in summer, in the morning = a luglio, nel 2027, d'estate, di mattina
Per il **luogo**:
> at the bus stop, at home, at work = un punto: alla fermata, a casa, al lavoro
> on the table, on the wall = una superficie: sul tavolo, sul muro
> in the box, in Rome, in Italy = dentro: nella scatola, a Roma, in Italia
Altre: **under** sotto, **next to** accanto a, **between** tra due, **behind** dietro, **in front of** davanti a, **near** vicino a, **opposite** di fronte a.
**There is** (c'è) con il singolare, **there are** (ci sono) con il plurale. Domanda: Is there...? Are there...?
! Per il movimento si usa **to**: "I go to school". Ma "go home" senza to.`,
w:`Monday|lunedì
Tuesday|martedì
Wednesday|mercoledì
Thursday|giovedì
Friday|venerdì
Saturday|sabato
Sunday|domenica
morning|mattina
afternoon|pomeriggio
night|notte
summer|estate
winter|inverno
under|sotto
between|tra (due)
behind|dietro
next to|accanto a
in front of|davanti a
near|vicino a
wall|muro, parete
floor|pavimento, piano`,
f:`The meeting is on Monday.|La riunione è lunedì.
I get up at seven o'clock.//I get up at seven.|Mi alzo alle sette.
My birthday is in July.|Il mio compleanno è a luglio.
There is a cat under the table.|C'è un gatto sotto il tavolo.
There are two windows in the kitchen.|Ci sono due finestre in cucina.
The bank is next to the station.|La banca è accanto alla stazione.
She works in the morning.|Lei lavora di mattina.
We go to the sea in summer.//We go to the seaside in summer.//We go to the sea in the summer.//In summer we go to the sea.|Andiamo al mare d'estate.
The picture is on the wall.//The painting is on the wall.|Il quadro è sul muro.
Is there a bus stop near here?//Is there a bus stop nearby?|C'è una fermata dell'autobus qui vicino?
I am at home on Sunday.|Sono a casa domenica.
The car is in front of the house.|La macchina è davanti alla casa.
The school is between the church and the park.|La scuola è tra la chiesa e il parco.
There are not many people.//There are not a lot of people.|Non ci sono molte persone.
My office is on the second floor.|Il mio ufficio è al secondo piano.
He goes home at six.//He goes home at six o'clock.|Lui va a casa alle sei.`,
q:`The lesson starts ___ nine o'clock.|at|on|in|to|Con l'ora si usa at.
I don't work ___ Sunday.|on|in|at|to|Con i giorni si usa on.
My birthday is ___ August.|in|on|at|by|Con i mesi si usa in.
She was born ___ 1990.|in|on|at|to|Con gli anni si usa in.
There ___ a man at the door.|is|are|have|has|Uno solo: there is.
___ there any shops near here?|Are|Is|Do|Have|Shops è plurale: are there.
The keys are ___ the table.|on|in|at|to|Su una superficie: on.
He lives ___ Milan.|in|at|on|to|Con le città, per lo stato in luogo, si usa in.
I'm waiting ___ the bus stop.|at|on|to|between|Un punto preciso: at the bus stop.
We go ___ school by bus.|to|at|in|on|Movimento verso un luogo: to.
The exam is ___ 5 June.|on|in|at|of|Con una data precisa si usa on.
I study ___ the evening.|in|on|at|by|In the morning, in the afternoon, in the evening.
It is quiet ___ night.|at|in|on|the|Si dice at night, eccezione da ricordare.
The bank is ___ the café and the hotel.|between|next|under|among to|Tra due cose: between.
There ___ any milk in the fridge.|isn't|aren't|hasn't|doesn't|Milk è singolare: there isn't.
Let's go ___.|home|to home|at home|in home|Con go home non si mette la preposizione.`,
l:{t:'The new flat',d:`N: Muffin has got a new flat. It is on the third floor, next to a park.
N: There is a small kitchen and there are two bedrooms. There isn't a garden, but there is a balcony.
S: Where is your bed, Muffin?
M: On the balcony! In summer I sleep there at night.
S: And in winter?
M: In winter I sleep in the kitchen, near the fridge. I don't like hot rooms.
S: The party is on Saturday at eight. Is there a chair for me?
M: There are two chairs, between the sofa and the wall.`,
q:`Which floor is the flat on?|The third|The second|The first
Where does Muffin sleep in summer?|On the balcony|In the kitchen|In the bedroom
When is the party?|On Saturday at eight|On Sunday at eight|On Saturday at three`}},

{id:'a08',n:'Can Square',t:'Can e i pronomi oggetto',a:'modali',
r:`**Can** significa sapere fare, potere, avere il permesso. Non cambia mai: niente -s, niente do, niente to dopo.
> She can swim. = Lei sa nuotare.
> Can you help me? = Mi puoi aiutare?
> I can't come. = Non posso venire.
! Mai "She cans" e mai "I can to swim".
I **pronomi oggetto** stanno dopo il verbo o dopo una preposizione: **me, you, him, her, it, us, them**.
> I know him. = Lo conosco.
> Listen to me! = Ascoltami!
> Give them the keys. = Da' loro le chiavi.
! In inglese il pronome va dopo il verbo: "I see him", non "I him see".
fr Il contrario del francese "je le vois": l'inglese mette il pronome dopo il verbo.`,
w:`to swim|nuotare
to drive|guidare
to cook|cucinare
to help|aiutare
to call|chiamare
to listen to|ascoltare
to wait for|aspettare
to give|dare
to show|mostrare
to open|aprire
to close|chiudere
to hear|sentire
well|bene
fast|veloce, velocemente
phone|telefono
me|me, mi
him|lui, lo, gli
her|lei, la, le
us|noi, ci
them|loro, li, le`,
f:`Can you help me?|Mi puoi aiutare?
She can swim very well.|Lei sa nuotare molto bene.
I cannot hear you.|Non ti sento.
I know him.|Lo conosco.
Listen to me!|Ascoltami!
Can I open the window?//May I open the window?|Posso aprire la finestra?
We cannot find them.|Non riusciamo a trovarli.
He can speak three languages.|Lui sa parlare tre lingue.
Wait for us!|Aspettaci!
I love her.|La amo.
Can you show me the plan?//Can you show me the map?|Mi puoi mostrare la piantina?
Give it to him.|Daglielo (a lui).
You can call me tomorrow.|Mi puoi chiamare domani.
Can he drive a train?|Lui sa guidare un treno?
They can come with us.|Possono venire con noi.
My son cannot read.|Mio figlio non sa leggere.`,
q:`She ___ very well.|can sing|cans sing|can sings|can to sing|Can non cambia e dopo vuole il verbo semplice.
___ you swim?|Can|Do can|Are|Does|Can fa la domanda da solo, senza do.
I ___ find my glasses.|can't|don't can|no can|can't to|La negazione è can't.
That's Paul. Do you know ___?|him|he|his|her|Dopo il verbo, per un uomo: him.
I'm speaking! Listen to ___!|me|I|my|mine|Dopo una preposizione: me.
Where are my keys? I can't see ___.|them|they|it|their|Keys è plurale: them.
This is my new phone. I like ___.|it|him|them|its|Una cosa sola: it.
Anna is here. Can you talk to ___?|her|she|hers|him|Per una donna, dopo to: her.
We're late! Wait for ___!|us|we|our|ours|Dopo for: us.
Can he ___ a horse?|ride|rides|to ride|riding|Dopo can il verbo è semplice.
"Can you cook?" "No, I ___."|can't|don't|am not|haven't|Risposta breve con can.
My sister lives with ___.|them|they|their|theirs|Dopo with: them.
___ I sit here, please?|Can|Do|Am|Have|Per chiedere il permesso: can I.
You can ___ the bus here.|take|to take|takes|taking|Dopo can niente to e niente -s.
He loves ___ and she loves him.|her|she|hers|his|Oggetto riferito a lei: her.
Give ___ the book, please. He needs it.|him|he|his|it to|A lui: give him the book.`,
l:{t:'Muffin can drive',d:`R: Muffin, can you drive a train in the snow?
M: Yes, I can. Mouflons can walk on rocks, and I can drive in the snow!
R: And can you swim?
M: No, I can't. Water is for fish.
R: Look, there are two tourists. They can't find the exit. Can you help them?
M: Of course. Excuse me! You can go up those stairs. Follow me!
R: They can't hear you, Muffin. Go with them.`,
q:`What can't Muffin do?|Swim|Drive in the snow|Walk on rocks
What is the tourists' problem?|They can't find the exit.|They can't find the train.|They can't swim.
What does Ruth tell Muffin at the end?|To go with the tourists|To call the tourists|To drive the train`}},

{id:'a09',n:'Right Now Road',t:'Sto facendo: present continuous',a:'progressivo',
r:`Per quello che succede **adesso** si usa **am / is / are + verbo in -ing**.
> I am working. = Sto lavorando.
> She isn't sleeping. = Non sta dormendo.
> What are you doing? = Che cosa stai facendo?
Come si scrive: make, making (cade la e); run, running (raddoppia la consonante); study, studying (la y resta).
**Now, right now, at the moment, today, Look!** chiamano il continuous. **Always, usually, every day** chiamano il simple.
> I usually drink tea, but today I'm drinking coffee. = Di solito bevo tè, ma oggi sto bevendo caffè.
! Alcuni verbi non vanno quasi mai in -ing: **know, want, like, love, need, understand, believe**. "I want", non "I am wanting".
! L'italiano dice "leggo un libro" anche per adesso. L'inglese no: "I'm reading a book".`,
w:`now|adesso
today|oggi
at the moment|in questo momento
to sleep|dormire
to run|correre
to walk|camminare
to play|giocare, suonare
to wear|indossare
to sit|sedere
to stand|stare in piedi
to talk|parlare
to look at|guardare
to look for|cercare
to rain|piovere
to build|costruire
coat|cappotto
shoes|scarpe
shirt|camicia
hat|cappello
noise|rumore`,
f:`What are you doing?|Che cosa stai facendo?
I am working at the moment.//At the moment I am working.|In questo momento sto lavorando.
She is wearing a red coat.|Lei indossa un cappotto rosso.
It is raining.|Sta piovendo.
They are building a new school.|Stanno costruendo una nuova scuola.
The children are playing in the garden.|I bambini stanno giocando in giardino.
He is not sleeping.|Lui non sta dormendo.
I am looking for my keys.|Sto cercando le mie chiavi.
Who are you talking to?//Who are you speaking to?//Who are you talking with?|Con chi stai parlando?
We are waiting for the bus.|Stiamo aspettando l'autobus.
Are you listening to me?|Mi stai ascoltando?
She is reading a book now.//Now she is reading a book.|Adesso lei sta leggendo un libro.
I usually walk, but today I am driving.//Usually I walk, but today I am driving.|Di solito cammino, ma oggi guido.
The dog is running in the park.|Il cane sta correndo nel parco.
Why are you wearing a hat?|Perché porti un cappello?
I need a new shirt.|Ho bisogno di una camicia nuova.`,
q:`Look! It ___.|is snowing|snows|snowing|snow|Look indica che succede adesso: is più -ing.
Hey! What ___ with my phone?|are you doing|do you do|you are doing|are you do|Succede adesso: are più soggetto più -ing.
She ___ to work every day.|walks|is walking|walk|walking|Every day indica abitudine: simple.
I ___ this song. It's beautiful!|love|am loving|loves|loving|Love non va in -ing.
Be quiet! The baby ___.|is sleeping|sleeps|sleep|sleeping|Succede adesso: is sleeping.
They ___ football at the moment.|are playing|play|plays|is playing|At the moment chiama il continuous.
We usually ___ at home, but tonight we're eating out.|eat|are eating|eats|eating|Usually chiama il simple.
He ___ a blue shirt today.|is wearing|wears|wear|wearing|Oggi, in questo momento: is wearing.
I ___ what you mean.|understand|am understanding|understands|understanding|Understand non va in -ing.
"___ she working?" "No, she isn't."|Is|Does|Do|Are|Con il -ing si usa to be.
Sam ___ TV right now. He's reading.|isn't watching|doesn't watch|isn't watch|not watching|Negazione del continuous: isn't più -ing.
What time ___ up on Sundays?|do you get|are you getting|you get|does you get|Un'abitudine: do you get up.
The bus ___! Run!|is coming|comes|come|coming|Sta arrivando adesso: is coming.
Why ___ you laughing?|are|do|is|does|Con you e il -ing: are.
I ___ a new phone. This one is broken.|need|am needing|needs|needing|Need non va in -ing.
Listen! Someone ___ the piano.|is playing|plays|play|are playing|Listen indica adesso; someone è singolare.`,
l:{t:'On the train',d:`N: It is Monday morning. It is raining and the train is full.
N: Mrs Bell is sitting near the window. She is reading the news.
N: Sam is standing next to the door. He usually listens to music, but today he is studying for an exam.
N: A little girl is looking at the driver's door.
S: What are you doing?
G: I'm waiting for the mouflon!
N: Muffin isn't sleeping. He is driving, and he is wearing his new hat.`,
q:`What is the weather like?|It is raining.|It is snowing.|It is sunny.
What is Sam doing today?|Studying for an exam|Listening to music|Reading the news
Who is the little girl waiting for?|Muffin|Mrs Bell|Sam`}},

{id:'a10',n:'Market Hill',t:'Quanto e quanti: some, any, much, many',a:'quantita',
r:`Prima si guarda se la cosa si conta. **Many** e **a few** con le cose che si contano (eggs). **Much** e **a little** con quelle che non si contano (water, money, time).
> How many eggs do we need? = Quante uova ci servono?
> How much sugar do you want? = Quanto zucchero vuoi?
**A lot of** va bene con tutto: a lot of eggs, a lot of money.
**Some** si usa nelle frasi positive, **any** nelle domande e nelle negazioni.
> There is some milk, but there isn't any bread. = C'è del latte, ma non c'è pane.
! Si usa some anche per offrire e per chiedere qualcosa: "Would you like some tea?", "Can I have some water?".
! In inglese non si contano: **money, bread, information, advice, news, furniture, work**. Mai "an information": si dice "some information".
**Too much / too many** = troppo / troppi. **Enough** = abbastanza.`,
w:`water|acqua
milk|latte
sugar|zucchero
butter|burro
rice|riso
fruit|frutta
vegetables|verdure
potato|patata
tomato|pomodoro
money|soldi
time|tempo
information|informazioni
a lot of|molto, molti
a few|alcuni, qualche (si contano)
a little|un po' di (non si conta)
enough|abbastanza
too much|troppo
bottle|bottiglia
glass|bicchiere
shop|negozio`,
f:`How much money do you have?//How much money have you got?|Quanti soldi hai?
How many eggs do we need?|Quante uova ci servono?
There is some milk in the fridge.|C'è del latte nel frigorifero.
We do not have any bread.//We have not got any bread.//We do not have bread.//We have no bread.|Non abbiamo pane.
Would you like some tea?//Do you want some tea?|Vuoi del tè?
There are too many people.|Ci sono troppe persone.
I need some information.//I need information.|Ho bisogno di informazioni.
She drinks a lot of water.|Lei beve molta acqua.
We have a little time.//We have got a little time.//We have some time.|Abbiamo un po' di tempo.
There are a few tomatoes on the table.//There are some tomatoes on the table.|Ci sono alcuni pomodori sul tavolo.
Is there any sugar?//Is there some sugar?|C'è dello zucchero?
Do you have enough money?//Have you got enough money?|Hai abbastanza soldi?
I do not have much time.//I have not got much time.//I do not have a lot of time.|Non ho molto tempo.
Can I have a glass of water?//May I have a glass of water?|Posso avere un bicchiere d'acqua?
He eats too much sugar.|Lui mangia troppo zucchero.
We buy a lot of fruit and vegetables.|Compriamo molta frutta e verdura.`,
q:`How ___ apples do you want?|many|much|any|lot|Le mele si contano: many.
How ___ milk is there?|much|many|lot|some|Il latte non si conta: much.
There isn't ___ bread.|any|some|many|no|Nelle frasi negative si usa any.
I'd like ___ water, please.|some|any|many|a few|Frase positiva, cosa non contabile: some.
There are ___ people in this room.|too many|too much|too|much|People è plurale: too many.
She gave me ___ good advice.|some|an|a|many|Advice non si conta: niente a, niente plurale.
We haven't got ___ time.|much|many|a few|some|Time non si conta: much.
I have ___ friends in London.|a few|a little|much|any|Friends si contano: a few.
Would you like ___ coffee?|some|an|many|a few|Per offrire si usa some.
Are there ___ eggs in the fridge?|any|some of|much|a|Nelle domande si usa any.
There is ___ sugar in my tea!|too much|too many|a few|many|Lo zucchero non si conta: too much.
Can you give me some ___?|information|informations|an information|informationes|Information non ha plurale.
He has ___ money. He's very rich.|a lot of|many|a few|any|Money non si conta: a lot of va bene con tutto.
We have ___ chairs for everyone.|enough|too much|a little|much|Enough significa abbastanza.
There's only ___ butter left.|a little|a few|many|any|Il burro non si conta: a little.
How ___ is this jacket?|much|many|cost|money|Per il prezzo: how much is.`,
l:{t:'Shopping for the party',d:`R: Muffin, how many people are coming to your party?
M: Twelve. We need a lot of food!
R: Have you got any bread?
M: No, I haven't got any bread, but I've got some cheese and a few tomatoes.
R: How much money do we have?
M: Twenty pounds. Is it enough?
R: Yes, but we can't buy too many things. Let's get some bread, some fruit and two bottles of water.
M: And a little salad for me, please. OK, a lot of salad.`,
q:`How many people are coming?|Twelve|Twenty|Two
What doesn't Muffin have?|Bread|Cheese|Tomatoes
How much money do they have?|Twenty pounds|Twelve pounds|Two pounds`}},
];
