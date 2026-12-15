// import { useSelector } from "react-redux"
import api from "../src/api/axios"
import BlogCard from "./BlogCard"
import { useState } from "react"
import { useEffect } from "react"
export default function BlogList(){
    // const blogs=useSelector((state)=>state.blog.blogs)
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState("")
    const[posts,setPosts]=useState([])
    const API_URL=`${import.meta.env.VITE_API_URL}/posts`

    if(loading) return <p>loading posts...</p>
    if(error) return <p>Error: {error}</p>
    if(posts.length===0) return <p>not post found</p>



    useEffect(()=>{
        const controller=new AbortController()
        async function loadPosts(){
            try{
                setLoading(true)
                setError("")

                // const response=await fetch(API_URL,{
                //     signal:controller.signal
                // })
                // if(!response.ok){
                //     throw new Error(`request failed status ${response.status}`)
                // }
                // const data=await response.json()
                const response=await api.get("/posts")
                setPosts(response.data)
            } catch(error){
                if(error.name !== "AbortError"){
                    setError(error.message)
                }
            }finally{
                if(!controller.signal.aborted){
                    setLoading(false)
                }
            }
        }
        loadPosts()
        return () => controller.abort()
    },[])
    return(
        <>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog)=>(
                <BlogCard key={blog.id}  title={blog.title} description={blog.description} image={blog.image}/>
            ))}
        </div>
        </>
    )
}


