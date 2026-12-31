let counter=document.getElementById("counter");
let increase=document.getElementById("increase");
let decrease=document.getElementById("decrease");
let reset=document.getElementById("reset");
increase.addEventListener("click", async function () {
    let response = await fetch("/increase");
    let data = await response.json();
    counter.textContent=data.count;    
})
decrease.addEventListener("click", async function () {
    let response = await fetch("/decrease");
    let data = await response.json();
    counter.textContent=data.count;    
})
reset.addEventListener("click", async function () {
    let response = await fetch("/reset");
    let data = await response.json();
    counter.textContent=data.count;    
})
