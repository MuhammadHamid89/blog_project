import { useContext } from "react"
import { AuthContext } from "../context/AuthContext.jsx"
export default function Login(){
    const {login}=useContext(AuthContext)
    const handleLogin=()=>{
        const userData={
            name:'ali',
            email:'ali@example.com'
        }
        login(userData)
    }
    return(
        <>
        <div>
            <h2>Login Page</h2>
            <button onClick={handleLogin}>
                login as ali
            </button>
        </div>
        </>
    )
}