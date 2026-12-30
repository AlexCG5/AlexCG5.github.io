// Canciones tradicionales y clásicos de dominio público, en arreglos propios.
// n = nivel (1-5), r = mano derecha, l = mano izquierda escrita, ch + st = acordes y patrón.
const x2 = s => s + ' | ' + s;
const ODE = 'e4:1 e f g | g f e d | c c d e';
const TW = 'c4:1 c g g | a a g:2 | f:1 f e e | d d c:2';
const SN = 'g4:1.5 a:.5 g:1 | e:3', SN2 = 'a4:2 a:1 | c5:1.5 b4:.5 a:1 | ' + SN;
const GS1 = 'c5:1 d:.5 e:.75 f#:.25 e:.5 | d:1 b4:.5 g:.75 a:.25 b:.5';
const GS2 = 'c5:1 a4:.5 a:.75 g#:.25 a:.5 | b:1 g#:.5 e:1 a:.5';
const GS3 = 'c5:.75 b4:.25 a:.5 g#:.75 f#:.25 g#:.5';
const GS4 = 'g5:1.5 g:.75 f#:.25 e:.5 | d:1 b4:.5 g:.75 a:.25 b:.5';
const DH = 'g4:1.5 f:.5 e:1 d | c d e c | d:.5 e f d e:1.5 d:.5 | c:1 b3 c4:2';
const NW = 'e4:.75 g:.25 g:1 e:.75 d:.25 c:1', NW2 = 'a4:.75 c5:.25 c:1 b4:.5 g a:1 | a:.5 c5 b4 g a:2';
const SW = 'e5:2 a4:.5 b c5 d | e:1.5 c:.5 e:1.5 c:.5 | e:1.5 a4:.5 c5 a4 f c5';
const MK = 'a3:.5 b c4 d e c e:1 | d#:.5 b3 d#4:1 d:.5 bb3 d4:1 | a3:.5 b c4 d e c e a';
const MK2 = 'e4:.5 f# g# a b g# b:1 | c5:.5 g#4 c5:1 b4:.5 g# b:1 | e:.5 f# g# a b g# b:1 | c5:.5 g#4 c5:1 b4:2';
const SP = 'e5:.5 e e d:.25 c g:1.5 g:.25 f', SP2 = 'g5:.5 f:.25 e f:.5 g a g:1 c:.5';
const CC = 'c4:2 d:.5 f e d | g:1 g g:.5 a e f | d:1 d d:.5 f e d';
const TM = 'c5:1 d:.25 c b4 c5 | e:1 f:.25 e d# e | b a g# a b a g# a | c6:1 a5:.5 c6 | b5 a g a | b a g a | b a g f#';
const KO = 'e5:1 b4:.5 c5 d:1 c:.5 b4 | a:1 a:.5 c5 e:1 d:.5 c | b4:1.5 c5:.5 d:1 e | c a4 a:2 | r:.5 d5:1 f:.5 a:1 g:.5 f | e:1.5 c:.5 e:1 d:.5 c | b4:1 b:.5 c5 d:1 e | c a4 a:2';
const MM = 'g5:.5 e d c d e | g e d c d:.25 e d e | g:.5 e g a e a | g e d c:1.5';
const EN = 'e4:.25 c5:.5 e4:.25 c5:.5 e4:.25 c5 | _:1.25 c:.25 d d#', EN2 = 'e5:.25 c d e:.5 b4:.25 d5:.5';
const FE = 'e5:.25 d# e b4 d5 c | a4:.5 r:.25 c4 e a | b:.5 r:.25 e g# b | c5:.5 r:.25 e4 e5 d# | e d# e b4 d5 c | a4:.5 r:.25 c4 e a | b:.5 r:.25 e c5 b4';
const FA = 'a2:.25 e3 a r:.75', FEG = 'e2:.25 e3 g# r:.75', FL = `r:1.5 | ${FA} | ${FEG} | ${FA} | r:1.5 | ${FA} | ${FEG}`;
const PZ = 'd5:1 g4:.5 a b c5 | d:1 g4 g | e5:1 c:.5 d e f# | g:1 g4 g | c5:1 d:.5 c b4 a | b:1 c5:.5 b4 a g';
const PRE = ['c4 e4 g4 c5 e5','c4 d4 a4 d5 f5','b3 d4 g4 d5 f5','c4 e4 g4 c5 e5','c4 e4 a4 e5 a5','c4 d4 f#4 a4 d5','b3 d4 g4 d5 g5','b3 c4 e4 g4 c5','a3 c4 e4 g4 c5','d3 a3 d4 f#4 c5','g3 b3 d4 g4 b4','g3 bb3 e4 g4 c#5','f3 a3 d4 a4 d5','f3 ab3 d4 f4 b4','e3 g3 c4 g4 c5','e3 f3 a3 c4 f4','d3 f3 a3 c4 f4','g2 d3 g3 b3 f4','c3 e3 g3 c4 e4'].map(b => b.split(' '));
const trip = (s, k) => Array(k).fill(s).join(' ');
const MOON = `g#3:.5 c#4 e ${trip('g#3 c#4 e', 3)} | ${trip('g#3 c#4 e', 4)} | ${trip('a3 c#4 e', 2)} ${trip('a3 d4 f#', 2)} | g#3 c4 f# g#3 c#4 e g#3 c#4 d# f#3 c4 d#`;
const MOONL = 'c#2+c#3:6 | b1+b2 | a1+a2:3 f#1+f#2 | g#1+g#2:6';
const G1 = 'g2:1 b3+d4+f#:2', G2 = 'd2:1 a3+c#4+f#:2';

