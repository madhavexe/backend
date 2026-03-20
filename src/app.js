const express = require('express')
const noteModel = require('./models/post.models')
const multer = require('multer')
const uploadFile = require('./services/storage.service')

const app = express()
app.use(express.json())

const upload = multer({ storage: multer.memoryStorage() })

app.post('/create-post', upload.single("image"), async (req, res) => {
    console.log(req.file);
    res.status(201).json({
        message: 'File posted'
    })

    const result = await uploadFile(req.file.buffer)

    console.log(result)
})

module.exports = app