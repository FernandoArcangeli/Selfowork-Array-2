let numeri = [3, 5, 2, 8, 10]

let somma = numeri.reduce((acc, num) => acc + num)
console.log(somma)

let media = somma / numeri.length
console.log(media)

let ValoriMinori = numeri.filter(num => num < media)
console.log(ValoriMinori)