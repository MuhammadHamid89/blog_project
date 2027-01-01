import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectionDB from './config/db.js'
import router from './routes/postRoutes.js'
import userRoute from './routes/userRoute.js'
import authorize from './middleware/authorizeMiddleware.js'
import {authMiddleware} from './middleware/authMiddleWare.js'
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
let aiClient;

const getAIClient = async () => {
  if (!aiClient) {
    const { GoogleGenAI } = await import("@google/genai");

    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  return aiClient;
};

app.get("/", (req, res) => {
  res.json({ message: "AI API server is running" });
});

app.post("/api/ai/ask", async (req, res) => {
  try {
    const prompt = req.body.prompt?.trim();

    if (!prompt) {
      return res.status(400).json({
        message: "Prompt is required",
      });
    }

    if (prompt.length > 1000) {
      return res.status(400).json({
        message: "Prompt must be 1000 characters or less",
      });
    }

    const ai = await getAIClient();

    const response = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: `You are a helpful teaching assistant. Give a clear and concise answer: ${prompt}`,
    });

    res.json({
      answer: response.output_text,
    });
  } catch (error) {
    console.error("Gemini API error:", error.message);

    if (error.status === 401) {
      return res.status(401).json({
        message: "Invalid Gemini API key",
      });
    }

    if (error.status === 429) {
      return res.status(429).json({
        message: "AI request limit reached. Please try again later.",
      });
    }

    res.status(500).json({
      message: "Unable to generate an AI response",
    });
  }
});
// app.get('/profile',authMiddleware,(req,res)=>{
//     res.json({
//         message:"protected route",
//         user:req.user,
//     })
// })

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
