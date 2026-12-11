const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
//Middleware
app.use(express.urlencoded({ extended: false}))

app.get('/', (req, res) => {
    res.render('home.ejs')
})

app.listen(3000, () => {
    console.log('Listening om port 3000')
})
