import { useContext } from "react"
import { AuthContext } from "../context/AuthContext.jsx"

export default function Navbar(){
    const {user,logout}=useContext(AuthContext)
    return(
        <>
        <nav>
            <h2>My App</h2>
            {user ? (
                <div>
                    <span>Welcom,{user.name}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            ):(
                <span>Please Login</span>
            )}
        </nav>
        </>
    )
}