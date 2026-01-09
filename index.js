const BACKGROUND = "BLACK";
const PIXEL_SPACE = 6;
const ANIM_SPEED = 50;
const RAIN_INTERVAL = ANIM_SPEED;

let animationFrameId = null;
let rainIntervalId = null;

function startAnimation() {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    if (rainIntervalId) {
        clearInterval(rainIntervalId);
    }
    
    const ctx = pixelrain.getContext("2d");
    pixelrain.width = window.innerWidth;
    pixelrain.height = window.innerHeight;
    
    const availableWidth = pixelrain.width - (PIXEL_SPACE * 2);
    const availableHeight = pixelrain.height - (PIXEL_SPACE * 2);
    
    const columns = Math.floor(availableWidth / (20 + PIXEL_SPACE));
    const rows = Math.floor(availableHeight / (20 + PIXEL_SPACE));
    
    const pixelWidth = (availableWidth - ((columns - 1) * PIXEL_SPACE)) / columns;
    const pixelHeight = (availableHeight - ((rows - 1) * PIXEL_SPACE)) / rows;
    
    const PIXEL_SIZE = Math.min(pixelWidth, pixelHeight);
    
    function clear() {
        ctx.fillStyle = BACKGROUND;
        ctx.fillRect(0, 0, pixelrain.width, pixelrain.height);
    }
    
    function fillCell(x, y, color) {
        ctx.fillStyle = color;
        const cx = PIXEL_SPACE + (x * (PIXEL_SIZE + PIXEL_SPACE));
        const cy = PIXEL_SPACE + (y * (PIXEL_SIZE + PIXEL_SPACE));
        ctx.fillRect(cx, cy, PIXEL_SIZE, PIXEL_SIZE);
    }
    
    function grid() {
        for (let row = 0; row < rows+1; row++) {
            const alphaValue = (1/rows)*row
            const color = `rgba(9, 99, 219, ${alphaValue})`;
            for (let column = 0; column < columns; column++) {
                fillCell(column, row, color);
            }
        }
    }
    
    class RainDrop {
        constructor(x, y, tail) {
            this.x = x;
            this.y = y;
            tail ? this.tail = tail : this.tail = 6;
            this.length = 1;
        }
        
        draw() {
            for (let i = 0; i < this.length; i++) {
                const alphaValue = 1-(1/this.length)*i;
                const color = `rgba(0, 191, 255, ${alphaValue})`;
                if (this.y-i <= rows)
                    fillCell(this.x, this.y-i, color)
            }
        }
        
        update() {
            this.y += 1
            if (this.length < this.tail)
                this.length++;
        }
    }
    
    function getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }
    
    let rainDrops = [];
    
    function addRaindrop() {
        const x = getRandomInt(columns);
        rainDrops.push(new RainDrop(x, 0));
    }
    
    rainIntervalId = setInterval(addRaindrop, RAIN_INTERVAL);
    
    let lastTime = 0;
    function frame(currentTime) {
        if (currentTime - lastTime >= ANIM_SPEED) {
            clear();
            grid();
            
            for (let i = rainDrops.length - 1; i >= 0; i--) {
                const rain = rainDrops[i];
                
                if (rain.y - rain.tail > rows) {
                    rainDrops.splice(i, 1);
                    continue;
                }
                
                rain.draw();
                rain.update();
            }
            
            lastTime = currentTime;
        }
        
        animationFrameId = requestAnimationFrame(frame);
    }
    
    animationFrameId = requestAnimationFrame(frame);
}

startAnimation();

let resizeTimeout;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(startAnimation, 150);
});