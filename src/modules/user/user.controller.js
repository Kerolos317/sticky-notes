import { Router } from "express";
import userService from "./user.service.js";
import auth from "./auth.middleware.js";

const router = Router()


router.post('/signup' , userService.signup)
router.post('/login' , userService.login)
router.patch('/' , auth ,  userService.updateUser)
router.delete('/' , auth ,  userService.deleteUser)
router.get('/' , auth ,  userService.getUser)


export default router