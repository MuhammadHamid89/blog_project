import { createContext } from "react"
import { useState } from "react"
export const AuthContext=createContext()

export default function AuthProvider({children}){
    // Read saved user when the app start
    const [user,setUser]=useState(()=>{
        const savedUser=localStorage.getItem("token"); // yha token ki jga user bi likh skty hain
        return savedUser ? JSON.parse(savedUser) : null
    })

    // agr user login ni hain to osko dashboard py ni jany dena

    // const [user,setUser]=useState()

    const login=(userData)=>{
        setUser(userData)
        localStorage.setItem("token",JSON.stringify(userData))
    }
    const logout=()=>{
        setUser(null)
        localStorage.removeItem("token")
    }
    return(
        <>
        <AuthContext.Provider value={{user,login,logout}}>
            {children}
        </AuthContext.Provider>
        </>
    )
}