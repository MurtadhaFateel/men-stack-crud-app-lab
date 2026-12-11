//models/cat/js
const mongoose = require('mongoose')

//DBA structure
const catSchema = new mongoose.Schema({
    name: String,
    image: String,
    description: String,
}, {timestamps: true})

//Model
const Cat = mongoose.model('Cat', catSchema)

//Available for JS file
module.exports = Cat