// import express from "express";
// let Shoproutes=express.Router();
// const {register}=require('../Controller/AuthController.js')

// Shoproutes.post('/register',register)

// module.exports=Shoproutes;

import express from "express";
import { login, register } from "../Controller/AuthController.js";

const Shoproutes = express.Router();

Shoproutes.post("/register", register);
Shoproutes.post("/login", login);

export default Shoproutes;