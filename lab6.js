// Імперативна парадигма: обчислення суми масиву

const numbers = [5, 10, 15, 20]
let total = 0

for (let i = 0; i < numbers.length; i++) {
  total += numbers[i]
}

console.log('Масив:', numbers)
console.log('Сума елементів =', total)

// ООП: клас Автомобіль

class Car {
  constructor (brand) {
    this.brand = brand
  }

  start () {
    console.log(`${this.brand} запущено ✅`)
  }

  stop () {
    console.log(`${this.brand} зупинено ⛔`)
  }
}

const car1 = new Car('Toyota')
car1.start()
car1.stop()

// Функціональна парадигма: filter()

const funcNumbers = [5, 10, 15, 20, 25, 30]

// Отримати лише числа > 15
const filtered = funcNumbers.filter(num => num > 15)

console.log('Початковий масив:', numbers)
console.log('Числа більше 15:', filtered)
