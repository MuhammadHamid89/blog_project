// use for user register password hashing sign up use
import express from "express"
const userRouter=express.Router()
import {LoginUser, registerUser} from '../controllers/userController.js'

userRouter.post('/register',registerUser)
userRouter.post('/login',LoginUser)
export default userRouter