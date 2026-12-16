import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectionDB from './config/db.js'
import router from './routes/postRoutes.js'

connectionDB()

const app = express()
//ka matlab Express ki ETag caching band karna hai taake browser 
// cached copy ki bajaye har request par fresh data aur 200 status code le.
app.set('etag', false)
app.use(cors())
app.use(express.json())
app.use('/api/posts', router)


const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`server run on port ${PORT}`)
})