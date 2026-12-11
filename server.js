const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
//Middleware
app.use(express.urlencoded({ extended: false}))
//CSS
app.use(express.static('public'))

app.get('/', (req, res) => {
    res.render('home.ejs')
})

//Render Add Cat page 
app.get('/cats/new', (req, res) => {
    res.render('cats/new.ejs')
})

//Post - Add Cat page
app.post('/cats', (req, res) => {
    console.log(req.body)
    res.send(req.body)
})

app.listen(3000, () => {
    console.log('Listening om port 3000')
})
