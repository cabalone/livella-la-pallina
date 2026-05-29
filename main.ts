let posizione_x = 0
let posizione_y = 0
basic.forever(function () {
    basic.clearScreen()
    posizione_x = Math.map(input.acceleration(Dimension.X), -300, 300, 0, 4)
    posizione_y = Math.map(input.acceleration(Dimension.Y), -300, 300, 0, 4)
    led.plot(posizione_x, posizione_y)
    basic.pause(100)
})
