const express = require('express')
const app = express()
const port = 5000
const cors = require('cors')
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hey there!')
})

app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Doe' },
  ])
})

app.listen(port, () => {
  console.log(`http://localhost:${port}`)
})
