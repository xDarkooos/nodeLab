const net = require('net')

// Порт береться з аргументу командного рядка
const port = Number(process.argv[2])

// Функція для додавання провідного нуля
function zeroFill(num) {
  return num < 10 ? '0' + num : num
}

// Створюємо TCP сервер
const server = net.createServer(function (socket) {

  const now = new Date()
  const year = now.getFullYear()
  const month = zeroFill(now.getMonth() + 1) // місяці з 0
  const day = zeroFill(now.getDate())
  const hours = zeroFill(now.getHours())
  const minutes = zeroFill(now.getMinutes())

  const dateStr = `${year}-${month}-${day} ${hours}:${minutes}\n`

  socket.end(dateStr) // відправка даних і закриття з’єднання
})

// Слухаємо порт
server.listen(port)