import axios from "axios";
const API_URL=import.meta.env.VITE_API_URL
export const askAI=async(prompt)=>{
    const response=await axios.post(`${API_URL}/api/ai/ask`,{
        prompt,
    })
    return response.data
}
export const generateContent=async(formData)=>{
    const response=await axios.post(`${API_URL}/api/ai/generate`,formData)
    return response.data
}
