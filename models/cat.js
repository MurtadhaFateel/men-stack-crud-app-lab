//models/cat/js
const mongoose = require('mongoose')

//DBA structure
const catSchema = new mongoose.Schema({
    name: { type: String, required: true },
    image: String,
    description: { type: String, required: true },
}, {timestamps: true})

//Model
const Cat = mongoose.model('Cat', catSchema)

//Available for JS file
module.exports = Cat