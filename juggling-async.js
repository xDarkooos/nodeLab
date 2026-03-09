const http = require('http')

const results = []
let count = 0

function getData(index) {
  http.get(process.argv[2 + index], function (response) {

    response.setEncoding('utf8')

    let body = ''

    response.on('data', function (chunk) {
      body += chunk
    })

    response.on('end', function () {
      results[index] = body
      count++

      if (count === 3) {
        results.forEach(function (result) {
          console.log(result)
        })
      }
    })

  })
}

for (let i = 0; i < 3; i++) {
  getData(i)
}