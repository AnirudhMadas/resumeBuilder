async function generateResume(){

const description = document.getElementById("description").value

const response = await fetch("http://localhost:5000/resume/generate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
description:description
})

})

const data = await response.json()

document.getElementById("output").innerText = data.resume

}