const SONGS = [
{id:'mary',n:1,t:'María tenía un corderito',a:'Tradicional',bpm:96,pos:'c4',r:'e4:1 d c d | e e e:2 | d:1 d d:2 | e:1 g g:2 | e:1 d c d | e e e e | d d e d | c:4'},
{id:'buns',n:1,t:'Panecillos calientes',a:'Tradicional inglesa',bpm:90,pos:'c4',r:'e4:2 d | c:4 | e:2 d | c:4 | c:1 c c c | d d d d | e:2 d | c:4'},
{id:'ode1',n:1,t:'Oda a la alegría (una mano)',a:'Beethoven',bpm:100,pos:'c4',r:`${ODE} | e:1.5 d:.5 d:2 | ${ODE} | d:1.5 c:.5 c:2`},
{id:'lightly',n:1,t:'Remando suave',a:'Tradicional alemana',bpm:100,pos:'c4 c3',st:'root',ch:'C | G7 | C | C | C | G7 | C | C | G7 | G7 | C | C | C | G7 | C | C',r:'g4:1 e e:2 | f:1 d d:2 | c:1 d e f | g g g:2 | g:1 e e:2 | f:1 d d:2 | c:1 e g g | e:4 | d:1 d d d | d e f:2 | e:1 e e e | e f g:2 | g:1 e e:2 | f:1 d d:2 | c:1 e g g | c:4'},
{id:'jingle',n:1,t:'Jingle Bells',a:'James Pierpont',bpm:120,pos:'c4',r:'e4:1 e e:2 | e:1 e e:2 | e:1 g c:1.5 d:.5 | e:4 | f:1 f f:1.5 f:.5 | f:1 e e e:.5 e | e:1 d d e | d:2 g | e:1 e e:2 | e:1 e e:2 | e:1 g c:1.5 d:.5 | e:4 | f:1 f f:1.5 f:.5 | f:1 e e e:.5 e | g:1 g f d | c:4'},
{id:'saints',n:1,t:'When the Saints',a:'Espiritual tradicional',bpm:126,pos:'c4',r:'c4:1 e f | g:4 | _:1 c e f | g:4 | _:1 c e f | g:2 e | c e | d:4 | _:1 e e d | c:3 c:1 | e:2 g | g:1 f:3 | _:2 e:1 f | g:2 e | c d | c:4'},
{id:'rhody',n:1,t:'Tía Rhody',a:'Tradicional',bpm:88,pos:'c4',r:x2('e4:1 e:.5 d c:1 c | d d f:.5 e d c | g:1 g:.5 f e:1 e | d:.5 c d e c:2')},
{id:'patitos',n:1,t:'Todos mis patitos',a:'Tradicional alemana',bpm:104,st:'root',ch:'C | C | F | C | F | C | G7 | C | G7 | C',r:'c4:1 d e f | g:2 g | a:1 a a a | g:4 | a:1 a a a | g:4 | f:1 f f f | e:2 e | d:1 d d d | c:4'},
{id:'clair',n:1,t:'Au clair de la lune',a:'Tradicional francesa',bpm:96,r:'c4:1 c c d | e:2 d | c:1 e d d | c:4 | c:1 c c d | e:2 d | c:1 e d d | c:4 | d:1 d d d | a3:2 a | d4:1 c b3 a | g:4 | c4:1 c c d | e:2 d | c:1 e d d | c:4'},

{id:'twinkle',n:2,t:'Estrellita, ¿dónde estás?',a:'Tradicional francesa',bpm:96,st:'block',ch:'C | F:2 C:2 | F:2 C:2 | G7:2 C:2 | C:2 F:2 | C:2 G7:2 | C:2 F:2 | C:2 G7:2 | C | F:2 C:2 | F:2 C:2 | G7:2 C:2',r:`${TW} | ${x2('g:1 g f f | e e d:2')} | ${TW}`},
{id:'frere',n:2,t:'Frère Jacques (Martinillo)',a:'Tradicional francesa',bpm:104,st:'fifth',ch:'C | C | C | C | C | C | C | C',r:[x2('c4:1 d e c'),x2('e:1 f g:2'),x2('g:.5 a g f e:1 c'),x2('c:1 g3 c4:2')].join(' | ')},
{id:'london',n:2,t:'El puente de Londres',a:'Tradicional inglesa',bpm:108,st:'block',ch:'C | C | G7 | C | C | C | G7 | C',r:'g4:1.5 a:.5 g:1 f | e f g:2 | d:1 e f:2 | e:1 f g:2 | g:1.5 a:.5 g:1 f | e f g:2 | d:2 g | e:1 c:3'},
{id:'birthday',n:2,t:'Cumpleaños feliz',a:'Tradicional',sig:[3,4],bpm:100,o:1,st:'waltz',ch:'C | G7 | G7 | C | C | F | C:2 G7:1 | C',r:'g3:.5 g | a:1 g c4 | b3:2 g:.5 g | a:1 g d4 | c:2 g3:.5 g | g4:1 e c | b3 a f4:.5 f | e:1 c d | c:3'},
{id:'ode2',n:2,t:'Oda a la alegría (dos manos)',a:'Beethoven',bpm:104,st:'block',ch:'C | G7 | C | G7 | C | G7 | C | G7:2 C:2 | G7:2 C:2 | G7:2 C:2 | G7:2 C:2 | F:2 G7:2 | C | G7 | C | G7:2 C:2',r:`${ODE} | e:1.5 d:.5 d:2 | ${ODE} | d:1.5 c:.5 c:2 | d:1 d e c | d e:.5 f e:1 c | d e:.5 f e:1 d | c d g:2 | ${ODE} | d:1.5 c:.5 c:2`},
{id:'row',n:2,t:'Rema, rema tu bote',a:'Tradicional',sig:[6,8],bpm:90,st:'fifth',ch:'C | C | C | C | C | C | G7 | C',r:'c4:1.5 c | c:1 d:.5 e:1.5 | e:1 d:.5 e:1 f:.5 | g:3 | c5:.5 c c g4 g g | e e e c c c | g:1 f:.5 e:1 d:.5 | c:3'},
{id:'yankee',n:2,t:'Yankee Doodle',a:'Tradicional',bpm:116,o:1,st:'block',ch:'C | C:2 G7:2 | C | C:2 G7:2 | C | F | G7 | C | F | F | C | C | F | F | C:2 G7:2 | C',r:'c4:1 c d e | c e d:2 | c:1 c d e | c:2 b3 | c4:1 c d e | f e d c | b3 g a b | c4:2 c | a3:1.5 b:.5 a:1 g | a b c4:2 | g3:1.5 a:.5 g:1 f | e:2 g | a:1.5 b:.5 a:1 g | a b c4 a3 | g c4 b3 d4 | c:2 c'},
{id:'susanna',n:2,t:'Oh! Susanna',a:'Stephen Foster',bpm:116,st:'block',ch:'C | C | C | G7 | C | C | C:2 G7:2 | C | F | F | C | G7 | C | C | C:2 G7:2 | C',r:'c4:.5 d | e:1 g g:1.5 a:.5 | g:1 e c:1.5 d:.5 | e:1 e d c | d:3 c:.5 d | e:1 g g:1.5 a:.5 | g:1 e c:1.5 d:.5 | e:1 e d d | c:4 | f:2 f | a:1 a:2 a:1 | g g e c | d:3 c:.5 d | e:1 g g:1.5 a:.5 | g:1 e c:1.5 d:.5 | e:1 e d d | c:4'},
{id:'aura',n:2,t:'Aura Lee',a:'George R. Poulton',bpm:88,st:'block',ch:'C | D7 | G7 | C | C | D7 | G7 | C | C | E7 | Am | C | C | D7 | G7 | C',r:`${x2('g4:1 c5 b4 c5 | d a4 d5:2 | c:1 b4 a b | c5:4')} | e:1 e e:2 | e:1 e e:2 | e:1 d c d | e:4 | e:1 e f e | d a4 d5:2 | c:1 b4 a b | c5:4`},
{id:'silent',n:2,t:'Noche de paz',a:'Franz Xaver Gruber',sig:[3,4],bpm:84,st:'block',ch:'C | C | C | C | G7 | G7 | C | C | F | F | C | C | F | F | C | C | G7 | G7 | C | C | C | G7 | C | C',r:`${x2(SN)} | d5:2 d:1 | b4:3 | c5:2 c:1 | g4:3 | ${x2(SN2)} | d5:2 d:1 | f:1.5 d:.5 b4:1 | c5:3 | e:3 | c:1 g4 e | g:1.5 f:.5 d:1 | c:3 | _:3`},
{id:'wish',n:2,t:'We Wish You a Merry Christmas',a:'Tradicional inglesa',sig:[3,4],bpm:132,o:1,st:'waltz',ch:'C | F | D7 | G | E7 | Am | F:1 G7:2 | C | C | G | D7 | G | C | C | F:1 G7:2 | C',r:'g3:1 | c4 c:.5 d c b3 | a:1 a a | d4 d:.5 e d c | b3:1 g g | e4 e:.5 f e d | c:1 a3 g:.5 g | a:1 d4 b3 | c4:2 g3:1 | c4 c c | b3:2 b:1 | c4 b3 a | g:2 d4:1 | e d c | g g3 g:.5 g | a:1 d4 b3 | c4:3'},

{id:'auld',n:3,t:'Auld Lang Syne (Año Nuevo)',a:'Tradicional escocesa',bpm:92,o:1,st:'block',ch:'C | G7 | C | F | C | G7 | F:2 G7:2 | C | C | G7 | C | F | C | G7 | F:2 G7:2 | C',r:'g3:1 | c4:1.5 c:.5 c:1 e | d:1.5 c:.5 d:1 e | c:1.5 c:.5 e:1 g | a:3 a:1 | g:1.5 e:.5 e:1 c | d:1.5 c:.5 d:1 e | c:1.5 a3:.5 a:1 g | c4:3 a:1 | g:1.5 e:.5 e:1 c | d:1.5 c:.5 d:1 a | g:1.5 e:.5 e:1 g | a:3 c5:1 | g4:1.5 e:.5 e:1 c | d:1.5 c:.5 d:1 e | c:1.5 a3:.5 a:1 g | c4:4'},
{id:'grace',n:3,t:'Amazing Grace',a:'Tradicional',sig:[3,4],bpm:84,st:'waltz',ch:'G | G | C | G | G | G | D7 | D7 | G | G | C | G | G | D7 | G | G',r:'d4:1 | g:2 b:.5 g | b:2 a:1 | g:2 e:1 | d:2 d:1 | g:2 b:.5 g | b:2 a:1 | d5:3 | _:2 b4:1 | d5:1.5 b4:.5 d5 b4 | g:2 d:1 | e:1.5 g:.5 g e | d:2 d:1 | g:2 b:.5 g | b:2 a:1 | g:3 | _:3'},
{id:'scar',n:3,t:'Scarborough Fair',a:'Tradicional inglesa',sig:[3,4],bpm:104,st:'waltz',ch:'Dm | Dm | C | Dm | Dm | F | G | Dm | Dm | Dm | F | Dm | C | Dm | C | C | Dm',r:'d4:2 d:1 | a:2 a:1 | e:1.5 f:.5 e:1 | d:3 | _:1 a c5 | d:2 c:1 | a4 b g | a:3 | _:2 d5:1 | d:2 d:1 | c:2 a4:1 | a g f | e c:2 | d a:1 | g:2 f:1 | e d c | d:3'},
{id:'greens',n:3,t:'Greensleeves',a:'Tradicional inglesa',sig:[6,8],bpm:72,st:'fifth',ch:'Am | G | Am | E | Am | G | Am:1.5 E:1.5 | Am | C | G | Am | E | C | G | Am:1.5 E:1.5 | Am',r:`a4:.5 | ${GS1} | ${GS2} | ${GS1} | ${GS3} | a:1.5 a | ${GS4} | c5:1 a4:.5 a:.75 g#:.25 a:.5 | b:1 g#:.5 e:1.5 | ${GS4} | ${GS3} | a:3`},
{id:'deck',n:3,t:'Deck the Halls',a:'Tradicional galesa',bpm:120,o:1,st:'block',ch:'C | C | G7:2 C:2 | G7:2 C:2 | C | C | G7:2 C:2 | G7:2 C:2 | G7 | C | C:2 G:2 | D7:2 G:2 | C | C | F:2 C:2 | G7:2 C:2',r:`${x2(DH)} | d4:1.5 e:.5 f:1 d | e:1.5 f:.5 g:1 d | e:.5 f# g:1 a:.5 b c5:1 | b4 a g:2 | g:1.5 f:.5 e:1 d | c d e c | a:.5 a a a g:1.5 f:.5 | e:1 d c:2`},
{id:'joy',n:3,t:'Joy to the World',a:'Lowell Mason',sig:[2,4],bpm:84,st:'block',ch:'C | C | C:1 G7:1 | C | F | G | C | C | C | C | C | C | C | G7 | G7 | C | C | C:1 G7:1 | C',r:'c5:1 b4:.75 a:.25 | g:1.5 f:.5 | e:1 d | c:1.5 g:.5 | a:1.5 a:.5 | b:1.5 b:.5 | c5:1.5 c:.5 | c b4 a g | g:.75 f:.25 e:.5 c5 | c b4 a g | g:.75 f:.25 e:.5 e | e e e e:.25 f | g:1.5 f:.25 e | d:.5 d d d:.25 e | f:1.5 e:.25 d | c:.5 c5:1 a4:.5 | g:.75 f:.25 e:.5 f | e:1 d | c:2'},
{id:'brahms',n:3,t:'Canción de cuna',a:'Brahms',sig:[3,4],bpm:80,st:'waltz',ch:'C | C | C | C | G7 | G7 | G7 | C | F | C | G7 | C | F | C | G7 | C',r:'e4:.5 e | g:2 e:.5 e | g:2 e:.5 g | c5:1 b4:1.5 a:.5 | a:1 g d:.5 e | f:1 d d:.5 e | f:2 d:.5 f | b a g:1 b | c5:2 c4:.5 c | c5:2 a4:.5 f | g:2 e:.5 c | f:1 g a | g:2 c:.5 c | c5:2 a4:.5 f | g:2 e:.5 c | f:1 e d | c:3'},
{id:'largo',n:3,t:'Largo del Nuevo Mundo',a:'Dvořák',bpm:58,st:'block',ch:'C | C:2 G:2 | C | G:2 C:2 | F | Am | F | Am | C | C:2 G:2 | C | F:2 C:2',r:`${NW} | d:.75 e:.25 g:.75 e:.25 d:2 | ${NW} | d:.75 e:.25 d:.75 c:.25 c:2 | ${x2(NW2)} | ${NW} | d:.75 e:.25 g:.75 e:.25 d:2 | e:.75 g:.25 g:1 c5:.75 d:.25 e:1 | d:.75 c:.25 d:.75 a4:.25 c5:2`},
{id:'swan',n:3,t:'El lago de los cisnes',a:'Chaikovski',bpm:84,st:'arp',ch:'Am | Am | Am:2 F:2 | Am | Am | Am | Am:2 F:2 | Am',r:`${SW} | a4:2.5 d5:.5 c b4 | ${SW} | a4:4`},
{id:'king',n:3,t:'En la gruta del rey de la montaña',a:'Grieg',bpm:112,o:1,st:'bass',ch:'Am | Am | Am | C | E | E | E | E | Am | Am | Am | Am',r:`${MK} | g:.5 e c e g:2 | ${MK2} | ${MK} | g:.5 e c e a3:2`},
{id:'tetris',n:3,t:'Korobéiniki',a:'Tradicional rusa',bpm:126,st:'bass',ch:x2('E | Am | E | Am | Dm | C | E | Am'),r:x2(KO)},
{id:'cancan',n:3,t:'Can-can',a:'Offenbach',bpm:132,st:'march',ch:'C:2 G7:2 | C | G7 | C:2 G7:2 | C:2 G7:2 | C | G7 | C',r:`${CC} | c:.5 c5 b4 a g f e d | ${CC} | c:.5 g d e c:2`},

{id:'canon',n:4,t:'Canon (versión sencilla)',a:'Pachelbel',bpm:72,st:'arp',ch:'C:2 G:2 | Am:2 Em:2 | F:2 C:2 | F:2 G:2 | '.repeat(3)+'C',r:'e5:2 d | c b4 | a g | a b | c5+e:2 b4+d5 | a4+c5 g4+b | f+a e+g | f+a g+b | c5:1 e g f | e c e d | c a4 c5 g4 | f a g f | e+g+c5:4'},
{id:'spring',n:4,t:'La primavera',a:'Vivaldi',bpm:92,st:'alberti',ch:'C | C | C:2 G:2 | C | C | C:2 G:2 | C | C | F:1 C:1 G7:1 C:1',r:`c5:.5 | ${x2(SP)} | e:.5 f:.25 g f:.5 e d:1.5 c:.5 | ${x2(SP)} | e:.5 f:.25 g f:.5 e d:1.5 c:.5 | ${x2(SP2)} | a:.5 g f e d:1 c`},
{id:'morning',n:4,t:'La mañana (Peer Gynt)',a:'Grieg',sig:[6,8],bpm:80,st:'fifth',ch:x2('C | C | C:1.5 Am:1.5 | C'),r:x2(MM)},
{id:'minuet',n:4,t:'Minueto en Sol',a:'Christian Petzold',sig:[3,4],bpm:112,r:`${PZ} | f#:1 g:.5 a b g | a:3 | ${PZ} | a:1 b:.5 a g f# | g:3`,l:'g3+b+d4:2 a3:1 | b:3 | c4 | b3 | a | g | d4:1 b3 g | d4 d3:.5 c4 b3 a | b:2 a:1 | g b g | c4:3 | b3:1 c4:.5 b3 a g | a:2 f#:1 | g:2 b:1 | c4 d d3 | g:2 g2:1'},
{id:'romance',n:4,t:'Romance anónimo',a:'Anónimo',sig:[9,8],bpm:100,st:'tri',ch:'Em | Em | Em | Em | Am | Am | Am | Am | B7 | B7 | Em | Em | B7 | B7 | Em | Em',r:'b4:1.5 b b | b a g | g f# e | e g b | e5 e e | e d c | c b4 a | a b c5 | b4 c5 b4 | d#5 c b4 | b a g | g f# e | f# f# f# | f# g f# | e e e | e:4.5'},
{id:'entertainer',n:4,t:'The Entertainer',a:'Scott Joplin',sig:[2,4],bpm:66,st:'march',ch:'C | F:1 C:1 | C:1 G7:1 | C | C | F:1 C:1 | D7 | G7 | C | F:1 C:1 | C:1 G7:1 | C | C | C | C:1 G7:1 | C',r:`d4:.25 d# | ${EN} | ${EN2} | c:1.5 d4:.25 d# | e:.25 c5:.5 e4:.25 c5:.5 e4:.25 c5 | _:1.25 a4:.25 g f# | a c5 e:.5 d:.25 c a4 d5 | _:1.5 d4:.25 d# | ${EN} | ${EN2} | c:1.5 c:.25 d | ${x2('e5:.25 c d e:.5 c:.25 d c')} | ${EN2} | c:2`},
{id:'blues',n:4,t:'Blues de medianoche',a:'Original de esta app',bpm:108,st:'boogie',ch:'C | C | C | C7 | F | F | C | C | G7 | F | C | G7 | C',r:'g4:.5 a c5:1 a4:.5 g eb e | c:2 r | g:.5 a c5:1 a4:.5 g eb e | c:1 e g bb | a:.5 c5 eb:1 c:.5 a4 ab a | f:2 r | g:.5 a c5:1 a4:.5 g eb e | c:2 r | d5:1 b4:.5 g f d f:1 | c5 a4:.5 f eb c eb:1 | e:.5 g a c5 a4:1 g | f:.5 d b3:1 g4:2 | c4+e+a:4'},

{id:'elise',n:5,t:'Para Elisa (tema principal)',a:'Beethoven',sig:[3,8],bpm:66,r:`e5:.25 d# | ${FE} | a:.75 b:.25 c5 d | e:.75 g4:.25 f5 e | d:.75 f4:.25 e5 d | c:.75 e4:.25 d5 c | b4:.5 r:.5 e5:.25 d# | ${FE} | a:1.5`,l:`r:.5 | ${FL} | ${FA} | c3:.25 g c4 r:.75 | g2:.25 g3 b r:.75 | ${FA} | e2:.25 e3 r:1 | ${FL} | a2:1.5`},
{id:'turca',n:5,t:'Marcha turca (tema)',a:'Mozart',sig:[2,4],bpm:112,st:'march',ch:x2('Am | Am | Am | Am | Em | Em | Em:1 B7:1 | Em'),r:`b4:.25 a g# a | ${TM} | e:1 b4:.25 a g# a | ${TM} | e:2`},
{id:'preludio',n:5,t:'Preludio en Do mayor',a:'J. S. Bach',bpm:66,r:PRE.map(b => `r:.5 ${trip(`${b[2]}:.25 ${b[3]} ${b[4]}`, 2)} r:.5 ${trip(`${b[2]}:.25 ${b[3]} ${b[4]}`, 2)}`).join(' | ') + ' | e4+g+c5:4',l:PRE.map(b => trip(`${b[0]}:.25 ${b[1]}:1.75`, 2)).join(' | ') + ' | c3+g:4'},
{id:'luna',n:5,t:'Claro de luna (inicio)',a:'Beethoven',sig:[12,8],bpm:54,r:`${MOON} | ${MOON} | e3+g#+c#4:6`,l:`${MOONL} | ${MOONL} | c#2+c#3:6`},
{id:'gymno',n:5,t:'Gymnopédie n.º 1 (inicio)',a:'Erik Satie',sig:[3,4],bpm:76,r:'r:3 | r | r | r | r:1 f#5 a | g f# c# | b4 c#5 d | a4:3 | f#:3 | _:3 | _:3 | _:3 | r:1 f#5 a | g f# c# | b4 c#5 d | a4:3',l:Array(8).fill(`${G1} | ${G2}`).join(' | ')},
];

