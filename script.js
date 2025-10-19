// ======== Navigation ========
function showSection(id, btn) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

// ======== Control Panel ========
const logEl = document.getElementById("log");
document.querySelectorAll("[data-cmd]").forEach(btn => {
  btn.addEventListener("click", () => {
    const cmd = btn.dataset.cmd;
    logEl.innerHTML += `Command: ${cmd}<br>`;
    logEl.scrollTop = logEl.scrollHeight;
  });
});
document.getElementById("speed").addEventListener("input", e => {
  document.getElementById("speed-value").textContent = e.target.value;
});

// ======== Projects ========
const projectInput = document.getElementById("project-input");
const projectList = document.getElementById("project-list");
document.getElementById("add-project").addEventListener("click", () => {
  const name = projectInput.value.trim();
  if (name) {
    const li = document.createElement("li");
    li.textContent = name;
    projectList.appendChild(li);
    saveProjects();
    projectInput.value = "";
  }
});
function saveProjects() { const items = [...projectList.children].map(li=>li.textContent); localStorage.setItem("mavic_projects", JSON.stringify(items)); }
function loadProjects() { const saved = JSON.parse(localStorage.getItem("mavic_projects")||"[]"); saved.forEach(p=>{ const li=document.createElement("li"); li.textContent=p; projectList.appendChild(li);}); }
loadProjects();

// ======== Ideas ========
const ideaInput = document.getElementById("idea-input");
const ideaList = document.getElementById("idea-list");
document.getElementById("save-idea").addEventListener("click", ()=> {
  const text=ideaInput.value.trim(); if(!text) return;
  const li=document.createElement("li"); li.textContent=text; ideaList.appendChild(li); saveIdeas(); ideaInput.value="";
});
function saveIdeas() { const items=[...ideaList.children].map(li=>li.textContent); localStorage.setItem("mavic_ideas",JSON.stringify(items)); }
function loadIdeas() { const saved=JSON.parse(localStorage.getItem("mavic_ideas")||"[]"); saved.forEach(i=>{ const li=document.createElement("li"); li.textContent=i; ideaList.appendChild(li); }); }
loadIdeas();

// ======== MAVIC AI Assistant ========
const aiInput=document.getElementById("ai-input");
const aiOutput=document.getElementById("ai-output");
const askBtn=document.getElementById("ask-ai");
const OPENAI_API_KEY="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";
askBtn.addEventListener("click", async()=> {
  const question=aiInput.value.trim(); if(!question) return;
  aiOutput.innerHTML+=`<div><strong>You:</strong> ${question}</div>`; aiInput.value="";
  aiOutput.innerHTML+=`<div><strong>MAVIC.ai:</strong> <i>Thinking...</i></div>`; aiOutput.scrollTop=aiOutput.scrollHeight;
  try {
    const reply=await getAIResponse(question);
    aiOutput.innerHTML=aiOutput.innerHTML.replace("<i>Thinking...</i>", reply);
    aiOutput.scrollTop=aiOutput.scrollHeight;
  } catch(error) { aiOutput.innerHTML+=`<div><strong>Error:</strong> ${error.message}</div>`; }
});
async function getAIResponse(prompt){
  const response=await fetch("https://api.openai.com/v1/chat/completions",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      "Authorization":`Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model:"gpt-4o-mini",
      messages:[
        {role:"system", content:"You are MAVIC.ai, a robotics and IoT assistant designed by Mubeen for MAVIC.apps. Respond professionally and concisely."},
        {role:"user", content:prompt}
      ]
    })
  });
  const data=await response.json();
  if(data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

// ======== Show Home on load ========
document.addEventListener("DOMContentLoaded",()=>{
  const defaultBtn=document.querySelector(".nav-btn.active");
  if(defaultBtn) showSection("home",defaultBtn);
});
