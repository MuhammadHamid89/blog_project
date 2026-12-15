
import Post from "../models/posts.js";

//--- update getpost for blog------------------
const getPosts=async(req,res)=>{
    try{
        //1. build the mongodb filter objec
        const filter={}
        if(req.query.category){
            filter.category=req.query.category
        }
        if(req.query.search){
            filter.title={
                $regex:req.query.search,
                $options:'i',
            }
        }

        //2. read pagination values
        // req.query values are string, so covert to number
        let page=Number(req.query.page) || 1;
        let limit=Number(req.query.limit) || 5;

        // keep values are simple and safe for this beginner project
        if(page < 1){
            page=1
        }
        if(limit < 1){
            limit=5
        }
        const skip=(page -1) * limit

        // 3. start building mongoose query
        let query=Post.find(filter)

        //4. add sorting when requested
        if(req.query.sort ==='latest'){
            query=query.sort({createdAt:-1})
        }
        if(req.query.sort === 'oldest'){
            query=query.sort({createdAt:1})
        }

        // 5. add pagination
        query=query.skip(skip).limit(limit)

        // 6. execute the query and count matching document
        const posts=await query;
        const totalPosts=await Post.countDocuments(filter)
        const totalPages=Math.ceil(totalPosts/limit)

        // 7. return pagination and current page date
        res.status(200).json({page,limit,totalPosts,totalPages,posts})
    } catch(error){
        res.status(500).json({message:'failed to get post',error:error.message})
        
    }
}

const getPostsById= async(req,res)=>{
    try{
        const post=await Post.findById(req.params.id)
        if(!post){
            return res.status(404).json({message:'post not found'})
        }
        res.status(200).json(post)
    } catch(error){
        res.status(500).json({message:'server error'})
    }
}
//post/api/post
const createPost=async(req,res)=>{
    try{
        const{title,content,author,category}=req.body
        if(!title || !content || !author || !category){
            return res.status(400).json({message:'please provide title,content,author and category'})
        }
        const post=await Post.create({
            title,
            content,
            author,
            category,
        })
        res.status(201).json(post)
    }catch(error){
        res.status(500).json({message:'server error'})
    }
}

// put/api/post/:id
const updatePost=async(req,res)=>{
    try{
        const post=await Post.findByIdAndUpdate(req.params.id,req.body,{
            new:true,
            runValidators:true,
        })
        if(!post){
            return res.status(404).json({message:'post not found'})
        }
        res.status(200).json(post)
    }catch(error){
        res.status(500).json({message:'server error'})
    }
}


const deletePost=async(req,res)=>{
    try{
        const post=await Post.findByIdAndDelete(req.params.id)
        if(!post){
            return res.status(404).json({message:'post not found'})
        }
        res.status(200).json({message:'post delete successfully'})
    }catch(error){
        res.status(500).json({message:'server error'})
    }
}
export default {getPosts,getPostsById, createPost, deletePost,updatePost}


