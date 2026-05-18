// ======================
// PRIMEIRO CANVAS
// ======================

const canvas1 = document.getElementById("tela1");
const ctx1 = canvas1.getContext("2d");

function desenhar_quadrado(ctx, x, y, largura, altura, cor){
    ctx.fillStyle = cor;
    ctx.fillRect(x, y, largura, altura);
}

function desenhar_linha(ctx, x1, y1, x2, y2, cor){
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = cor;
    ctx.stroke();
}

function desenhar_arco(ctx, x, y, raio, inicio, fim, cor){
    ctx.beginPath();
    ctx.arc(x, y, raio, inicio, fim);
    ctx.fillStyle = cor;
    ctx.fill();
}

function escrever(ctx, texto, x, y, tamanho, cor){
    ctx.font = tamanho + "px Arial";
    ctx.fillStyle = cor;
    ctx.fillText(texto, x, y);
}


// DESENHO GEOMÉTRICO

desenhar_quadrado(ctx1,0,0,50,50,"blue");
desenhar_quadrado(ctx1,250,0,50,50,"red");

desenhar_quadrado(ctx1,0,250,50,50,"yellow");
desenhar_quadrado(ctx1,250,250,50,50,"black");

desenhar_quadrado(ctx1,0,110,30,30,"cyan");
desenhar_quadrado(ctx1,0,140,30,30,"cyan");

desenhar_quadrado(ctx1,270,110,30,30,"cyan");
desenhar_quadrado(ctx1,270,140,30,30,"cyan");

desenhar_quadrado(ctx1,112,140,38,38,"red");

desenhar_linha(ctx1,50,50,150,150,"blue");
desenhar_linha(ctx1,250,50,150,150,"red");

desenhar_linha(ctx1,0,140,300,140,"green");
desenhar_linha(ctx1,150,140,150,250,"black");

ctx1.beginPath();
ctx1.arc(150,150,40,Math.PI,0);
ctx1.strokeStyle = "green";
ctx1.stroke();

ctx1.beginPath();
ctx1.arc(150,150,80,Math.PI,0);
ctx1.strokeStyle = "green";
ctx1.stroke();

ctx1.beginPath();
ctx1.arc(150,100,15,0,Math.PI*2);
ctx1.fillStyle = "deepskyblue";
ctx1.fill();
ctx1.stroke();

ctx1.beginPath();
ctx1.arc(70,220,15,0,Math.PI*2);
ctx1.fillStyle = "yellow";
ctx1.fill();
ctx1.stroke();

ctx1.beginPath();
ctx1.arc(220,220,15,0,Math.PI*2);
ctx1.fillStyle = "yellow";
ctx1.fill();
ctx1.stroke();

ctx1.beginPath();
ctx1.arc(150,300,80,Math.PI,0);
ctx1.strokeStyle = "green";
ctx1.stroke();

ctx1.beginPath();
ctx1.arc(150,300,40,Math.PI,0);
ctx1.fillStyle = "#20d9d9";
ctx1.fill();
ctx1.stroke();

escrever(ctx1,"Canvas",112,40,18,"black");




// ======================
// SEGUNDO CANVAS
// ======================

const canvas2 = document.getElementById("tela2");
const ctx2 = canvas2.getContext("2d");


// FUNDO
desenhar_quadrado(ctx2,0,0,300,300,"#8BE3C1");


// SOL
desenhar_arco(ctx2,250,60,40,0,Math.PI*2,"yellow");


// CHÃO
desenhar_quadrado(ctx2,0,200,300,100,"gray");


// RIO
desenhar_arco(ctx2,0,300,70,Math.PI,Math.PI*2,"#4A86E8");
desenhar_quadrado(ctx2,0,190,150,110,"#4A86E8");

ctx2.beginPath();
ctx2.arc(150,300,70,Math.PI,Math.PI*1.5);
ctx2.fillStyle = "#4A86E8";
ctx2.fill();


// CASA
desenhar_quadrado(ctx2,112,110,75,90,"#995015");


// PORTA
desenhar_quadrado(ctx2,145,130,15,70,"#704214");


// JANELAS
desenhar_quadrado(ctx2,120,130,30,30,"#5CC8FF");
desenhar_quadrado(ctx2,165,130,30,30,"#5CC8FF");


// TELHADO
ctx2.beginPath();
ctx2.moveTo(112,110);
ctx2.lineTo(150,70);
ctx2.lineTo(187,110);
ctx2.fillStyle = "#F56A4D";
ctx2.fill();


// ÁRVORE ESQUERDA
desenhar_quadrado(ctx2,38,160,15,40,"#8B4513");
desenhar_arco(ctx2,45,140,30,0,Math.PI*2,"green");


// ÁRVORE DIREITA
desenhar_quadrado(ctx2,260,180,15,40,"#8B4513");
desenhar_arco(ctx2,267,170,30,0,Math.PI*2,"green");


// TEXTO
escrever(ctx2,"Canvas",110,25,20,"black");