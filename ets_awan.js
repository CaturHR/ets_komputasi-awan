const express = require('express')
const app = express()
const port = 8080

app.get('/', (req, res) => {
  res.send('Catur Hidayat Rahmatullah-3124522006')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})