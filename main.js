const canvas = document.getElementById("game")
canvas.width = 400
canvas.height = window.innerHeight
const ctx = canvas.getContext("2d")

// camera starts at mapX = 0
let cameraX = 0 
// px per second
const speed = 100 
let last = performance.now()

const geom1 = new Geometry(400, 400, 40, 30, 30, 10, "red")


// init geometry pos' on map
const geometryMap = [
    new Geometry(400, 400, 40, 30, 30, "red"),
    new Geometry(600, 600, 60, 40, 40, "blue"),
    new Geometry(920, 920, 180, 200, 20, "yellow"),
] 
const groundY = 200
// init camera
const camera = new Camera()
// init vector boi
const player = new VectorBoi(50, 100, 30, 30, "green")




function animate() {
    // === UPDATE === //
    // delta time func
    const now = performance.now()
    const deltaTime = Math.min((now - last) / 1000, 0.1) // max 0.1s per frame
    last = now

    // move camera right
    camera.move(speed, deltaTime)

    // update vector boi (checking for collision)
    player.update(deltaTime, groundY)

    // check collisions
    for (const g of geometryMap) {
        g.update(camera.x)
        if (player.collidesWith(g)) {
            console.log("Hit geometry!")
            restart()
        }
    }

    
    //ctx.save()


    // === DRAW === //
    // draw canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    // draw ground
    ctx.fillStyle = "#ccc"
    ctx.fillRect(0, 150, canvas.width, 50)

    // draw geometry on screen if camera is on their map pos
    geometryMap.forEach(g => g.draw(ctx))

    // draw vector boi
    player.draw(ctx)



    // === IDK === //
    // temp stop condition
    if (cameraX >= 800) {
        cancelAnimationFrame(animate)
        console.log("Stopped")
    } else {
        requestAnimationFrame(animate)
    }

    //ctx.restore()
}


// constrols
window.addEventListener("keydown", e => {
    if (e.code === "Space") player.jump()
})


// restart
function restart() {
    camera.reset()
    for (const g of geometryMap) {
        g.reset()
    }
    player.reset()
}

animate()

