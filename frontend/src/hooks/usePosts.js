// Hook use for manage API's

import { normalizePosts } from "../utlis/responseHelper"
import { useEffect, useState } from "react"
import { getPosts } from "../services/postServices"

const usePosts=()=>{  //create custom hook who start use word like usePosts
    const [posts,setPosts]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState("")

    useEffect(()=>{
        const fetchPosts=async()=>{
            try{
                setLoading(true)
                const response=await getPosts()
                let data=normalizePosts(response.data)
                setPosts(data)
                setError("")
            }catch(err){
                setError('failed to load posts')
            }finally{
                setLoading(false)
            }
        }
        fetchPosts()
    },[])

    return{
        posts,loading,error
    }
}
export default usePosts