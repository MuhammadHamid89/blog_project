import { useState } from "react";
import {registerUser} from "../services/userService"
import { useNavigate } from "react-router-dom";

export default function Register(){
    const navigate=useNavigate()
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")

    const handleRegister=async(e)=>{
        e.preventDefault()
        try{
            await registerUser({
                name,
                email,
                password,
            })
            alert("Register successful")
            navigate("/login")
        }catch(error){
            alert(error.response?.data?.message || "Registration failed")
        }
    }

    return(
        <>
        <div>
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
                <div>
                    <label>Name</label>
                    <br />
                    <input type="text" placeholder="Enter Name" value={name} onChange={(e)=>setName(e.target.value)} />
                </div>

                <br />

                    <div>
                    <label>Email</label>
                    <br />
                    <input type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                </div>

                <br />

                    <div>
                    <label>Password</label>
                    <br />
                    <input type="password" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                </div>

                <button type="submit">Register</button>

                <br />
            </form>
        </div>
        </>
    )
}