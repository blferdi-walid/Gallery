const express = require('express')
const dotenv = require('dotenv').config()
const connectDB = require('./config/connection.db')


const app = express()

app.use(express.json())

// Connect to MongoDB
connectDB();



const coursesRouter = require('./routes/courses.route')
app.use('/api/courses',coursesRouter)












const PORT = process.env.PORT || 3000
app.listen(PORT,()=>{
  console.log(`Server Running Sucessfully On Port ${PORT} ...`)
})



