import express from "express";
import {register,login} from "../controllers/user.js";
import { newcontact } from "../controllers/contact.js";
const router = express.Router();

router.post('/register',register);
router.post('/login',login);
//contact route
router.post("/new",newcontact);

export default router;