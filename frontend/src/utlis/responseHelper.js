//Array return for rendering
export function normalizePosts(responseData){
    if(Array.isArray(responseData)){
        return responseData
    }
    if(Array.isArray(responseData.posts)){
        return responseData.posts
    }
    if(Array.isArray(responseData.data)){
        return responseData.data
    }
    if(Array.isArray(responseData.data?.posts)){
        return responseData.data.posts
    }
    return []
}

export function getErrorMessage(error){
    if(error.response?.data?.message){
        return error.response.data.message
    }
    if(error.response?.status===400){
        return 'invalid request'
    }
    if(error.response?.status===401){
        return 'you must login must'
    }
    if(error.response?.status===403){
        return 'your must not allowed this action'
    }
    if(error.response?.status===404){
        return 'request data not found'
    }
    if(error.response?.status>=500){
        return 'server error'
    }
    if(error.code ==="Econnaborted"){
        return 'request timeout'
    }
    return 'something went wrong'
}