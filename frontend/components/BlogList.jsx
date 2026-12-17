// hook use for call API's
//component use for get data on frontend
import usePosts from "../src/hooks/usePosts";
export default function BlogList(){
    const {posts,loading,error}=usePosts()
    // state 1 : request is still runing
    if(loading){
        return <h3>loading posts......</h3>
    }
    
    // state 2: request failed
    if(error){
        return <h3>{error}</h3>
    }

    // state 3: request successfull but post not exist
    if(posts.length===0){
        return <h3>no post found</h3>
    }
    // state 4:  data show data
    return(
        <>
        <div>
            <h2>Blog posts</h2>

            {posts.map((post)=>( 
                <div key={post._id}>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                </div>
            ))}
        </div>
        </>
    )

}
