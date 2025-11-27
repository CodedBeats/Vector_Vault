class Geometry {
    constructor(mapXPos, screenX, yPos, width, height, color) {
        this.mapXPos = mapXPos // fixed world position
        this.screenX = screenX // dynamic 
        this.yPos = yPos
        this.width = width
        this.height = height
        this.color = color
    }

    reset() {
        this.screenX = this.mapXPos
    }

    // move (but not draw yet) and check collision
    update(cameraX) {
        // move left on screen
        this.screenX = this.mapXPos - cameraX
    }

    draw(ctx) {
        // only draw if camera is on this section of the map
        if (true) {
            ctx.fillStyle = this.color
            ctx.fillRect(this.screenX, this.yPos, this.width, this.height)
        }
    }

    
}
