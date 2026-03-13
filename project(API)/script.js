const API_KEY = "AIzaSyBXyZeVyx801DZOxxocRhizWv6gyMakQGw";

async function generateQuestion(){
    document.getElementById("question").innerText = "⏳ Generating question... Please wait";

const role = document.getElementById("role").value;

const prompt = `Ask one interview question for a ${role}`;

const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
contents:[{
parts:[{text:prompt}]
}]
})
});

const data = await response.json();

const question = data.candidates[0].content.parts[0].text;

document.getElementById("question").innerText = question;

}
async function submitAnswer(){

const question = document.getElementById("question").innerText;
const answer = document.getElementById("answer").value;

const prompt = `
You are an interviewer.

Question: ${question}

Candidate Answer: ${answer}

Give short feedback and score out of 10.
`;

const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
contents:[{
parts:[{text:prompt}]
}]
})
});

const data = await response.json();

const feedback = data.candidates[0].content.parts[0].text;

document.getElementById("feedback").innerText = feedback;

}