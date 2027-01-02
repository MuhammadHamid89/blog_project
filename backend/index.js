import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectionDB from './config/db.js'
import router from './routes/postRoutes.js'
import userRoute from './routes/userRoute.js'
import authorize from './middleware/authorizeMiddleware.js'
import {authMiddleware} from './middleware/authMiddleWare.js'
import aiRoutes from "./routes/aiRoutes.js"
connectionDB()

const app = express()
//ka matlab Express ki ETag caching band karna hai taake browser 
// cached copy ki bajaye har request par fresh data aur 200 status code le.
app.set('etag', false)



app.use(cors({
    origin:'http://localhost:5173'
}))

app.use(express.json())

app.use('/api/posts', router)
app.use('/api/user',userRoute)

app.get("/",(req,res)=>{
  res.json({message:"AI API server is running"})
})

app.use("/api/ai",aiRoutes)
app.get("/profile",authMiddleware,authorize("user","admin"),(req,res)=>{
    res.send("profile")
})

app.get("/admin",authMiddleware,authorize("admin"),(req,res)=>{
    res.send("Admin Dashboard")
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`server run on port http://localhost:${PORT}`)
})
