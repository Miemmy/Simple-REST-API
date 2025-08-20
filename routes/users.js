import express from "express"
import {getUser,createUser,deleteUser,getUserById,updateUser} from "../controllers/users.js"

const router= express.Router()

//
let Users=[]
// in the index file all / already have users in it  so it's /users
router.get("/",getUser)
// creating new users
router.post("/",createUser)
// now let's work with id
router. get("/:id",getUserById)

router.delete("/:id",deleteUser)

router.patch("/:id",updateUser)
export default router;