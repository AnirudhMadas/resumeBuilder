import express from "express"
import { retrieveResumes } from "../services/retriever.js"
import { generateResume } from "../services/generator.js"

const router = express.Router()

router.post("/generate", async (req,res)=>{

try{

const { description } = req.body

if(!description){
return res.status(400).json({error:"Description required"})
}

const similarResumes = await retrieveResumes(description)

const resume = await generateResume(description, similarResumes)

res.json({resume})

}catch(err){

console.log(err)
res.status(500).json({error:"Server error"})

}

})

export default router