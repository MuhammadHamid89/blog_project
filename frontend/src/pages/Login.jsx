import { useContext,useState } from "react"
import { AuthContext } from "../context/AuthContext.jsx"
import {useNavigate} from "react-router-dom"
import {loginUser} from "../services/userService"
export default function Login(){
    const navigate=useNavigate()
    const {login}= useContext(AuthContext)
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("")

    const handleLogin=async(e)=>{
        e.preventDefault()
        
        try{
            const data=await loginUser({
                email,
                password,
            })
            console.log("data: ",data)
            login(data.token)
            navigate("/dashboard")
        }catch(error){
            alert(error.response?.data?.message || "Login failed")
        }
    }
  
    return(
        <>
        <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Email</label>
                    <br />

                    <input type="email" placeholder="Enter Email here"  value={email} onChange={(e)=>setEmail(e.target.value)} />
                </div>

                <br />

                 <div>
                    <label>Password</label>
                    <br />

                    <input type="password" placeholder="Enter password here"  value={password} onChange={(e)=>setPassword(e.target.value)} />
                </div>

                <br />

                <button type="submit">Login</button>
            </form>
        </div>
        </>
    )
}