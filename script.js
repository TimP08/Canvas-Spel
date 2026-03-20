// variabler 
let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
let scoreDisplay = document.getElementById("scoreDisplay");

let ruta = 20;
let poäng = 0;

let orm = [{x: 10, y: 10}]; 

let fartX = 0;
let fartY = 0;

// NYTT: Håll koll på vilken riktning ormen FAKTISKT rörde sig senast
let sistaFartX = 0;
let sistaFartY = 0;

let äpplen = [];
for (let i = 0; i < 10; i++) {
    äpplen.push({
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
    });
}

setInterval(function() {
    if (fartX !== 0 || fartY !== 0) {
        
        // Spara vilken riktning vi faktiskt rör oss i nu
        sistaFartX = fartX;
        sistaFartY = fartY;

        let nyttHuvud = { x: orm[0].x + fartX, y: orm[0].y + fartY };

        if (nyttHuvud.x < 0 || nyttHuvud.x >= 20 || nyttHuvud.y < 0 || nyttHuvud.y >= 20) {
            alert("Game Over! Du fick " + poäng + " äpplen.");
            location.reload();
        }

        for (let i = 0; i < orm.length; i++) {
            if (nyttHuvud.x === orm[i].x && nyttHuvud.y === orm[i].y) {
                alert("Du krockade med dig själv! Poäng: " + poäng);
                location.reload();
            }
        }

        orm.unshift(nyttHuvud);

        let åtÄpple = false;
        for (let i = 0; i < äpplen.length; i++) {
            if (nyttHuvud.x === äpplen[i].x && nyttHuvud.y === äpplen[i].y) {
                poäng = poäng + 1;
                scoreDisplay.innerHTML = "Äpplen: " + poäng;
                äpplen[i].x = Math.floor(Math.random() * 20);
                äpplen[i].y = Math.floor(Math.random() * 20);
                åtÄpple = true;
                break;
            }
        }

        if (åtÄpple === false) {
            orm.pop();
        }
    }

    // Rendering (samma som förut)
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, 400, 400);
    ctx.strokeStyle = "#222";
    for (let i = 0; i < 400; i += ruta) {
        ctx.strokeRect(i, 0, ruta, 400);
        ctx.strokeRect(0, i, 400, ruta);
    }
    ctx.fillStyle = "red";
    for (let i = 0; i < äpplen.length; i++) {
        ctx.fillRect(äpplen[i].x * ruta + 2, äpplen[i].y * ruta + 2, ruta - 4, ruta - 4);
    }
    for (let i = 0; i < orm.length; i++) {
        ctx.fillStyle = (i === 0) ? "yellow" : "lime"; 
        ctx.fillRect(orm[i].x * ruta, orm[i].y * ruta, ruta - 1, ruta - 1);
    }

}, 100);

// Kontroller - Nu kollar vi mot sistaFart istället för fart
window.onkeydown = function(e) {
    // Om vi rör oss höger (sistaFartX === 1), tillåt inte Vänster
    if (e.key === "ArrowLeft"  && sistaFartX !== 1)  { fartX = -1; fartY = 0; }
    if (e.key === "ArrowUp"    && sistaFartY !== 1)  { fartX = 0;  fartY = -1; }
    if (e.key === "ArrowRight" && sistaFartX !== -1) { fartX = 1;  fartY = 0; }
    if (e.key === "ArrowDown"  && sistaFartY !== -1) { fartX = 0;  fartY = 1; }
};