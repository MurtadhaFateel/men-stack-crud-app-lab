const express = require('express')
//Load DB connection string
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const morgan = require('morgan')
const app = express()

//Import DB model
const Cat = require('./models/cat.js')

//Connect to MongoDB - Mongoose/monodb connection
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
    console.log('MongoDB connection error: ', error.message)
})
//Connected Successfully
mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

app.use(morgan('dev'))
//Middleware
app.use(express.urlencoded({ extended: false}))
//CSS from Public folder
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
