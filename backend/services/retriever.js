import fetch from "node-fetch"

export async function retrieveResumes(description){

const response = await fetch("http://localhost:8000/search",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
query:description
})

})

const data = await response.json()

return data.results

}