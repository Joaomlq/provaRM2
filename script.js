const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = "500";
canvas.height = "600";
lc = canvas.width;
ac = canvas.height;

//a = altura; l = largura; ret = retangulo.

let aret = "100";
let lret = "50";

ctx.fillStyle = "#ff0000";
ctx.fillRect(100,100,aret,lret);

ctx.beginPath();
ctx.arc(lc/2,ac/2,10,0,Math.PI*2);
ctx.fill();
ctx.stroke();


// coordendas 2d: x = 0 fica no topo esquerdo, adicionar vai à direita. y = fica, também, no topo esquerdo, adicionar vai abaixo, e vice-versa.
//quebrando o código em partes
// JOGO PONG
// bola 
/* -É uma figura em formato de círculo -Tem colisão com as paredes -Tem colisão com as raquetes -Sua colisão faz com que ela "rebata"
-Possui velocidade constante*/