// Curso. Tipos de paso: info (con teclado o pentagrama), play (ejercicio), find (busca la tecla),
// read (lee y toca), rhythm (solo ritmo), dyn (fuerte y suave), song (canción del repertorio).
const LEVELS = ['Primeros pasos', 'Las dos manos', 'Soltura', 'Intermedio', 'Avanzado'];
const LEVEL_TXT = ['Conocer el teclado, colocar la mano y leer tus cinco primeras notas.', 'La mano izquierda entra en juego: clave de fa, acordes y coordinación.', 'Teclas negras, escalas, vals y acordes menores.', 'Arpegios, acompañamientos, compases compuestos y expresión.', 'Séptimas, voces independientes y piezas de concierto.'];
const LESSONS = [
{id:'teclado',n:1,t:'Conoce el teclado',s:[
 {k:'info',h:'Doce teclas que se repiten',p:'Un piano parece enorme, pero es el mismo dibujo una y otra vez: siete teclas blancas y cinco negras. Las negras van en grupos de dos y de tres. Son tu mapa.',keys:'c#4 d#4 f#4 g#4 a#4'},
 {k:'info',h:'Encuentra el Do',p:'El Do es la tecla blanca que está justo a la izquierda de cada grupo de dos negras. El que queda más cerca del centro del piano se llama Do central.',keys:'c4 c5'},
 {k:'find',h:'Toca todos los Do que encuentres',notes:'c',c:4},
 {k:'find',h:'Ahora, Do y Fa',p:'El Fa está justo a la izquierda del grupo de tres negras.',notes:'c f',c:6}]},
{id:'postura',n:1,t:'Postura y dedos',s:[
 {k:'info',h:'Siéntate cómodo',p:'Siéntate en la mitad delantera de la banqueta, con los pies en el suelo y los antebrazos a la altura de las teclas. Curva los dedos como si sujetaras una pelota pequeña y deja los hombros sueltos. Si algo duele o se tensa, para y descansa.'},
 {k:'info',h:'Cada dedo tiene un número',p:'En las dos manos, el pulgar es el 1 y el meñique el 5. Pon el pulgar derecho en el Do central y deja caer un dedo en cada tecla blanca.',keys:'c4 d4 e4 f4 g4'},
 {k:'play',h:'Un dedo tras otro',p:'Del 1 al 5 y vuelta. No hay prisa: la app te espera.',r:'c4:1 d e f | g f e d | c:4',pos:'c4'},
 {k:'play',h:'Salta un dedo',r:'c4:1 e d f | e g f d | c e g e | c:4',pos:'c4'}]},
{id:'nombres',n:1,t:'Do, Re, Mi, Fa, Sol, La, Si',s:[
 {k:'info',h:'Los nombres de las blancas',p:'Las siete blancas se llaman Do, Re, Mi, Fa, Sol, La y Si. Después del Si vuelve a empezar el Do. El Re es fácil: está entre las dos negras.',keys:'c4 d4 e4 f4 g4 a4 b4'},
 {k:'find',h:'Busca Do, Re y Mi',notes:'c d e',c:8},
 {k:'find',h:'Busca Fa, Sol, La y Si',notes:'f g a b',c:8},
 {k:'song',id:'buns',h:'Tu primera canción: solo tres notas'}]},
{id:'ritmo1',n:1,t:'El pulso: negras, blancas y redondas',s:[
 {k:'info',h:'Cuánto dura cada nota',p:'La música tiene un latido regular, el pulso. La negra dura un pulso, la blanca dos y la redonda cuatro. Cuenta en voz alta: 1, 2, 3, 4.',staff:'c5:1 c c c'},
 {k:'rhythm',h:'Marca las negras',p:'Usa cualquier tecla. Oirás una cuenta atrás y luego el metrónomo.',r:'c4:1 c c c | c c c c'},
 {k:'rhythm',h:'Negras y blancas',p:'En las blancas, toca y cuenta dos pulsos.',r:'c4:2 c | c:1 c c:2 | c:1 c c c | c:4'},
 {k:'song',id:'mary',h:'Toca «María tenía un corderito»'}]},
{id:'sol',n:1,t:'Leer en clave de sol',s:[
 {k:'info',h:'Cinco líneas',p:'El pentagrama tiene cinco líneas y cuatro espacios. Cuanto más arriba está la nota, más aguda suena. La clave de sol se enrosca en la línea del Sol.',staff:'c4 d e f g'},
 {k:'info',h:'Pistas para no contar',p:'El Do central lleva su propia rayita debajo del pentagrama. El Mi está en la primera línea y el Sol en la segunda. Las demás son sus vecinas.',staff:'c4 e g'},
 {k:'read',h:'Lee y toca: Do, Mi, Sol',notes:'c4 e4 g4',clef:'G',c:8},
 {k:'read',h:'Lee y toca: las cinco',notes:'c4 d4 e4 f4 g4',clef:'G',c:10},
 {k:'song',id:'ode1',h:'Lee la «Oda a la alegría»'}]},
{id:'silencios',n:1,t:'Silencios y ligaduras',s:[
 {k:'info',h:'Callar también es música',p:'Cada figura tiene su silencio, que dura lo mismo. Levanta la mano y sigue contando por dentro. Una nota larga puede continuar en el compás siguiente: mantén la tecla.'},
 {k:'rhythm',h:'Respira en los silencios',r:'c4:1 r c r | c c r c | c r r c | c:4'},
 {k:'song',id:'saints',h:'«When the Saints» empieza a contratiempo'}]},

{id:'izquierda',n:2,t:'Despierta la mano izquierda',s:[
 {k:'info',h:'El espejo',p:'La izquierda empieza con el meñique (5) en el Do que está una octava por debajo del central. El pulgar cae en el Sol.',keys:'c3 d3 e3 f3 g3'},
 {k:'play',h:'Cinco dedos con la izquierda',l:'c3:1 d e f | g f e d | c:4',pos:'c3'},
 {k:'play',h:'Un poco más de salto',l:'c3:1 g e g | f d g:2 | e:1 c d g | c:4',pos:'c3'}]},
{id:'fa',n:2,t:'Leer en clave de fa',s:[
 {k:'info',h:'La clave de los graves',p:'Los dos puntos de la clave de fa abrazan la línea del Fa. El Do central va en una rayita por encima del pentagrama.',staff:'f3 c4 c3 g3',clef:'F'},
 {k:'read',h:'Do, Fa y Sol',notes:'c3 f3 g3',clef:'F',c:8},
 {k:'read',h:'De Do a Sol',notes:'c3 d3 e3 f3 g3',clef:'F',c:10}]},
{id:'corcheas',n:2,t:'Corcheas y puntillo',s:[
 {k:'info',h:'Dos notas en un pulso',p:'La corchea dura medio pulso. Cuenta «1 y 2 y 3 y 4 y». El puntillo añade la mitad: una negra con puntillo dura un pulso y medio.',staff:'c5:.5 c c:1'},
 {k:'rhythm',h:'Corcheas',r:'c4:1 c:.5 c c:1 c | c:.5 c c c c:1 c | c:.5 c c:1 c:.5 c c:1 | c:4'},
 {k:'rhythm',h:'Negra con puntillo y corchea',r:'c4:1.5 c:.5 c:1 c | c:1.5 c:.5 c:2 | c:1.5 c:.5 c:1.5 c:.5 | c:4'},
 {k:'song',id:'london',h:'Úsalo en «El puente de Londres» (mano derecha)',hands:'R'}]},
{id:'juntas',n:2,t:'Las dos manos juntas',s:[
 {k:'info',h:'Una idea cada vez',p:'Aprende primero cada mano por separado. Al juntarlas, empieza muy lento y fíjate en qué notas caen a la vez. Es normal que cueste los primeros días.'},
 {k:'play',h:'En espejo',p:'Los pulgares y los meñiques se mueven a la vez.',r:'g4:1 f e d | c d e f | g:4',l:'c3:1 d e f | g f e d | c:4',pos:'g4 c3'},
 {k:'play',h:'La izquierda sostiene',r:'c4:1 d e f | g f e d | e d c d | c:4',l:'c3:4 | g | c:2 g | c:4',pos:'c4 c3'},
 {k:'song',id:'lightly',h:'Tu primera canción a dos manos'}]},
{id:'acordes',n:2,t:'Primeros acordes: Do y Sol7',s:[
 {k:'info',h:'Tres notas a la vez',p:'Un acorde mayor se forma saltando teclas: Do, Mi y Sol. Con la izquierda usa los dedos 5, 3 y 1.',keys:'c3 e3 g3'},
 {k:'play',h:'Acorde de Do',l:'c3+e+g:4 | c+e+g:2 c+e+g | c+e+g:1 c+e+g c+e+g c+e+g'},
 {k:'info',h:'Sol7, muy cerca',p:'No hace falta saltar. Baja el meñique al Si, sube el índice al Fa y deja el pulgar en Sol.',keys:'b2 f3 g3'},
 {k:'play',h:'Cambia entre Do y Sol7',l:'c3+e+g:4 | b2+f3+g | c+e+g:2 b2+f3+g | c+e+g:4'},
 {k:'song',id:'ode2',h:'La «Oda a la alegría» con acordes'}]},
{id:'fa-acorde',n:2,t:'El acorde de Fa y tus tres acordes',s:[
 {k:'info',h:'Do, Fa y Sol',p:'Con estos tres acordes se acompañan cientos de canciones. Para ir de Do a Fa, el meñique se queda en Do.',keys:'c3 f3 a3'},
 {k:'play',h:'La rueda de acordes',l:'c3+e+g:2 c+f+a | c+e+g b2+f3+g | c+e+g c+f+a | b2+f3+g c+e+g'},
 {k:'song',id:'twinkle',h:'«Estrellita» con los tres acordes'}]},

{id:'negras',n:3,t:'Sostenidos y bemoles',s:[
 {k:'info',h:'Las teclas negras',p:'El sostenido (♯) sube a la tecla de al lado por la derecha; el bemol (♭) baja a la de la izquierda. Por eso Fa♯ y Sol♭ son la misma tecla. En la partitura duran hasta el final del compás.',staff:'f4 f#4 b4 bb4'},
 {k:'find',h:'Busca las negras',notes:'c# d# f# g# a#',c:8},
 {k:'read',h:'Léelas en el pentagrama',notes:'f4 f#4 g4 b4 bb4 c#5',clef:'G',c:10},
 {k:'song',id:'king',h:'Llévalas a la gruta de Grieg (mano derecha)',hands:'R'}]},
{id:'escala-do',n:3,t:'La escala de Do y el paso del pulgar',s:[
 {k:'info',h:'Ocho notas con cinco dedos',p:'Toca Do, Re, Mi con 1, 2, 3. Pasa el pulgar por debajo hasta el Fa y sigue con 1, 2, 3, 4, 5. Al bajar, el dedo 3 cruza por encima.'},
 {k:'play',h:'Mano derecha',p:'Los números son los dedos.',r:'c4:1 d e f | g a b c5 | c b4 a g | f e d c',fr:'1231234554321321'},
 {k:'play',h:'Mano izquierda',l:'c3:1 d e f | g a b c4 | c b3 a g | f e d c',fl:'5432132112312345'},
 {k:'song',id:'joy',h:'Una canción que es una escala (mano derecha)',hands:'R'}]},
{id:'sol-fa',n:3,t:'Sol mayor y Fa mayor',s:[
 {k:'info',h:'Una alteración cada una',p:'La escala mayor siempre sigue tono, tono, semitono, tono, tono, tono, semitono. Para respetarlo, Sol mayor necesita Fa♯ y Fa mayor necesita Si♭.',keys:'g4 a4 b4 c5 d5 e5 f#5 g5'},
 {k:'song',id:'t-sol',h:'Escala de Sol, primero la derecha',hands:'R'},
 {k:'song',id:'t-fa',h:'Escala de Fa: aquí el pulgar pasa tras el dedo 4',hands:'R'}]},
{id:'vals',n:3,t:'El compás de 3/4',s:[
 {k:'info',h:'Un, dos, tres',p:'En el vals el primer pulso pesa y los otros dos flotan. La izquierda toca el bajo en el 1 y el acorde en el 2 y el 3.'},
 {k:'rhythm',h:'Siente el uno',sig:[3,4],r:'c4:1 c c | c:3 | c:2 c:1 | c:1.5 c:.5 c:1 | c:3'},
 {k:'play',h:'La izquierda baila',sig:[3,4],l:'c3:1 e+g e+g | c e+g e+g | g2 b+f3 b2+f3 | c:3'},
 {k:'song',id:'brahms',h:'La «Canción de cuna» de Brahms'}]},
{id:'menores',n:3,t:'Acordes menores',s:[
 {k:'info',h:'Un semitono lo cambia todo',p:'Baja un semitono la nota central de un acorde mayor y se vuelve menor. La menor es La, Do, Mi: todo blancas y sonido melancólico.',keys:'a3 c4 e4'},
 {k:'play',h:'Mayor, menor',r:'c4+e+g:2 c+eb+g | d+f#+a d+f+a | a3+c#4+e a3+c4+e | c+e+g:4'},
 {k:'play',h:'Do, La menor, Fa, Sol',l:'c3+e+g:4 | c+e+a | c+f+a | b2+d3+g'},
 {k:'song',id:'scar',h:'«Scarborough Fair»'}]},
{id:'inversiones',n:3,t:'Inversiones: mover poco la mano',s:[
 {k:'info',h:'Las mismas notas en otro orden',p:'Do, Mi, Sol se puede tocar también como Mi, Sol, Do o Sol, Do, Mi. Elegir bien la inversión evita saltos.',keys:'c4 e4 g4 c5 e5'},
 {k:'play',h:'Sube por las inversiones',r:'c4+e+g:2 e+g+c5 | g4+c5+e:4 | e4+g+c5:2 c4+e+g | c+e+g:4'},
 {k:'song',id:'t-cad',h:'La cadencia más usada'},
 {k:'song',id:'auld',h:'«Auld Lang Syne» para despedir el año'}]},

{id:'arpegios',n:4,t:'Arpegios',s:[
 {k:'info',h:'Un acorde desgranado',p:'Toca las notas del acorde una a una. Deja que el brazo acompañe a la mano en lugar de estirar los dedos.'},
 {k:'song',id:'t-arp',h:'Arpegios de Do, Fa y Sol'},
 {k:'song',id:'canon',h:'El Canon de Pachelbel'}]},
{id:'patrones',n:4,t:'Patrones de acompañamiento',s:[
 {k:'info',h:'Viste el mismo acorde',p:'Un mismo Do puede sonar en bloque, arpegiado o con bajo de Alberti (grave, agudo, medio, agudo), el favorito de Mozart.'},
 {k:'play',h:'Bajo de Alberti',l:'c3:.5 g e g c g e g | c a f a c a f a | b2 g3 f g b2 g3 f g | c:4'},
 {k:'play',h:'Bajo y acorde',l:'c3:1 e+g g2 e3+g | f2 c3+a c c+a | g2 b+f3 d b2+f3 | c:4'},
 {k:'song',id:'spring',h:'«La primavera» de Vivaldi'}]},
{id:'seis-ocho',n:4,t:'El compás de 6/8',s:[
 {k:'info',h:'Dos pulsos que se balancean',p:'Hay seis corcheas en dos grupos de tres. Cuenta «1 2 3 4 5 6» con peso en el 1 y el 4.'},
 {k:'rhythm',h:'El balanceo',sig:[6,8],bpm:70,r:'c4:.5 c c c c c | c:1.5 c | c:1 c:.5 c:1 c:.5 | c:3'},
 {k:'song',id:'greens',h:'«Greensleeves»'},
 {k:'song',id:'morning',h:'«La mañana» de Grieg'}]},
{id:'semicorcheas',n:4,t:'Semicorcheas y agilidad',s:[
 {k:'info',h:'Cuatro notas por pulso',p:'La velocidad llega sola cuando el movimiento es pequeño y regular. Sube el tempo solo cuando lo toques limpio tres veces seguidas.'},
 {k:'rhythm',h:'Cuatro por pulso',bpm:60,r:'c4:1 c:.5 c c:.25 c c c c:1 | c:.25 c c c c:.5 c c:.25 c c c c:1'},
 {k:'song',id:'t-hanon',h:'El primer ejercicio de Hanon'}]},
{id:'expresion',n:4,t:'Fuerte, suave y pedal',s:[
 {k:'info',h:'El piano se llama así por esto',p:'«Pianoforte» significa suave y fuerte. La fuerza viene del peso del brazo, no de golpear. El pedal derecho deja sonar las cuerdas: písalo justo después de tocar el acorde y cámbialo con cada armonía.'},
 {k:'dyn',h:'Suave y fuerte',p:'Toca lo que pide la app. Hace falta un piano conectado por cable o Bluetooth, porque la pantalla no nota la fuerza.'},
 {k:'song',id:'swan',h:'«El lago de los cisnes», de menos a más'}]},
{id:'sincopa',n:4,t:'Síncopa y ragtime',s:[
 {k:'info',h:'Acentos fuera de sitio',p:'La síncopa pone el peso entre pulsos. La izquierda marca como un reloj y la derecha se adelanta.'},
 {k:'rhythm',h:'Adelántate',bpm:76,r:'c4:.5 c:1 c c c:.5 | c c:1 c:.5 c:2 | c:.5 c:1 c c c:.5 | c:4'},
 {k:'song',id:'entertainer',h:'«The Entertainer»'}]},

{id:'armonica',n:5,t:'La escala menor armónica',s:[
 {k:'info',h:'Un aire dramático',p:'Es la escala menor con el séptimo grado subido. En La menor, el Sol pasa a Sol♯ y tira con fuerza hacia el La.',keys:'a3 b3 c4 d4 e4 f4 g#4 a4'},
 {k:'song',id:'t-lam',h:'Escala de La menor armónica'},
 {k:'song',id:'elise',h:'«Para Elisa», mano derecha',hands:'R'}]},
{id:'septimas',n:5,t:'Acordes de séptima y blues',s:[
 {k:'info',h:'Cuatro notas',p:'Añade otra tercera al acorde. Do7 es Do, Mi, Sol, Si♭ y suena a blues; Do con séptima mayor (Si natural) suena a jazz tranquilo.',keys:'c4 e4 g4 a#4'},
 {k:'play',h:'Do7, Fa7, Sol7',r:'c4+e+g+bb:4 | c+eb+f+a | b3+d4+f+g | c+e+g+bb'},
 {k:'song',id:'blues',h:'Un blues de doce compases'},
 {k:'info',h:'Improvisa',p:'Usa la escala de blues: Do, Mi♭, Fa, Fa♯, Sol y Si♭. Toca pocas notas, repite una idea corta y deja huecos. No hay notas que evitar: si suena raro, muévete a la vecina.',keys:'c4 d#4 f4 f#4 g4 a#4 c5'}]},
{id:'independencia',n:5,t:'Dos melodías a la vez',s:[
 {k:'info',h:'Voces independientes',p:'En el Barroco la izquierda también canta. Estudia cada mano hasta tararearla de memoria y júntalas de dos en dos compases con la repetición por compases.'},
 {k:'play',h:'Movimiento contrario',r:'c4:.5 d e f g f e d | c e d f e g f d | c:4',l:'g3:1 f e d | c g e g | c:4'},
 {k:'song',id:'minuet',h:'Minueto en Sol'}]},
{id:'tresillos',n:5,t:'Tresillos y control del sonido',s:[
 {k:'info',h:'Un acompañamiento que susurra',p:'En el «Claro de luna» los tresillos forman un velo parejo. Toca muy cerca de las teclas y deja que el bajo suene largo, con pedal.'},
 {k:'song',id:'luna',h:'«Claro de luna», primero la derecha',hands:'R'},
 {k:'song',id:'luna',h:'Y ahora con los bajos'}]},
{id:'bach',n:5,t:'Bach: pensar en acordes',s:[
 {k:'info',h:'Un acorde por compás',p:'El Preludio en Do es una cadena de acordes desgranados. Toca antes cada compás como un bloque para memorizar la posición y luego sepáralo.'},
 {k:'play',h:'Los primeros acordes en bloque',r:'g4+c5+e:4 | a4+d5+f | g4+d5+f | g4+c5+e',l:'c3+e:4 | c+d | b2+d3 | c+e'},
 {k:'song',id:'preludio',h:'Preludio en Do mayor'}]},
{id:'estudiar',n:5,t:'Preparar una pieza de principio a fin',s:[
 {k:'info',h:'Un plan que funciona',p:'Escúchala entera. Divídela en frases de dos a cuatro compases. Aprende manos separadas, junta lento, repite el trozo difícil y sube el tempo poco a poco. Veinte minutos al día rinden más que dos horas el domingo.'},
 {k:'song',id:'gymno',h:'Gymnopédie n.º 1: calma y espacio'},
 {k:'song',id:'turca',h:'Y para lucirte, la «Marcha turca»'},
 {k:'song',id:'elise',h:'«Para Elisa» a dos manos'}]},
];
if (typeof module !== 'undefined') module.exports = {LESSONS};
