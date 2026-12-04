let canvas = document.getElementById("Canvas");
let ctx = canvas.getContext("2d");

let snowflake = []


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let snowdepth = canvas.height+1;


for (let i=0; i<100; i++) {
    snowflake.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: Math.random() * 2 + 1,
        movex: Math.random() - 0.5
    });
}

function resetsnow() {
    snowdepth = canvas.height+1;
}

function animate() {
    if (snowdepth != 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let snowfall = 0;
    snowflake.forEach(function(flake){
    
    flake.y += flake.speed;
    flake.x += flake.movex;

    if (flake.y > canvas.height) {
        flake.y = 0;
        if(snowfall == 0){
            snowfall = 1;
        }
    };
    if (flake.x > canvas.width) {
        flake.x = Math.random() * canvas.width;
        flake.y = 0;
    }
    if (flake.x < 0) {
        flake.x = Math.random() * canvas.width;
        flake.y = 0;
    }

    
    

    ctx.beginPath();
    ctx.arc(flake.x, flake.y, 5, 0, Math.PI * 2);

    ctx.fillStyle = "white";
    ctx.fill();
    });
    
    if(snowfall == 1){
    snowdepth -= 0.07;
    
    snowfall = 0;
    }
    ctx.fillRect(0, snowdepth, canvas.width, canvas.height);

    }
    requestAnimationFrame(animate);
}

animate();
