const { connect } = require('node:http2')
const app = require('./src/app')
const connectDB = require('./src/db/db')
const dns = require('dns')

// Change DNS
dns.setServers(["1.1.1.1", "8.8.8.8"]);

connectDB()

app.listen(3000, () => {
    console.log('Server Running on 3000 PORT')
})