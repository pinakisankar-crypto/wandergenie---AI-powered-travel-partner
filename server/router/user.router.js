import express from "express"
import {register, login, viewProfile} from "../controllers/user.controller.js"
import protect from "../middleware/protectedRoute.js";
const userRouter = express.Router()

userRouter.post('/register', register)
userRouter.post('/login', login)
userRouter.get('/profile', protect, viewProfile)

export default userRouter;