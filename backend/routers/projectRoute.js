const express=require("express")
const route=express.Router()
const authmiddleware=require("../middlewares/authmiddleware")
const {createProject,getproject,deleteProject}=require('../controllers/projectController')
route.post('/create',authmiddleware,createProject)
route.get("/projects",authmiddleware,getproject)
route.delete("/:id",authmiddleware,deleteProject)
module.exports=route