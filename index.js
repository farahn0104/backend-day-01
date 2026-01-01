const express = require('express')
const app = express()
require('dotenv').config()

const PORT = process.env.PORT

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.get('/youtube', (req, res) => {
    res.send(`<h1>Chai Aur YouTube</h1>`)
})

app.get('/login', (req, res) => {
    res.send(`<h2>Please Login the page!</h2>`)
})

app.listen(PORT, () => {
    console.log(`Server is running at PORT: ${PORT}`)
})