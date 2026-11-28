import { Router } from "express";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";
import { signIn, signUpAsAdmin, signUpAsStudent } from "../controllers/auth.controller.js";

const router = Router()

// student self signup
router.post('/signup', signUpAsStudent)

//sign up new admins
router.post('/admin', protect, restrictTo("admin"), signUpAsAdmin)

router.post('/signin', signIn)

export default router