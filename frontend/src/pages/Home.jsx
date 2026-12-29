import { useContext } from "react"
import { AuthContext } from "../context/AuthContext.jsx"

export default function Home(){
    const {user}=useContext(AuthContext)
    return(
        <>
        <div>
            <h1>Home Page</h1>
            {user ? (
                <p>you are logged in as {user.email}</p>
            ):(
                <p>you are not logged in </p>
            )}
        </div>
        </>
    )
}