const http = require('http')
const port = Number(process.argv[2])

const server = http.createServer(function (req, res) {
  const reqUrl = new URL(req.url, `http://${req.headers.host}`)
  const iso = reqUrl.searchParams.get('iso')
  
  if (!iso) {
    res.writeHead(400, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify({ error: 'Missing iso query parameter' }))
  }

  const date = new Date(iso)
  let result

  if (reqUrl.pathname === '/api/parsetime') {
    result = {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds()
    }
  } else if (reqUrl.pathname === '/api/unixtime') {
    result = {
      unixtime: date.getTime()
    }
  } else {
    res.writeHead(404)
    return res.end()
  }

  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(result))
})

server.listen(port)