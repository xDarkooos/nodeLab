const http = require('http')
const fs = require('fs')

// Порт та шлях до файлу беруться з аргументів
const port = Number(process.argv[2])
const filePath = process.argv[3]

// Створюємо HTTP сервер
const server = http.createServer(function (req, res) {
  const readStream = fs.createReadStream(filePath)
  readStream.pipe(res)
})

// Слухаємо порт
server.listen(port)