import express from "express"
import fetch from "node-fetch"

const app = express()

app.use(express.json())

app.post("/generate-resume", async (req,res)=>{

const description = req.body.description

const search = await fetch("http://localhost:8000/search",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({query:description})
})

const data = await search.json()

const examples = data.results.join("\n")

const prompt = `
You are a professional resume writer.

User description:
${description}

Example resumes:
${examples}

Generate a professional ATS friendly resume.
`

res.json({prompt})
})

app.listen(3000)