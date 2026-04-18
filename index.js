

let yesEl = document.getElementById("yes")
let noEl = document.getElementById("no")


let messageEl = document.getElementById("message")


yesEl.addEventListener ("click", function(){
messageEl.innerText = "Great! Keep going!" 
document.querySelector(".card").style.backgroundColor = "green";
})


noEl.addEventListener ("click", function(){
messageEl.innerText = "Practise more!" 
document.querySelector(".card").style.backgroundColor = "red";
})

