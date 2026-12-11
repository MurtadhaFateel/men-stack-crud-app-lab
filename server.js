const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
//Middleware
app.use(express.urlencoded({ extended: false}))
//CSS
app.use(express.static('public'))

const cats = []

app.get('/', (req, res) => {
    res.render('home.ejs')
})

//Render Add Cat page 
app.get('/cats/new', (req, res) => {
    res.render('cats/new.ejs')
})

//Create Route - Post - Add Cat page
app.post('/cats', (req, res) => {
    cats.push(req.body)
    console.log(cats)
    res.redirect('/cats')
})

//Index Route - Get - All Cats page
app.get('/cats', (req, res) => {
    res.render('cats/index.ejs', {
        cats: cats
    })
})

app.listen(3000, () => {
    console.log('Listening om port 3000')
})
