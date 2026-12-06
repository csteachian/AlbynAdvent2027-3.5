let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let ash = []
let a = 0

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


for (let i=0; i<100; i++) {
    ash.push({
        x: (Math.random() * canvas.width / 2) + (canvas.width / 4),
        y: canvas.height - (Math.random() * canvas.height),
        speed: Math.random() * 2 + 1,
        movex: 2*(Math.random() - 0.5),
        colour: `rgba(255, ${Math.floor(Math.random() * 255)}, 0, 1)`
    });
}


function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ash.forEach(function(flame){
    
    flame.y -= flame.speed;
    flame.x += flame.movex;

    a = Math.random() * 100

    if (flame.y < 0) {
        flame.y = canvas.height;
    };
    if (flame.x > canvas.width) {
        flame.x = (Math.random() * canvas.width / 2) + (canvas.width / 4);
        flame.y = canvas.height;
    }
    if (flame.x < 0) {
        flame.x = (Math.random() * canvas.width / 2) + (canvas.width / 4);
        flame.y = canvas.height;
    }
    if (a > 99) {
        flame.x = (Math.random() * canvas.width / 2) + (canvas.width / 4);
        flame.y = canvas.height;
    }

    ctx.beginPath();
    ctx.arc(flame.x, flame.y, 5, 0, Math.PI * 2);

    ctx.fillStyle = flame.colour;
    ctx.fill();
    });
    
    requestAnimationFrame(animate);
}

animate();
