
const color = document.querySelector("#color");
//change the background color of the body according to the color selected in the input field
color.addEventListener("input", () => {
    document.body.style.backgroundColor = color.value;
}
);

// Add this to your app.js

const canvas = document.getElementById('bubbles');
const ctx = canvas.getContext('2d');
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// Bubble class
class Bubble {
    constructor() {
        this.radius = Math.random() * 40 + 20;
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + this.radius;
        this.speed = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.38 + 0.2;
    }
    update() {
        this.y -= this.speed;
        if (this.y + this.radius < 0) {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + this.radius;
            this.radius = Math.random() * 40 + 20;
            this.speed = Math.random() * 1.5 + 0.5;
            this.opacity = Math.random() * 0.38 + 0.2;
        }
    }
    draw(colorHex) {
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        ctx.fillStyle = colorHex;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

let bubbles = [];
for (let i = 0; i < 24; i++) {
    bubbles.push(new Bubble());
}

let bubbleColor = color.value;
function animateBubbles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let b of bubbles) {
        b.update();
        b.draw(bubbleColor);
    }
    requestAnimationFrame(animateBubbles);
}
animateBubbles();

color.addEventListener("input", () => {
    bubbleColor = color.value + '88'; // add alpha
    document.body.style.backgroundColor = color.value;
    colorValue.textContent = color.value.toUpperCase();
    colorValue.style.color = color.value;
});
// Update on load
color.dispatchEvent(new Event('input'));
