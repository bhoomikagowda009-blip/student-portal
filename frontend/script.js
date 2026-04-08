const form=document.getElementById("form");
if(form){form.addEventListener("submit",async(e)=>{
e.preventDefault();
await fetch("http://localhost:3000/api/data",{method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name:name.value,email:email.value,message:message.value})});
alert("Submitted");
});}
const table=document.getElementById("table");
if(table){fetch("http://localhost:3000/api/data").then(r=>r.json()).then(d=>{
d.forEach(i=>table.innerHTML+=`<tr><td>${i.name}</td><td>${i.email}</td><td>${i.message}</td></tr>`)
});}
