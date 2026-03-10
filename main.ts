basic.forever(function () {
    basic.showString("300K")
})
let celsius = input.temperature()
let kelvin = celsius + 273
basic.showNumber(kelvin)
basic.showString("K")
