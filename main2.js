const canvas = document.getElementById("estrellas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function dibujarEstrella(x, y, radio) { 
    ctx.beginPath();
    ctx.arc(x, y, radio, 0, Math.PI * 2);
    ctx.fillStyle = "white"; 
    ctx.fill();
}
const numEstrellas = 700;
const estrellas = []; 

for (let i = 0; i < numEstrellas; i++) {
  estrellas.push({
    x: Math.random() * canvas.width, 
    y: Math.random() * canvas.height,
    radio: Math.random() * 1.5 + 0.5,
    dx: Math.random() * 0.2 - 0.1, 
    dy: Math.random() * 0.2 - 0.1  
  });
}

function actualizarEstrellas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); 

  for (const estrella of estrellas) {
    estrella.x += estrella.dx;
    estrella.y += estrella.dy;

  
    if (estrella.x > canvas.width || estrella.x < 0) estrella.dx *= -1;
    if (estrella.y > canvas.height || estrella.y < 0) estrella.dy *= -1;

    dibujarEstrella(estrella.x, estrella.y, estrella.radio);
  }

  requestAnimationFrame(actualizarEstrellas); 
}

actualizarEstrellas(); 


var slider = document.getElementById('volumen');

slider.oninput = function() {
  sonido.volume = this.value;
};

var sonido = new Audio('Sonido.mp3'); 
var estaPausado = true; 

var sonido = new Audio('Sonido.mp3'); 
var estaPausado = true; 

document.getElementById('enviar').addEventListener('click', function() {
  if (estaPausado) {
    sonido.play();
    estaPausado = false;
    this.textContent = '⏸️'; 
  } else {
    sonido.pause();
    estaPausado = true;
    this.textContent = '▶️'; 
  }
});
