export async function generateResume(description, examples){

let resume = `
==============================
AI GENERATED RESUME
==============================

SUMMARY
${description}

REFERENCE RESUMES
------------------
`

examples.forEach((r,i)=>{
resume += `Example ${i+1}:\n${r}\n\n`
})

resume += `
SKILLS
------
JavaScript
React
Node.js
MongoDB

PROJECTS
--------
AI Resume Builder
Phishing Detection System
`

return resume

}