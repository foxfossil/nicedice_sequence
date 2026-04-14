let castno = 0
radio.setGroup(1)
let cast = [
images.createImage(`
    . . . . .
    . . . . .
    . . # . .
    . . . . .
    . . . . .
    `),
images.createImage(`
    . . # . .
    . . . . .
    . . . . .
    . . . . .
    . . # . .
    `),
images.createImage(`
    . . . . .
    . . . . .
    # . # . #
    . . . . .
    . . . . .
    `),
images.createImage(`
    . . . . .
    . # . # .
    . . . . .
    . # . # .
    . . . . .
    `),
images.createImage(`
    . . . . .
    . # . # .
    . . # . .
    . # . # .
    . . . . .
    `),
images.createImage(`
    . # . # .
    . . . . .
    . # . # .
    . . . . .
    . # . # .
    `)
]
basic.showLeds(`
    . . . . .
    . # # # .
    . # # # .
    . # # # .
    . . . . .
    `)
/**
 * The project shows the use of an array of images,whis is not trivial.
 * 
 * To create the array use the block "set <variable> to xyz".
 * 
 * Then add an empty array in the "to" place.
 * 
 * Use the + sign to extend the array.
 * 
 * Place a "create image" in the every empty space of the array.
 * 
 * Expand the array as often as you want to add items (images) to the array.
 * 
 * Edit the images.
 * 
 * When calling an element of the array be aware that computers start counting at "0"!
 * 
 * Instead of the "forever" loop you can just as well use an event.
 */
basic.forever(function () {
    if (input.isGesture(Gesture.Shake)) {
        basic.setLedColor(0xff0000)
        castno = randint(0, 5)
        cast[castno].showImage(0)
        basic.pause(2000)
        basic.setLedColor(0x00ff00)
    }
})
