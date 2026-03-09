const http = require('http')

http.get(process.argv[2], function (response) {

  response.setEncoding('utf8')

  let body = ''

  response.on('data', function (chunk) {
    body += chunk
  })

  response.on('end', function () {
    console.log(body.length)
    console.log(body)
  })

})