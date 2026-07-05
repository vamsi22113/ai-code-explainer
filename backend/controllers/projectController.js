const project =require("../models/Project.js");
const createProject=async(req,res)=>{
   try{ const{name}=req.body
    const Project=await project.create({
        name:name,
        user:req.user.id
    });
    res.json({
        msg:'project created',
        Project
    })}
    catch(err){
        res.status(500).json({ error: err.message });
    }
}
const getproject=async(req,res)=>{
    try{
        const projects=await project.find({
            user:req.user.id
        })
        res.json(projects)

    }
    catch(err){
        return res.status(500).json({
            message: err.message
        })
    }
}
const deleteProject=async(req,res)=>{
    try{
        const {id}=req.params;
        const Project=await project.findOneAndDelete({ _id: id, user: req.user.id });
        if(!Project){
            return res.status(404).json({ message: "Project not found or unauthorized" });
        }
        const CodeSnippet = require("../models/codesnippet");
        await CodeSnippet.deleteMany({ projectId: id, userId: req.user.id });
        res.json({ message: "Project deleted successfully" });
    }
    catch(err){
        res.status(500).json({ error: err.message });
    }
}
module.exports={createProject,getproject,deleteProject}