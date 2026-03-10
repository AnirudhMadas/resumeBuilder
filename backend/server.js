import express from "express"
import cors from "cors"
import resumeRoute from "./routes/resume.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/resume", resumeRoute)

app.get("/", (req,res)=>{
    res.send("AI Resume Builder Backend Running")
})

const PORT = 5000

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})