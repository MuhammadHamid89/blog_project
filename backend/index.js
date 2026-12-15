import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectionDB from './config/db.js'
import router from './routes/postRoutes.js'

connectionDB()

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/post', router)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`server run on port ${PORT}`)
})