// Ejercicios de técnica, con digitación
const scale = (id, n, t, r, fr, l, fl) => ({id, n, t, a: 'Técnica', tec: 1, bpm: 80, r, fr, l, fl});
SONGS.push(
{id:'t-cinco',n:1,t:'Cinco dedos',a:'Técnica',tec:1,bpm:80,pos:'c4 c3',r:'c4:1 d e f | g f e d | c e d f | e g c:2',l:'c3:1 d e f | g f e d | c e d f | e g c:2'},
scale('t-do',2,'Escala de Do mayor','c4:.5 d e f g a b c5 | c b4 a g f e d c','1231234554321321','c3:.5 d e f g a b c4 | c b3 a g f e d c','5432132112312345'),
scale('t-sol',3,'Escala de Sol mayor','g4:.5 a b c5 d e f# g | g f# e d c b4 a g','1231234554321321','g3:.5 a b c4 d e f# g | g f# e d c b3 a g','5432132112312345'),
scale('t-fa',3,'Escala de Fa mayor','f4:.5 g a bb c5 d e f | f e d c bb4 a g f','1234123443214321','f3:.5 g a bb c4 d e f | f e d c bb3 a g f','5432132112312345'),
scale('t-re',4,'Escala de Re mayor','d4:.5 e f# g a b c#5 d | d c# b4 a g f# e d','1231234554321321','d3:.5 e f# g a b c#4 d | d c# b3 a g f# e d','5432132112312345'),
scale('t-lam',4,'Escala de La menor armónica','a4:.5 b c5 d e f g# a | a g# f e d c b4 a','1231234554321321','a2:.5 b c3 d e f g# a | a g# f e d c b2 a','5432132112312345'),
{id:'t-hanon',n:3,t:'Ejercicio de Hanon',a:'Charles-Louis Hanon',tec:1,bpm:60,r:'c4:.25 e f g a g f e d f g a b a g f | e g a b c5 b4 a g f a b c5 d c b4 a | g b c5 d e d c b4 a c5 d e f e d c | b4 d5 e f g f e d c:2',l:'c3:.25 e f g a g f e d f g a b a g f | e g a b c4 b3 a g f a b c4 d c b3 a | g b c4 d e d c b3 a c4 d e f e d c | b3 d4 e f g f e d c:2'},
{id:'t-arp',n:3,t:'Arpegios de Do, Fa y Sol',a:'Técnica',tec:1,bpm:72,r:'c4:.5 e g c5 g4 e c:1 | f:.5 a c5 f c a4 f:1 | g:.5 b d5 g d b4 g:1 | c5+e+g:4',l:'c3:.5 e g c4 g3 e c:1 | f:.5 a c4 f c a3 f:1 | g:.5 b d4 g d b3 g:1 | c3+g:4'},
{id:'t-cad',n:3,t:'Cadencia Do, Fa, Sol, Do',a:'Técnica',tec:1,bpm:72,r:'c4+e+g:4 | c+f+a | b3+d4+g | c+e+g',l:'c3:4 | f2 | g | c3'},
);
if (typeof module !== 'undefined') module.exports = {SONGS};
