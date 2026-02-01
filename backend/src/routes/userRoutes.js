import express from "express";
import { login, logout, register } from "../controller/userController.js";
import { verification } from "../middelware/tokenVerify.js";
import { userValidateSchema, validateUser } from "../validators/userValidate.js";
import { hasToken } from "../middelware/hasToken.js";

const userRoute= express.Router()

userRoute.post("/register",validateUser(userValidateSchema),register)
userRoute.get('/verifyEmail',verification)
userRoute.post("/login",login)
userRoute.delete("/logout",hasToken,logout)

export default userRoute