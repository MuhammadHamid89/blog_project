//service  ka muqsad api call performance kaha krni hain
import api from "../api/axios";

// export const getPosts=()=>{
//     return api.get("/posts")
// }

//request config
export const getPosts=(filters={})=>{
    return api.get("/posts",{  //parameter pass
        params:filters,
    })
}

export const getPostsById=(id)=>{
    return api.get(`/posts/${id}`)
}

export const createPost=(postData)=>{
    return api.post("/posts",postData)
}

export const updatePost=(id,postData)=>{
    return api.put(`/posts/${id}`,postData)
}

export const deletePost=(id)=>{
    return api.delete(`/posts/${id}`)
}
// request config
export const createProtectPost=(postData,token)=>{
    return api.post("/posts",postData,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
}