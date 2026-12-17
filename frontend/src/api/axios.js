import axios from 'axios'
const api=axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
    headers:{
        "Content-Type": "application/json",
    },
    timeout:10000,
})
// axios interceepter get methood token enbid in headers
api.interceptors.request.use((config)=>{
    const token=localStorage.getItem('accessToken') 
    if(token){
        config.headers.Authorization=`Bearer ${token}`
    }
    console.log('request sent with token:',config.method?.toUpperCase(),config.url,token)
    return config
},
(error)=>Promise.reject(error)
)

//axios intercepter for post respose
api.interceptors.response.use((response)=>{  
    console.log('Response received',response.status)
    return response
},
(error)=>{
    if(error.response){
        console.log('server error: ',error.response.status)
        if(error.response.status===401){
            localStorage.removeItem('accessToken')
            console.log('session expired please login')
        }
    } else if(error.request){ 
        console.error('no response received from server')
    } else{ 
        console.log('request timeout error', error.message)
    }
    return Promise.reject(error) 
}
)
export default api