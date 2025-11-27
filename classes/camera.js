class Camera {
    constructor(x = 0) {
        this.x = x
    }

    reset() {
        this.x = 0
    }
    
    move(speed, deltaTime) {
        this.x += speed * deltaTime
    }
}
