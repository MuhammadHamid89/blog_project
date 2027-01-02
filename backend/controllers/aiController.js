import { GoogleGenAI } from "@google/genai";

let aiClient
const allowedContentTypes=[
    "product-description",
    "social-caption",
    "professional-email",
    "blog-introduction",
];
const allowedTones = ["professional", "friendly", "persuasive", "simple"];
const contentTypeInstruction={
    "product-description":
    "write a short product description with a clear benefit and call to action",
    "social-caption":
    "write a engaging social media caption.include suitable hashtags",
    "professional-email":
    "write a professional email with a subject,greeting, message, and closing",
    "blog-introduction":
    "write a engaging blog introduction that introduce the topic clearly",
    
};
const getAIClient=async()=>{
    if(!aiClient){
        // const {GoogleGenAi}= await import("@google/genai");
        aiClient=new GoogleGenAI({
            apiKey:process.env.GEMINI_API_KEY,
        });
    }
    return aiClient;
}

const generateContent=async(req,res)=>{
    try{
        const topic=req.body.topic?.trim();
        const contentType=req.body.contentType;
        const tone=req.body.tone;

        if(!topic){
            return res.status(400).json({message:"topic is required"})
        }
        if(topic.length > 1000){
            return res.status(400).json({message:"topic must be 1000 character or less"})
        }
        if(!allowedContentTypes.includes(contentType)){
            return res.status(400).json({message:"please select a valid content type"})
        }
        if(!allowedTones.includes(tone)){
            return res.status(400).json({message:"please select a valid tone"})
        }
        const ai=await getAIClient()
        const prompt=`Content Type:${contentType}
        Tone:${tone}
        Topic or instruction:${topic}
        Task:${contentTypeInstruction[contentType]}
        return only the final content.do not explain how to created it`.trim();

        const response=await ai.interactions.create({
            model:process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
            system_instruction:
            "You are helpful content-writing assistant.follow the request content",
            input:prompt,
        })
        return res.status(200).json({content:response.output_text,

        })
    }catch(error){
        console.error("GEMINI API error: ",error.message)
        if(error.status===401){
            return res.status(401).json({message:"invalid Gemini API key"})
        }
        if(error.status===429){
            return res.status(429).json({message:"Ai request limit reached.please try again later"})
        }
        return res.status(500).json({message:"unable to generate content"})
    }
    

}
export default generateContent