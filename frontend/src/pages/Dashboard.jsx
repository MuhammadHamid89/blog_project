import React from "react"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
export default function Dashboard(){
    const {logout}=useContext(AuthContext)
    const navigate=useNavigate()
    const handlelogout=()=>{
        logout()
        navigate("/login")
    }
    return(
        <>
        <div>
            <h1>Dashboard</h1>
            <p>Welcome! you are logged in</p>
            <br />

            <button onClick={handlelogout}>Logout</button>
        </div>
        </>
    )
}

