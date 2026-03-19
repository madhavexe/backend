const mongoose = require('mongoose')

const connectDB = async () => {
    await mongoose.connect('mongodb+srv://adminDB:lIJ1Ms3kwhhbuZQh@backend-practice.tjimhkv.mongodb.net/post')

    console.log('Connected to DB')
}

module.exports = connectDB