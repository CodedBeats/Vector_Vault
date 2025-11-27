class VectorBoi {
    constructor(x, y, w, h, color) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.color = color

        this.vy = 0             // vertical velocity
        this.gravity = 1000     // px/s^2
        this.jumpStrength = 400
        this.grounded = false
    }


    reset() {
        this.y = 100
        this.vy = 0
        this.grounded = false
    }


    update(deltaTime, groundY) {
        // apply gravity
        this.vy += this.gravity * deltaTime
        this.y += this.vy * deltaTime

        // ground collision
        if (this.y + this.h >= groundY) {
            //console.log("grounded")
            this.y = groundY - this.h
            this.vy = 0
            this.grounded = true
        } else {
            this.grounded = false
            //console.log("falling")
        }
    }


    jump() {
        if (this.grounded) {
            this.vy = -this.jumpStrength
            this.grounded = false
        }
    }


    draw(ctx) {
        ctx.fillStyle = this.color
        ctx.fillRect(this.x, this.y, this.w, this.h)
    }


    collidesWith(geometry) {
        // return true if none of the following are true
        return !(
            player.x > geometry.screenX + geometry.width || // on the right of the player
            player.x + this.w < geometry.screenX || // on the left of the player
            player.y > geometry.yPos + geometry.height || // on top of the player
            player.y + this.h < geometry.yPos // below the player
        )
    }
}