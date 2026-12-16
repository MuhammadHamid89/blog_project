// import api from "../src/api/axios" //isko hum ny service my import kia hain
import { useState } from "react"
import { useEffect } from "react"
import { deletePost,getPosts ,createPost,updatePost} from "../src/services/postServices"
export default function BlogList(){
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState("")
    const[posts,setPosts]=useState([])
    const[deletingId,setDeletingId]=useState(null)



    // const API_URL=`${import.meta.env.VITE_API_URL}/posts`  //isko hum ny service my import kia hain


    useEffect(()=>{
        const controller=new AbortController()
        async function loadPosts(){
            try{
                setLoading(true)
                setError("")

                //fetch API
                // const response=await fetch(API_URL,{
                //     signal:controller.signal
                // })
                // if(!response.ok){
                //     throw new Error(`request failed status ${response.status}`)
                // }
                // const data=await response.json()

                // 2: Axios use
                // iski jaga hum services sy jo import kia hain use kry gy
                // const response=await api.get("/posts") 
                // console.log('respone',response.data)
                // setPosts(response.data.posts) 
                // setLoading(false) 
                // // hum array return ni kr rhy hum jo backend postroutes,postController 
                // sy bejy gy wo mily ga


                //Api Architecture layer
                const response=await getPosts()
                setPosts(response.data.posts)
                setLoading(false)


                //Request configuration
                // const response=await getPosts({
                //     category: "React",
                //     page:1,
                //     limit:5,
                // })
                // setPosts(response.data.posts)
                // setLoading(false)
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

    // // Request config
    // useEffect(()=>{
    //     const createNewPost=async(postData)=>{
    //         const response=await createPost(postData)
    //         console.log(response.data)
    //     }
    //     const postData={
    //         title:'request config',
    //         content:'learning headers, paramas,body and timeout',
    //         category: 'React',
    //         author:'Hamid'
    //     }
    //     createNewPost(postData)
    // },[])


    
    useEffect(()=>{
        const editPost=async()=>{
            const updatedData={
                title:'update post title',
                content:'update post content',
                category:'javascript',
            }
            // const respone1=await updatePost('POST_ID_HERE',updatedData)
            const respone1=await updatePost("6b22ab52c2ef2e00b1428bd0",updatedData)
            console.log(respone1.data)
        }
        editPost()
    },[])

    const handleDelete=async(id)=>{
        try{
            console.log("Id in handle delete: ",id)
            setDeletingId(id)
            setError("")
            await deletePost(id)
            setPosts((currentPosts)=>currentPosts.filter((post)=>post._id !== id))
        } catch(error){
            console.error(error)
            setError("unable to delete the post")
        } finally{
            setDeletingId(null)
        }
    }

    if(loading) return <p>loading posts...</p>
    if(error) return <p>Error: {error}</p>
    if(posts.length===0) return <p>not post found</p>

    return(
        <>
        <section>
        <h2>Latest Blog post</h2>
        {error && <p>{error}</p>}
        {posts.map((post)=>( 
            <article key={post.id || post._id}>
                <h3>{post.title}</h3>
                <p>{post.content}</p>
                <p>{post.category}</p>


                <button onClick={()=>handleDelete(post._id)} disabled={deletingId===post._id} >
                    {deletingId === post._id ? 'deleting...' : 'delete'}
                    {/* Delete */}
                </button>
            </article>
        ))} 
        </section>
        </>
    )
}
