const express = require('express')
//Load DB connection string
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const morgan = require('morgan')
//Method Override import
const methodOverride = require('method-override')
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
//Method Override
app.use(methodOverride('_method'))
//CSS from Public folder
app.use(express.static('public'))

app.get('/', (req, res) => {
    res.render('home.ejs')
})

//Render Add Cat page 
app.get('/cats/new', (req, res) => {
    res.render('cats/new.ejs')
})

//Create Route - Post - Add Cat page
app.post('/cats', async (req, res) => {
    const createCat = await Cat.create(req.body)
    console.log(createCat)
    res.redirect('/cats')
})

//Index Route - Get - All Cats page
app.get('/cats', async (req, res) => {
    //Find all Cat docs
    const allCats = await Cat.find({})
    console.log(allCats)

    res.render('cats/index.ejs', {
        //*****/
        cats: allCats
    })
})

// Show Route 
app.get('/cats/:catId', async (req, res) => {
    const foundCat = await Cat.findById(req.params.catId)
    console.log('foundCat:', foundCat)
    res.render('cats/show.ejs', {
        cat: foundCat
    })
})

//Delete Route 
app.delete('/cats/:catId', async (req, res) => {
    const catId = req.params.catId
    await Cat.findByIdAndDelete(catId)
    res.redirect('/cats')
})

//Edit Route
app.get('/cats/:catId/edit', async (req, res) => {
    const foundCat = await Cat.findById(req.params.catId)
    res.render('cats/edit.ejs', {
        cat: foundCat
    }) 
})

//Update Route 
app.put('/cats/:catId', async (req, res) => {
    await Cat.findByIdAndUpdate(req.params.catId, req.body)
    //*****/
    res.redirect(`/cats/${req.params.catId}`)
})

app.listen(3000, () => {
    console.log('Listening om port 3000')
})
